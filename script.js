// 1. Select the controls and drawer from the DOM
const menuIcon = document.querySelector(".menu-icon");
const mobileMenu = document.getElementById("mobile-menu");
const closeIcon = document.querySelector(".close-icon");

// 2. Open drawer: add visual state + update accessibility state
menuIcon.addEventListener("click", () => {
    menuIcon.setAttribute("aria-expanded", "true");
    mobileMenu.classList.add("open");
});

// 3. Close drawer: remove visual state + reset accessibility state
closeIcon.addEventListener("click", () => {
    menuIcon.setAttribute("aria-expanded", "false");
    mobileMenu.classList.remove("open");
});