const form = document.getElementById("contactForm");
const submitBtn = document.getElementById("submitBtn");
const responseMessage = document.getElementById("responseMessage");

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const data = {
    name: document.getElementById("name").value.trim(),
    email: document.getElementById("email").value.trim(),
    message: document.getElementById("message").value.trim()
  };

  responseMessage.innerText = "";
  submitBtn.innerText = "Submitting...";
  submitBtn.disabled = true;

  try {
    const response = await fetch("http://localhost:5000/api/contact", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(data)
    });

    const result = await response.json();

    responseMessage.innerText = result.message;
    responseMessage.style.color = response.ok ? "#16a34a" : "#dc2626";

    if (response.ok) {
      form.reset();
    }
  } catch (error) {
    responseMessage.innerText = "Something went wrong. Please try again.";
    responseMessage.style.color = "#dc2626";
  }

  submitBtn.innerText = "Submit Message";
  submitBtn.disabled = false;
});