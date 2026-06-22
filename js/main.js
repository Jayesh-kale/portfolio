// Main JavaScript - Core Functionality & Initialization

document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    // Initialize AOS
    AOS.init({
        duration: 800,
        offset: 100,
        once: false,
        easing: 'ease-in-out'
    });

    // Initialize Typed.js
    initializeTypedJS();

    // Initialize Swiper
    initializeSwiper();

    // Setup event listeners
    setupScrollProgress();
    setupScrollToTop();
    setupSmoothScroll();
    setupNavbarActive();
    setupLoadingScreen();
    setupCounters();

    // Hide loading screen after page loads
    setTimeout(() => {
        const loadingScreen = document.getElementById('loading-screen');
        if (loadingScreen) {
            loadingScreen.style.opacity = '0';
            loadingScreen.style.visibility = 'hidden';
        }
    }, 2000);
}

// Initialize Typed.js for typing animation
function initializeTypedJS() {
    const typedElement = document.getElementById('typed');
    if (typedElement) {
        const typed = new Typed('#typed', {
            strings: [
                'Full Stack Developer',
                'MERN Stack Developer',
                'Java Developer',
                'Problem Solver',
                'Freelancer'
            ],
            typeSpeed: 60,
            backSpeed: 40,
            backDelay: 1500,
            loop: true,
            cursorChar: '|',
            showCursor: true
        });
    }
}

// Initialize Swiper for testimonials
function initializeSwiper() {
    const testimonialSwiper = new Swiper('.testimonialsSwiper', {
        effect: 'coverflow',
        grabCursor: true,
        centeredSlides: true,
        slidesPerView: 'auto',
        coverflowEffect: {
            rotate: 50,
            stretch: 0,
            depth: 100,
            modifier: 1,
            slideShadows: true,
        },
        pagination: {
            el: '.swiper-pagination',
            clickable: true,
        },
        navigation: {
            nextEl: '.swiper-button-next',
            prevEl: '.swiper-button-prev',
        },
        autoplay: {
            delay: 5000,
            disableOnInteraction: false,
        },
        loop: true,
        breakpoints: {
            640: {
                slidesPerView: 1,
                coverflowEffect: {
                    rotate: 30,
                    depth: 60,
                }
            },
            1024: {
                slidesPerView: 2,
            }
        }
    });
}

// Setup scroll progress bar
function setupScrollProgress() {
    window.addEventListener('scroll', () => {
        const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrolled = (window.scrollY / scrollHeight) * 100;
        const progressBar = document.querySelector('.scroll-progress');
        if (progressBar) {
            progressBar.style.width = scrolled + '%';
        }
    });
}

// Setup scroll to top button
function setupScrollToTop() {
    const scrollToTopBtn = document.getElementById('scroll-to-top');

    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            scrollToTopBtn.classList.add('show');
        } else {
            scrollToTopBtn.classList.remove('show');
        }
    });

    if (scrollToTopBtn) {
        scrollToTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
}

// Setup smooth scrolling for anchor links
function setupSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Setup active navbar link based on scroll position
function setupNavbarActive() {
    window.addEventListener('scroll', () => {
        const sections = document.querySelectorAll('section');
        const navLinks = document.querySelectorAll('.nav-link');

        sections.forEach(section => {
            const top = section.offsetTop - 100;
            const bottom = top + section.offsetHeight;

            if (window.scrollY >= top && window.scrollY <= bottom) {
                navLinks.forEach(link => link.classList.remove('active'));

                const currentLink = document.querySelector(`.nav-link[href*="${section.id}"]`);
                if (currentLink) {
                    currentLink.classList.add('active');
                }
            }
        });

        // Default to home if at top
        if (window.scrollY < 100) {
            navLinks.forEach(link => link.classList.remove('active'));
            document.querySelector('.nav-link[href="index.html"]')?.classList.add('active');
        }
    });
}

