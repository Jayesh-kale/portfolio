// Form Validation with Real-Time Feedback

const contactForm = document.getElementById('contact-form');

if (contactForm) {
    const formInputs = {
        name: document.getElementById('name'),
        email: document.getElementById('email'),
        mobile: document.getElementById('mobile'),
        subject: document.getElementById('subject'),
        message: document.getElementById('message')
    };

    // Real-time validation on input
    Object.keys(formInputs).forEach(key => {
        formInputs[key].addEventListener('blur', () => {
            validateField(key, formInputs[key].value);
        });

        formInputs[key].addEventListener('input', () => {
            if (formInputs[key].classList.contains('is-invalid')) {
                validateField(key, formInputs[key].value);
            }
        });
    });

    // Form submission
    contactForm.addEventListener('submit', handleFormSubmit);
}

// Validation rules
const validationRules = {
    name: {
        minLength: 3,
        validate: (value) => {
            if (value.trim().length < 3) {
                return 'Name must be at least 3 characters long';
            }
            if (!/^[a-zA-Z\s]+$/.test(value)) {
                return 'Name can only contain letters and spaces';
            }
            return true;
        }
    },
    email: {
        validate: (value) => {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(value)) {
                return 'Please enter a valid email address';
            }
            return true;
        }
    },
    mobile: {
        validate: (value) => {
            const mobileRegex = /^[6-9]\d{9}$/;
            if (!mobileRegex.test(value)) {
                return 'Please enter a valid 10-digit mobile number starting with 6-9';
            }
            return true;
        }
    },
    subject: {
        minLength: 5,
        validate: (value) => {
            if (value.trim().length < 5) {
                return 'Subject must be at least 5 characters long';
            }
            return true;
        }
    },
    message: {
        minLength: 20,
        validate: (value) => {
            if (value.trim().length < 20) {
                return 'Message must be at least 20 characters long';
            }
            return true;
        }
    }
};

// Validate individual field
function validateField(fieldName, value) {
    const field = document.getElementById(fieldName);
    const errorElement = document.getElementById(`${fieldName}-error`);
    const rule = validationRules[fieldName];

    if (!rule) return true;

    const result = rule.validate(value);

    if (result === true) {
        // Valid
        field.classList.remove('is-invalid');
        field.classList.add('is-valid');
        if (errorElement) {
            errorElement.style.display = 'none';
            errorElement.textContent = '';
        }
        return true;
    } else {
        // Invalid
        field.classList.remove('is-valid');
        field.classList.add('is-invalid');
        if (errorElement) {
            errorElement.style.display = 'block';
            errorElement.textContent = result;
        }
        return false;
    }
}

// Validate all fields
function validateAllFields() {
    const fields = ['name', 'email', 'mobile', 'subject', 'message'];
    let isValid = true;

    fields.forEach(fieldName => {
        const field = document.getElementById(fieldName);
        if (!validateField(fieldName, field.value)) {
            isValid = false;
        }
    });

    return isValid;
}

// Handle form submission
async function handleFormSubmit(e) {
    e.preventDefault();

    if (!validateAllFields()) {
        showErrorAlert('Please fix the errors above and try again.');
        return;
    }

    const formData = {
        name: document.getElementById('name').value,
        email: document.getElementById('email').value,
        mobile: document.getElementById('mobile').value,
        subject: document.getElementById('subject').value,
        message: document.getElementById('message').value,
        timestamp: new Date().toISOString()
    };

    try {
        // Simulate form submission
        // In production, send to backend API
        console.log('Form Data:', formData);

        // Track form submission
        if (typeof gtag !== 'undefined') {
            gtag('event', 'contact_form_submission', {
                'name': formData.name,
                'email': formData.email
            });
        }        
         // Show success message
        showSuccessAlert('Message sent successfully! I\'ll get back to you soon.');
        // Reset form
        contactForm.reset();
        document.querySelectorAll('.form-control').forEach(input => {
            input.classList.remove('is-valid', 'is-invalid');
        });

        // Scroll to success message
        const successAlert = document.getElementById('form-success');
        if (successAlert) {
            successAlert.scrollIntoView({ behavior: 'smooth' });
        }

    } catch (error) {
        console.error('Form submission error:', error);
        showErrorAlert('An error occurred. Please try again later.');
    }
}

