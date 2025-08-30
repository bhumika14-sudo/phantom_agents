protectPage();
// Strength Selection Page JavaScript

// Sign out functionality
function signout() {
    if (confirm("Are you sure you want to sign out?")) {
        // In a real environment, clear session data
        // sessionStorage.clear();
        // localStorage.clear();
        
        // Navigate to login page
        window.location.href = "../index.html";
    }
}

// Initialize page functionality
document.addEventListener('DOMContentLoaded', function () {
    initializeNavigation();
    initializeStrengthSelection();
    initializeAccessibility();
});

// Initialize navigation functionality
function initializeNavigation() {
    // Add sign out event listener
    const signoutBtn = document.querySelector('.signout');
    if (signoutBtn) {
        signoutBtn.addEventListener('click', signout);
    }

    // Get the navigation buttons by their IDs
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');

    // Add click event listener to the "Previous" button
    if (prevBtn) {
        prevBtn.addEventListener('click', function () {
            addLoadingState(this);
            // Navigate back to the interests page
            setTimeout(() => {
                window.location.href = "../pages/desktop_3_interests.html";
            }, 500);
        });
    } else {
        console.warn("Previous button not found with ID 'prevBtn'");
    }

    // Add click event listener to the "Next" button
    if (nextBtn) {
        nextBtn.addEventListener('click', function () {
            handleNextButtonClick(this);
        });
    } else {
        console.warn("Next button not found with ID 'nextBtn'");
    }
}

// Handle next button click
function handleNextButtonClick(button) {
    // Collect selected strengths before navigating
    const selectedStrengths = collectSelectedStrengths();
    
    // Validate that at least one strength is selected
    if (selectedStrengths.length === 0) {
        showValidationError("Please select at least one strength before proceeding!");
        return;
    }

    // Show loading state
    addLoadingState(button);

    // Store the collected data for the next page (in a real environment)
    // sessionStorage.setItem('userStrengths', JSON.stringify(selectedStrengths));
    
    // Log the collected data for debugging
    console.log("Selected Strengths:", selectedStrengths);

    // Navigate to the next page
    setTimeout(() => {
        window.location.href = "../pages/desktop_8_personality.html";
    }, 500);
}

// Function to collect the user's selected strengths
function collectSelectedStrengths() {
    const strengths = [];
    const checkboxes = document.querySelectorAll('.strength-options input[type="checkbox"]');
    
    if (checkboxes.length === 0) {
        console.warn("No strength checkboxes found");
        return [];
    }

    return collectFromCheckboxes(checkboxes);
}

// Helper function to collect data from checkboxes
function collectFromCheckboxes(checkboxes) {
    const strengths = [];
    
    checkboxes.forEach(checkbox => {
        if (checkbox.checked) {
            // Get the text from the parent label element
            const label = checkbox.closest('label');
            if (label) {
                const strengthText = label.textContent.trim();
                strengths.push(strengthText);
            }
        }
    });
    
    return strengths;
}

// Initialize strength selection functionality
function initializeStrengthSelection() {
    addStrengthSelectionEffects();
    
    // Add real-time selection count updates
    document.addEventListener('change', function (e) {
        if (e.target.type === 'checkbox' && e.target.closest('.strength-options')) {
            updateSelectionCount();
            updateSelectedStyles();
        }
    });

    // Initial count display
    updateSelectionCount();
}

// Add visual feedback for strength selections
function addStrengthSelectionEffects() {
    const strengthOptions = document.querySelectorAll('.strength-options label');
    
    strengthOptions.forEach(option => {
        const checkbox = option.querySelector('input[type="checkbox"]');
        
        if (checkbox) {
            // Add change event for visual feedback
            checkbox.addEventListener('change', function () {
                updateLabelStyle(option, this.checked);
            });

            // Add transition for smooth effects
            option.style.transition = 'all 0.3s ease';

            // Handle click on the entire option area
            option.addEventListener('click', function (e) {
                if (e.target !== checkbox) {
                    checkbox.checked = !checkbox.checked;
                    checkbox.dispatchEvent(new Event('change'));
                }
            });

            // Add keyboard support
            option.addEventListener('keydown', function (e) {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    checkbox.checked = !checkbox.checked;
                    checkbox.dispatchEvent(new Event('change'));
                }
            });

            // Make label focusable
            option.setAttribute('tabindex', '0');
        }
    });
}

// Update label styling based on selection state
function updateLabelStyle(label, isSelected) {
    if (isSelected) {
        label.classList.add('selected');
    } else {
        label.classList.remove('selected');
    }
}

// Update all selected styles
function updateSelectedStyles() {
    const checkboxes = document.querySelectorAll('.strength-options input[type="checkbox"]');
    
    checkboxes.forEach(checkbox => {
        const label = checkbox.closest('label');
        if (label) {
            updateLabelStyle(label, checkbox.checked);
        }
    });
}

