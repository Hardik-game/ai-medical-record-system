const router = require("express").Router();
const auth = require("../controllers/Authcontroller");
const { protect } = require("../middleware/auth");

router.post("/register", auth.register);
router.post("/login", auth.login);
router.get("/me", protect, auth.me);
router.get("/doctors", protect, auth.doctors);
router.put("/profile", protect, auth.updateProfile);

module.exports = router;
