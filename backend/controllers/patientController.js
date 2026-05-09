const axios = require("axios");
const jwt = require("jsonwebtoken");
const QRCode = require("qrcode");
const MedicalRecord = require("../models/MedicalRecord");
const QRAccess = require("../models/QRAccess");
const Appointment = require("../models/Appointment");
const asyncHandler = require("../utils/asyncHandler");
const calculateHealthScore = require("../utils/healthScore");
const { sendQrEmail } = require("../utils/mail");

const mlBase = () => process.env.ML_API_URL || "http://localhost:5001";

exports.uploadRecord = asyncHandler(async (req, res) => {
  if (!req.file) return res.status(400).json({ message: "Report file is required" });
  const symptoms = req.body.symptoms ? JSON.parse(req.body.symptoms) : [];

  const record = await MedicalRecord.create({
    patientId: req.user._id,
    fileUrl: `/uploads/${req.file.filename}`,
    originalName: req.file.originalname,
    fileType: req.file.mimetype,
    diagnosis: req.body.diagnosis,
    symptoms,
    extractedText: req.body.extractedText,
  });

  res.status(201).json({ record });
});

exports.history = asyncHandler(async (req, res) => {
  const records = await MedicalRecord.find({ patientId: req.user._id }).sort({ createdAt: -1 });
  res.json({ records });
});

exports.predict = asyncHandler(async (req, res) => {
  const symptoms = req.body.symptoms || [];
  if (!Array.isArray(symptoms) || symptoms.length === 0) return res.status(400).json({ message: "Symptoms are required" });

  const [{ data: prediction }, { data: similarity }] = await Promise.all([
    axios.post(`${mlBase()}/predict`, { symptoms }),
    axios.post(`${mlBase()}/similarity`, { symptoms, history: req.body.history || [] }),
  ]);

  const previousRecords = await MedicalRecord.find({ patientId: req.user._id });
  const healthScore = calculateHealthScore({
    symptoms,
    disease: prediction.predicted_disease,
    previousRecords,
  });

  const record = await MedicalRecord.create({
    patientId: req.user._id,
    symptoms,
    diagnosis: prediction.predicted_disease,
    prediction: { ...prediction, ...similarity },
    healthScore,
  });

  res.status(201).json({ prediction: record.prediction, healthScore, record });
});

exports.recoveryTrend = asyncHandler(async (req, res) => {
  const records = await MedicalRecord.find({ patientId: req.user._id }).sort({ createdAt: 1 });
  const diseaseFrequency = records.reduce((acc, record) => {
    const name = record.diagnosis || record.prediction?.predicted_disease || "Unknown";
    acc[name] = (acc[name] || 0) + 1;
    return acc;
  }, {});

  res.json({
    trend: records.map((record, index) => ({
      visit: index + 1,
      date: record.createdAt,
      healthScore: record.healthScore || calculateHealthScore({ symptoms: record.symptoms, disease: record.diagnosis }),
      disease: record.diagnosis || record.prediction?.predicted_disease || "Unknown",
    })),
    diseaseFrequency,
  });
});

exports.generateQr = asyncHandler(async (req, res) => {
  const durationMinutes = Number(req.body.durationMinutes || 15);
  if (![15, 30, 60].includes(durationMinutes)) return res.status(400).json({ message: "Invalid QR duration" });

  const expiresAt = new Date(Date.now() + durationMinutes * 60 * 1000);
  const token = jwt.sign({ patientId: req.user._id, type: "qr" }, process.env.JWT_SECRET, { expiresIn: `${durationMinutes}m` });
  await QRAccess.create({ patientId: req.user._id, token, expiresAt });

  const qrPayload = JSON.stringify({ patientId: String(req.user._id), token, expiresAt: expiresAt.toISOString() });
  const qrDataUrl = await QRCode.toDataURL(qrPayload);
  await sendQrEmail({ to: req.user.email, qrDataUrl, expiresAt: expiresAt.toISOString() });

  res.status(201).json({ qrDataUrl, token, expiresAt });
});

exports.bookAppointment = asyncHandler(async (req, res) => {
  const appointment = await Appointment.create({
    patientId: req.user._id,
    doctorId: req.body.doctorId,
    scheduledAt: req.body.scheduledAt,
    reason: req.body.reason,
  });
  res.status(201).json({ appointment });
});
