// ============================================
// CodeRetro - JavaScript Functionality
// ============================================

// ==================== DOM ELEMENTS ====================
const navToggle = document.querySelector('.nav-toggle');
const navList = document.querySelector('.nav-list');
const navLinks = document.querySelectorAll('.nav-link');
const contactForm = document.querySelector('.contact-form');

// ==================== MOBILE NAVIGATION ====================
/**
 * Toggle mobile navigation menu
 */
function toggleMobileNav() {
    const isExpanded = navToggle.getAttribute('aria-expanded') === 'true';

    // Toggle aria-expanded attribute
    navToggle.setAttribute('aria-expanded', !isExpanded);

    // Toggle active class on nav list
    navList.classList.toggle('active');

    // Animate hamburger menu
    const spans = navToggle.querySelectorAll('span');
    spans.forEach((span, index) => {
        if (navList.classList.contains('active')) {
            // Transform to X
            if (index === 0) span.style.transform = 'rotate(45deg) translate(5px, 5px)';
            if (index === 1) span.style.opacity = '0';
            if (index === 2) span.style.transform = 'rotate(-45deg) translate(7px, -6px)';
        } else {
            // Reset to hamburger
            span.style.transform = 'none';
            span.style.opacity = '1';
        }
    });
}

// Event listener for nav toggle button
if (navToggle) {
    navToggle.addEventListener('click', toggleMobileNav);
}

// Close mobile nav when clicking on a nav link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        if (window.innerWidth <= 600 && navList.classList.contains('active')) {
            toggleMobileNav();
        }
    });
});

// ==================== SMOOTH SCROLLING ====================
/**
 * Smooth scroll to anchor links
 */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');

        // Skip if href is just "#" (form action)
        if (href === '#') return;

        e.preventDefault();

        const target = document.querySelector(href);

        if (target) {
            const headerOffset = 80; // Height of sticky header
            const elementPosition = target.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// ==================== FORM HANDLING ====================
/**
 * Handle contact form submission
 */
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();

        // Get form data
        const formData = new FormData(this);
        const name = formData.get('name');
        const email = formData.get('email');
        const message = formData.get('message');

        // Simulate form submission (replace with actual API call)
        console.log('Form submitted:', { name, email, message });

        // Show success message
        showFormMessage('Message transmitted successfully! We\'ll respond at terminal velocity.', 'success');

        // Reset form
        this.reset();
    });
}

/**
 * Display form submission message
 */
function showFormMessage(message, type) {
    // Remove existing message if any
    const existingMessage = document.querySelector('.form-message');
    if (existingMessage) {
        existingMessage.remove();
    }

    // Create message element
    const messageDiv = document.createElement('div');
    messageDiv.className = `form-message form-message-${type}`;
    messageDiv.textContent = `> ${message}`;
    messageDiv.style.cssText = `
        font-family: var(--font-mono);
        font-size: 1.1rem;
        padding: 1rem;
        margin-top: 1rem;
        border: 2px solid ${type === 'success' ? 'var(--neon-green)' : 'var(--neon-pink)'};
        color: ${type === 'success' ? 'var(--neon-green)' : 'var(--neon-pink)'};
        background-color: var(--bg-card);
        animation: fade-in-up 0.3s ease-out;
    `;

    // Insert message after form
    contactForm.appendChild(messageDiv);

    // Remove message after 5 seconds
    setTimeout(() => {
        messageDiv.style.animation = 'fade-out 0.3s ease-out';
        setTimeout(() => messageDiv.remove(), 300);
    }, 5000);
}

// ==================== SCROLL ANIMATIONS ====================
/**
 * Add animation class to elements when they come into viewport
 */
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
        }
    });
}, observerOptions);

// Observe feature and project cards
document.querySelectorAll('.feature-card, .project-card').forEach(card => {
    observer.observe(card);
});

// ==================== KEYBOARD NAVIGATION ====================
/**
 * Enhanced keyboard navigation for accessibility
 */
document.addEventListener('keydown', function(e) {
    // Escape key closes mobile nav
    if (e.key === 'Escape' && navList.classList.contains('active')) {
        toggleMobileNav();
    }
});

