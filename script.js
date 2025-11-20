// Countdown Timer
function initCountdown() {
    // Set the date we're counting down to (7 days from now)
    const countDownDate = new Date();
    countDownDate.setDate(countDownDate.getDate() + 7);
    countDownDate.setHours(18, 0, 0, 0); // Set to 6 PM

    // Update the countdown every 1 second
    const countdownInterval = setInterval(function() {
        const now = new Date().getTime();
        const distance = countDownDate - now;

        // Time calculations for days, hours, minutes and seconds
        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        // Display the result in the elements
        document.getElementById("days").innerText = String(days).padStart(2, '0');
        document.getElementById("hours").innerText = String(hours).padStart(2, '0');
        document.getElementById("minutes").innerText = String(minutes).padStart(2, '0');
        document.getElementById("seconds").innerText = String(seconds).padStart(2, '0');

        // If the count down is finished, show a message
        if (distance < 0) {
            clearInterval(countdownInterval);
            document.getElementById("days").innerText = "00";
            document.getElementById("hours").innerText = "00";
            document.getElementById("minutes").innerText = "00";
            document.getElementById("seconds").innerText = "00";
        }
    }, 1000);
}

// Initialize countdown when page loads
document.addEventListener('DOMContentLoaded', function() {
    initCountdown();
    initScrollAnimations();
    initButtonEffects();
});

// Scroll Animations
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe all cards and sections
    const elementsToAnimate = document.querySelectorAll('.feature-card, .step-card, .audience-card, .benefit-item, .inside-card, .testimonial-card');

    elementsToAnimate.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(element);
    });
}

// Button Click Effects
function initButtonEffects() {
    const buttons = document.querySelectorAll('.cta-button, .cta-button-large');

    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            // Create ripple effect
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

            // Remove ripple after animation
            setTimeout(() => {
                ripple.remove();
            }, 600);

            // Mock registration action (replace with actual registration logic)
            handleRegistration();
        });
    });
}

// Handle Registration (Mock function - replace with actual implementation)
function handleRegistration() {
    alert('🎉 Awesome! Registration coming soon. Get ready to become a champion!');
}

// Add dynamic ripple effect styles
const style = document.createElement('style');
style.textContent = `
    .ripple {
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.6);
        transform: scale(0);
        animation: rippleEffect 0.6s ease-out;
        pointer-events: none;
    }

    @keyframes rippleEffect {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Smooth scroll for any anchor links (if added in the future)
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

// Add parallax effect to hero background circles
window.addEventListener('scroll', function() {
    const scrolled = window.pageYOffset;
    const circles = document.querySelectorAll('.neon-circle');

    circles.forEach((circle, index) => {
        const speed = 0.5 + (index * 0.1);
        circle.style.transform = `translateY(${scrolled * speed}px)`;
    });
});

// Add hover sound effect simulation (visual feedback)
const cards = document.querySelectorAll('.feature-card, .step-card, .audience-card, .testimonial-card, .inside-card');

cards.forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transition = 'all 0.3s cubic-bezier(0.68, -0.55, 0.265, 1.55)';
    });

    card.addEventListener('mouseleave', function() {
        this.style.transition = 'all 0.3s ease';
    });
});

// Buzzer animation on hero section
const buzzers = document.querySelectorAll('.buzzer');
let buzzerIndex = 0;

setInterval(() => {
    buzzers.forEach((buzzer, index) => {
        if (index === buzzerIndex) {
            buzzer.style.transform = 'scale(1.2)';
            buzzer.style.boxShadow = '0 0 40px currentColor';
        } else {
            buzzer.style.transform = 'scale(1)';
            buzzer.style.boxShadow = '0 0 20px currentColor';
        }
    });

    buzzerIndex = (buzzerIndex + 1) % buzzers.length;
}, 800);

// Add dynamic spotlight effects
const spotlights = document.querySelectorAll('.spotlight');

spotlights.forEach((spotlight, index) => {
    setInterval(() => {
        const randomX = Math.random() * 100 - 50;
        const randomY = Math.random() * 100 - 50;
        spotlight.style.transform = `translate(${randomX}px, ${randomY}px)`;
    }, 3000 + index * 1000);
});

// Pricing card pulse effect on scroll into view
const pricingCard = document.querySelector('.pricing-card');

const pricingObserver = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'pricingPulse 2s ease-in-out';
        }
    });
}, { threshold: 0.5 });

if (pricingCard) {
    pricingObserver.observe(pricingCard);
}

// Add pricing pulse animation
const pricingStyle = document.createElement('style');
pricingStyle.textContent = `
    @keyframes pricingPulse {
        0%, 100% {
            transform: scale(1);
            box-shadow: 0 30px 60px rgba(176, 38, 255, 0.4);
        }
        50% {
            transform: scale(1.02);
            box-shadow: 0 40px 80px rgba(176, 38, 255, 0.6);
        }
    }
`;
document.head.appendChild(pricingStyle);

// Console Easter Egg
console.log('%c🎮 Game Show Workshop 🎮', 'font-size: 24px; font-weight: bold; color: #b026ff; text-shadow: 0 0 10px #b026ff;');
console.log('%cReady to become a champion? Register now!', 'font-size: 14px; color: #00d4ff;');
console.log('%c⚡ Built with electric energy and neon dreams ⚡', 'font-size: 12px; color: #00ff88;');
