// Dark and Light Mode Toggle
const themeToggle = document.getElementById('theme-toggle');
const body = document.body;

// Check for saved theme preference
const savedTheme = localStorage.getItem('theme');
if (savedTheme) {
    body.classList.add(savedTheme);
    updateButtonIcon();
}

// Toggle theme on button click
themeToggle.addEventListener('click', () => {
    body.classList.toggle('light-mode');
    const currentTheme = body.classList.contains('light-mode') ? 'light-mode' : '';
    localStorage.setItem('theme', currentTheme);
    updateButtonIcon();
});

// Update button icon based on current theme
function updateButtonIcon() {
    if (body.classList.contains('light-mode')) {
        themeToggle.textContent = '☀️'; // Sun for light mode
    } else {
        themeToggle.textContent = '🌙'; // Moon for dark mode
    }
}

// Initial button icon
updateButtonIcon();