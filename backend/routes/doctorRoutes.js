const router = require("express").Router();
const doctor = require("../controllers/doctorController");
const { protect, authorize } = require("../middleware/auth");

router.use(protect, authorize("doctor"));
router.post("/scan-qr", doctor.scanQr);
router.get("/patient/:id", doctor.patientDetails);
router.post("/add-prescription", doctor.addPrescription);
router.get("/appointments", doctor.appointments);

module.exports = router;
