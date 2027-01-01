// Flowly Dashboard Part 1
const defaultClients = [
    {
        id: crypto.randomUUID(),
        name: "Alex Hormozi",
        email: "alexhormozi@yahoo.com",
        status: "active",
        nextAppointment: "2020-01-05T17:00"
    },
    {
        id: crypto.randomUUID(),
        name: "Jackson Yew",
        email: "jacksonyew@gmail.com",
        status: "completed",
        nextAppointment: "2025-01-05T17:00"
    },
    {
        id: crypto.randomUUID(),
        name: "Reeve Yew",
        email: "reeveyew@gmail.com",
        status: "inactive",
        nextAppointment: ""
    },
    {
        id: crypto.randomUUID(),
        name: "Cody Hong",
        email: "codyhong@gmail.com",
        status: "lead",
        nextAppointment: "2026-01-05T17:00"
    },
]

const clients = loadClients();

const dashboardInfo = document.getElementById("dashboard-info");

const openClientModalBtn = document.getElementById("open-client-modal-btn");
const closeClientModalIcon = document.querySelector(".close-client-modal");

const clientModal = document.querySelector(".client-modal");
const cancelBtn = clientModal.querySelector("#cancel-btn");

const form = clientModal.querySelector("form");

const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const statusSelect = document.getElementById("status");
const dateTimeInput = document.getElementById("date-time");

const nameError = document.getElementById("nameError");
const emailError = document.getElementById("emailError");

const successClientModal = document.querySelector(".success-client-modal");
const closeSuccessClientModal = document.querySelector(".close-success-client-modal");

const deleteClientModal = document.querySelector(".delete-client-modal");
const cancelDeleteBtn = document.getElementById("cancel-delete-btn");
const deleteClientBtn = document.getElementById("delete-client-btn");
const deleteClientName = document.querySelector(".delete-client-name");

const clientModalTitle = document.querySelector(".client-modal-title");
const clientModalDescription = document.querySelector(".client-modal-description");
const clientSubmitBtn = document.getElementById("client-submit-btn");

const successClientTitle = document.querySelector(".success-client-title");
const successClientDescription = document.querySelector(".success-client-description");

const clientSearch = document.getElementById("client-search");
const clientStatusFilter = document.getElementById("client-status-filter");
const resetFiltersBtn = document.getElementById("reset-filters-btn");

const clientCountText = document.getElementById("client-count");

const totalClientsText = document.getElementById("total-clients");
const activeClientsText = document.getElementById("active-clients");
const leadClientsText = document.getElementById("lead-clients");
const completedClientsText = document.getElementById("completed-clients");

const importClientsBtn = document.getElementById("import-clients-btn");

let deleteClientId = null;
let modalMode = "add";
let editClientId = null;

openClientModalBtn.addEventListener("click", () => {
    modalMode = "add";
    editClientId = null;
    form.reset();
    updateModalContent();
    clientModal.showModal();
});

closeClientModalIcon.addEventListener("click", () => {
    clientModal.close();
});

cancelBtn.addEventListener("click", () => {
    clientModal.close();
});

clientModal.addEventListener("close", () => {
    resetClientModal();
});

form.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const status = statusSelect.value;
    const dateTime = dateTimeInput.value;

    const validInputName = checkNameInput(name);
    const validInputEmail = checkEmailInput(email);

    if (validInputName && validInputEmail) {
        if (modalMode === "add") {
            const newClient = {
                id: crypto.randomUUID(),
                name,
                email,
                status,
                nextAppointment: dateTime
            }
            clients.push(newClient);
        } else if (modalMode === "edit") {
            const idx = clients.findIndex((client) => client.id === editClientId);

            if (idx === -1) {
                return;
            }

            clients[idx].name = name;
            clients[idx].email = email;
            clients[idx].status = status;
            clients[idx].nextAppointment = dateTime;
        }

        const completedMode = modalMode;

        filterClients();
        updateClientStats();
        const isSaved = saveClients();
        clientModal.close();
        
        if (!isSaved) {
            alert("Changes could not be saved permanently. They may be lost when you refresh the page.");
        } else {
            showSuccessModal(completedMode);
        }
    }
});

closeSuccessClientModal.addEventListener("click", () => {
    successClientModal.close();
});

cancelDeleteBtn.addEventListener("click", () => {
    deleteClientModal.close();
});

deleteClientBtn.addEventListener("click", () => {
    if (deleteClientId !== null) deleteClient(deleteClientId);
    deleteClientModal.close();
});

deleteClientModal.addEventListener("close", () => {
    deleteClientId = null;
});

clientSearch.addEventListener("input", filterClients);

clientStatusFilter.addEventListener("change", filterClients);

resetFiltersBtn.addEventListener("click", () => {
    clientSearch.value = "";
    clientStatusFilter.value = "all";

    filterClients();
});

