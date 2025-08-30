protectPage();
// Sign out functionality
function signout() {
    if (confirm("Are you sure you want to sign out?")) {
        window.location.href = "../index.html"; // relative path
    }
}

const signoutBtn = document.querySelector('.signout');
if (signoutBtn) {
    signoutBtn.addEventListener('click', signout);
}

// Navigation buttons
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');

if (prevBtn) {
    prevBtn.addEventListener('click', function () {
        window.location.href = "../pages/desktop_2_profile.html";
    });
}

if (nextBtn) {
    nextBtn.addEventListener('click', function () {
        const selectedInterests = collectSelectedInterests();
        if (selectedInterests.length === 0) {
            alert("Please select at least one interest before proceeding!");
            return;
        }
        console.log("Selected Interests:", selectedInterests);
        window.location.href = "../pages/desktop7_strength.html";
    });
}

// Collect selected interests
function collectSelectedInterests() {
    const interests = [];
    const checkboxes = document.querySelectorAll('.interest-option input[type="checkbox"]');
    const otherField = document.querySelector('.other-field input[type="text"]');

    checkboxes.forEach(checkbox => {
        if (checkbox.checked) {
            const label = checkbox.closest('label');
            const interestText = label.innerText.trim();
            interests.push(interestText);
        }
    });

    if (otherField && otherField.value.trim() !== "") {
        interests.push(otherField.value.trim());
    }

    return interests;
}

// Visual feedback for checkboxes
document.addEventListener('DOMContentLoaded', function () {
    const interestOptions = document.querySelectorAll('.interest-option');

    interestOptions.forEach(option => {
        const checkbox = option.querySelector('input[type="checkbox"]');

        checkbox.addEventListener('change', function () {
            if (this.checked) {
                option.style.borderColor = '#6a0dad';
                option.style.backgroundColor = '#f0e6ff';
            } else {
                option.style.borderColor = '#ccc';
                option.style.backgroundColor = 'white';
            }
        });

        option.addEventListener('click', function (e) {
            if (e.target !== checkbox) {
                checkbox.checked = !checkbox.checked;
                checkbox.dispatchEvent(new Event('change'));
            }
        });
    });
});
