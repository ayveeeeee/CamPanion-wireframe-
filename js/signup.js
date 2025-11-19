document.addEventListener('DOMContentLoaded', () => {
    console.log('CamPanion signup loaded');

    // --- DOM Elements ---
    const signupForm = document.getElementById('signupForm');
    const studentEmail = document.getElementById('studentEmail');
    const password = document.getElementById('password');
    const termsCheckbox = document.getElementById('termsCheckbox');
    const emailError = document.getElementById('emailError');
    const passwordError = document.getElementById('passwordError');
    const termsError = document.getElementById('termsError');

    // --- Slideshow Logic ---
    const slides = document.querySelectorAll('.preview-slide');
    let currentSlide = 0;

    // Ensure first slide is active on load
    if (slides.length > 0) {
        slides[0].classList.add('is-active');
    }

    // Auto-advance slideshow every 5 seconds
    setInterval(() => {
        if (slides.length === 0) return;

        // Remove active class from current slide
        slides[currentSlide].classList.remove('is-active');

        // Increment index and wrap around
        currentSlide = (currentSlide + 1) % slides.length;

        // Add active class to next slide
        slides[currentSlide].classList.add('is-active');
    }, 5000);

    // --- Form Validation ---
    function clearErrors() {
        emailError.textContent = '';
        passwordError.textContent = '';
        termsError.textContent = '';
    }

    function validateForm() {
        let isValid = true;
        clearErrors();

        // Validate email
        if (!studentEmail.value.trim()) {
            emailError.textContent = 'Please enter your student email.';
            isValid = false;
        }

        // Validate password
        if (!password.value.trim()) {
            passwordError.textContent = 'Please enter a password.';
            isValid = false;
        }

        // Validate terms checkbox
        if (!termsCheckbox.checked) {
            termsError.textContent = 'You must agree to the terms to continue.';
            isValid = false;
        }

        return isValid;
    }

    // --- Form Submission Handler ---
    signupForm.addEventListener('submit', (e) => {
        e.preventDefault();

        // Validate form
        if (!validateForm()) {
            return;
        }

        // If all valid, animate and redirect
        const authCard = document.querySelector('.auth-card');
        
        gsap.to(authCard, {
            duration: 0.6,
            opacity: 0,
            x: -40,
            ease: 'power2.inOut',
            onComplete: () => {
                window.location.href = 'account-setup.html';
            }
        });
    });
});

