import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// ✅ Serve Frontend Files
app.use(express.static("public"));

// ✅ Connect to MongoDB
mongoose.connect("mongodb+srv://suripriti5_db_user:eshh7USI68VObRKM@cluster0.ner7h1l.mongodb.net/studentDB?retryWrites=true&w=majority&appName=Cluster0", {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log("✅ MongoDB Connected"))
.catch((err) => console.log("❌ Connection Error:", err));

// ✅ Student Schema & Model (MOVE THIS ABOVE ROUTES)
const studentSchema = new mongoose.Schema(
  {
    name: String,
    email: String,
    phone: String,
    dob: String,
    gender: String,
    course: String,
    address: String,
  },
  { timestamps: true }
);

const Student = mongoose.model("Student", studentSchema);

// ✅ API Routes
app.get("/api/students", async (req, res) => {
  const students = await Student.find().sort({ createdAt: -1 });
  res.json(students);
});

app.post("/register", async (req, res) => {
  try {
    const student = new Student(req.body);
    await student.save();
    res.status(201).json({ message: "✅ Student registered successfully!" });
  } catch (error) {
    res.status(500).json({ error: "❌ Registration failed" });
  }
});

app.delete("/api/students/:id", async (req, res) => {
  try {
    await Student.findByIdAndDelete(req.params.id);
    res.json({ message: "✅ Student deleted" });
  } catch {
    res.status(500).json({ error: "❌ Delete failed" });
  }
});

// ✅ Start Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 http://localhost:${PORT}`));
