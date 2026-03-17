"use strict";

import mongoose, { Schema } from "mongoose";

const companySchema = new Schema(
  {
    nombreEmpresa: {
      type: String,
      required: true,
      trim: true,
      maxlength: 120,
    },
    nombreComercial: {
      type: String,
      trim: true,
      maxlength: 120,
      default: "",
    },
    nit: {
      type: String,
      required: true,
      trim: true,
      uppercase: true,
      unique: true,
      maxlength: 30,
    },
    categoriaEmpresa: {
      type: String,
      required: true,
      trim: true,
      maxlength: 80,
    },
    nivelImpacto: {
      type: String,
      required: true,
      enum: ["bajo", "medio", "alto"],
      lowercase: true,
      trim: true,
    },
    aniosTrayectoria: {
      type: Number,
      required: true,
      min: 0,
      max: 200,
    },
    sector: {
      type: String,
      required: true,
      trim: true,
      maxlength: 100,
    },
    correo: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
      maxlength: 120,
    },
    telefono: {
      type: String,
      required: true,
      trim: true,
      maxlength: 30,
    },
    nombreContacto: {
      type: String,
      required: true,
      trim: true,
      maxlength: 120,
    },
    direccion: {
      type: String,
      required: true,
      trim: true,
      maxlength: 180,
    },
  },
  {
    versionKey: false,
    timestamps: true,
  },
);

companySchema.index({ nombreEmpresa: "text", nombreComercial: "text", categoriaEmpresa: "text", sector: "text" });

export default mongoose.model("Company", companySchema);