importClientsBtn.addEventListener("click", async ()=> {
    importClientsBtn.disabled = true;
    importClientsBtn.textContent = "Loading...";

    try {
        const apiUsers = await fetchClients();
        const transformedClients = transformClients(apiUsers);

        const filteredClients = filterNewClients(transformedClients, clients);

        if (filteredClients.length === 0) {
            console.log("There are no new clients.")
            return;
        }

        clients.push(...filteredClients);
        filterClients();
        updateClientStats();

        const isSaved = saveClients();

        if (!isSaved) {
            alert("Changes could not be saved permanently. They may be lost when you refresh the page.");
        } else {
            console.log(`${filteredClients.length} clients imported successfully.`)
        }
    } catch (error) {
        console.error(error)
    } finally {
        importClientsBtn.disabled = false;
        importClientsBtn.textContent = "Import Clients";
    }
});

function renderClients(filteredClients) {
    dashboardInfo.innerHTML = "";

    clientCountText.textContent = `Showing ${filteredClients.length} of ${clients.length} clients`;

    if (filteredClients.length === 0) {
        const row = document.createElement("tr");
        const cell = document.createElement("td");
        const noFoundHeadline = document.createElement("h2");
        const noFoundDescription = document.createElement("p");

        if (clients.length === 0) {
            noFoundHeadline.textContent = "No clients yet"
            noFoundDescription.textContent = "Add your first client to get started."
        } else {
            noFoundHeadline.textContent = "No clients found"
            noFoundDescription.textContent = "Try a different search or status filter."
        }
        
        cell.colSpan = 5;
        cell.classList.add("empty-state");
        cell.append(noFoundHeadline, noFoundDescription);

        row.appendChild(cell);
        dashboardInfo.appendChild(row);
        return;
    }

    filteredClients.forEach((client) => {
        const row = document.createElement("tr");

        const dataName = document.createElement("td");
        dataName.textContent = client.name;

        const dataEmail = document.createElement("td");
        dataEmail.textContent = client.email;
        
        const statusBadge = document.createElement("span");
        statusBadge.textContent = client.status;

        statusBadge.classList.add("status-badge");

        const status = client.status.toLowerCase();

        if (status === "active") {
            statusBadge.classList.add("status-active");
        } else if (status === "inactive") {
            statusBadge.classList.add("status-inactive");
        } else if (status === "lead") {
            statusBadge.classList.add("status-lead");
        } else if (status === "completed") {
            statusBadge.classList.add("status-completed");
        }

        const dataStatus = document.createElement("td");
        dataStatus.appendChild(statusBadge);

        const dataAppointment = document.createElement("td");
        dataAppointment.textContent = client.nextAppointment || "Not scheduled";

        const deleteBtn = document.createElement("button");
        deleteBtn.innerHTML = `
            <img src="./assets/icons/delete-icon.png" alt="" width="20">
        `;

        deleteBtn.type = "button";
        deleteBtn.setAttribute("aria-label", `Delete ${client.name}`);
        deleteBtn.classList.add("action-btn");

        deleteBtn.addEventListener("click", () => {
            deleteClientId = client.id;
            deleteClientName.textContent = client.name;
            deleteClientModal.showModal();
        });

        const editBtn = document.createElement("button");
        editBtn.innerHTML = `
            <img src="./assets/icons/edit-icon.png" alt="" width="20">
        `;

        editBtn.type = "button";
        editBtn.setAttribute("aria-label", `Edit ${client.name}`);
        editBtn.classList.add("action-btn");

        editBtn.addEventListener("click", () => {
            modalMode = "edit";
            editClientId = client.id;
            updateModalContent();
            prefillClientForm();
            clientModal.showModal();
        });

        const actionBtnCell = document.createElement("td");
        actionBtnCell.classList.add("action-cell");
        actionBtnCell.append(editBtn, deleteBtn);

        row.append(dataName, dataEmail, dataStatus, dataAppointment, actionBtnCell);

        dashboardInfo.appendChild(row);
    });
}

function deleteClient(id) {
    const idx = clients.findIndex(client => client.id === id);

    if (idx !== -1) {
        clients.splice(idx, 1);
        filterClients();
        updateClientStats();

        const isSaved = saveClients();

        if (!isSaved) {
            alert("Changes could not be saved permanently. They may be lost when you refresh the page.");
        }
    }
}

function checkNameInput(name) {
    if (name.length === 0) {
        nameError.textContent = "Please enter your client's name without leaving blank.";
        nameInput.classList.add("errorInput");
        return false;
    } else {
        nameInput.classList.remove("errorInput");
        nameError.textContent = "";
        return true;
    }
}

function checkEmailInput(email) {
    if (email.length === 0 || !email.includes("@")) {
        emailError.textContent = "Please enter your client's email correctly.";
        emailInput.classList.add("errorInput");
        return false;
    } else {
        emailInput.classList.remove("errorInput");
        emailError.textContent = "";
        return true;
    }
}

function updateModalContent() {
    if (modalMode === "add") {
        clientModalTitle.textContent = "Add new client";
        clientModalDescription.textContent = "Enter the details of your new client.";
        clientSubmitBtn.textContent = "Add Client";
    } else if (modalMode === "edit") {
        clientModalTitle.textContent = "Edit client";
        clientModalDescription.textContent = "Update the details of your existing client.";
        clientSubmitBtn.textContent = "Save Changes";
    }
}