// ==================== TERMINAL TYPING EFFECT ====================
/**
 * Optional: Add typing effect to hero subtitle
 */
function typeWriter(element, text, speed = 100) {
    let i = 0;
    const originalText = text;
    element.textContent = '';

    function type() {
        if (i < originalText.length) {
            element.textContent += originalText.charAt(i);
            i++;
            setTimeout(type, speed);
        } else {
            // Add blinking cursor after typing is complete
            const cursor = document.querySelector('.cursor');
            if (cursor) cursor.style.display = 'inline-block';
        }
    }

    type();
}

// Uncomment to enable typing effect on page load
// window.addEventListener('load', () => {
//     const subtitle = document.querySelector('.hero-subtitle');
//     if (subtitle) {
//         const text = subtitle.textContent;
//         const cursor = document.querySelector('.cursor');
//         if (cursor) cursor.style.display = 'none';
//         typeWriter(subtitle, text, 50);
//     }
// });

// ==================== GLITCH EFFECT ON HOVER ====================
/**
 * Add glitch effect to project cards on hover
 */
function addGlitchEffect() {
    const projectCards = document.querySelectorAll('.project-card');

    projectCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            const title = this.querySelector('.project-title');
            if (title) {
                const originalText = title.textContent;
                const glitchChars = '!<>-_\\/[]{}—=+*^?#________';

                let iteration = 0;
                const glitchInterval = setInterval(() => {
                    title.textContent = originalText
                        .split('')
                        .map((char, index) => {
                            if (index < iteration) {
                                return originalText[index];
                            }
                            return glitchChars[Math.floor(Math.random() * glitchChars.length)];
                        })
                        .join('');

                    iteration += 1/3;

                    if (iteration >= originalText.length) {
                        clearInterval(glitchInterval);
                        title.textContent = originalText;
                    }
                }, 30);
            }
        });
    });
}

// Initialize glitch effect
addGlitchEffect();

// ==================== TERMINAL COMMAND EASTER EGG ====================
/**
 * Secret terminal commands (easter egg)
 */
let commandBuffer = '';
let lastKeyTime = Date.now();

document.addEventListener('keypress', function(e) {
    const currentTime = Date.now();

    // Reset buffer if more than 2 seconds between keypresses
    if (currentTime - lastKeyTime > 2000) {
        commandBuffer = '';
    }

    lastKeyTime = currentTime;
    commandBuffer += e.key.toLowerCase();

    // Check for secret commands
    if (commandBuffer.includes('hack')) {
        console.log('%c> ACCESS GRANTED', 'color: #00ff41; font-size: 20px; font-family: monospace;');
        console.log('%c> Welcome to CodeRetro Terminal v1.0', 'color: #00ffff; font-family: monospace;');
        console.log('%c> Type "help" for available commands', 'color: #00ff41; font-family: monospace;');
        commandBuffer = '';
    }

    if (commandBuffer.includes('retro')) {
        // Intensify CRT effect
        const crtGlow = document.querySelector('.crt-glow');
        if (crtGlow) {
            crtGlow.style.background = 'radial-gradient(ellipse at center, rgba(0, 255, 65, 0.1) 0%, transparent 70%)';
            setTimeout(() => {
                crtGlow.style.background = 'radial-gradient(ellipse at center, rgba(0, 255, 65, 0.02) 0%, transparent 70%)';
            }, 2000);
        }
        commandBuffer = '';
    }
});

// ==================== CONSOLE WELCOME MESSAGE ====================
/**
 * Display ASCII art and welcome message in browser console
 */
