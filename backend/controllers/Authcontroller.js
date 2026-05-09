const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");
const asyncHandler = require("../utils/asyncHandler");

const signToken = (user) =>
  jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN || "7d" });

exports.register = asyncHandler(async (req, res) => {
  const { name, email, password, role = "patient", age, gender, specialization, phone } = req.body;
  if (!name || !email || !password) return res.status(400).json({ message: "Name, email and password are required" });

  const exists = await User.findOne({ email });
  if (exists) return res.status(409).json({ message: "Email already registered" });

  const user = await User.create({
    name,
    email,
    password: await bcrypt.hash(password, 12),
    role,
    age,
    gender,
    specialization,
    phone,
  });

  res.status(201).json({ token: signToken(user), user: { id: user._id, name, email, role } });
});

exports.login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email }).select("+password");
  if (!user || !(await bcrypt.compare(password, user.password))) {
    return res.status(401).json({ message: "Invalid email or password" });
  }

  res.json({ token: signToken(user), user: { id: user._id, name: user.name, email: user.email, role: user.role } });
});

exports.me = asyncHandler(async (req, res) => res.json({ user: req.user }));

exports.updateProfile = asyncHandler(async (req, res) => {
  const allowed = ["name", "age", "gender", "phone", "specialization"];
  allowed.forEach((key) => {
    if (req.body[key] !== undefined) req.user[key] = req.body[key];
  });
  await req.user.save();
  res.json({ user: req.user });
});

exports.doctors = asyncHandler(async (req, res) => {
  const doctors = await User.find({ role: "doctor" })
    .select("name email specialization phone")
    .sort({ name: 1 });
  res.json({ doctors });
});
