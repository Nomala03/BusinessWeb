// HAMBURGER MENU

const menuIcon = document.getElementById("menu-icon");
const sideMenu = document.getElementById("side-menu");

menuIcon.addEventListener("click", () => {
  sideMenu.classList.toggle("open");
});


// SHOP NOW POPUP

const shopButtons = document.querySelectorAll(".shop-now");

shopButtons.forEach(button => {
  button.addEventListener("click", () => {
    alert("You have successfully purchased an item");
  });
});


// SUBSCRIBE BUTTON

const subscribeBtn = document.getElementById("subscribe-button");

subscribeBtn.addEventListener("click", () => {
  alert("You have successfully subscribed with us");
});


// CONTACT FORM

const contactForm = document.getElementById("contact-form");

contactForm.addEventListener("submit", (e) => {
  e.preventDefault();
  alert("Message sent successfully!");
});


// SMOOTH SCROLLING

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function(e) {
    e.preventDefault();

    document.querySelector(this.getAttribute("href")).scrollIntoView({
      behavior: "smooth"
    });
  });
});