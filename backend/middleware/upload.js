const path = require("path");
const multer = require("multer");

const allowed = new Set([".pdf", ".png", ".jpg", ".jpeg"]);

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, path.join(__dirname, "..", "uploads")),
  filename: (req, file, cb) => {
    const safe = file.originalname.replace(/[^a-z0-9.]+/gi, "-").toLowerCase();
    cb(null, `${Date.now()}-${safe}`);
  },
});

const fileFilter = (req, file, cb) => {
  const ext = path.extname(file.originalname).toLowerCase();
  cb(allowed.has(ext) ? null : new Error("Only pdf, png, jpg and jpeg files are allowed"), allowed.has(ext));
};

module.exports = multer({ storage, fileFilter, limits: { fileSize: 8 * 1024 * 1024 } });
