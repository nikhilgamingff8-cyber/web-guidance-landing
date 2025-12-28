// CTA button → show form + scroll
const ctaBtn = document.getElementById("ctaBtn");
const formSection = document.getElementById("formSection");
const nameInput = document.getElementById("name");

// Form elements
const form = document.getElementById("contactForm");
const formMsg = document.getElementById("formMsg");
const thankYou = document.getElementById("thankYou");

// CTA click
ctaBtn.addEventListener("click", function () {
  formSection.classList.remove("hidden");
  formSection.scrollIntoView({ behavior: "smooth" });

  setTimeout(function () {
    nameInput.focus();
  }, 300);
});

// Form submit
form.addEventListener("submit", function (e) {
  e.preventDefault(); // stop page reload

  const nameVal = document.getElementById("name").value.trim();
  const emailVal = document.getElementById("email").value.trim();
  const messageVal = document.getElementById("message").value.trim();

  // Empty field check
  if (!nameVal || !emailVal || !messageVal) {
    formMsg.textContent = "Please fill all fields.";
    formMsg.style.color = "red";
    return;
  }

  // Email validation
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(emailVal)) {
    formMsg.textContent = "Please enter a valid email address.";
    formMsg.style.color = "red";
    return;
  }

  formMsg.textContent =
  "Thanks " + nameVal + "! Submitting your request...";
formMsg.style.color = "green";

// delay UX
setTimeout(function () {
  form.classList.add("hidden");       // 👈 hide only form
  thankYou.classList.remove("hidden");
}, 1200);


});