function prefillClientForm() {
    const client = clients.find((client) => client.id === editClientId);

    if (client) {
        nameInput.value = client.name;
        emailInput.value = client.email;
        statusSelect.value = client.status;
        dateTimeInput.value = client.nextAppointment;
    }
}

function resetClientModal() {
    form.reset();
    nameError.textContent = "";
    emailError.textContent = "";
    nameInput.classList.remove("errorInput");
    emailInput.classList.remove("errorInput");

    modalMode = "add";
    editClientId = null;
}

function showSuccessModal(mode) {
    if (mode === "add") {
        successClientTitle.textContent = "Client added successfully!";
        successClientDescription.textContent = "Your new client has been added to your client list.";
    } else if (mode === "edit") {
        successClientTitle.textContent = "Client updated successfully!";
        successClientDescription.textContent = "Your client's information has been successfully updated.";
    }

    successClientModal.showModal();
}

function filterClients() {
    const searchInput = clientSearch.value.trim().toLowerCase();

    const selectedStatus = clientStatusFilter.value;

    const filteredClients = clients.filter((client) => {
        const matchesSearch = client.name.toLowerCase().includes(searchInput) || 
            client.email.toLowerCase().includes(searchInput);

        const matchesStatus = selectedStatus === "all" || 
            client.status === selectedStatus;

        return matchesSearch && matchesStatus;
    });

    renderClients(filteredClients);
}

function updateClientStats() {
    const totalClients = clients.length;
    const activeClients = clients.filter(client => client.status === "active").length;
    const leadClients = clients.filter(client => client.status === "lead").length;
    const completedClients = clients.filter(client => client.status === "completed").length;

    totalClientsText.textContent = totalClients;
    activeClientsText.textContent = activeClients;
    leadClientsText.textContent = leadClients;
    completedClientsText.textContent = completedClients;
}

function saveClients() {
    try {        
        if (clients.every(client => isValidClient(client))) {
            localStorage.setItem("clients", JSON.stringify(clients));
            return true;
        }
    } catch (error) {
        console.error("Failed to save clients:", error);
    }

    return false;
}

function loadClients() {
    try {
        const storedData = localStorage.getItem("clients");
        const savedClients = JSON.parse(storedData);

        if (Array.isArray(savedClients) && savedClients.every(client => isValidClient(client))) {
            return savedClients;
        }
    } catch (error) {
        console.error("Failed to load clients:", error);
    }

    return defaultClients;
}

function isValidClient(client) {
    if (
        typeof client !== "object" ||
        client === null ||
        Array.isArray(client)
    ) {
        return false;
    }

    const allowedStatuses = [
        "active",
        "inactive",
        "lead",
        "completed"
    ];

    const validClientId = typeof client.id === "string";
    const validClientName = typeof client.name === "string";
    const validClientEmail = typeof client.email === "string";
    const validClientStatus = allowedStatuses.includes(client.status)
    const validClientNextAppointment = typeof client.nextAppointment === "string";

    return validClientId && validClientName && validClientEmail && validClientStatus && validClientNextAppointment;
}

async function fetchClients() {
    const response = await fetch("https://jsonplaceholder.typicode.com/users");

    if (!response.ok) {
        throw new Error(`Failed to fetch client data! HTTP status: ${response.status}`);
    }

    const data = await response.json();
    
    return data;
}

function transformClients(apiUsers) {
    if (!Array.isArray(apiUsers)) {
        throw new Error("Invalid API response: expected an array of users.");
    }

    if (!apiUsers.every(apiUser => isValidAPIUser(apiUser))) {
        throw new Error("Invalid API response: one or more users contain invalid data.");
    }

    const transformedClients = apiUsers.map((apiUser) => {
        return {
            id: crypto.randomUUID(),
            name: apiUser.name.trim(),
            email: apiUser.email.trim(),
            status: "lead",
            nextAppointment: ""
        }
    });

    if (!transformedClients.every(client => isValidClient(client))) {
        throw new Error("Invalid updated API response: one or more users contain invalid data.");
    }

    return transformedClients;
}

function isValidAPIUser(apiUser) {
    if (typeof apiUser !== "object" || apiUser === null || Array.isArray(apiUser)) {
        return false;
    }

    if (typeof apiUser.name !== "string" || 
        apiUser.name.trim().length === 0) {
        return false;
    }

    if ( typeof apiUser.email !== "string" ||
        apiUser.email.trim().length === 0 ||
        !apiUser.email.includes("@")) {
        return false;
    }

    return true;
}

function isDuplicateClient(importedClient, existingClients) {
    const duplicated = existingClients.some(existingClient => 
        existingClient.email.toLowerCase().trim() === importedClient.email.toLowerCase().trim()
    )

    return duplicated;
}

function filterNewClients(importedClients, existingClients) {
    const newClients = [];

    importedClients.forEach((importedClient) => {
        if (!isDuplicateClient(importedClient, newClients) && 
            !isDuplicateClient(importedClient, existingClients)) {
            newClients.push(importedClient);
        }
    });

    return newClients;
}

filterClients();
updateClientStats();