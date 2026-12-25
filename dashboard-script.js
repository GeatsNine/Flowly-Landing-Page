// Flowly Dashboard Part 1
const clients = [
    {
        name: "Alex Hormozi",
        email: "alexhormozi@yahoo.com",
        status: "Active",
        nextAppointment: "5pm"
    },
    {
        name: "Jackson Yew",
        email: "jacksonyew@gmail.com",
        status: "Completed",
        nextAppointment: "10am"
    },
    {
        name: "Reeve Yew",
        email: "reeveyew@gmail.com",
        status: "Inactive",
        nextAppointment: "none"
    },
    {
        name: "Cody Hong",
        email: "codyhong@gmail.com",
        status: "Lead",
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

    if (client.status.toLowerCase() === "active") {
        statusBadge.classList.add("status-active");
    } else if (client.status.toLowerCase() === "inactive") {
        statusBadge.classList.add("status-inactive");
    } else if (client.status.toLowerCase() === "lead") {
        statusBadge.classList.add("status-lead");
    }

    const dataStatus = document.createElement("td");
    dataStatus.appendChild(statusBadge);

    const dataAppointment = document.createElement("td");
    dataAppointment.textContent = client.nextAppointment;

    row.append(dataName, dataEmail, dataStatus, dataAppointment);

    dashboardInfo.appendChild(row);
});