console.log('%c' + `
╔═══════════════════════════════════════════════╗
║                                               ║
║     ██████╗ ██████╗ ██████╗ ███████╗          ║
║    ██╔════╝██╔═══██╗██╔══██╗██╔════╝          ║
║    ██║     ██║   ██║██║  ██║█████╗            ║
║    ██║     ██║   ██║██║  ██║██╔══╝            ║
║    ╚██████╗╚██████╔╝██████╔╝███████╗          ║
║     ╚═════╝ ╚═════╝ ╚═════╝ ╚══════╝          ║
║                                               ║
║    ██████╗ ███████╗████████╗██████╗  ██████╗  ║
║    ██╔══██╗██╔════╝╚══██╔══╝██╔══██╗██╔═══██╗ ║
║    ██████╔╝█████╗     ██║   ██████╔╝██║   ██║ ║
║    ██╔══██╗██╔══╝     ██║   ██╔══██╗██║   ██║ ║
║    ██║  ██║███████╗   ██║   ██║  ██║╚██████╔╝ ║
║    ╚═╝  ╚═╝╚══════╝   ╚═╝   ╚═╝  ╚═╝ ╚═════╝  ║
║                                               ║
║   > System Initialized                        ║
║   > Terminal Ready                            ║
║   > Easter eggs enabled                       ║
║                                               ║
║   Try typing "hack" or "retro" anywhere...    ║
║                                               ║
╚═══════════════════════════════════════════════╝
`, 'color: #00ff41; font-family: monospace; font-size: 12px;');

console.log('%c> Welcome, Developer!', 'color: #00ffff; font-size: 16px; font-family: monospace;');
console.log('%c> Built with retro aesthetics and modern tech', 'color: #00ff41; font-family: monospace;');

// ==================== PERFORMANCE MONITORING ====================
/**
 * Log page load performance
 */
window.addEventListener('load', () => {
    if (window.performance && window.performance.timing) {
        const loadTime = window.performance.timing.loadEventEnd - window.performance.timing.navigationStart;
        console.log(`%c> Page loaded in ${loadTime}ms`, 'color: #00ffff; font-family: monospace;');
    }
});

// ==================== UTILITY FUNCTIONS ====================
/**
 * Debounce function for performance optimization
 */
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

/**
 * Check if element is in viewport
 */
function isInViewport(element) {
    const rect = element.getBoundingClientRect();
    return (
        rect.top >= 0 &&
        rect.left >= 0 &&
        rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
        rect.right <= (window.innerWidth || document.documentElement.clientWidth)
    );
}

// ==================== OPTIONAL: DARK MODE TOGGLE ====================
/**
 * Advanced color scheme toggler
 * Note: The site is already dark by default, but this allows switching to alternative color schemes
 */
let currentScheme = 'green'; // Default scheme

function toggleColorScheme() {
    const schemes = {
        green: {
            primary: '#00ff41',
            secondary: '#00ffff',
            accent: '#ff006e'
        },
        blue: {
            primary: '#0080ff',
            secondary: '#00ffff',
            accent: '#ff00ff'
        },
        amber: {
            primary: '#ffaa00',
            secondary: '#ff6600',
            accent: '#00ffff'
        }
    };

    const schemeKeys = Object.keys(schemes);
    const currentIndex = schemeKeys.indexOf(currentScheme);
    const nextIndex = (currentIndex + 1) % schemeKeys.length;
    currentScheme = schemeKeys[nextIndex];

    const newScheme = schemes[currentScheme];

    document.documentElement.style.setProperty('--neon-green', newScheme.primary);
    document.documentElement.style.setProperty('--neon-cyan', newScheme.secondary);
    document.documentElement.style.setProperty('--neon-pink', newScheme.accent);

    console.log(`%c> Color scheme changed to: ${currentScheme.toUpperCase()}`, 'color: ' + newScheme.primary + '; font-family: monospace;');
}

// Add keyboard shortcut to toggle color scheme (Ctrl + Shift + C)
document.addEventListener('keydown', (e) => {
    if (e.ctrlKey && e.shiftKey && e.key === 'C') {
        toggleColorScheme();
    }
});

// ==================== INITIALIZATION ====================
/**
 * Initialize all functionality when DOM is ready
 */
document.addEventListener('DOMContentLoaded', function() {
    console.log('%c> All systems operational', 'color: #00ff41; font-family: monospace;');
    console.log('%c> Press Ctrl+Shift+C to cycle color schemes', 'color: #00ffff; font-family: monospace;');

    // Add fade-in class to prevent FOUC (Flash of Unstyled Content)
    document.body.style.opacity = '1';
});

// Fade-out animation for CSS
@keyframes fade-out {
    from {
        opacity: 1;
        transform: translateY(0);
    }
    to {
        opacity: 0;
        transform: translateY(-10px);
    }
}