// Function to show and update selection count
function updateSelectionCount() {
    const selectedCount = document.querySelectorAll('.strength-options input[type="checkbox"]:checked').length;
    let countDisplay = document.querySelector('.selection-count');
    
    if (!countDisplay) {
        countDisplay = document.createElement('div');
        countDisplay.className = 'selection-count';
        document.body.appendChild(countDisplay);
    }
    
    if (selectedCount > 0) {
        countDisplay.textContent = `${selectedCount} strength${selectedCount === 1 ? '' : 's'} selected`;
        countDisplay.style.display = 'block';
    } else {
        countDisplay.style.display = 'none';
    }
}

// Show validation error
function showValidationError(message) {
    // Create or update error message
    let errorDisplay = document.querySelector('.error-message');
    
    if (!errorDisplay) {
        errorDisplay = document.createElement('div');
        errorDisplay.className = 'error-message';
        errorDisplay.style.cssText = `
            position: fixed;
            top: 20px;
            left: 50%;
            transform: translateX(-50%);
            background: #f56565;
            color: white;
            padding: 15px 25px;
            border-radius: 8px;
            font-size: 14px;
            font-weight: bold;
            z-index: 1001;
            box-shadow: 0 4px 20px rgba(245, 101, 101, 0.3);
            animation: slideDown 0.3s ease;
        `;
        document.body.appendChild(errorDisplay);
    }
    
    errorDisplay.textContent = message;
    errorDisplay.style.display = 'block';
    
    // Auto-hide after 3 seconds
    setTimeout(() => {
        if (errorDisplay) {
            errorDisplay.style.animation = 'slideUp 0.3s ease';
            setTimeout(() => {
                errorDisplay.style.display = 'none';
            }, 300);
        }
    }, 3000);
}

// Add loading state to button
function addLoadingState(button) {
    if (button.classList.contains('loading')) return;
    
    const originalText = button.innerHTML;
    button.classList.add('loading');
    button.disabled = true;
    
    // Restore button after navigation or timeout
    setTimeout(() => {
        if (button) {
            button.innerHTML = originalText;
            button.classList.remove('loading');
            button.disabled = false;
        }
    }, 2000);
}

// Initialize accessibility features
function initializeAccessibility() {
    // Add ARIA labels
    const strengthsSection = document.querySelector('.strengths');
    if (strengthsSection) {
        strengthsSection.setAttribute('role', 'group');
        strengthsSection.setAttribute('aria-labelledby', 'strengths-heading');
        
        const heading = strengthsSection.querySelector('h2');
        if (heading) {
            heading.id = 'strengths-heading';
        }
    }
    
    // Add ARIA labels to checkboxes
    const checkboxes = document.querySelectorAll('.strength-options input[type="checkbox"]');
    checkboxes.forEach((checkbox, index) => {
        const label = checkbox.closest('label');
        if (label) {
            const labelText = label.textContent.trim();
            checkbox.setAttribute('aria-label', labelText);
            checkbox.id = `strength-${index}`;
        }
    });
    
    // Add progress bar accessibility
    const progressBar = document.querySelector('.progress-fill');
    if (progressBar) {
        const progressWrapper = progressBar.closest('.progress-wrapper');
        if (progressWrapper) {
            progressWrapper.setAttribute('role', 'progressbar');
            progressWrapper.setAttribute('aria-valuenow', '75');
            progressWrapper.setAttribute('aria-valuemin', '0');
            progressWrapper.setAttribute('aria-valuemax', '100');
            progressWrapper.setAttribute('aria-label', 'Profile completion progress');
        }
    }
}

// Handle browser back button
window.addEventListener('popstate', function(e) {
    // Handle back button navigation if needed
    console.log('Back button pressed');
});

// Prevent form submission on Enter key (if form is added later)
document.addEventListener('keydown', function(e) {
    if (e.key === 'Enter' && e.target.type !== 'checkbox' && e.target.type !== 'button') {
        const nextBtn = document.getElementById('nextBtn');
        if (nextBtn && !nextBtn.disabled) {
            e.preventDefault();
            nextBtn.click();
        }
    }
});

// Add CSS animations dynamically
function addAnimations() {
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideDown {
            from {
                transform: translate(-50%, -100%);
                opacity: 0;
            }
            to {
                transform: translate(-50%, 0);
                opacity: 1;
            }
        }
        
        @keyframes slideUp {
            from {
                transform: translate(-50%, 0);
                opacity: 1;
            }
            to {
                transform: translate(-50%, -100%);
                opacity: 0;
            }
        }
        
        @keyframes pulse {
            0% { transform: scale(1); }
            50% { transform: scale(1.05); }
            100% { transform: scale(1); }
        }
        
        .strength-options label:active {
            animation: pulse 0.2s ease;
        }
    `;
    document.head.appendChild(style);
}

// Initialize animations
addAnimations();

// Export functions for external use if needed
window.StrengthsPage = {
    collectSelectedStrengths,
    signout,
    addStrengthSelectionEffects,
    updateSelectionCount,
    showValidationError
};

// Debug helper
window.debugStrengths = function() {
    console.log('Selected strengths:', collectSelectedStrengths());
    console.log('Total checkboxes:', document.querySelectorAll('.strength-options input[type="checkbox"]').length);
    console.log('Selected checkboxes:', document.querySelectorAll('.strength-options input[type="checkbox"]:checked').length);
};