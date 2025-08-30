// login_script.js - For login page only

// Redirect if already logged in
if (isLoggedIn()) {
    window.location.href = '../index.html';
}

// Login form submission handler
document.getElementById('loginForm').addEventListener('submit', function (e) {
    e.preventDefault();

    // Get form values
    const email = document.querySelector('input[type="email"]').value;
    const password = document.querySelector('input[type="password"]').value;

    // Add loading state
    const btn = document.querySelector('.login-btn');
    const originalText = btn.textContent;
    btn.textContent = 'Signing In...';
    btn.disabled = true;

    // Simulate login process
    setTimeout(() => {
        // Check demo credentials
        if (authenticateUser(email, password)) {
            loginUser(); // Set logged in status
            alert('Login successful!');
            window.location.href = '../index.html'; // Redirect after login
        } else {
            alert('Invalid email or password');
            btn.textContent = originalText;
            btn.disabled = false;
        }
    }, 1500);
});

// Signup link event listener
document.addEventListener('DOMContentLoaded', function() {
    const signupLink = document.querySelector('.signup-link a');
    if (signupLink) {
        signupLink.addEventListener('click', function(e) {
            e.preventDefault();
            window.location.href = '../pages/signup.html'; // Redirect to signup page
        });
    }
});

// Add smooth focus animations for form inputs
document.querySelectorAll('.form-input').forEach(input => {
    input.addEventListener('focus', function () {
        this.parentElement.style.transform = 'scale(1.02)';
    });

    input.addEventListener('blur', function () {
        this.parentElement.style.transform = 'scale(1)';
    });
});