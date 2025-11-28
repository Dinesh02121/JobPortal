// ===============================
// CONFIGURATION
// ===============================
const PROFILE_API_BASE_URL = "http://localhost:8080/studentProfile";

// CURRENT STUDENT ID
let currentStudentId = "";

// LOCAL STORAGE
const educationStorage = {
    tenth: null,
    twelfth: null,
    diploma: null,
    college: null
};

// ===============================
// INITIALIZE PAGE
// ===============================
window.onload = async function () {
    currentStudentId = sessionStorage.getItem("studentId");

    if (!currentStudentId) {
        currentStudentId = prompt("Enter Student ID:");
        if (currentStudentId) {
            sessionStorage.setItem("studentId", currentStudentId);
        }
    }

    if (currentStudentId) {
        document.querySelectorAll('input[name="studentId"]').forEach(input => {
            input.value = currentStudentId;
        });

        await loadAllEducationData();
    }
};

// ===============================
// LOAD ALL DATA
// ===============================
async function loadAllEducationData() {
    await loadSchoolEducation("tenth");
    await loadSchoolEducation("twelfth");
    await loadCollegeEducation("diploma");
    await loadCollegeEducation("college");
}

// ===============================
// LOAD: SCHOOL (10th / 12th)
// ===============================
async function loadSchoolEducation(type) {
    try {
        const response = await fetch(
            `${PROFILE_API_BASE_URL}/educationSchool/${currentStudentId}`
        );

        if (response.ok) {
            const data = await response.json();

            if (data && data.educationType === type) {
                educationStorage[type] = data;
                displaySchoolEducation(type, data);
            }
        }
    } catch (error) {
        console.error(`Error loading ${type}:`, error);
    }
}

// ===============================
// LOAD: COLLEGE / DIPLOMA
// ===============================
async function loadCollegeEducation(type) {
    try {
        const response = await fetch(
            `${PROFILE_API_BASE_URL}/educationCollege/${currentStudentId}`
        );

        if (response.ok) {
            const data = await response.json();

            if (data && data.educationType === type) {
                educationStorage[type] = data;
                displayCollegeEducation(type, data);
            }
        }
    } catch (error) {
        console.error(`Error loading ${type}:`, error);
    }
}

// ===============================
// TOGGLE FORM
// ===============================
function toggleForm(type) {
    const form = document.getElementById(`${type}-form`);
    const display = document.getElementById(`${type}-display`);

    if (educationStorage[type]) {
        editEducation(type);
    } else {
        form.classList.add("active");
        display.style.display = "none";
    }
}

// ===============================
// CANCEL FORM
// ===============================
function cancelForm(type) {
    const form = document.getElementById(`${type}-form`);
    const display = document.getElementById(`${type}-display`);

    form.classList.remove("active");
    form.querySelector("form").reset();

    const studentIdInput = document.getElementById(`${type}-studentId`);
    if (studentIdInput) studentIdInput.value = currentStudentId;

    display.style.display = "block";
}

// ===============================
// SAVE EDUCATION
// ===============================
async function saveEducation(event, type) {
    event.preventDefault();

    const formData = new FormData(event.target);
    const data = {};

    formData.forEach((value, key) => {
        if (["passingYear", "startYear", "endYear"].includes(key)) {
            data[key] = parseInt(value);
        } else if (["marks", "percentage"].includes(key)) {
            data[key] = parseFloat(value);
        } else {
            data[key] = value;
        }
    });

    data.studentId = currentStudentId;

    try {
        let endpoint =
            type === "tenth" || type === "twelfth"
                ? `${PROFILE_API_BASE_URL}/educationSchool/save/${currentStudentId}`
                : `${PROFILE_API_BASE_URL}/educationCollege/save/${currentStudentId}`;

        const response = await fetch(endpoint, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data)
        });

        if (!response.ok) throw new Error("Save failed");

        const savedData = await response.json();

        educationStorage[type] = savedData;

        if (type === "tenth" || type === "twelfth") {
            displaySchoolEducation(type, savedData);
        } else {
            displayCollegeEducation(type, savedData);
        }

        cancelForm(type);
        showNotification("Education Saved Successfully!", "success");
    } catch (error) {
        console.error(error);
        showNotification("Error Saving Education", "error");
    }
}

