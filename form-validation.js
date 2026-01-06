// Contact Form Validation
document.addEventListener('DOMContentLoaded', function() {
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            if (validateForm()) {
                submitForm();
            }
        });
        
        // Real-time validation
        const nameInput = document.getElementById('name');
        const emailInput = document.getElementById('email');
        const messageInput = document.getElementById('message');
        
        if (nameInput) nameInput.addEventListener('blur', validateName);
        if (emailInput) emailInput.addEventListener('blur', validateEmail);
        if (messageInput) messageInput.addEventListener('blur', validateMessage);
    }
});

function validateForm() {
    const nameValid = validateName();
    const emailValid = validateEmail();
    const messageValid = validateMessage();
    
    return nameValid && emailValid && messageValid;
}

function validateName() {
    const nameInput = document.getElementById('name');
    const errorElement = document.getElementById('name-error');
    const name = nameInput.value.trim();
    
    if (name === '') {
        showError(nameInput, errorElement, 'Name is required');
        return false;
    } else if (name.length < 2) {
        showError(nameInput, errorElement, 'Name must be at least 2 characters');
        return false;
    } else if (!/^[a-zA-Z\s]+$/.test(name)) {
        showError(nameInput, errorElement, 'Name can only contain letters and spaces');
        return false;
    } else {
        showSuccess(nameInput, errorElement);
        return true;
    }
}

function validateEmail() {
    const emailInput = document.getElementById('email');
    const errorElement = document.getElementById('email-error');
    const email = emailInput.value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    if (email === '') {
        showError(emailInput, errorElement, 'Email is required');
        return false;
    } else if (!emailRegex.test(email)) {
        showError(emailInput, errorElement, 'Please enter a valid email address');
        return false;
    } else {
        showSuccess(emailInput, errorElement);
        return true;
    }
}

function validateMessage() {
    const messageInput = document.getElementById('message');
    const errorElement = document.getElementById('message-error');
    const message = messageInput.value.trim();
    
    if (message === '') {
        showError(messageInput, errorElement, 'Message is required');
        return false;
    } else if (message.length < 10) {
        showError(messageInput, errorElement, 'Message must be at least 10 characters');
        return false;
    } else {
        showSuccess(messageInput, errorElement);
        return true;
    }
}

function showError(input, errorElement, message) {
    input.style.borderColor = '#F44336';
    errorElement.textContent = message;
    errorElement.style.display = 'block';
}

function showSuccess(input, errorElement) {
    input.style.borderColor = '#4CAF50';
    errorElement.textContent = '';
    errorElement.style.display = 'none';
}

function submitForm() {
    const contactForm = document.getElementById('contactForm');
    const successMessage = document.getElementById('form-success');
    
    // Get form data
    const formData = {
        name: document.getElementById('name').value,
        email: document.getElementById('email').value,
        phone: document.getElementById('phone').value,
        subject: document.getElementById('subject').value,
        message: document.getElementById('message').value,
        newsletter: document.getElementById('newsletter').checked,
        timestamp: new Date().toISOString()
    };
    
    // In a real application, you would send this to a server
    // For now, we'll just log it and show success message
    console.log('Form submitted:', formData);
    
    // Save to localStorage (for demo purposes)
    const submissions = JSON.parse(localStorage.getItem('contactSubmissions')) || [];
    submissions.push(formData);
    localStorage.setItem('contactSubmissions', JSON.stringify(submissions));
    
    // Show success message
    contactForm.style.display = 'none';
    successMessage.style.display = 'flex';
    
    // Reset form after 5 seconds
    setTimeout(() => {
        contactForm.reset();
        contactForm.style.display = 'block';
        successMessage.style.display = 'none';
        
        // Reset border colors
        const inputs = contactForm.querySelectorAll('input, textarea');
        inputs.forEach(input => {
            input.style.borderColor = '';
        });
    }, 5000);
}

