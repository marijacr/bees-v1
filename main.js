// --- Project 1: Hamburger Menu ---
const menu = document.querySelector("#mobile-menu");
const menuLinks = document.querySelector(".navbar__list");

menu.addEventListener("click", function () {
  menu.classList.toggle("is-active");
  menuLinks.classList.toggle("active");
});

// --- Project 1: Random number discount code generator ---
const button = document.getElementById("button");
const overlay = document.getElementById("popup-overlay");
const popupText = document.getElementById("popup-text");
const discount = document.getElementById("discount-code");

button.addEventListener("click", () => {
  const randomNumber = Math.floor(Math.random() * 6) + 15; //--- Generira se broj izmedu 15 i 20 ---
  popupText.style.display = "block";
  discount.textContent = `${randomNumber}%`;
  discount.style.display = "block";
  button.style.display = "none";
});

//--- Klik izvan pop-upa skriva sami pop-up ---
overlay.addEventListener("click", (e) => {
  if (e.target === overlay) {
    overlay.style.display = "none";
  }
});
