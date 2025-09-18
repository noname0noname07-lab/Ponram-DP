// Smooth scroll button
function scrollToSection(id) {
  document.getElementById(id).scrollIntoView({ behavior: "smooth" });
}

// Contact form handling
document.getElementById("contactForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const message = document.getElementById("message").value;

  if (name && email && message) {
    document.getElementById("formResponse").innerText =
      "Thank you, " + name + "! Your message has been sent.";
    this.reset();
  } else {
    document.getElementById("formResponse").innerText =
      "Please fill all fields before submitting.";
  }
});