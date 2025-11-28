const API_BASE_URL = 'http://localhost:8080/student';
const JOB_API_BASE_URL = 'http://localhost:8080/job';
const PROFILE_API_BASE_URL = 'http://localhost:8080/studentProfile';

let currentUser = null;

// Store education data globally for edit functionality
let savedSchoolData = [];
let savedCollegeData = [];

// Edit state for modal
let educationMode = 'add';           // 'add' or 'edit'
let educationEditType = null;        // 'school' or 'college'
let educationEditIndex = null;       // index in savedSchoolData / savedCollegeData

// Initialize Dashboard
window.onload = function() {
    const userType = localStorage.getItem('userType');
    const userData = localStorage.getItem('currentUser');

    if (!userType || userType !== 'student' || !userData) {
        alert('Please login first');
        window.location.href = 'login.html';
        return;
    }

    currentUser = JSON.parse(userData);
    document.getElementById('welcomeUser').textContent = `Welcome, ${currentUser.username}`;
    document.getElementById('loggedUser').textContent = currentUser.username;
    loadTotalStudents();
};

// Logout
function handleLogout() {
    if (confirm('Are you sure you want to logout?')) {
        localStorage.clear();
        window.location.href = 'login.html';
    }
}

// Switch Dashboard Tab
function switchTab(tab, event) {
    document.querySelectorAll('.tab-content').forEach(el => el.classList.remove('active'));
    document.querySelectorAll('.nav-tabs button').forEach(btn => btn.classList.remove('active'));

    document.getElementById(tab + 'Tab').classList.add('active');
    if (event) event.target.classList.add('active');

    if (tab === 'jobs') {
        loadAllJobs();
    } else if (tab === 'profile') {
        loadSavedEducation();
    }
}

// Load Total Students
async function loadTotalStudents() {
    try {
        const response = await fetch(`${API_BASE_URL}/total`);
        const count = await response.json();
        document.getElementById('totalStudents').textContent = count;
    } catch (error) {
        console.error('Error:', error);
    }
}

// Get All Jobs
async function getAllJobs() {
    try {
        const response = await fetch(`${JOB_API_BASE_URL}/all`);
        const jobs = await response.json();
        return jobs;
    } catch (error) {
        console.error('Error fetching all jobs: ' + error.message);
        return [];
    }
}

// Load All Jobs
async function loadAllJobs() {
    try {
        const jobs = await getAllJobs();

        const container = document.getElementById('allJobsContainer');
        container.innerHTML = '';

        if (jobs.length === 0) {
            container.innerHTML = '<div class="empty-message">No jobs available</div>';
            return;
        }

        jobs.forEach(job => {
            const card = document.createElement('div');
            card.className = 'job-card';
            card.innerHTML = `
                <h3>${job.jobTitle || 'Job'}</h3>
                <p><strong>Company:</strong> ${job.company || 'N/A'}</p>
                <p><strong>Salary:</strong> ${job.salary || 'N/A'}</p>
                <p><strong>Description:</strong> ${job.description || 'N/A'}</p>
                <button class="btn btn-primary" onclick="applyForJob('${job.jobId}')">Apply Now</button>
            `;
            container.appendChild(card);
        });
    } catch (error) {
        alert('Error loading jobs: ' + error.message);
    }
}

// Apply for Job
async function applyForJob(jobId) {
    if (!currentUser) {
        alert('Please login to apply for jobs');
        return;
    }

    try {
        const response = await fetch(`${JOB_API_BASE_URL}/${jobId}/${currentUser.username}/apply`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' }
        });

        const message = await response.text();
        alert(message);

        if (response.ok) {
            loadAllJobs();
        }
    } catch (error) {
        alert('Error applying for job: ' + error.message);
    }
}

// Load My Jobs
async function loadMyJobs() {
    if (!currentUser) {
        alert('Please login first to view applied jobs');
        return;
    }

    try {
        const response = await fetch(`${API_BASE_URL}/jobName/${currentUser.username}`);
        const jobs = await response.json();

        const container = document.getElementById('jobsContainer');
        container.innerHTML = '';

        if (jobs.length === 0) {
            container.innerHTML = '<div class="empty-message">No jobs applied yet</div>';
            return;
        }

        jobs.forEach(job => {
            const card = document.createElement('div');
            card.className = 'job-card';
            card.innerHTML = `
                <h3>${job.jobTitle || 'Job'}</h3>
                <p><strong>Company:</strong> ${job.company || 'N/A'}</p>
                <p><strong>Salary:</strong> ${job.salary || 'N/A'}</p>
                <p><strong>Status:</strong> <span style="color: #16a34a; font-weight: bold;">Applied</span></p>
            `;
            container.appendChild(card);
        });
    } catch (error) {
        alert('Error loading jobs: ' + error.message);
    }
}

