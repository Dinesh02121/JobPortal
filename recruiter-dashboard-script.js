const RECRUITER_API = 'http://localhost:8080/recruiter';
const JOB_API = 'http://localhost:8080/job';

let currentRecruiter = null;

// Initialize Dashboard
window.onload = function() {
    const userType = localStorage.getItem('userType');
    const userData = localStorage.getItem('currentUser');

    if (!userType || userType !== 'recruiter' || !userData) {
        alert('Please login first');
        window.location.href = 'login.html';
        return;
    }

    currentRecruiter = JSON.parse(userData);
    loadRecruiterData();
};

// Load Recruiter Data
function loadRecruiterData() {
    if (!currentRecruiter) return;

    // Update welcome message
    document.getElementById('recruiterWelcome').textContent = 
        `Welcome, ${currentRecruiter.companyName || currentRecruiter.email}`;

    // Update overview stats
    document.getElementById('companyName').textContent = 
        currentRecruiter.companyName || 'N/A';
    document.getElementById('jobType').textContent = 
        currentRecruiter.jobType || 'N/A';

    // Update profile
    loadProfileData();
    
    // Load total jobs count
    loadTotalJobs();
}

// Load Profile Data
function loadProfileData() {
    const initials = currentRecruiter.companyName 
        ? currentRecruiter.companyName.substring(0, 2).toUpperCase() 
        : 'R';
    
    document.getElementById('avatarInitials').textContent = initials;
    document.getElementById('profileCompanyName').textContent = 
        currentRecruiter.companyName || 'N/A';
    document.getElementById('profileEmail').textContent = 
        currentRecruiter.email || 'N/A';
    document.getElementById('profileId').textContent = 
        currentRecruiter.id || currentRecruiter.recruiterId || 'N/A';
    document.getElementById('profileCompany').textContent = 
        currentRecruiter.companyName || 'N/A';
    document.getElementById('profileEmailDetail').textContent = 
        currentRecruiter.email || 'N/A';
    document.getElementById('profileJobType').textContent = 
        currentRecruiter.jobType || 'N/A';
}

// Load Total Jobs Count
async function loadTotalJobs() {
    if (!currentRecruiter || !currentRecruiter.id) {
        console.log('Recruiter ID not found');
        return;
    }

    try {
        const response = await fetch(
            `${RECRUITER_API}/jobPosted/${currentRecruiter.id}`
        );
        
        if (response.ok) {
            const jobIds = await response.json();
            const totalJobs = jobIds.length;
            document.getElementById('totalJobs').textContent = totalJobs;
            document.getElementById('profileTotalJobs').textContent = totalJobs;
        }
    } catch (error) {
        console.error('Error loading total jobs:', error);
    }
}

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

// Handle Post Job
async function handlePostJob() {
    if (!currentRecruiter) {
        alert('Please login first');
        return;
    }

    const jobTitle = document.getElementById('jobTitle').value.trim();
    const company = document.getElementById('jobCompany').value.trim();
    const salary = document.getElementById('jobSalary').value.trim();
    const description = document.getElementById('jobDescription').value.trim();
    const location = document.getElementById('jobLocation').value.trim();
    const employmentType = document.getElementById('jobEmploymentType').value;

    if (!jobTitle || !company || !salary || !description || !location) {
        alert('Please fill all required fields');
        return;
    }

    const jobData = {
        jobTitle: jobTitle,
        company: company,
        salary: salary,
        description: description,
        location: location,
        employmentType: employmentType || 'Full-time',
        recruiterId: currentRecruiter.id || currentRecruiter.recruiterId
    };

    try {
        const response = await fetch(`${RECRUITER_API}/postJob`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(jobData)
        });

        const message = await response.text();
        alert(message);

        if (response.ok) {
            // Clear form
            document.getElementById('jobTitle').value = '';
            document.getElementById('jobCompany').value = '';
            document.getElementById('jobSalary').value = '';
            document.getElementById('jobDescription').value = '';
            document.getElementById('jobLocation').value = '';
            document.getElementById('jobEmploymentType').value = '';
            
            // Reload stats
            loadTotalJobs();
        }
    } catch (error) {
        alert('Error posting job: ' + error.message);
    }
}

// Load My Posted Jobs
async function loadMyPostedJobs() {
    if (!currentRecruiter || !currentRecruiter.id) {
        alert('Recruiter ID not found. Please login again.');
        return;
    }

    const container = document.getElementById('postedJobsContainer');
    container.innerHTML = '<div class="empty-message">Loading jobs...</div>';

    try {
        const response = await fetch(
            `${RECRUITER_API}/jobPosted/${currentRecruiter.id}`
        );
        
        if (!response.ok) {
            throw new Error('Failed to load jobs');
        }

        const jobIds = await response.json();

        if (jobIds.length === 0) {
            container.innerHTML = '<div class="empty-message">No jobs posted yet</div>';
            return;
        }

        container.innerHTML = '';

        // Fetch details for each job
        for (const jobId of jobIds) {
            try {
                const jobResponse = await fetch(`${JOB_API}/${jobId}`);
                
                if (jobResponse.ok) {
                    const job = await jobResponse.json();

                    const card = document.createElement('div');
                    card.className = 'job-card';
                    card.innerHTML = `
                        <h3>${job.jobTitle || 'Job Title'}</h3>
                        <p><strong>Company:</strong> ${job.company || 'N/A'}</p>
                        <p><strong>Salary:</strong> ${job.salary || 'N/A'}</p>
                        <p><strong>Location:</strong> ${job.location || 'N/A'}</p>
                        <p><strong>Type:</strong> ${job.employmentType || 'N/A'}</p>
                        <p><strong>Description:</strong> ${job.description || 'N/A'}</p>
                        <span class="job-id">Job ID: ${jobId}</span>
                    `;
                    container.appendChild(card);
                }
            } catch (error) {
                console.error(`Error fetching job ${jobId}:`, error);
            }
        }

        if (container.children.length === 0) {
            container.innerHTML = '<div class="empty-message">No job details available</div>';
        }
    } catch (error) {
        alert('Error loading posted jobs: ' + error.message);
        container.innerHTML = '<div class="empty-message">Failed to load jobs</div>';
    }
}

// Logout
function handleLogout() {
    if (confirm('Are you sure you want to logout?')) {
        localStorage.clear();
        window.location.href = 'login.html';
    }
}