// Dark Mode / Light Mode Theme Toggle

const themeToggle = document.getElementById('theme-toggle');
const htmlElement = document.documentElement;

// Initialize theme on page load
initializeTheme();

function initializeTheme() {
    // Check system preference and local storage
    const savedTheme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

    let theme = 'light';

    if (savedTheme) {
        // Use saved preference
        theme = savedTheme;
    } else if (prefersDark) {
        // Use system preference
        theme = 'dark';
    }

    // Apply theme
    applyTheme(theme);
}

function applyTheme(theme) {
    if (theme === 'dark') {
        htmlElement.classList.add('dark-mode');
        document.body.classList.add('dark-mode');
        localStorage.setItem('theme', 'dark');
        updateThemeIcon('light'); // Show light icon to switch to light
    } else {
        htmlElement.classList.remove('dark-mode');
        document.body.classList.remove('dark-mode');
        localStorage.setItem('theme', 'light');
        updateThemeIcon('dark'); // Show dark icon to switch to dark
    }

    // Trigger animation
    animateThemeSwitch();
}

function updateThemeIcon(nextTheme) {
    if (themeToggle) {
        const icon = themeToggle.querySelector('i');
        if (nextTheme === 'light') {
            icon.classList.remove('fa-moon');
            icon.classList.add('fa-sun');
        } else {
            icon.classList.remove('fa-sun');
            icon.classList.add('fa-moon');
        }
    }
}

function animateThemeSwitch() {
    if (themeToggle) {
        themeToggle.style.transform = 'rotate(20deg)';
        setTimeout(() => {
            themeToggle.style.transform = 'rotate(0deg)';
        }, 300);
    }
}

// Toggle theme on button click
if (themeToggle) {
    themeToggle.addEventListener('click', () => {
        const currentTheme = localStorage.getItem('theme') || 'light';
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        applyTheme(newTheme);

        // Track theme change
        if (typeof gtag !== 'undefined') {
            gtag('event', 'theme_change', {
                'theme': newTheme
            });
        }
    });
}

// Listen to system theme changes
window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
    const savedTheme = localStorage.getItem('theme');
    if (!savedTheme) {
        // Only auto-switch if no saved preference
        applyTheme(e.matches ? 'dark' : 'light');
    }
});

// CSS Variables for theme switching (already in style.css but can be enhanced here)
const themeColors = {
    light: {
        'primary-color': '#6B5DFF',
        'secondary-color': '#FF6B6B',
        'accent-color': '#4ECDC4',
        'text-dark': '#1a1a2e',
        'text-light': '#f8f9fa',
        'bg-dark': '#0f0f1e',
        'bg-light': '#ffffff',
    },
    dark: {
        'primary-color': '#7B6DFF',
        'secondary-color': '#FF8B8B',
        'accent-color': '#5EDDD4',
        'text-dark': '#f8f9fa',
        'text-light': '#1a1a2e',
        'bg-dark': '#0f0f1e',
        'bg-light': '#1a1a2e',
    }
};

// Store theme preference duration
let themeChangedAt = new Date();

// Auto theme switch based on time (optional)
function shouldAutoTheme() {
    const hour = new Date().getHours();
    const isDaytime = hour >= 6 && hour <= 18;
    return isDaytime ? 'light' : 'dark';
}

// Expose theme functions to window for debugging
window.theme = {
    toggle: () => {
        const currentTheme = localStorage.getItem('theme') || 'light';
        applyTheme(currentTheme === 'dark' ? 'light' : 'dark');
    },
    setLight: () => applyTheme('light'),
    setDark: () => applyTheme('dark'),
    getCurrent: () => localStorage.getItem('theme') || 'light',
    reset: () => {
        localStorage.removeItem('theme');
        initializeTheme();
    }
};