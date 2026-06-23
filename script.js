document.addEventListener('DOMContentLoaded', () => {
    // 1. Password Visibility Toggle System
    const setupPasswordToggle = (toggleBtnId, inputId) => {
        const toggleBtn = document.getElementById(toggleBtnId);
        const passwordInput = document.getElementById(inputId);

        if (toggleBtn && passwordInput) {
            toggleBtn.addEventListener('click', () => {
                const isPassword = passwordInput.getAttribute('type') === 'password';
                passwordInput.setAttribute('type', isPassword ? 'text' : 'password');
                toggleBtn.setAttribute('aria-label', isPassword ? 'Hide password' : 'Show password');

                // Update Toggle Icon
                if (isPassword) {
                    toggleBtn.innerHTML = `
                        <svg class="eye-icon-open" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                            <circle cx="12" cy="12" r="3"></circle>
                        </svg>
                    `;
                } else {
                    toggleBtn.innerHTML = `
                        <svg class="eye-icon-closed" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                            <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path>
                            <line x1="1" y1="1" x2="23" y2="23"></line>
                        </svg>
                    `;
                }
            });
        }
    };

    setupPasswordToggle('passwordToggle', 'password');
    setupPasswordToggle('confirmPasswordToggle', 'confirmPassword');

    // 2. Validation Utilities
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

    const setInvalid = (inputElement, errorElement, show = true) => {
        if (show) {
            inputElement.classList.add('is-invalid');
            inputElement.classList.remove('is-valid');
            errorElement.style.display = 'flex';
            
            // Add wobble animation
            const wrapper = inputElement.closest('.input-wrapper') || inputElement.closest('.checkbox-group');
            if (wrapper) {
                wrapper.classList.add('input-wobble');
                wrapper.addEventListener('animationend', () => {
                    wrapper.classList.remove('input-wobble');
                }, { once: true });
            }
        } else {
            inputElement.classList.remove('is-invalid');
            errorElement.style.display = 'none';
        }
    };

    const setValid = (inputElement, errorElement) => {
        inputElement.classList.remove('is-invalid');
        inputElement.classList.add('is-valid');
        errorElement.style.display = 'none';
    };

    // Real-time input listeners to clear invalid states on change
    const inputsToWatch = document.querySelectorAll('.auth-input, #terms');
    inputsToWatch.forEach(input => {
        input.addEventListener('input', () => {
            if (input.classList.contains('is-invalid')) {
                input.classList.remove('is-invalid');
                const group = input.closest('.input-group') || document.getElementById('termsGroup').parentElement;
                if (group) {
                    const errorMsg = group.querySelector('.error-message');
                    if (errorMsg) errorMsg.style.display = 'none';
                }
            }
        });
    });

    // 3. Toast Notification Helper
    const showToast = (title, message) => {
        const container = document.getElementById('toastContainer');
        if (!container) return;

        const toast = document.createElement('div');
        toast.className = 'toast toast-success';
        toast.innerHTML = `
            <div class="toast-icon">
                <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
                    <polyline points="20 6 9 17 4 12"></polyline>
                </svg>
            </div>
            <div class="toast-content">
                <span class="toast-title">${title}</span>
                <span class="toast-message">${message}</span>
            </div>
        `;

        container.appendChild(toast);

        // Animate in
        setTimeout(() => {
            toast.classList.add('show');
        }, 10);

        // Animate out and remove
        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => {
                toast.remove();
            }, 300);
        }, 4000);
    };

    // 4. Form Submission Handling
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');

    // Login Validation
    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const emailInput = document.getElementById('email');
            const passwordInput = document.getElementById('password');
            const emailError = document.getElementById('emailError');
            const passwordError = document.getElementById('passwordError');

            let isValid = true;

            // Validate Email
            if (!emailInput.value.trim() || !emailRegex.test(emailInput.value.trim())) {
                setInvalid(emailInput, emailError);
                isValid = false;
            } else {
                setValid(emailInput, emailError);
            }

            // Validate Password
            if (!passwordInput.value || passwordInput.value.length < 8) {
                setInvalid(passwordInput, passwordError);
                isValid = false;
            } else {
                setValid(passwordInput, passwordError);
            }

            if (isValid) {
                // Mock submission success
                const submitBtn = loginForm.querySelector('#submitBtn');
                submitBtn.style.pointerEvents = 'none';
                submitBtn.style.opacity = '0.7';
                submitBtn.querySelector('span').textContent = 'Authenticating...';

                setTimeout(() => {
                    showToast('Welcome back!', 'Login validated successfully.');
                    submitBtn.style.pointerEvents = 'auto';
                    submitBtn.style.opacity = '1';
                    submitBtn.querySelector('span').textContent = 'Sign In';
                    loginForm.reset();
                    
                    // Reset validation indicators
                    document.querySelectorAll('.auth-input').forEach(el => el.classList.remove('is-valid'));
                }, 1200);
            }
        });
    }

    // Register Validation
    if (registerForm) {
        registerForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const nameInput = document.getElementById('fullname');
            const emailInput = document.getElementById('email');
            const passwordInput = document.getElementById('password');
            const confirmInput = document.getElementById('confirmPassword');
            const termsInput = document.getElementById('terms');

            const nameError = document.getElementById('fullnameError');
            const emailError = document.getElementById('emailError');
            const passwordError = document.getElementById('passwordError');
            const confirmError = document.getElementById('confirmPasswordError');
            const termsError = document.getElementById('termsError');

            let isValid = true;

            // Validate Full Name
            if (!nameInput.value.trim()) {
                setInvalid(nameInput, nameError);
                isValid = false;
            } else {
                setValid(nameInput, nameError);
            }

            // Validate Email
            if (!emailInput.value.trim() || !emailRegex.test(emailInput.value.trim())) {
                setInvalid(emailInput, emailError);
                isValid = false;
            } else {
                setValid(emailInput, emailError);
            }

            // Validate Password
            if (!passwordInput.value || passwordInput.value.length < 8) {
                setInvalid(passwordInput, passwordError);
                isValid = false;
            } else {
                setValid(passwordInput, passwordError);
            }

            // Validate Confirm Password
            if (!confirmInput.value || confirmInput.value !== passwordInput.value) {
                setInvalid(confirmInput, confirmError);
                isValid = false;
            } else {
                setValid(confirmInput, confirmError);
            }

            // Validate Terms Checkbox
            if (!termsInput.checked) {
                setInvalid(termsInput, termsError);
                isValid = false;
            } else {
                termsInput.classList.remove('is-invalid');
                termsInput.classList.add('is-valid');
                termsError.style.display = 'none';
            }

            if (isValid) {
                // Mock submission success
                const submitBtn = registerForm.querySelector('#submitBtn');
                submitBtn.style.pointerEvents = 'none';
                submitBtn.style.opacity = '0.7';
                submitBtn.querySelector('span').textContent = 'Creating Account...';

                setTimeout(() => {
                    showToast('Account Created!', 'Your registration was validated successfully.');
                    submitBtn.style.pointerEvents = 'auto';
                    submitBtn.style.opacity = '1';
                    submitBtn.querySelector('span').textContent = 'Create Account';
                    registerForm.reset();

                    // Reset validation indicators
                    document.querySelectorAll('.auth-input, #terms').forEach(el => {
                        el.classList.remove('is-valid');
                    });
                }, 1200);
            }
        });
    }
});
