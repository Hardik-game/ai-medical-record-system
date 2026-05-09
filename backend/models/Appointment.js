const mongoose = require("mongoose");

const appointmentSchema = new mongoose.Schema(
  {
    patientId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    doctorId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    scheduledAt: { type: Date, required: true },
    reason: String,
    status: { type: String, enum: ["requested", "confirmed", "completed", "cancelled"], default: "requested" },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Appointment", appointmentSchema);
