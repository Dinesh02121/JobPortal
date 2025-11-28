const STUDENT_API = 'http://localhost:8080/student';
const RECRUITER_API = 'http://localhost:8080/recruiter';
const ADMIN_API = 'http://localhost:8080/admin';

// Select Role
function selectRole(role) {
    document.getElementById('roleSelection').style.display = 'none';
    
    if (role === 'student') {
        document.getElementById('studentBox').style.display = 'block';
    } else if (role === 'recruiter') {
        document.getElementById('recruiterBox').style.display = 'block';
    } else if (role === 'admin') {
        document.getElementById('adminBox').style.display = 'block';
    }
}

// Back to Role Selection
function backToRoleSelection() {
    document.getElementById('studentBox').style.display = 'none';
    document.getElementById('recruiterBox').style.display = 'none';
    document.getElementById('adminBox').style.display = 'none';
    document.getElementById('roleSelection').style.display = 'block';
    
    // Clear all forms
    clearAllForms();
}

// Switch Tab (Login/Register)
function switchTab(role, type) {
    const loginDiv = document.getElementById(`${role}Login`);
    const registerDiv = document.getElementById(`${role}Register`);
    const buttons = document.querySelectorAll(`#${role}Box .tab-buttons button`);
    
    buttons.forEach(btn => btn.classList.remove('active'));
    
    if (type === 'login') {
        loginDiv.classList.add('active');
        registerDiv.classList.remove('active');
        buttons[0].classList.add('active');
    } else {
        loginDiv.classList.remove('active');
        registerDiv.classList.add('active');
        buttons[1].classList.add('active');
    }
}

// Clear All Forms
function clearAllForms() {
    const inputs = document.querySelectorAll('input');
    inputs.forEach(input => input.value = '');
}

// ==================== STUDENT FUNCTIONS ====================

// Student Register
async function handleStudentRegister() {
    const username = document.getElementById('studentRegUsername').value.trim();
    const name = document.getElementById('studentRegName').value.trim();
    const email = document.getElementById('studentRegEmail').value.trim();
    const password = document.getElementById('studentRegPassword').value;

    if (!username || !name || !email || !password) {
        alert('Please fill all fields');
        return;
    }

    if (!validateEmail(email)) {
        alert('Please enter a valid email');
        return;
    }

    try {
        const response = await fetch(`${STUDENT_API}/newUser`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username, name, email, password })
        });

        const message = await response.text();
        alert(message);

        if (response.ok) {
            clearAllForms();
            switchTab('student', 'login');
        }
    } catch (error) {
        alert('Registration failed: ' + error.message);
    }
}

// Student Login
async function handleStudentLogin() {
    const email = document.getElementById('studentLoginEmail').value.trim();
    const password = document.getElementById('studentLoginPassword').value;

    if (!email || !password) {
        alert('Please enter email and password');
        return;
    }

    try {
        const response = await fetch(`${STUDENT_API}/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password })
        });

        if (response.ok) {
            const user = await response.json();
            localStorage.setItem('userType', 'student');
            localStorage.setItem('currentUser', JSON.stringify(user));
            alert('Login successful! Redirecting...');
            window.location.href = 'student-dashboard.html';
        } else {
            alert('Login failed: Invalid credentials');
        }
    } catch (error) {
        alert('Login error: ' + error.message);
    }
}

// ==================== RECRUITER FUNCTIONS ====================

// Recruiter Register
async function handleRecruiterRegister() {
    const companyName = document.getElementById('recruiterRegCompany').value.trim();
    const email = document.getElementById('recruiterRegEmail').value.trim();
    const jobType = document.getElementById('recruiterRegJobType').value.trim();
    const password = document.getElementById('recruiterRegPassword').value;

    if (!companyName || !email || !jobType || !password) {
        alert('Please fill all fields');
        return;
    }

    if (!validateEmail(email)) {
        alert('Please enter a valid email');
        return;
    }

    try {
        const response = await fetch(`${RECRUITER_API}/newUser`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ 
                companyName, 
                email, 
                jobType,
                password 
            })
        });

        const message = await response.text();
        alert(message);

        if (response.ok) {
            clearAllForms();
            switchTab('recruiter', 'login');
        }
    } catch (error) {
        alert('Registration failed: ' + error.message);
    }
}

// Recruiter Login
async function handleRecruiterLogin() {
    const email = document.getElementById('recruiterLoginEmail').value.trim();
    const password = document.getElementById('recruiterLoginPassword').value;

    if (!email || !password) {
        alert('Please enter email and password');
        return;
    }

    try {
        const response = await fetch(`${RECRUITER_API}/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password })
        });

        if (response.ok) {
            const recruiter = await response.json();
            
            // Ensure we have the recruiter ID
            if (!recruiter.id && recruiter.recruiterId) {
                recruiter.id = recruiter.recruiterId;
            }
            
            localStorage.setItem('userType', 'recruiter');
            localStorage.setItem('currentUser', JSON.stringify(recruiter));
            alert('Login successful! Redirecting...');
            window.location.href = 'recruiter-dashboard.html';
        } else {
            alert('Login failed: Invalid credentials');
        }
    } catch (error) {
        alert('Login error: ' + error.message);
    }
}

// ==================== ADMIN FUNCTIONS ====================

// Admin Login
async function handleAdminLogin() {
    const email = document.getElementById('adminLoginEmail').value.trim();
    const password = document.getElementById('adminLoginPassword').value;

    if (!email || !password) {
        alert('Please enter email and password');
        return;
    }

    if (!validateEmail(email)) {
        alert('Please enter a valid email');
        return;
    }

    try {
        const response = await fetch(`${ADMIN_API}/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password })
        });

        const message = await response.text();

        if (response.ok && message.trim().toLowerCase() === 'login successful') {
        localStorage.setItem('userType', 'admin');
        localStorage.setItem('currentUser', JSON.stringify({ email }));
        alert('Login successful! Redirecting...');
        window.location.href = 'admin-dashboard.html';
    } else {
        alert('Login failed: ' + message);
    }
    } catch (error) {
        alert('Login error: ' + error.message);
    }
}

// ==================== UTILITY FUNCTIONS ====================

// Email Validation
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// Check if user is already logged in
window.onload = function() {
    const userType = localStorage.getItem('userType');
    const currentUser = localStorage.getItem('currentUser');
    
    if (userType && currentUser) {
        const redirect = confirm('You are already logged in. Do you want to go to your dashboard?');
        if (redirect) {
            if (userType === 'student') {
                window.location.href = 'student-dashboard.html';
            } else if (userType === 'recruiter') {
                window.location.href = 'recruiter-dashboard.html';
            } else if (userType === 'admin') {
                window.location.href = 'admin-dashboard.html';
            }
        } else {
            localStorage.clear();
        }
    }
};