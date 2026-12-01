// Mobile menu toggle
const toggle = document.querySelector(".nav-toggle");
const nav = document.querySelector("nav");
if (toggle && nav) {
  toggle.addEventListener("click", function () {
    nav.classList.toggle("open");
  });
}

// Reservation form demo
const form = document.getElementById("reserveForm");
const message = document.getElementById("msg");
if (form && message) {
  form.addEventListener("submit", function (event) {
    event.preventDefault();
    message.textContent =
      "Thank you! Your demo reservation request has been received.";
    form.reset();
  });
}
