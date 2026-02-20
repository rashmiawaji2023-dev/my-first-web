const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");
const { v4: uuidv4 } = require("uuid");

const app = express();
app.use(cors());
app.use(bodyParser.json());

const PORT = 5000;

// Temporary database (for demo)
let farmers = [];

/* =========================
   REGISTER
========================= */
app.post("/register", (req, res) => {
  const { name, aadhaar, password } = req.body;

  if (!name || !aadhaar || !password) {
    return res.json({ message: "All fields required!" });
  }

  if (aadhaar.length !== 12) {
    return res.json({ message: "Aadhaar must be 12 digits!" });
  }

  const exists = farmers.find(f => f.aadhaar === aadhaar);
  if (exists) {
    return res.json({ message: "Farmer already registered!" });
  }

  const farmer = {
    id: uuidv4(),
    name,
    aadhaar,
    password,
    otp: null,
    otpVerified: false,
    biometricVerified: false,
    subsidyClaimed: false
  };

  farmers.push(farmer);

  res.json({ message: "Registration Successful!" });
});

/* =========================
   LOGIN
========================= */
app.post("/login", (req, res) => {
  const { aadhaar, password } = req.body;

  const farmer = farmers.find(
    f => f.aadhaar === aadhaar && f.password === password
  );

  if (!farmer) {
    return res.json({ message: "Invalid Credentials!" });
  }

  // Generate OTP
  const otp = Math.floor(100000 + Math.random() * 900000);
  farmer.otp = otp;

  console.log("Generated OTP:", otp); // See in terminal

  res.json({ message: "OTP Sent Successfully!" });
});

/* =========================
   OTP VERIFY
========================= */
app.post("/verify-otp", (req, res) => {
  const { aadhaar, otp } = req.body;

  const farmer = farmers.find(f => f.aadhaar === aadhaar);

  if (!farmer || farmer.otp != otp) {
    return res.json({ message: "Invalid OTP!" });
  }

  farmer.otpVerified = true;

  res.json({ message: "OTP Verified Successfully!" });
});

/* =========================
   BIOMETRIC VERIFY (Simulation)
========================= */
app.post("/verify-biometric", (req, res) => {
  const { aadhaar } = req.body;

  const farmer = farmers.find(f => f.aadhaar === aadhaar);

  if (!farmer || !farmer.otpVerified) {
    return res.json({ message: "OTP Verification Required!" });
  }

  farmer.biometricVerified = true;

  res.json({ message: "Biometric Verified Successfully!" });
});

/* =========================
   CLAIM SUBSIDY
========================= */
app.post("/claim-subsidy", (req, res) => {
  const { aadhaar } = req.body;

  const farmer = farmers.find(f => f.aadhaar === aadhaar);

  if (!farmer || !farmer.biometricVerified) {
    return res.json({ message: "Complete Authentication First!" });
  }

  if (farmer.subsidyClaimed) {
    return res.json({ message: "Subsidy Already Claimed!" });
  }

  farmer.subsidyClaimed = true;

  res.json({ message: "Subsidy Claimed Successfully!" });
});

/* =========================
   START SERVER
========================= */
app.listen(PORT, () => {
  console.log(`Agri-ID Backend Running on http://localhost:${PORT}`);
});