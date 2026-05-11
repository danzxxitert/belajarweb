// script.js

// MENU MOBILE
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

// BUTTON CONTACT
const contactBtn = document.getElementById("contactBtn");

contactBtn.addEventListener("click", () => {
  alert("Terima kasih sudah menghubungi saya!");
});

// SCROLL EFFECT NAVBAR
window.addEventListener("scroll", () => {
  const nav = document.querySelector("nav");

  if(window.scrollY > 50){
    nav.style.boxShadow = "0 4px 10px rgba(0,0,0,0.4)";
  } else {
    nav.style.boxShadow = "none";
  }
});