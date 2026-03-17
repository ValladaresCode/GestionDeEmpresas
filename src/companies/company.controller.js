"use strict";

import Company from "./company.model.js";
import { buildCompaniesWorkbook } from "../reports/excel-report.service.js";

const escapeRegex = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const buildFilters = (query = {}) => {
  const filters = {};

  if (query.categoriaEmpresa) {
    filters.categoriaEmpresa = new RegExp(`^${escapeRegex(query.categoriaEmpresa.trim())}$`, "i");
  }

  if (query.aniosTrayectoria) {
    filters.aniosTrayectoria = Number(query.aniosTrayectoria);
    return filters;
  }

  if (query.minAnios || query.maxAnios) {
    filters.aniosTrayectoria = {};

    if (query.minAnios) {
      filters.aniosTrayectoria.$gte = Number(query.minAnios);
    }

    if (query.maxAnios) {
      filters.aniosTrayectoria.$lte = Number(query.maxAnios);
    }
  }

  return filters;
};

const buildSort = (query = {}) => ({
  nombreEmpresa: query.alphabetical?.toLowerCase() === "za" ? -1 : 1,
});

const cleanPayload = (payload) => {
  const entries = Object.entries(payload).filter(([, value]) => value !== undefined);
  return Object.fromEntries(entries);
};

export const createCompany = async (req, res) => {
  try {
    const company = await Company.create(cleanPayload(req.body));

    return res.status(201).json({
      success: true,
      message: "Empresa registrada correctamente",
      company,
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "Ya existe una empresa registrada con ese NIT",
      });
    }

    return res.status(500).json({
      success: false,
      message: "Error al registrar la empresa",
      error: error.message,
    });
  }
};

export const listCompanies = async (req, res) => {
  try {
    const companies = await Company.find().sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      message: "Listado completo de empresas obtenido correctamente",
      total: companies.length,
      companies,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Error al obtener las empresas",
      error: error.message,
    });
  }
};

export const listCompaniesByCategory = async (req, res) => {
  try {
    const categoriaEmpresa = req.params.categoriaEmpresa.trim();
    const filters = {
      categoriaEmpresa: new RegExp(`^${escapeRegex(categoriaEmpresa)}$`, "i"),
    };
    const companies = await Company.find(filters).sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      message: "Empresas filtradas por categoria obtenidas correctamente",
      total: companies.length,
      filtro: { categoriaEmpresa },
      companies,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Error al filtrar empresas por categoria",
      error: error.message,
    });
  }
};

export const listCompaniesByYears = async (req, res) => {
  try {
    const aniosTrayectoria = Number(req.params.aniosTrayectoria);
    const companies = await Company.find({ aniosTrayectoria }).sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      message: "Empresas filtradas por anios de trayectoria obtenidas correctamente",
      total: companies.length,
      filtro: { aniosTrayectoria },
      companies,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Error al filtrar empresas por anios de trayectoria",
      error: error.message,
    });
  }
};

export const listCompaniesByYearsRange = async (req, res) => {
  try {
    const min = Number(req.params.min);
    const max = Number(req.params.max);

    if (min > max) {
      return res.status(400).json({
        success: false,
        message: "El minimo de anios no puede ser mayor que el maximo",
      });
    }

    const companies = await Company.find({
      aniosTrayectoria: {
        $gte: min,
        $lte: max,
      },
    }).sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      message: "Empresas filtradas por rango de anios obtenidas correctamente",
      total: companies.length,
      filtro: { minAnios: min, maxAnios: max },
      companies,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Error al filtrar empresas por rango de anios",
      error: error.message,
    });
  }
};

export const listCompaniesAZ = async (_req, res) => {
  try {
    const companies = await Company.find().sort({ nombreEmpresa: 1 });

    return res.status(200).json({
      success: true,
      message: "Empresas ordenadas de A-Z obtenidas correctamente",
      total: companies.length,
      orden: "az",
      companies,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Error al ordenar empresas de A-Z",
      error: error.message,
    });
  }
};

export const listCompaniesZA = async (_req, res) => {
  try {
    const companies = await Company.find().sort({ nombreEmpresa: -1 });

    return res.status(200).json({
      success: true,
      message: "Empresas ordenadas de Z-A obtenidas correctamente",
      total: companies.length,
      orden: "za",
      companies,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Error al ordenar empresas de Z-A",
      error: error.message,
    });
  }
};

export const getCompanyById = async (req, res) => {
  try {
    const company = await Company.findById(req.params.id);

    if (!company) {
      return res.status(404).json({
        success: false,
        message: "Empresa no encontrada",
      });
    }

    return res.status(200).json({
      success: true,
      company,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Error al obtener la empresa",
      error: error.message,
    });
  }
};

export const updateCompany = async (req, res) => {
  try {
    const company = await Company.findByIdAndUpdate(
      req.params.id,
      cleanPayload(req.body),
      {
        new: true,
        runValidators: true,
      },
    );

    if (!company) {
      return res.status(404).json({
        success: false,
        message: "Empresa no encontrada",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Empresa actualizada correctamente",
      company,
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "Ya existe una empresa registrada con ese NIT",
      });
    }

    return res.status(500).json({
      success: false,
      message: "Error al actualizar la empresa",
      error: error.message,
    });
  }
};

export const exportCompaniesToExcel = async (req, res) => {
  try {
    const companies = await Company.find().sort({ nombreEmpresa: 1 });
    const workbook = await buildCompaniesWorkbook(companies);
    const reportName = `${process.env.REPORT_FILE_NAME || "reporte-empresas"}.xlsx`;

    res.setHeader(
      "Content-Type",
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    );
    res.setHeader("Content-Disposition", `attachment; filename=${reportName}`);

    await workbook.xlsx.write(res);
    return res.end();
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Error al generar el reporte Excel",
      error: error.message,
    });
  }
};