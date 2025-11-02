document.getElementById("eventForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const data = {
    name: document.getElementById("name").value,
    email: document.getElementById("email").value,
    phone: document.getElementById("phone").value,
    event: document.getElementById("event").value,
  };

  try {
    const res = await fetch("http://localhost:5000/api/form/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    if (!res.ok) throw new Error("Network response was not ok");

    const result = await res.json();
    document.getElementById("responseMsg").innerText = result.message;
    document.getElementById("responseMsg").style.color = "green";
    document.getElementById("eventForm").reset();

  } catch (err) {
    console.error("Error:", err);
    document.getElementById("responseMsg").innerText = "❌ Something went wrong!";
    document.getElementById("responseMsg").style.color = "red";
  }
});