// Setup loading screen
function setupLoadingScreen() {
    const loadingScreen = document.getElementById('loading-screen');
    if (loadingScreen) {
        window.addEventListener('load', () => {
            setTimeout(() => {
                loadingScreen.style.opacity = '0';
                loadingScreen.style.visibility = 'hidden';
                loadingScreen.style.transition = 'all 0.5s ease-in-out';
            }, 500);
        });
    }
}

// Animated counters
function setupCounters() {
    const counters = document.querySelectorAll('.stat-number');

    const observerOptions = {
        threshold: 0.5
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
                animateCounter(entry.target);
                entry.target.classList.add('counted');
            }
        });
    }, observerOptions);

    counters.forEach(counter => observer.observe(counter));
}

function animateCounter(element) {
    const target = parseInt(element.getAttribute('data-target'));
    const increment = target / 100;
    let current = 0;

    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current);
        }
    }, 20);
}

// Google Analytics Event Tracking
function trackEvent(eventName, eventData = {}) {
    if (typeof gtag !== 'undefined') {
        gtag('event', eventName, eventData);
    }
}

// Track resume download
document.querySelectorAll('a[download]').forEach(link => {
    link.addEventListener('click', () => {
        trackEvent('download_resume', {
            'page': window.location.pathname
        });
    });
});

// Track WhatsApp clicks
const whatsappButton = document.getElementById('whatsapp-button');
if (whatsappButton) {
    whatsappButton.addEventListener('click', () => {
        trackEvent('whatsapp_click', {
            'timestamp': new Date().toISOString()
        });
    });
}

// Track project clicks
document.querySelectorAll('.project-card a').forEach(link => {
    link.addEventListener('click', () => {
        trackEvent('project_click', {
            'project': link.closest('.project-card').textContent
        });
    });
});

// Track service views
document.querySelectorAll('.service-card').forEach(card => {
    card.addEventListener('click', () => {
        trackEvent('service_view', {
            'service': card.querySelector('h3').textContent
        });
    });
});

// Navbar collapse on mobile when link clicked
const navLinks = document.querySelectorAll('.navbar-collapse .nav-link');
const navbarCollapse = document.querySelector('.navbar-collapse');

navLinks.forEach(link => {
    link.addEventListener('click', () => {
        const navbar = document.querySelector('.navbar-toggler');
        if (navbar && window.getComputedStyle(navbar).display !== 'none') {
            navbar.click();
        }
    });
});

// Prevent default for disabled links
document.querySelectorAll('a[href="#"]').forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
    });
});

// Page visibility change tracking
document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
        trackEvent('page_hidden');
    } else {
        trackEvent('page_visible');
    }
});

// Error boundary for critical functions
window.addEventListener('error', (event) => {
    console.error('Error:', event.error);
    if (typeof gtag !== 'undefined') {
        gtag('event', 'exception', {
            'description': event.error.message
        });
    }
});

// Performance monitoring
window.addEventListener('load', () => {
    if (window.performance && window.performance.timing) {
        const navigationStart = window.performance.timing.navigationStart;
        const loadComplete = window.performance.timing.loadEventEnd;
        const pageLoadTime = loadComplete - navigationStart;

        if (typeof gtag !== 'undefined') {
            gtag('event', 'page_load_time', {
                'value': pageLoadTime,
                'event_category': 'performance'
            });
        }
    }
});

// Console welcome message
console.log('%c🚀 Jayesh Kale - Full Stack Developer', 'font-size: 24px; font-weight: bold; color: #6B5DFF;');
console.log('%cBuilding modern web applications with creativity and code', 'font-size: 14px; color: #4ECDC4; margin-bottom: 10px;');
console.log('%cGitHub: github.com', 'color: #666;');
console.log('%cLinkedIn: linkedin.com/in/jayesh-kale-210b14290', 'color: #666;');
console.log('%cEmail: jayeshkalepathardi@gmail.com', 'color: #666;');