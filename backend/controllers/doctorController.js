const jwt = require("jsonwebtoken");
const User = require("../models/User");
const MedicalRecord = require("../models/MedicalRecord");
const QRAccess = require("../models/QRAccess");
const Prescription = require("../models/Prescription");
const Appointment = require("../models/Appointment");
const asyncHandler = require("../utils/asyncHandler");

exports.scanQr = asyncHandler(async (req, res) => {
  const payload = typeof req.body.payload === "string" ? JSON.parse(req.body.payload) : req.body.payload;
  const token = payload?.token || req.body.token;
  if (!token) return res.status(400).json({ message: "QR token required" });

  const decoded = jwt.verify(token, process.env.JWT_SECRET);
  const access = await QRAccess.findOne({ token, active: true, patientId: decoded.patientId });
  if (!access || access.expiresAt <= new Date()) return res.status(403).json({ message: "QR access expired or revoked" });

  access.accessedBy = req.user._id;
  await access.save();

  res.json({ patientId: decoded.patientId, expiresAt: access.expiresAt });
});

exports.patientDetails = asyncHandler(async (req, res) => {
  const activeAccess = await QRAccess.findOne({
    patientId: req.params.id,
    accessedBy: req.user._id,
    active: true,
    expiresAt: { $gt: new Date() },
  });
  if (!activeAccess) return res.status(403).json({ message: "Temporary access is not active" });

  const [patient, records, prescriptions] = await Promise.all([
    User.findById(req.params.id).select("-password"),
    MedicalRecord.find({ patientId: req.params.id }).sort({ createdAt: -1 }),
    Prescription.find({ patientId: req.params.id }).sort({ createdAt: -1 }),
  ]);

  res.json({ patient, records, prescriptions, accessExpiresAt: activeAccess.expiresAt });
});

exports.addPrescription = asyncHandler(async (req, res) => {
  const access = await QRAccess.findOne({
    patientId: req.body.patientId,
    accessedBy: req.user._id,
    active: true,
    expiresAt: { $gt: new Date() },
  });
  if (!access) return res.status(403).json({ message: "Scan a valid QR before prescribing" });

  const prescription = await Prescription.create({
    doctorId: req.user._id,
    patientId: req.body.patientId,
    medicines: req.body.medicines || [],
    notes: req.body.notes,
    recommendations: req.body.recommendations,
  });

  res.status(201).json({ prescription });
});

exports.appointments = asyncHandler(async (req, res) => {
  const appointments = await Appointment.find({ doctorId: req.user._id }).populate("patientId", "name email age gender").sort({ scheduledAt: 1 });
  res.json({ appointments });
});
