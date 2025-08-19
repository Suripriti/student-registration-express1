const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

// Ensure data directory/file exist
const dataDir = path.join(__dirname, "data");
const dataFile = path.join(dataDir, "students.json");

if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir, { recursive: true });
if (!fs.existsSync(dataFile)) fs.writeFileSync(dataFile, "[]", "utf-8");

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));

// helpers
function readStudents() {
  try {
    const raw = fs.readFileSync(dataFile, "utf-8") || "[]";
    const arr = JSON.parse(raw);
    return Array.isArray(arr) ? arr : [];
  } catch (e) {
    return [];
  }
}
function writeStudents(arr) {
  fs.writeFileSync(dataFile, JSON.stringify(arr, null, 2), "utf-8");
}

// routes
app.get("/api/students", (req, res) => {
  return res.json(readStudents());
});

app.post("/api/students", (req, res) => {
  const { name, email, phone, dob, gender, course, address } = req.body;

  // basic validation
  if (!name || !email) {
    return res.status(400).json({ error: "Name and Email are required." });
  }
  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  if (!emailOk) {
    return res.status(400).json({ error: "Invalid email format." });
  }
  if (phone && !/^\d{10}$/.test(phone)) {
    return res.status(400).json({ error: "Phone must be 10 digits (numbers only)." });
  }

  const students = readStudents();
  // avoid duplicate email
  if (students.some(s => s.email.toLowerCase() === String(email).toLowerCase())) {
    return res.status(409).json({ error: "A student with this email already exists." });
  }

  const student = {
    id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
    name,
    email,
    phone: phone || "",
    dob: dob || "",
    gender: gender || "",
    course: course || "",
    address: address || "",
    createdAt: new Date().toISOString()
  };

  students.push(student);
  writeStudents(students);

  return res.status(201).json({ message: "Student registered successfully.", student });
});

app.delete("/api/students/:id", (req, res) => {
  const { id } = req.params;
  const students = readStudents();
  const idx = students.findIndex(s => s.id === id);
  if (idx === -1) return res.status(404).json({ error: "Student not found." });
  const removed = students.splice(idx, 1)[0];
  writeStudents(students);
  return res.json({ message: "Deleted", removed });
});

app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
