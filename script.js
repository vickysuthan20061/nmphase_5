document.getElementById("contactForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const form = e.target;
  const formData = new FormData(form);
  const data = Object.fromEntries(formData.entries());
  const responseMsg = document.getElementById("responseMsg");

  // Clear previous message
  responseMsg.textContent = "";
  responseMsg.className = "";

  // 🌀 Show loading spinner
  responseMsg.innerHTML = `<div class="spinner"></div> Sending...`;

  try {
    const res = await fetch("http://localhost:3000/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    const result = await res.json();

    responseMsg.classList.add("fade-in");
    if (result.success) {
      responseMsg.style.color = "green";
      responseMsg.textContent = result.message;
      form.reset();
   } else {
      responseMsg.style.color = "red";
      responseMsg.textContent = result.message;
      responseMsg.classList.add("shake");
    }
  } catch (error) {
    responseMsg.style.color = "red";
    responseMsg.textContent = "Something went wrong!";
    responseMsg.classList.add("shake");
  }
});


