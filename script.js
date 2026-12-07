
let residents = JSON.parse(
    localStorage.getItem("barangayResidents") || "[]"
);

function saveData() {
    localStorage.setItem(
        "barangayResidents",
        JSON.stringify(residents)
    );
    updateDashboard();
}

function showSection(sectionId) {
    document.querySelectorAll(".section").forEach(section => {
        section.classList.remove("active");
    });

    document.getElementById(sectionId).classList.add("active");

    if (sectionId === "residents") {
        displayResidents();
    }

    if (sectionId === "dashboard") {
        updateDashboard();
    }
}

function calculateAge(birthDate) {
    const today = new Date();
    const birth = new Date(birthDate);

    let age = today.getFullYear() - birth.getFullYear();

    const month = today.getMonth() - birth.getMonth();

    if (
        month < 0 ||
        (month === 0 && today.getDate() < birth.getDate())
    ) {
        age--;
    }

    return age;
}

document.getElementById("residentForm").addEventListener(
    "submit", function(event) {
        event.preventDefault();

        const editId = document.getElementById("editId").value;
        const birthDate = document.getElementById("birthDate").value;

        if (new Date(birthDate) > new Date()) {
            alert("Birth date cannot be in the future.");
            return;
        }

        const resident = {
            id: editId || Date.now().toString(),

            firstName: document.getElementById("firstName").value.trim(),
            middleName: document.getElementById("middleName").value.trim(),
            lastName: document.getElementById("lastName").value.trim(),
            birthDate: birthDate,
            gender: document.getElementById("gender").value,
            civilStatus: document.getElementById("civilStatus").value,
            contact: document.getElementById("contact").value.trim(),
            household: document.getElementById("household").value.trim(),
            address: document.getElementById("address").value.trim(),
            occupation: document.getElementById("occupation").value.trim()
        };

        if (editId) {
            const index = residents.findIndex(r => r.id === editId);

            if (index !== -1) {
                residents[index] = resident;
            }

            alert("Resident information updated successfully!");
        } else {
            residents.push(resident);
            alert("Resident added successfully!");
        }

        saveData();
        resetForm();
        displayResidents();
        showSection("residents");
    }
);

function displayResidents() {
    const table = document.getElementById("residentTable");
    const search = document.getElementById("searchInput")
        .value.toLowerCase();

    const gender = document.getElementById("genderFilter").value;

    table.innerHTML = "";

    const filtered = residents.filter(resident => {
        const fullName = (
            resident.firstName + " " +
            resident.middleName + " " +
            resident.lastName
        ).toLowerCase();

        return fullName.includes(search) &&
            (!gender || resident.gender === gender);
    });

    if (filtered.length === 0) {
        table.innerHTML = `
            <tr>
                <td colspan="6">No resident records found.</td>
            </tr>
        `;
        return;
    }

    filtered.forEach((resident, index) => {
        const fullName = [
            resident.firstName,
            resident.middleName,
            resident.lastName
        ].filter(Boolean).join(" ");

        const row = document.createElement("tr");

        const values = [
            index + 1,
            fullName,
            resident.gender,
            calculateAge(resident.birthDate),
            resident.address
        ];

        values.forEach(value => {
            const cell = document.createElement("td");
            cell.textContent = value;
            row.appendChild(cell);
        });

        const actions = document.createElement("td");

        const editButton = document.createElement("button");
        editButton.textContent = "Edit";
        editButton.className = "edit-btn";
        editButton.addEventListener("click", () => {
            editResident(resident.id);
        });

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";
        deleteButton.addEventListener("click", () => {
            deleteResident(resident.id);
        });

        actions.appendChild(editButton);
        actions.appendChild(deleteButton);
        row.appendChild(actions);

        table.appendChild(row);
    });
}

function editResident(id) {
    const resident = residents.find(r => r.id === id);

    if (!resident) return;

    document.getElementById("editId").value = resident.id;
    document.getElementById("firstName").value = resident.firstName;
    document.getElementById("middleName").value = resident.middleName;
    document.getElementById("lastName").value = resident.lastName;
    document.getElementById("birthDate").value = resident.birthDate;
    document.getElementById("gender").value = resident.gender;
    document.getElementById("civilStatus").value = resident.civilStatus;
    document.getElementById("contact").value = resident.contact;
    document.getElementById("household").value = resident.household;
    document.getElementById("address").value = resident.address;
    document.getElementById("occupation").value = resident.occupation;

    document.getElementById("formTitle").textContent =
        "Edit Resident Information";

    document.querySelector(".save-btn").textContent = "Update Resident";

    showSection("addResident");
}

function deleteResident(id) {
    const confirmDelete = confirm(
        "Are you sure you want to delete this resident?"
    );

    if (!confirmDelete) return;

    residents = residents.filter(r => r.id !== id);

    saveData();
    displayResidents();

    alert("Resident deleted successfully!");
}

function resetForm() {
    document.getElementById("residentForm").reset();
    document.getElementById("editId").value = "";

    document.getElementById("formTitle").textContent =
        "Add New Resident";

    document.querySelector(".save-btn").textContent =
        "Save Resident";
}

function updateDashboard() {
    document.getElementById("totalResidents").textContent =
        residents.length;

    document.getElementById("totalMale").textContent =
        residents.filter(r => r.gender === "Male").length;

    document.getElementById("totalFemale").textContent =
        residents.filter(r => r.gender === "Female").length;

    const households = new Set(
        residents.map(r => r.household.trim().toLowerCase())
    );

    document.getElementById("totalHouseholds").textContent =
        households.size;
}

function exportCSV() {
    if (residents.length === 0) {
        alert("No resident records to export.");
        return;
    }

    const headers = [
        "ID", "First Name", "Middle Name", "Last Name",
        "Birth Date", "Gender", "Civil Status",
        "Contact", "Household", "Address", "Occupation"
    ];

    const rows = residents.map(r => [
        r.id, r.firstName, r.middleName, r.lastName,
        r.birthDate, r.gender, r.civilStatus,
        r.contact, r.household, r.address, r.occupation
    ]);

    const escapeCSV = value =>
        '"' + String(value ?? "").replace(/"/g, '""') + '"';

    const csv = [
        headers,
        ...rows
    ].map(row => row.map(escapeCSV).join(",")).join("\n");

    const blob = new Blob(["\uFEFF" + csv], {
        type: "text/csv;charset=utf-8;"
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "Barangay_Residents.csv";
    link.click();

    URL.revokeObjectURL(url);
}

// Initialize system
updateDashboard();
displayResidents();
