// Initialize AOS (Animate On Scroll)
AOS.init({
    duration: 1000,
    once: true,
    offset: 100
});

// Navbar scroll behavior
window.addEventListener('scroll', function() {
    const navbar = document.getElementById('navbar');
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const navbarHeight = document.getElementById('navbar').offsetHeight;
            const targetPosition = target.offsetTop - navbarHeight;

            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });

            // Close mobile menu if open
            const navbarCollapse = document.getElementById('navbarNav');
            if (navbarCollapse.classList.contains('show')) {
                const bsCollapse = new bootstrap.Collapse(navbarCollapse, {
                    toggle: false
                });
                bsCollapse.hide();
            }
        }
    });
});

// Active navigation link on scroll
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

function activateNavLink() {
    let scrollPosition = window.scrollY + 100;

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute('id');

        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    });
}

window.addEventListener('scroll', activateNavLink);
window.addEventListener('load', activateNavLink);

// Back to top button
const backToTopButton = document.getElementById('backToTop');

window.addEventListener('scroll', function() {
    if (window.scrollY > 300) {
        backToTopButton.classList.add('show');
    } else {
        backToTopButton.classList.remove('show');
    }
});

backToTopButton.addEventListener('click', function() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// Form validation and submission
const contactForm = document.getElementById('contactForm');
const formSuccess = document.getElementById('formSuccess');

contactForm.addEventListener('submit', function(event) {
    event.preventDefault();
    event.stopPropagation();

    // Remove all previous validation states
    const inputs = contactForm.querySelectorAll('input, textarea');
    inputs.forEach(input => {
        input.classList.remove('is-invalid');
        input.classList.remove('is-valid');
    });

    let isValid = true;

    // Name validation
    const nameInput = document.getElementById('name');
    if (!nameInput.value.trim()) {
        nameInput.classList.add('is-invalid');
        isValid = false;
    } else {
        nameInput.classList.add('is-valid');
    }

    // Email validation
    const emailInput = document.getElementById('email');
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailInput.value.trim() || !emailRegex.test(emailInput.value)) {
        emailInput.classList.add('is-invalid');
        isValid = false;
    } else {
        emailInput.classList.add('is-valid');
    }

    // Phone validation (optional, but if provided should be valid)
    const phoneInput = document.getElementById('phone');
    if (phoneInput.value.trim()) {
        const phoneRegex = /^[\d\s\-\+\(\)]+$/;
        if (!phoneRegex.test(phoneInput.value)) {
            phoneInput.classList.add('is-invalid');
            isValid = false;
        } else {
            phoneInput.classList.add('is-valid');
        }
    }

    // Message validation
    const messageInput = document.getElementById('message');
    if (!messageInput.value.trim() || messageInput.value.trim().length < 10) {
        messageInput.classList.add('is-invalid');
        const feedback = messageInput.nextElementSibling;
        if (feedback && feedback.classList.contains('invalid-feedback')) {
            feedback.textContent = 'Please enter a message with at least 10 characters.';
        }
        isValid = false;
    } else {
        messageInput.classList.add('is-valid');
    }

    if (isValid) {
        // In a real application, you would send this data to a server
        // For demonstration, we'll just show a success message

        // Simulate form submission
        formSuccess.classList.remove('d-none');

        // Reset form
        contactForm.reset();
        inputs.forEach(input => {
            input.classList.remove('is-valid');
        });

        // Scroll to success message
        formSuccess.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

        // Hide success message after 5 seconds
        setTimeout(function() {
            formSuccess.classList.add('d-none');
        }, 5000);
    }
});

// Real-time validation feedback
const formInputs = contactForm.querySelectorAll('input, textarea');
formInputs.forEach(input => {
    input.addEventListener('blur', function() {
        validateInput(this);
    });

    input.addEventListener('input', function() {
        if (this.classList.contains('is-invalid') || this.classList.contains('is-valid')) {
            validateInput(this);
        }
    });
});

