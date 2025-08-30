protectPage();
// Sign out functionality
function signout() {
  if (confirm("Are you sure you want to sign out?")) {
    window.location.href = "../index.html";
  }
}

document.addEventListener('DOMContentLoaded', function () {
  const signoutBtn = document.querySelector('.signout');
  if (signoutBtn) signoutBtn.addEventListener('click', signout);

  // Course action buttons
  const courseButtons = document.querySelectorAll('.btn-action');
  courseButtons.forEach(button => {
    button.addEventListener('click', function () {
      const courseCard = this.closest('.course-card');
      const courseTitle = courseCard.querySelector('h3').textContent;
      const buttonText = this.textContent.trim();
      handleCourseAction(courseTitle, buttonText, courseCard);
    });
  });

  addCourseCardInteractions();
  animateProgressBars();
});

// Handle actions
function handleCourseAction(courseTitle, buttonText, courseCard) {
  const courseName = courseTitle.split(' ').slice(0, 3).join(' ');

  switch (buttonText) {
    case 'Review':
      alert(`Opening review for: ${courseName}`);
      break;

    case 'Continue':
      alert(`Continuing: ${courseName}`);
      updateCourseProgress(courseCard, 75);
      break;

    case 'Start':
      if (confirm(`Start learning: ${courseName}?`)) {
        startCourse(courseCard, courseName);
      }
      break;

    default:
      console.log('Unknown action:', buttonText);
  }
}

// Start a course
function startCourse(courseCard, courseName) {
  const badge = courseCard.querySelector('.badge');
  const button = courseCard.querySelector('.btn-action');

  if (badge) {
    badge.textContent = 'In Progress';
    badge.className = 'badge inprogress';
  }
  if (button) {
    button.innerHTML = '<i class="fa-solid fa-wand-magic-sparkles"></i> Continue';
  }

  const existingProgress = courseCard.querySelector('.progress');
  if (!existingProgress) addProgressBar(courseCard, 5);

  updateOverallProgress();
  alert(`You've started: ${courseName}!`);
}

// Add progress bar
function addProgressBar(courseCard, percent = 0) {
  const courseInfo = courseCard.querySelector('.course-info');
  const html = `
    <div class="progress">
      <div class="progress-header">
        <span>Progress</span>
        <span class="progress-text">${percent}% Complete</span>
      </div>
      <div class="progress-bar small">
        <div class="progress-fill" style="--progress:${percent}%"></div>
      </div>
    </div>
  `;
  courseInfo.insertAdjacentHTML('beforeend', html);
}

// Update progress
function updateCourseProgress(courseCard, newProgress) {
  const progressText = courseCard.querySelector('.progress-text');
  const progressFill = courseCard.querySelector('.progress-fill');

  if (progressText && progressFill) {
    progressText.textContent = `${newProgress}% Complete`;
    progressFill.style.setProperty('--progress', `${newProgress}%`);
    if (newProgress >= 100) {
      const badge = courseCard.querySelector('.badge');
      const button = courseCard.querySelector('.btn-action');
      if (badge) {
        badge.textContent = 'Completed';
        badge.className = 'badge completed';
      }
      if (button) {
        button.innerHTML = '<i class="fa-solid fa-wand-magic-sparkles"></i> Review';
      }
    }
  }
  updateOverallProgress();
}

// Update overall progress
function updateOverallProgress() {
  const allBars = document.querySelectorAll('.course-card .progress-fill');
  let total = 0, count = 0;

  allBars.forEach(bar => {
    const val = bar.style.getPropertyValue('--progress');
    if (val) {
      total += parseInt(val);
      count++;
    }
  });

  if (count > 0) {
    const avg = Math.round(total / count);
    const overallBar = document.querySelector('.card .progress-fill');
    const overallText = document.querySelector('.card .progress-text');
    if (overallBar && overallText) {
      overallBar.style.setProperty('--progress', `${avg}%`);
      overallText.textContent = `${avg}% Complete`;
    }
  }
}

// Hover effects
function addCourseCardInteractions() {
  const cards = document.querySelectorAll('.course-card');
  cards.forEach(card => {
    card.addEventListener('mouseenter', () => {
      card.style.transform = 'translateY(-2px)';
      card.style.boxShadow = '0 4px 12px rgba(106, 13, 173, 0.15)';
      card.style.transition = 'all 0.3s ease';
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = 'translateY(0)';
      card.style.boxShadow = 'none';
    });
  });
}

// Animate progress bars
function animateProgressBars() {
  const bars = document.querySelectorAll('.progress-fill');
  bars.forEach((bar, i) => {
    const progress = bar.style.getPropertyValue('--progress') || '0%';
    bar.style.setProperty('--progress', '0%');
    setTimeout(() => {
      bar.style.transition = 'width 1s ease-in-out';
      bar.style.setProperty('--progress', progress);
    }, i * 200);
  });
}
