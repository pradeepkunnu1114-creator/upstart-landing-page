// Mobile Navigation Toggle
const navToggle = document.getElementById('navToggle');
const navClose = document.getElementById('navClose');
const nav = document.getElementById('nav');

if (navToggle) {
    navToggle.addEventListener('click', () => {
        nav.classList.add('active');
    });
}

if (navClose) {
    navClose.addEventListener('click', () => {
        nav.classList.remove('active');
    });
}

// Close mobile menu when clicking outside
document.addEventListener('click', (e) => {
    if (!nav.contains(e.target) && !navToggle.contains(e.target)) {
        nav.classList.remove('active');
    }
});

// Add active class styling for mobile menu
const style = document.createElement('style');
style.textContent = `
    @media (max-width: 767px) {
        .nav.active {
            display: block;
        }
    }
`;
document.head.appendChild(style);