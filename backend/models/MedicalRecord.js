const mongoose = require("mongoose");

const medicalRecordSchema = new mongoose.Schema(
  {
    patientId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
    fileUrl: String,
    originalName: String,
    fileType: String,
    diagnosis: String,
    symptoms: [{ type: String }],
    extractedText: String,
    prediction: {
      predicted_disease: String,
      confidence: Number,
      precautions: [String],
      similar_cases: [
        {
          disease: String,
          similarity: Number,
          symptoms: [String],
        },
      ],
    },
    healthScore: Number,
    uploadedAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

module.exports = mongoose.model("MedicalRecord", medicalRecordSchema);