// Load My Profile
async function loadMyProfile() {
    if (!currentUser) {
        alert('Please login first to view profile');
        return;
    }

    try {
        const response = await fetch(`${API_BASE_URL}/${currentUser.username}`);
        const data = await response.json();
        const student = data[0];

        const container = document.getElementById('profileContainer');
        container.innerHTML = `
            <div class="profile-card">
                <div class="profile-field">
                    <label>Username</label>
                    <p>${student.username}</p>
                </div>
                <div class="profile-field">
                    <label>Email</label>
                    <p>${student.email}</p>
                </div>
                <div class="profile-field">
                    <label>Full Name</label>
                    <p>${student.name || 'N/A'}</p>
                </div>
            </div>
        `;
    } catch (error) {
        alert('Error loading profile: ' + error.message);
    }
}

// Save Student Profile
async function saveStudentProfile() {
    if (!currentUser) {
        alert('Please login first');
        return;
    }

    const fullName = document.getElementById('profileFullName').value;
    const gender = document.getElementById('profileGender').value;
    const mobileNumber = document.getElementById('profileMobile').value;
    const dob = document.getElementById('profileDob').value;

    if (!fullName || !gender || !mobileNumber || !dob) {
        showNotification('Please fill all required fields', 'error');
        return;
    }

    if (!/^\d{10}$/.test(mobileNumber)) {
        showNotification('Please enter a valid 10-digit mobile number', 'error');
        return;
    }

    const profileData = {
        fullName: fullName,
        gender: gender,
        mobileNumber: parseInt(mobileNumber),
        dateOfBirth: dob
    };

    try {
        const response = await fetch(`${PROFILE_API_BASE_URL}/save/${currentUser.username}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(profileData)
        });

        if (response.ok) {
            const savedProfile = await response.json();
            showNotification('Profile saved successfully!', 'success');
            displaySavedProfile(savedProfile);
            document.getElementById('profileFullName').value = '';
            document.getElementById('profileGender').value = '';
            document.getElementById('profileMobile').value = '';
            document.getElementById('profileDob').value = '';
        } else {
            showNotification('Failed to save profile', 'error');
        }
    } catch (error) {
        showNotification('Error saving profile: ' + error.message, 'error');
    }
}

// Display Saved Profile
function displaySavedProfile(profile) {
    const container = document.getElementById('profileContainer');
    container.innerHTML = `
        <div class="profile-card">
            <div class="profile-field">
                <label>Student ID</label>
                <p>${profile.studentId || currentUser.username}</p>
            </div>
            <div class="profile-field">
                <label>Full Name</label>
                <p>${profile.fullName || 'N/A'}</p>
            </div>
            <div class="profile-field">
                <label>Gender</label>
                <p>${profile.gender || 'N/A'}</p>
            </div>
            <div class="profile-field">
                <label>Mobile Number</label>
                <p>${profile.mobileNumber || 'N/A'}</p>
            </div>
            <div class="profile-field">
                <label>Date of Birth</label>
                <p>${profile.dateOfBirth ? new Date(profile.dateOfBirth).toLocaleDateString() : 'N/A'}</p>
            </div>
        </div>
    `;
}

/* ==================== EDUCATION MANAGEMENT ==================== */

// Open Education Modal
function openEducationModal(mode = 'add', type = null, index = null) {
    educationMode = mode;            // 'add' or 'edit'
    educationEditType = type;        // 'school' or 'college'
    educationEditIndex = index;      // index in data array

    const modal = document.getElementById('educationModal');
    const title = document.getElementById('educationModalTitle');
    const educationTypeSelect = document.getElementById('educationType');

    // Reset forms
    resetEducationForm('school');
    resetEducationForm('college');

    if (mode === 'add') {
        title.textContent = 'Add Education';
        educationTypeSelect.value = '';
        handleEducationTypeChange();
    } else if (mode === 'edit' && type && index !== null) {
        title.textContent = 'Edit Education';
        educationTypeSelect.value = type === 'school' ? 'school' : 'institute';
        handleEducationTypeChange();

        if (type === 'school') {
            const data = savedSchoolData[index];
            if (data) {
                document.getElementById('classType').value = data.classType || '';
                document.getElementById('schoolName').value = data.schoolName || '';
                document.getElementById('schoolState').value = data.schoolState || '';
                document.getElementById('board').value = data.board || '';
                document.getElementById('passingYear').value = data.passingYear || '';
                document.getElementById('marks').value = data.marks || '';
            }
        } else if (type === 'college') {
            const data = savedCollegeData[index];
            if (data) {
                document.getElementById('instituteName').value = data.instituteName || '';
                document.getElementById('instituteState').value = data.instituteState || '';
                document.getElementById('course').value = data.course || '';
                document.getElementById('specialization').value = data.specialization || '';
                document.getElementById('courseType').value = data.courseType || '';
                document.getElementById('startYear').value = data.startYear || '';
                document.getElementById('endYear').value = data.endYear || '';
                document.getElementById('percentage').value = data.percentage || '';
            }
        }
    }

    modal.classList.add('show');
}

// Close Modal
function closeEducationModal() {
    document.getElementById('educationModal').classList.remove('show');
    educationMode = 'add';
    educationEditType = null;
    educationEditIndex = null;
}

// Handle Education Type Change
function handleEducationTypeChange() {
    const educationType = document.getElementById('educationType').value;
    const schoolForm = document.getElementById('schoolEducationForm');
    const collegeForm = document.getElementById('collegeEducationForm');

    schoolForm.style.display = 'none';
    collegeForm.style.display = 'none';

    if (educationType === 'school') {
        schoolForm.style.display = 'block';
    } else if (educationType === 'institute') {
        collegeForm.style.display = 'block';
    }
}

// Reset Forms
function resetEducationForm(formType) {
    if (formType === 'school') {
        document.getElementById('schoolForm').reset();
    } else if (formType === 'college') {
        document.getElementById('collegeForm').reset();
    }
}

// Load Saved Education
async function loadSavedEducation() {
    if (!currentUser) {
        showNotification('Please login first', 'error');
        return;
    }
    
    const schoolContainer = document.getElementById('savedSchoolEducation');
    const collegeContainer = document.getElementById('savedCollegeEducation');
    
    schoolContainer.innerHTML = '<h4 class="edu-title">📚 Saved School Education</h4><p class="edu-empty-text">Loading...</p>';
    collegeContainer.innerHTML = '<h4 class="edu-title">🎓 Saved College Education</h4><p class="edu-empty-text">Loading...</p>';
    
    // School Education
    try {
        const schoolUrl = `${PROFILE_API_BASE_URL}/educationSchool/get/${currentUser.username}`;
        const schoolResponse = await fetch(schoolUrl);
        
        if (schoolResponse.ok) {
            const schoolData = await schoolResponse.json();
            savedSchoolData = Array.isArray(schoolData) ? schoolData : [];
            displaySavedSchoolList(savedSchoolData);
        } else {
            schoolContainer.innerHTML = '<h4 class="edu-title">📚 Saved School Education</h4><p class="edu-empty-text">No school education records found</p>';
        }
    } catch (error) {
        console.error('Error loading school education:', error);
        schoolContainer.innerHTML = '<h4 class="edu-title">📚 Saved School Education</h4><p class="edu-empty-text" style="color:#dc2626;">Error loading school records</p>';
    }
    
    // College Education
    try {
        const collegeUrl = `${PROFILE_API_BASE_URL}/educationCollege/get/${currentUser.username}`;
        const collegeResponse = await fetch(collegeUrl);
        
        if (collegeResponse.ok) {
            const collegeData = await collegeResponse.json();
            savedCollegeData = Array.isArray(collegeData) ? collegeData : [];
            displaySavedCollegeList(savedCollegeData);
        } else {
            collegeContainer.innerHTML = '<h4 class="edu-title">🎓 Saved College Education</h4><p class="edu-empty-text">No college education records found</p>';
        }
    } catch (error) {
        console.error('Error loading college education:', error);
        collegeContainer.innerHTML = '<h4 class="edu-title">🎓 Saved College Education</h4><p class="edu-empty-text" style="color:#dc2626;">Error loading college records</p>';
    }
}

// Save School Education (Add / Edit)
async function saveSchoolEducation(event) {
    event.preventDefault();
    
    if (!currentUser) {
        showNotification('Please login first', 'error');
        return;
    }

    const studentId = currentUser.username;
    
    const schoolData = {
        studentId: studentId,
        classType: document.getElementById('classType').value,
        schoolName: document.getElementById('schoolName').value,
        schoolState: document.getElementById('schoolState').value,
        board: document.getElementById('board').value,
        passingYear: parseInt(document.getElementById('passingYear').value),
        marks: parseFloat(document.getElementById('marks').value)
    };

    // If editing, send ID as well (backend should treat as update if id present)
    if (educationMode === 'edit' && educationEditType === 'school' && educationEditIndex !== null) {
        const existing = savedSchoolData[educationEditIndex];
        if (existing && (existing.id || existing.educationId)) {
            schoolData.id = existing.id || existing.educationId;
        }
    }
    
    try {
        const saveUrl = `${PROFILE_API_BASE_URL}/educationSchool/save/${studentId}`;
        
        const response = await fetch(saveUrl, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(schoolData)
        });
        
        if (response.ok) {
            await response.json();
            showNotification('✅ School education saved successfully!', 'success');
            resetEducationForm('school');
            closeEducationModal();
            loadSavedEducation();
        } else {
            const errorText = await response.text();
            throw new Error(`Failed to save: ${response.status} - ${errorText}`);
        }
    } catch (error) {
        console.error('Full Error:', error);
        showNotification(`❌ Error: ${error.message}`, 'error');
    }
}

// Save College Education (Add / Edit)
async function saveCollegeEducation(event) {
    event.preventDefault();
    
    if (!currentUser) {
        showNotification('Please login first', 'error');
        return;
    }

    const studentId = currentUser.username;
    
    const collegeData = {
        studentId: studentId,
        instituteName: document.getElementById('instituteName').value,
        instituteState: document.getElementById('instituteState').value,
        course: document.getElementById('course').value,
        specialization: document.getElementById('specialization').value,
        courseType: document.getElementById('courseType').value,
        startYear: parseInt(document.getElementById('startYear').value),
        endYear: parseInt(document.getElementById('endYear').value),
        percentage: parseFloat(document.getElementById('percentage').value)
    };

    if (educationMode === 'edit' && educationEditType === 'college' && educationEditIndex !== null) {
        const existing = savedCollegeData[educationEditIndex];
        if (existing && (existing.id || existing.educationId)) {
            collegeData.id = existing.id || existing.educationId;
        }
    }
    
    try {
        const saveUrl = `${PROFILE_API_BASE_URL}/educationCollege/save/${studentId}`;
        
        const response = await fetch(saveUrl, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(collegeData)
        });
        
        if (response.ok) {
            await response.json();
            showNotification('✅ College education saved successfully!', 'success');
            resetEducationForm('college');
            closeEducationModal();
            loadSavedEducation();
        } else {
            const errorText = await response.text();
            throw new Error(`Failed to save: ${response.status} - ${errorText}`);
        }
    } catch (error) {
        console.error('Full Error:', error);
        showNotification(`❌ Error: ${error.message}`, 'error');
    }
}

// Display Saved School Education List (clean rows)
function displaySavedSchoolList(schoolList) {
    const container = document.getElementById('savedSchoolEducation');
    container.innerHTML = '<h4 class="edu-title">📚 Saved School Education</h4>';
    
    if (!Array.isArray(schoolList) || schoolList.length === 0) {
        container.innerHTML += '<p class="edu-empty-text">No school education records found</p>';
        return;
    }
    
    schoolList.forEach((school, index) => {
        const row = document.createElement('div');
        row.className = 'edu-row';
        row.innerHTML = `
            <div class="edu-left">
                <strong>${school.classType || 'N/A'}</strong> • ${school.schoolName || 'N/A'}<br>
                ${school.schoolState || 'N/A'} • ${school.board || 'N/A'} • ${school.passingYear || 'N/A'} • ${school.marks ? school.marks + '%' : 'N/A'}
            </div>
            <div class="edu-actions">
                <button class="edit-btn" onclick="openEducationModal('edit','school',${index})">✏️ Edit</button>
            </div>
        `;
        container.appendChild(row);
    });
}

// Display Saved College Education List (clean rows)
function displaySavedCollegeList(collegeList) {
    const container = document.getElementById('savedCollegeEducation');
    container.innerHTML = '<h4 class="edu-title">🎓 Saved College Education</h4>';
    
    if (!Array.isArray(collegeList) || collegeList.length === 0) {
        container.innerHTML += '<p class="edu-empty-text">No college education records found</p>';
        return;
    }
    
    collegeList.forEach((college, index) => {
        const row = document.createElement('div');
        row.className = 'edu-row';
        row.innerHTML = `
            <div class="edu-left">
                <strong>${college.course || 'N/A'}</strong> ${college.specialization ? '(' + college.specialization + ')' : ''}<br>
                ${college.instituteName || 'N/A'} • ${college.instituteState || 'N/A'} • ${college.startYear || 'N/A'} - ${college.endYear || 'N/A'} • ${college.percentage ? college.percentage + '%' : 'N/A'}
            </div>
            <div class="edu-actions">
                <button class="edit-btn" onclick="openEducationModal('edit','college',${index})">✏️ Edit</button>
            </div>
        `;
        container.appendChild(row);
    });
}

// Notification Toast
function showNotification(message, type = 'success') {
    const notification = document.getElementById('notification');
    notification.textContent = message;
    notification.className = `notification ${type} show`;
    
    setTimeout(() => {
        notification.classList.remove('show');
    }, 3000);
}
