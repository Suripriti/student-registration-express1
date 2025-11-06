const API_URL = "http://localhost:5000";

// Add Student
document.getElementById("regForm").addEventListener("submit", async function (e) {
  e.preventDefault();

  const student = {
    name: document.getElementById("name").value,
    email: document.getElementById("email").value,
    phone: document.getElementById("phone").value,
    dob: document.getElementById("dob").value,
    gender: document.getElementById("gender").value,
    course: document.getElementById("course").value,
    address: document.getElementById("address").value,
  };

  await fetch(`${API_URL}/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(student),
  });

  alert("✅ Student Registered Successfully!");
  document.getElementById("regForm").reset();
});