// Show success alert
function showSuccessAlert(message) {
    const successAlert = document.getElementById('form-success');
    const errorAlert = document.getElementById('form-error');

    if (errorAlert) {
        errorAlert.style.display = 'none';
    }

    if (successAlert) {
        successAlert.textContent = '✓ ' + message;
        successAlert.style.display = 'block';
        successAlert.classList.add('show');

        // Auto hide after 5 seconds
        setTimeout(() => {
            successAlert.style.display = 'none';
            successAlert.classList.remove('show');
        }, 5000);
    }
}

// Show error alert
function showErrorAlert(message) {
    const errorAlert = document.getElementById('form-error');
    const successAlert = document.getElementById('form-success');

    if (successAlert) {
        successAlert.style.display = 'none';
    }

    if (errorAlert) {
        document.getElementById('error-message').textContent = message;
        errorAlert.style.display = 'block';
        errorAlert.classList.add('show');

        // Auto hide after 5 seconds
        setTimeout(() => {
            errorAlert.style.display = 'none';
            errorAlert.classList.remove('show');
        }, 5000);
    }
}

// Format mobile input
const mobileInput = document.getElementById('mobile');
if (mobileInput) {
    mobileInput.addEventListener('input', (e) => {
        let value = e.target.value.replace(/\D/g, '');
        if (value.length > 10) {
            value = value.slice(0, 10);
        }
        e.target.value = value;
    });

    mobileInput.addEventListener('keydown', (e) => {
        if (!/[0-9]/.test(e.key) && !['Backspace', 'Delete', 'Tab', 'Escape', 'Enter'].includes(e.key) && !/^[a-zA-Z]$/.test(e.key)) {
            e.preventDefault();
        }
    });
}

// Prevent form auto-fill default
const inputs = document.querySelectorAll('input, textarea');
inputs.forEach(input => {
    input.addEventListener('change', () => {
        input.dispatchEvent(new Event('blur'));
    });
});

// Show character count for message
const messageInput = document.getElementById('message');
if (messageInput) {
    const characterCount = document.createElement('small');
    characterCount.className = 'form-text';
    characterCount.style.display = 'block';
    characterCount.style.marginTop = '0.5rem';
    characterCount.style.opacity = '0.7';
    characterCount.textContent = '0/20 (minimum)';
    messageInput.parentNode.insertBefore(characterCount, messageInput.nextSibling);

    messageInput.addEventListener('input', () => {
        const length = messageInput.value.length;
        characterCount.textContent = `${length}/20 (minimum)`;
        if (length >= 20) {
            characterCount.style.color = 'green';
        } else {
            characterCount.style.color = 'var(--text-dark)';
        }
    });
}

// Accessibility improvements
document.querySelectorAll('.form-control, .form-select').forEach(input => {
    input.addEventListener('invalid', (e) => {
        e.preventDefault();
    });

    input.addEventListener('required', (e) => {
        if (!input.value) {
            input.classList.add('is-invalid');
        }
    });
});

// CAPTCHA-like honeypot (optional)
const honeypot = document.createElement('input');
honeypot.type = 'text';
honeypot.name = 'website';
honeypot.style.display = 'none';
honeypot.setAttribute('tabindex', '-1');
honeypot.setAttribute('autocomplete', 'off');
if (contactForm) {
    contactForm.insertBefore(honeypot, contactForm.firstChild);
}

// Check honeypot on submit
const originalHandleFormSubmit = handleFormSubmit;
handleFormSubmit = function (e) {
    if (honeypot.value) {
        console.warn('Spam detected');
        e.preventDefault();
        return;
    }
    originalHandleFormSubmit.call(this, e);
};

if (contactForm) {
    contactForm.removeEventListener('submit', originalHandleFormSubmit);
    contactForm.addEventListener('submit', handleFormSubmit);
}