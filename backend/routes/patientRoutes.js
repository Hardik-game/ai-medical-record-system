const router = require("express").Router();
const patient = require("../controllers/patientController");
const { protect, authorize } = require("../middleware/auth");
const upload = require("../middleware/upload");

router.use(protect, authorize("patient"));
router.post("/upload", upload.single("report"), patient.uploadRecord);
router.get("/history", patient.history);
router.post("/predict", patient.predict);
router.get("/recovery-trend", patient.recoveryTrend);
router.post("/generate-qr", patient.generateQr);
router.post("/appointments", patient.bookAppointment);

module.exports = router;
