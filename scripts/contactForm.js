// contactForm.js
const contactForm = document.getElementById("contact-form");

contactForm.addEventListener("submit", function (e) {
  e.preventDefault();

  const formData = new FormData(contactForm);

  fetch(contactForm.action, {
    method: "POST",
    body: formData,
    headers: {
      Accept: "application/json"
    }
  })
  .then(response => {
    if (response.ok) {
      alert("Message sent! Thank you for reaching out.");
      contactForm.reset();
    } else {
      alert("Oops! Something went wrong.");
    }
  })
  .catch(error => {
    console.error("Form error:", error);
    alert("Unable to send. Try again later.");
  });
});
