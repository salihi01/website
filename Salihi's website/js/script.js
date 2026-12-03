// script.js - SneakerVerse

/* ============ DARK MODE TOGGLE ============ */
function toggleDarkMode() {
  document.body.classList.toggle("dark-mode");
  var btn = document.getElementById("dark-toggle");
  if (document.body.classList.contains("dark-mode")) {
    btn.textContent = "Light Mode";
  } else {
    btn.textContent = "Dark Mode";
  }
}

/* ============ FEATURED SNEAKER SLIDESHOW ============ */
var slides = [
  { img: "https://via.placeholder.com/500x350/1a1a1a/ff0000?text=Air+Jordan+1", caption: "Air Jordan 1 - The Original Icon" },
  { img: "https://via.placeholder.com/500x350/1a1a1a/ff0000?text=Air+Force+1", caption: "Nike Air Force 1 - A Streetwear Staple" },
  { img: "https://via.placeholder.com/500x350/1a1a1a/ff0000?text=Yeezy+350", caption: "Yeezy Boost 350 - Culture Changing Design" },
  { img: "https://via.placeholder.com/500x350/1a1a1a/ff0000?text=New+Balance+550", caption: "New Balance 550 - The Retro Revival" }
];

var currentSlide = 0;

function showSlide(index) {
  var slideImg = document.getElementById("slide-img");
  var slideCaption = document.getElementById("slide-caption");
  if (!slideImg) return;
  slideImg.src = slides[index].img;
  slideCaption.textContent = slides[index].caption;
}

function nextSlide() {
  currentSlide = (currentSlide + 1) % slides.length;
  showSlide(currentSlide);
}

function prevSlide() {
  currentSlide = (currentSlide - 1 + slides.length) % slides.length;
  showSlide(currentSlide);
}

/* ============ NEWSLETTER FORM ============ */
function subscribeForm(event) {
  event.preventDefault();
  var name = document.getElementById("sub-name").value;
  var email = document.getElementById("sub-email").value;
  document.getElementById("sub-msg").textContent =
    "Thank you " + name + "! You are now subscribed with " + email + ".";
}

/* ============ CONTACT FORM VALIDATION ============ */
function validateForm(event) {
  event.preventDefault();

  var name = document.getElementById("cname").value.trim();
  var email = document.getElementById("cemail").value.trim();
  var phone = document.getElementById("cphone").value.trim();
  var message = document.getElementById("cmessage").value.trim();

  var errorBox = document.getElementById("form-error");
  var successBox = document.getElementById("form-success");

  errorBox.textContent = "";
  successBox.textContent = "";

  // Check required fields
  if (name === "" || email === "" || phone === "" || message === "") {
    errorBox.textContent = "Please fill in all required fields.";
    return false;
  }

  // Validate email format
  var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email)) {
    errorBox.textContent = "Please enter a valid email address.";
    return false;
  }

  // Success
  successBox.textContent = "Thank you " + name + "! Your message has been sent successfully.";
  document.getElementById("contactForm").reset();
  return false;
}

/* Init slideshow on page load if it exists */
window.onload = function () {
  if (document.getElementById("slide-img")) {
    showSlide(currentSlide);
  }
};
