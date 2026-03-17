"use strict";

import { Router } from "express";

import {
  categoryParamValidator,
  companyIdValidator,
  createCompanyValidator,
  updateCompanyValidator,
  yearsParamValidator,
  yearsRangeParamValidator,
} from "../../middlewares/company-validator.js";
import { validateJWT } from "../../middlewares/validar-jwt.js";
import { validateFields } from "../../middlewares/validar-campos.js";
import { parseFormData } from "../../middlewares/parsear-form-data.js";
import {
  createCompany,
  exportCompaniesToExcel,
  getCompanyById,
  listCompanies,
  listCompaniesAZ,
  listCompaniesByCategory,
  listCompaniesByYears,
  listCompaniesByYearsRange,
  listCompaniesZA,
  updateCompany,
} from "./company.controller.js";

const router = Router();

router.use(validateJWT);

router.get("/export/excel", exportCompaniesToExcel);
router.get("/", listCompanies);
router.get("/filtro/categoria/:categoriaEmpresa", categoryParamValidator, validateFields, listCompaniesByCategory);
router.get("/filtro/anios/:aniosTrayectoria", yearsParamValidator, validateFields, listCompaniesByYears);
router.get("/filtro/rango-anios/:min/:max", yearsRangeParamValidator, validateFields, listCompaniesByYearsRange);
router.get("/orden/az", listCompaniesAZ);
router.get("/orden/za", listCompaniesZA);
router.get("/:id", companyIdValidator, validateFields, getCompanyById);
router.post("/", parseFormData, createCompanyValidator, validateFields, createCompany);
router.patch("/:id", parseFormData, updateCompanyValidator, validateFields, updateCompany);

export default router;
