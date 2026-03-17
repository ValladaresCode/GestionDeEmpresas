"use strict";

import ExcelJS from "exceljs";

const columns = [
  { header: "Empresa", key: "nombreEmpresa", width: 28 },
  { header: "Nombre comercial", key: "nombreComercial", width: 24 },
  { header: "NIT / ID Tributario", key: "nit", width: 22 },
  { header: "Categoria", key: "categoriaEmpresa", width: 18 },
  { header: "Nivel de impacto", key: "nivelImpacto", width: 18 },
  { header: "Anios de trayectoria", key: "aniosTrayectoria", width: 18 },
  { header: "Sector", key: "sector", width: 22 },
  { header: "Correo", key: "correo", width: 28 },
  { header: "Telefono", key: "telefono", width: 18 },
  { header: "Contacto", key: "nombreContacto", width: 22 },
  { header: "Direccion", key: "direccion", width: 28 },
  { header: "Fecha de registro", key: "createdAt", width: 24 },
];

export const buildCompaniesWorkbook = async (companies) => {
  const workbook = new ExcelJS.Workbook();
  const worksheet = workbook.addWorksheet("Empresas Registradas");

  workbook.creator = "GitHub Copilot";
  workbook.created = new Date();

  worksheet.columns = columns;
  worksheet.views = [{ state: "frozen", ySplit: 1 }];

  worksheet.getRow(1).font = { bold: true, color: { argb: "FFFFFFFF" } };
  worksheet.getRow(1).fill = {
    type: "pattern",
    pattern: "solid",
    fgColor: { argb: "FF16A34A" },
  };

  companies.forEach((company) => {
    worksheet.addRow({
      nombreEmpresa: company.nombreEmpresa,
      nombreComercial: company.nombreComercial,
      nit: company.nit,
      categoriaEmpresa: company.categoriaEmpresa,
      nivelImpacto: company.nivelImpacto,
      aniosTrayectoria: company.aniosTrayectoria,
      sector: company.sector,
      correo: company.correo,
      telefono: company.telefono,
      nombreContacto: company.nombreContacto,
      direccion: company.direccion,
      createdAt: company.createdAt ? new Date(company.createdAt).toLocaleString("es-GT") : "N/A",
    });
  });

  worksheet.eachRow((row, rowNumber) => {
    row.alignment = { vertical: "middle", horizontal: "left", wrapText: true };

    if (rowNumber > 1) {
      row.eachCell((cell) => {
        cell.border = {
          top: { style: "thin", color: { argb: "FFD1D5DB" } },
          left: { style: "thin", color: { argb: "FFD1D5DB" } },
          bottom: { style: "thin", color: { argb: "FFD1D5DB" } },
          right: { style: "thin", color: { argb: "FFD1D5DB" } },
        };
      });
    }
  });

  return workbook;
};