function validateInput(input) {
    input.classList.remove('is-invalid');
    input.classList.remove('is-valid');

    if (input.id === 'name') {
        if (input.value.trim()) {
            input.classList.add('is-valid');
        } else if (input.value !== '') {
            input.classList.add('is-invalid');
        }
    }

    if (input.id === 'email') {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (emailRegex.test(input.value)) {
            input.classList.add('is-valid');
        } else if (input.value !== '') {
            input.classList.add('is-invalid');
        }
    }

    if (input.id === 'phone' && input.value.trim()) {
        const phoneRegex = /^[\d\s\-\+\(\)]+$/;
        if (phoneRegex.test(input.value)) {
            input.classList.add('is-valid');
        } else {
            input.classList.add('is-invalid');
        }
    }

    if (input.id === 'message') {
        if (input.value.trim().length >= 10) {
            input.classList.add('is-valid');
        } else if (input.value !== '') {
            input.classList.add('is-invalid');
        }
    }
}

// Prevent carousel auto-play on user interaction
const testimonialCarousel = document.getElementById('testimonialCarousel');
const carousel = new bootstrap.Carousel(testimonialCarousel, {
    interval: 5000,
    wrap: true,
    keyboard: true
});

// Pause carousel on hover
testimonialCarousel.addEventListener('mouseenter', function() {
    carousel.pause();
});

testimonialCarousel.addEventListener('mouseleave', function() {
    carousel.cycle();
});

// Keyboard navigation for accessibility
document.addEventListener('keydown', function(event) {
    // If Escape key is pressed, close any open modals or menus
    if (event.key === 'Escape') {
        const navbarCollapse = document.getElementById('navbarNav');
        if (navbarCollapse.classList.contains('show')) {
            const bsCollapse = new bootstrap.Collapse(navbarCollapse, {
                toggle: false
            });
            bsCollapse.hide();
        }
    }
});

// Preload images for better performance
function preloadImages() {
    const images = [
        'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=500&h=500&fit=crop'
    ];

    images.forEach(src => {
        const img = new Image();
        img.src = src;
    });
}

// Run preload on page load
window.addEventListener('load', preloadImages);

// Add loading class to body until page is fully loaded
window.addEventListener('load', function() {
    document.body.classList.add('loaded');
});

// Lazy load iframe for Google Maps
const mapIframe = document.querySelector('iframe');
if (mapIframe) {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const iframe = entry.target;
                if (!iframe.src) {
                    iframe.src = iframe.getAttribute('data-src');
                }
                observer.unobserve(iframe);
            }
        });
    });

    observer.observe(mapIframe);
}

// Performance: Debounce scroll events
function debounce(func, wait = 10, immediate = true) {
    let timeout;
    return function() {
        const context = this, args = arguments;
        const later = function() {
            timeout = null;
            if (!immediate) func.apply(context, args);
        };
        const callNow = immediate && !timeout;
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
        if (callNow) func.apply(context, args);
    };
}

// Apply debounce to scroll events
window.addEventListener('scroll', debounce(function() {
    activateNavLink();
}, 10));

// Add ripple effect to buttons
document.querySelectorAll('.btn').forEach(button => {
    button.addEventListener('click', function(e) {
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;

        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        ripple.classList.add('ripple');

        this.appendChild(ripple);

        setTimeout(() => {
            ripple.remove();
        }, 600);
    });
});

// Add CSS for ripple effect dynamically
const style = document.createElement('style');
style.textContent = `
    .btn {
        position: relative;
        overflow: hidden;
    }
    .ripple {
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.5);
        transform: scale(0);
        animation: ripple-animation 0.6s ease-out;
        pointer-events: none;
    }
    @keyframes ripple-animation {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Console message for developers
console.log('%c👨‍💼 Vijayakumar - Chartered Accountant', 'font-size: 20px; font-weight: bold; color: #2563eb;');
console.log('%cWebsite built with HTML, CSS, JavaScript, and Bootstrap 5', 'font-size: 14px; color: #6b7280;');
console.log('%cFor inquiries: vijayakumar@vkassociates.com', 'font-size: 14px; color: #6b7280;');
