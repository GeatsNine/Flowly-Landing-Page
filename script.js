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

// Pricing toggle features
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

// Signup modal and Close modal feature
const getStartedBtn = document.getElementById("get-started-btn");
const closeModal = document.querySelector(".close-modal");
const signupModal = document.querySelector(".signup-modal");
const successModal = document.querySelector(".success-modal");
const closeSuccessModal = document.querySelector(".close-success-modal");

getStartedBtn.addEventListener("click", () => {
    signupModal.showModal();
});

closeModal.addEventListener("click", () => {
    signupModal.close();
});

closeSuccessModal.addEventListener("click", () => {
    successModal.close();
});

const form = document.querySelector("form");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const nameError = document.getElementById("nameError");
const emailError = document.getElementById("emailError");

form.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = nameInput.value;
    const email = emailInput.value;

    const validInputName = checkNameInput(name);
    const validInputEmail = checkEmailInput(email);

    if (validInputName && validInputEmail) {
        form.reset();
        signupModal.close();
        successModal.showModal();
    }
});

function checkNameInput(name) {
    if (name.trim().length === 0) {
        nameError.textContent = "Please enter your name without leaving blank.";
        nameInput.classList.add("errorInput");
        return false;
    } else {
        nameInput.classList.remove("errorInput");
        nameError.textContent = "";
        return true;
    }
}

function checkEmailInput(email) {
    if (email.trim().length === 0 || !email.includes("@")) {
        emailError.textContent = "Please enter your email correctly.";
        emailInput.classList.add("errorInput");
        return false;
    } else {
        emailInput.classList.remove("errorInput");
        emailError.textContent = "";
        return true;
    }
}

// Flowly Dashboard Part 1
const clients = [
    {
        name: "Alex Hormozi",
        email: "alexhormozi@yahoo.com",
        status: "active",
        nextAppointment: "5pm"
    },
    {
        name: "Jackson Yew",
        email: "jacksonyew@gmail.com",
        status: "completed",
        nextAppointment: "10am"
    },
    {
        name: "Reeve Yew",
        email: "reeveyew@gmail.com",
        status: "inactive",
        nextAppointment: "none"
    },
    {
        name: "Cody Hong",
        email: "codyhong@gmail.com",
        status: "lead",
        nextAppointment: "11pm"
    },
]

const dashboardInfo = document.getElementById("dashboard-info");

clients.forEach((client) => {
    const row = document.createElement("tr");

    const dataName = document.createElement("td");
    dataName.textContent = client.name;

    const dataEmail = document.createElement("td");
    dataEmail.textContent = client.email;
    
    const statusBadge = document.createElement("span");
    statusBadge.textContent = client.status;

    statusBadge.classList.add("status-badge");

    if (client.status === "active") {
        statusBadge.classList.add("status-active");
    } else if (client.status === "inactive") {
        statusBadge.classList.add("status-inactive");
    } else if (client.status === "lead") {
        statusBadge.classList.add("status-lead");
    }

    const dataStatus = document.createElement("td");
    dataStatus.appendChild(statusBadge);

    const dataAppointment = document.createElement("td");
    dataAppointment.textContent = client.nextAppointment;

    row.append(dataName, dataEmail, dataStatus, dataAppointment);

    dashboardInfo.appendChild(row);
});