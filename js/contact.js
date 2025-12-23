// Contact form functionality

function initializeContact() {
    setupContactForm();
}

/**
 * Setup contact form
 */
function setupContactForm() {
    const contactForm = document.getElementById('contactForm');

    if (!contactForm) return;

    contactForm.addEventListener('submit', handleFormSubmit);

    // Real-time validation
    const formInputs = contactForm.querySelectorAll('input, textarea');
    formInputs.forEach(input => {
        input.addEventListener('blur', validateField);
        input.addEventListener('input', () => {
            clearErrorMessage(input.id);
        });
    });
}

/**
 * Handle form submission
 */
async function handleFormSubmit(e) {
    e.preventDefault();

    const form = e.target;
    const formMessage = document.getElementById('formMessage');

    // Validate all fields
    if (!validateForm(form)) {
        return;
    }

    try {
        // Show loading state
        const submitButton = form.querySelector('button[type="submit"]');
        const originalText = submitButton.textContent;
        submitButton.disabled = true;
        submitButton.textContent = '전송 중...';

        // Submit form using Fetch API
        const formData = new FormData(form);
        const response = await fetch(form.action, {
            method: 'POST',
            body: formData,
            headers: {
                'Accept': 'application/json'
            }
        });

        if (response.ok) {
            // Success
            showMessage(formMessage, '메시지가 성공적으로 전송되었습니다! 빠른 시일 내에 연락드리겠습니다.', 'success');
            form.reset();
            clearAllErrors(form);
        } else {
            // Error response
            showMessage(formMessage, '메시지 전송에 실패했습니다. 다시 시도해주세요.', 'error');
        }
    } catch (error) {
        console.error('Form submission error:', error);
        showMessage(formMessage, '메시지 전송 중 오류가 발생했습니다. 나중에 다시 시도해주세요.', 'error');
    } finally {
        // Restore button state
        const submitButton = form.querySelector('button[type="submit"]');
        submitButton.disabled = false;
        submitButton.textContent = '전송하기';
    }
}

/**
 * Validate entire form
 */
function validateForm(form) {
    let isValid = true;
    const inputs = form.querySelectorAll('input[required], textarea[required]');

    inputs.forEach(input => {
        if (!validateField({ target: input })) {
            isValid = false;
        }
    });

    return isValid;
}

/**
 * Validate individual field
 */
function validateField(e) {
    const field = e.target;
    const fieldId = field.id;
    const fieldValue = field.value.trim();
    const errorElement = document.getElementById(`${fieldId}Error`);

    let errorMessage = '';
    let isValid = true;

    // Required check
    if (!fieldValue) {
        errorMessage = '이 필드는 필수입니다.';
        isValid = false;
    } else if (fieldId === 'email') {
        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(fieldValue)) {
            errorMessage = '올바른 이메일 주소를 입력해주세요.';
            isValid = false;
        }
    } else if (fieldId === 'name') {
        // Name validation (minimum 2 characters)
        if (fieldValue.length < 2) {
            errorMessage = '이름은 최소 2자 이상이어야 합니다.';
            isValid = false;
        }
    } else if (fieldId === 'subject') {
        // Subject validation (minimum 5 characters)
        if (fieldValue.length < 5) {
            errorMessage = '제목은 최소 5자 이상이어야 합니다.';
            isValid = false;
        }
    } else if (fieldId === 'message') {
        // Message validation (minimum 10 characters)
        if (fieldValue.length < 10) {
            errorMessage = '메시지는 최소 10자 이상이어야 합니다.';
            isValid = false;
        }
    }

    // Display error message
    if (errorMessage && errorElement) {
        errorElement.textContent = errorMessage;
        errorElement.classList.add('show');
        field.setAttribute('aria-invalid', 'true');
    }

    return isValid;
}

/**
 * Clear error message for a field
 */
function clearErrorMessage(fieldId) {
    const errorElement = document.getElementById(`${fieldId}Error`);
    if (errorElement) {
        errorElement.textContent = '';
        errorElement.classList.remove('show');
    }

    const field = document.getElementById(fieldId);
    if (field) {
        field.setAttribute('aria-invalid', 'false');
    }
}

/**
 * Clear all error messages
 */
function clearAllErrors(form) {
    const errorElements = form.querySelectorAll('.error-message');
    errorElements.forEach(element => {
        element.textContent = '';
        element.classList.remove('show');
    });

    const inputs = form.querySelectorAll('input, textarea');
    inputs.forEach(input => {
        input.setAttribute('aria-invalid', 'false');
    });
}

/**
 * Show success/error message
 */
function showMessage(element, message, type) {
    if (!element) return;

    element.textContent = message;
    element.className = `form-message ${type}`;

    // Auto-hide after 5 seconds
    setTimeout(() => {
        if (type === 'success') {
            element.className = '';
            element.textContent = '';
        }
    }, 5000);
}

/**
 * Format phone number helper
 */
function formatPhoneDisplay() {
    const phoneLink = document.querySelector('a[href^="tel:"]');
    if (phoneLink) {
        const phoneNumber = phoneLink.textContent;
        if (phoneNumber && phoneNumber.length === 11) {
            phoneLink.textContent = phoneNumber.replace(/(\d{3})(\d{4})(\d{4})/, '$1-$2-$3');
        }
    }
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', formatPhoneDisplay);
