const API = "http://localhost:5000";

function showLogin() {
  document.getElementById("registerSection").classList.add("hidden");
  document.getElementById("loginSection").classList.remove("hidden");
}

function showSection(sectionId) {
  const sections = [
    "registerSection",
    "loginSection",
    "otpSection",
    "biometricSection",
    "dashboardSection",
    "certificateSection"
  ];

  sections.forEach(id => {
    document.getElementById(id).classList.add("hidden");
  });

  document.getElementById(sectionId).classList.remove("hidden");
}

// REGISTER
function register() {
  const name = document.getElementById("regName").value;
  const aadhaar = document.getElementById("regAadhaar").value;
  const password = document.getElementById("regPassword").value;

  fetch(`${API}/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, aadhaar, password })
  })
  .then(res => res.json())
  .then(data => alert(data.message));
}

// LOGIN
function login() {
  const aadhaar = document.getElementById("loginAadhaar").value;
  const password = document.getElementById("loginPassword").value;

  fetch(`${API}/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ aadhaar, password })
  })
  .then(res => res.json())
  .then(data => {
    alert(data.message);
    localStorage.setItem("aadhaar", aadhaar);
    showSection("otpSection");
  });
}

// OTP VERIFY
function verifyOTP() {
  const otp = document.getElementById("otpInput").value;
  const aadhaar = localStorage.getItem("aadhaar");

  fetch(`${API}/verify-otp`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ aadhaar, otp })
  })
  .then(res => res.json())
  .then(data => {
    alert(data.message);
    showSection("biometricSection");
  });
}

// BIOMETRIC VERIFY
function verifyBiometric() {
  const aadhaar = localStorage.getItem("aadhaar");

  fetch(`${API}/verify-biometric`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ aadhaar })
  })
  .then(res => res.json())
  .then(data => {
    alert(data.message);
    showSection("dashboardSection");
  });
}

// CLAIM SUBSIDY
function claimSubsidy() {
  const aadhaar = localStorage.getItem("aadhaar");

  fetch(`${API}/claim-subsidy`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ aadhaar })
  })
  .then(res => res.json())
  .then(data => alert(data.message));
}

// SHOW CERTIFICATE
function showCertificate() {
  const aadhaar = localStorage.getItem("aadhaar");
  document.getElementById("certData").innerText =
    "Farmer Aadhaar: " + aadhaar +
    "\nStatus: Verified\nAgri-ID Active";
  showSection("certificateSection");
}

// LOGOUT
function logout() {
  localStorage.removeItem("aadhaar");
  showSection("registerSection");
}