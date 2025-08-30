// auth.js - Include this file on ALL pages

// Check if user is logged in
function isLoggedIn() {
    return localStorage.getItem('userLoggedIn') === 'true';
}

// Demo authentication function
function authenticateUser(email, password) {
    // Demo users - replace with backend API call
    const demoUsers = [
        { email: 'demo@nextstep.com', password: 'demo123' },
        { email: 'user@test.com', password: 'password' },
        { email: 'arshiarya2006@gmail.com', password: '123456' } // Added your email
    ];
    
    return demoUsers.some(user => user.email === email && user.password === password);
}

// Login user
function loginUser() {
    localStorage.setItem('userLoggedIn', 'true');
}

// Logout user
function logoutUser() {
    localStorage.removeItem('userLoggedIn');
    window.location.reload(); // Just refresh the page
}

// Protect pages that require login
function protectPage() {
    if (!isLoggedIn()) {
        alert('Please login to access this page');
        window.location.href = '../pages/desktop_11_login.html';
    }
}

// Update navigation based on login status
function updateNavigation() {
    const isUserLoggedIn = isLoggedIn();
    const navLinks = document.querySelector('.links');
    const signoutBtn = document.querySelector('.signout');
    
    // Detect if we're in pages folder or root
    const isInPagesFolder = window.location.pathname.includes('/pages/');
    const pathPrefix = isInPagesFolder ? '../' : '';

    if (isUserLoggedIn) {
        // Show logged-in navigation
        if (navLinks) {
            navLinks.innerHTML = `
                <a href="${pathPrefix}pages/desktop_2_profile.html">Profile</a>
                <a href="${pathPrefix}pages/desktop10_dashboard.html">Dashboard</a>
                <a href="${pathPrefix}pages/desktop_5_skills.html">Skills</a>
                <a href="${pathPrefix}pages/desktop6_internships_saved.html">Internships</a>
            `;
        }
        if (signoutBtn) {
            signoutBtn.style.display = 'block';
            signoutBtn.onclick = logoutUser;
        }
    } else {
        // Show guest navigation
        if (navLinks) {
            navLinks.innerHTML = `
                <a href="${pathPrefix}index.html">Home</a>
                <a href="${pathPrefix}pages/desktop_11_login.html">Login</a>
                <a href="${pathPrefix}pages/signup.html">Sign Up</a>
            `;
        }
        if (signoutBtn) {
            signoutBtn.style.display = 'none';
        }
    }
}

// Run when page loads
document.addEventListener('DOMContentLoaded', function() {
    updateNavigation();
});