const ADMIN_API = 'http://localhost:8080/admin';
const RECRUITER_API = 'http://localhost:8080/recruiter';

let currentAdmin = null;

// Initialize Dashboard
window.onload = function() {
    const userType = localStorage.getItem('userType');
    const userData = localStorage.getItem('currentUser');

    if (!userType || userType !== 'admin' || !userData) {
        alert('Please login first');
        window.location.href = 'login.html';
        return;
    }

    currentAdmin = JSON.parse(userData);
    document.getElementById('adminWelcome').textContent = 
        `Welcome, ${currentAdmin.email || 'Admin'}`;
};

// Switch Tab
function switchTab(tab) {
    document.querySelectorAll('.tab-content').forEach(el => 
        el.classList.remove('active')
    );
    document.querySelectorAll('.nav-tabs button').forEach(btn => 
        btn.classList.remove('active')
    );

    document.getElementById(tab + 'Tab').classList.add('active');
    event.target.classList.add('active');
}

// Load All Students
async function loadAllStudents() {
    try {
        const response = await fetch(`${ADMIN_API}/allStudent`);
        
        if (!response.ok) {
            throw new Error('Failed to load students');
        }

        const students = await response.json();
        const tbody = document.getElementById('studentsList');
        tbody.innerHTML = '';

        if (students.length === 0) {
            tbody.innerHTML = `
                <tr>
                    <td colspan="4" style="text-align: center; padding: 40px; color: #999;">
                        No students found
                    </td>
                </tr>`;
            return;
        }

        students.forEach(student => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${student.username || 'N/A'}</td>
                <td>${student.name || 'N/A'}</td>
                <td>${student.email || 'N/A'}</td>
                <td>
                    <div class="action-buttons">
                        <button class="btn-small btn-small-primary" onclick="viewStudent('${student.username}', '${student.email}')">View</button>
                        <button class="btn-small btn-small-danger" onclick="deleteStudentById('${student.id}', this)">Delete</button>
                    </div>
                </td>
            `;
            tbody.appendChild(row);
        });
    } catch (error) {
        alert('Error loading students: ' + error.message);
    }
}

// Delete Student
async function deleteStudentById(studentId, buttonRef) {
    if (!confirm('Are you sure you want to delete this student?')) return;

    try {
        const response = await fetch(`${ADMIN_API}/deleteStudent/${studentId}`, {
            method: 'DELETE'
        });

        const message = await response.text();

        if (response.ok && message.trim().toLowerCase().includes('deleted')) {
            alert('Student deleted successfully');
            buttonRef.closest('tr').remove();
        } else {
            alert('Delete failed: ' + message);
        }
    } catch (error) {
        alert('Error deleting student: ' + error.message);
    }
}

// View Student Details
function viewStudent(username, email) {
    alert(`Student Details:\n\nUsername: ${username}\nEmail: ${email}`);
}


// Load All Recruiters
async function loadAllRecruiters() {
    try {
        const response = await fetch(`${RECRUITER_API}/find/all`);
        
        if (!response.ok) {
            throw new Error('Failed to load recruiters');
        }

        const recruiters = await response.json();
        const tbody = document.getElementById('recruitersList');
        tbody.innerHTML = '';

        if (recruiters.length === 0) {
            tbody.innerHTML = '<tr><td colspan="5" style="text-align: center; padding: 40px; color: #999;">No recruiters found</td></tr>';
            return;
        }

        recruiters.forEach(recruiter => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${recruiter.id || recruiter.recruiterId || 'N/A'}</td>
                <td>${recruiter.companyName || 'N/A'}</td>
                <td>${recruiter.email || 'N/A'}</td>
                <td>${recruiter.jobType || 'N/A'}</td>
                <td>
                    <div class="action-buttons">
                        <button class="btn-small btn-small-primary" onclick="viewRecruiter('${recruiter.id || recruiter.recruiterId}')">View</button>
                        <button class="btn-small btn-small-danger" onclick="deleteRecruiter('${recruiter.id || recruiter.recruiterId}')">Delete</button>
                    </div>
                </td>
            `;
            tbody.appendChild(row);
        });
    } catch (error) {
        alert('Error loading recruiters: ' + error.message);
    }
}

// View Recruiter Details
async function viewRecruiter(id) {
    try {
        const response = await fetch(`${RECRUITER_API}/${id}`);
        
        if (!response.ok) {
            throw new Error('Failed to fetch recruiter details');
        }

        const recruiter = await response.json();
        alert(`Recruiter Details:\n\nID: ${recruiter.id || recruiter.recruiterId}\nCompany: ${recruiter.companyName}\nEmail: ${recruiter.email}\nJob Type: ${recruiter.jobType}`);
    } catch (error) {
        alert('Error fetching recruiter: ' + error.message);
    }
}

// Delete Recruiter
async function deleteRecruiter(id) {
    if (!confirm('Are you sure you want to delete this recruiter?')) {
        return;
    }

    try {
        const response = await fetch(`${RECRUITER_API}/${id}`, {
            method: 'DELETE'
        });

        if (response.ok) {
            alert('Recruiter deleted successfully');
            loadAllRecruiters();
        } else {
            alert('Failed to delete recruiter');
        }
    } catch (error) {
        alert('Error deleting recruiter: ' + error.message);
    }
}

// Logout
function handleLogout() {
    if (confirm('Are you sure you want to logout?')) {
        localStorage.clear();
        window.location.href = 'login.html';
    }
}