// ===============================
// DISPLAY: SCHOOL (CLEAN UI)
// ===============================
function displaySchoolEducation(type, data) {
    const display = document.getElementById(`${type}-display`);

    display.innerHTML = `
        <div class="edu-line">
            <div class="edu-left">
                <strong>${data.schoolName}</strong> • ${data.board}<br>
                ${data.schoolState} • ${data.passingYear} • ${data.marks}%
            </div>

            <div class="edu-actions">
                <button class="edit-btn" onclick="editEducation('${type}')">✏️ Edit</button>
                <button class="delete-btn" onclick="deleteEducation('${type}')">🗑️ Delete</button>
            </div>
        </div>
    `;

    display.classList.remove("empty-state");
    display.style.display = "block";
}

// ===============================
// DISPLAY: COLLEGE / DIPLOMA (CLEAN UI)
// ===============================
function displayCollegeEducation(type, data) {
    const display = document.getElementById(`${type}-display`);

    display.innerHTML = `
        <div class="edu-line">
            <div class="edu-left">
                <strong>${data.instituteName}</strong> • ${data.course}
                ${data.specialization ? "(" + data.specialization + ")" : ""}<br>
                ${data.instituteState} • ${data.startYear}-${data.endYear} • ${data.percentage}%
            </div>

            <div class="edu-actions">
                <button class="edit-btn" onclick="editEducation('${type}')">✏️ Edit</button>
                <button class="delete-btn" onclick="deleteEducation('${type}')">🗑️ Delete</button>
            </div>
        </div>
    `;

    display.classList.remove("empty-state");
    display.style.display = "block";
}

// ===============================
// EDIT EDUCATION
// ===============================
function editEducation(type) {
    const data = educationStorage[type];
    if (!data) return;

    const form = document.getElementById(`${type}-form`);
    const formEl = form.querySelector("form");
    const display = document.getElementById(`${type}-display`);

    Object.keys(data).forEach(key => {
        const input = formEl.querySelector(`[name="${key}"]`);
        if (input) input.value = data[key];
    });

    form.classList.add("active");
    display.style.display = "none";
}

// ===============================
// DELETE EDUCATION
// ===============================
async function deleteEducation(type) {
    if (!confirm("Delete this record?")) return;

    try {
        const endpoint =
            type === "tenth" || type === "twelfth"
                ? `${PROFILE_API_BASE_URL}/educationSchool/delete/${currentStudentId}`
                : `${PROFILE_API_BASE_URL}/educationCollege/delete/${currentStudentId}`;

        const response = await fetch(endpoint, { method: "DELETE" });

        if (!response.ok) throw new Error("Delete failed");

        educationStorage[type] = null;

        const display = document.getElementById(`${type}-display`);

        const messages = {
            tenth: "Add Secondary Education Details here.",
            twelfth: "Add Senior Secondary Education Details here.",
            diploma: "You can add any Diploma, if you don't have Senior Secondary education.",
            college: "Add Other Degrees here, If any."
        };

        display.innerHTML = messages[type];
        display.classList.add("empty-state");

        showNotification("Education Deleted!", "success");
    } catch (error) {
        console.error(error);
        showNotification("Error Deleting Education", "error");
    }
}

// ===============================
// NOTIFICATION
// ===============================
function showNotification(message, type = "success") {
    const notification = document.getElementById("notification");
    notification.textContent = message;
    notification.className = `notification ${type} show`;

    setTimeout(() => {
        notification.classList.remove("show");
    }, 3000);
}
