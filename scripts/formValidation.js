// scripts/formValidation.js
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("contact-form");
  const name = document.getElementById("name");
  const email = document.getElementById("email");
  const message = document.getElementById("message");
  const errors = document.getElementById("form-errors");

  form.addEventListener("submit", (e) => {
    let messages = [];

    if (name.value.trim() === "") {
      messages.push("Name is required.");
    }

    const emailPattern = /^[^@]+@[^@]+\.[a-z]{2,}$/i;
    if (!emailPattern.test(email.value)) {
      messages.push("Please enter a valid email.");
    }

    if (message.value.trim().length < 10) {
      messages.push("Message must be at least 10 characters.");
    }

    if (messages.length > 0) {
      e.preventDefault();
      errors.innerHTML = messages.map(msg => `<p>${msg}</p>`).join("");
      errors.style.color = "#ff6b6b";
    } else {
      errors.innerHTML = "";
    }
  });
});
