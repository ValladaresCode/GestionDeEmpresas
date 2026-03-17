"use strict";

import jwt from "jsonwebtoken";

const normalizeValue = (value) => String(value || "").trim().toLowerCase();

const isTrue = (value) => normalizeValue(value) === "true";

const isAuthEnabled = () => {
  const rawValue = process.env.JWT_AUTH_ENABLED;

  if (rawValue === undefined) {
    return true;
  }

  return isTrue(rawValue);
};

const requiresRoleValidation = () => {
  const rawValue = process.env.JWT_REQUIRE_ROLE;

  if (rawValue === undefined) {
    return true;
  }

  return isTrue(rawValue);
};

const requiresAdminRole = () => {
  const rawValue = process.env.JWT_REQUIRE_ADMIN;

  if (rawValue === undefined) {
    return true;
  }

  return isTrue(rawValue);
};

const getRequiredRoleNames = () => {
  const configuredRoles =
    process.env.JWT_REQUIRED_ROLES || process.env.ADMIN_ROLE_NAME || "admin,administrador";

  return configuredRoles
    .split(",")
    .map((role) => normalizeValue(role))
    .filter(Boolean);
};

const extractRoles = (payload) => {
  const possibleRoleSources = [
    payload?.role,
    payload?.rol,
    payload?.roles,
    payload?.authorities,
    payload?.user?.role,
    payload?.user?.rol,
    payload?.user?.roles,
    payload?.user?.authorities,
  ];

  return possibleRoleSources
    .flatMap((source) => {
      if (Array.isArray(source)) {
        return source;
      }

      if (typeof source === "string") {
        return source.split(",");
      }

      return [];
    })
    .map((role) => normalizeValue(role))
    .filter(Boolean);
};

const hasRequiredRoleAccess = (payload) => {
  if (payload?.isAdmin === true || payload?.user?.isAdmin === true) {
    return requiresAdminRole();
  }

  const requiredRoles = getRequiredRoleNames();
  const roles = extractRoles(payload);

  return roles.some((role) =>
    requiredRoles.some(
      (requiredRole) =>
        role === requiredRole ||
        role.includes(requiredRole) ||
        role.endsWith(`_${requiredRole}`) ||
        role.endsWith(`:${requiredRole}`),
    ),
  );
};

const verifyToken = (token) => {
  const jwtOptions = {};

  if (process.env.JWT_ISSUER) {
    jwtOptions.issuer = process.env.JWT_ISSUER;
  }

  if (process.env.JWT_AUDIENCE) {
    jwtOptions.audience = process.env.JWT_AUDIENCE;
  }

  try {
    return jwt.verify(token, process.env.JWT_SECRET, jwtOptions);
  } catch (error) {
    const hasAudienceValidation = Object.prototype.hasOwnProperty.call(
      jwtOptions,
      "audience",
    );
    const isAudienceError =
      typeof error?.message === "string" &&
      error.message.toLowerCase().includes("jwt audience invalid");

    if (!hasAudienceValidation || !isAudienceError) {
      throw error;
    }

    const fallbackOptions = { ...jwtOptions };
    delete fallbackOptions.audience;

    return jwt.verify(token, process.env.JWT_SECRET, fallbackOptions);
  }
};

const getTokenFromRequest = (req) => {
  const authorization = req.headers.authorization || "";

  if (authorization.startsWith("Bearer ")) {
    return authorization.slice(7).trim();
  }

  const token = req.headers["x-token"] || req.query?.token || req.body?.token;

  return String(token || "").trim();
};

export const validateJWT = (req, res, next) => {
  if (!isAuthEnabled()) {
    req.auth = {};
    return next();
  }

  const token = getTokenFromRequest(req);

  if (!token) {
    return res.status(401).json({
      success: false,
      message: "Authorization token is required",
    });
  }

  try {
    const payload = verifyToken(token);

    if (requiresRoleValidation() && !hasRequiredRoleAccess(payload)) {
      return res.status(403).json({
        success: false,
        message: "Required role is missing",
      });
    }

    req.auth = payload;
    req.token = token;
    return next();
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: "Invalid or expired token",
      error: error.message,
    });
  }
};