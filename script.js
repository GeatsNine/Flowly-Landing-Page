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

const monthlyBtn = document.getElementById("monthly-btn");
const yearlyBtn = document.getElementById("yearly-btn");

const planPrice = document.querySelectorAll(".plan-price");
const planLabel = document.querySelectorAll(".plan-label");

const yearlyPlanPrice = ["$190", "$390", "$790"];
const monthlyPlanPrice = ["$19", "$39", "$79"];

monthlyBtn.addEventListener("click", () => {
    monthlyBtn.classList.add("active");
    yearlyBtn.classList.remove("active")

    planLabel.forEach((cur) => {
        cur.textContent = "month"
    })

    planPrice.forEach((cur, idx) => {
        cur.textContent = monthlyPlanPrice[idx];
    });
})

yearlyBtn.addEventListener("click", () => {
    yearlyBtn.classList.add("active");
    monthlyBtn.classList.remove("active")

    planLabel.forEach((cur) => {
        cur.textContent = "year"
    })

    planPrice.forEach((cur, idx) => {
        cur.textContent = yearlyPlanPrice[idx];
    });
})