// Redirect if already logged in
if (isLoggedIn()) {
    window.location.href = '../index.html';
}

document.getElementById('signupForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const btn = document.querySelector('.login-btn');
    btn.textContent = 'Creating Account...';
    btn.disabled = true;
    
    setTimeout(() => {
        // In real app, this would call backend API
        alert('Account created! Please login.');
        window.location.href = '../pages/desktop_11_login.html';
    }, 1500);
});