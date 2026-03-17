"use strict";

import { body, param, query } from "express-validator";

const impactValues = ["bajo", "medio", "alto"];

export const createCompanyValidator = [
  body("nombreEmpresa").trim().notEmpty().withMessage("El nombre de la empresa es obligatorio"),
  body("nombreComercial").optional().trim().isLength({ max: 120 }).withMessage("El nombre comercial no puede exceder 120 caracteres"),
  body("nit").trim().notEmpty().withMessage("El NIT o identificador tributario es obligatorio").isLength({ max: 30 }).withMessage("El NIT no puede exceder 30 caracteres"),
  body("categoriaEmpresa").trim().notEmpty().withMessage("La categoria empresarial es obligatoria").isLength({ max: 80 }).withMessage("La categoria no puede exceder 80 caracteres"),
  body("nivelImpacto").trim().toLowerCase().isIn(impactValues).withMessage("El nivel de impacto debe ser bajo, medio o alto"),
  body("aniosTrayectoria").isInt({ min: 0, max: 200 }).withMessage("Los anios de trayectoria deben estar entre 0 y 200"),
  body("sector").trim().notEmpty().withMessage("El sector es obligatorio").isLength({ max: 100 }).withMessage("El sector no puede exceder 100 caracteres"),
  body("correo").trim().isEmail().withMessage("Debes ingresar un correo valido"),
  body("telefono").trim().notEmpty().withMessage("El telefono es obligatorio").isLength({ max: 30 }).withMessage("El telefono no puede exceder 30 caracteres"),
  body("nombreContacto").trim().notEmpty().withMessage("El nombre del contacto es obligatorio").isLength({ max: 120 }).withMessage("El nombre del contacto no puede exceder 120 caracteres"),
  body("direccion").trim().notEmpty().withMessage("La direccion es obligatoria").isLength({ max: 180 }).withMessage("La direccion no puede exceder 180 caracteres"),
];

export const updateCompanyValidator = [
  param("id").isMongoId().withMessage("El id de la empresa no es valido"),
  body("nombreEmpresa").optional().trim().notEmpty().withMessage("El nombre de la empresa no puede ir vacio"),
  body("nombreComercial").optional().trim().isLength({ max: 120 }).withMessage("El nombre comercial no puede exceder 120 caracteres"),
  body("nit").optional().trim().notEmpty().withMessage("El NIT no puede ir vacio").isLength({ max: 30 }).withMessage("El NIT no puede exceder 30 caracteres"),
  body("categoriaEmpresa").optional().trim().notEmpty().withMessage("La categoria no puede ir vacia").isLength({ max: 80 }).withMessage("La categoria no puede exceder 80 caracteres"),
  body("nivelImpacto").optional().trim().toLowerCase().isIn(impactValues).withMessage("El nivel de impacto debe ser bajo, medio o alto"),
  body("aniosTrayectoria").optional().isInt({ min: 0, max: 200 }).withMessage("Los anios de trayectoria deben estar entre 0 y 200"),
  body("sector").optional().trim().notEmpty().withMessage("El sector no puede ir vacio").isLength({ max: 100 }).withMessage("El sector no puede exceder 100 caracteres"),
  body("correo").optional().trim().isEmail().withMessage("Debes ingresar un correo valido"),
  body("telefono").optional().trim().notEmpty().withMessage("El telefono no puede ir vacio").isLength({ max: 30 }).withMessage("El telefono no puede exceder 30 caracteres"),
  body("nombreContacto").optional().trim().notEmpty().withMessage("El nombre del contacto no puede ir vacio").isLength({ max: 120 }).withMessage("El nombre del contacto no puede exceder 120 caracteres"),
  body("direccion").optional().trim().notEmpty().withMessage("La direccion no puede ir vacia").isLength({ max: 180 }).withMessage("La direccion no puede exceder 180 caracteres"),
];

export const companyIdValidator = [
  param("id").isMongoId().withMessage("El id de la empresa no es valido"),
];

export const categoryParamValidator = [
  param("categoriaEmpresa").trim().notEmpty().withMessage("La categoria es obligatoria").isLength({ max: 80 }).withMessage("La categoria no puede exceder 80 caracteres"),
];

export const yearsParamValidator = [
  param("aniosTrayectoria").isInt({ min: 0, max: 200 }).withMessage("Los anios de trayectoria deben estar entre 0 y 200"),
];

export const yearsRangeParamValidator = [
  param("min").isInt({ min: 0, max: 200 }).withMessage("El minimo de anios debe estar entre 0 y 200"),
  param("max").isInt({ min: 0, max: 200 }).withMessage("El maximo de anios debe estar entre 0 y 200"),
];

export const companyQueryValidator = [
  query("aniosTrayectoria").optional().isInt({ min: 0, max: 200 }).withMessage("Los anios de trayectoria deben estar entre 0 y 200"),
  query("minAnios").optional().isInt({ min: 0, max: 200 }).withMessage("El minimo de anios debe estar entre 0 y 200"),
  query("maxAnios").optional().isInt({ min: 0, max: 200 }).withMessage("El maximo de anios debe estar entre 0 y 200"),
  query("categoriaEmpresa").optional().trim().isLength({ min: 1, max: 80 }).withMessage("La categoria debe tener entre 1 y 80 caracteres"),
  query("alphabetical").optional().trim().toLowerCase().isIn(["az", "za"]).withMessage("alphabetical debe ser az o za"),
];