const form = document.getElementById("regForm");
const msg = document.getElementById("msg");

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  msg.className = "msg";
  msg.textContent = "";

  const formData = new FormData(form);
  const body = Object.fromEntries(formData.entries());

  // front-end quick checks
  if (!body.name || !body.email) {
    msg.classList.add("error");
    msg.textContent = "Name and Email are required.";
    return;
  }
  if (body.phone && !/^\d{10}$/.test(body.phone)) {
    msg.classList.add("error");
    msg.textContent = "Phone must be 10 digits.";
    return;
  }

  try {
    const res = await fetch("/api/students", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body)
    });

    const data = await res.json();
    if (!res.ok) {
      throw new Error(data.error || "Something went wrong.");
    }

    msg.classList.add("success");
    msg.textContent = "✅ " + data.message;
    form.reset();
  } catch (err) {
    msg.classList.add("error");
    msg.textContent = "❌ " + err.message;
  }
});
