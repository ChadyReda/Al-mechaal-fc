// Contact form functionality
document.addEventListener('DOMContentLoaded', function() {
    const contactForm = document.getElementById('contact-form');
    const successModal = document.getElementById('success-modal');
    const modalClose = document.getElementById('modal-close');
    const modalOk = document.getElementById('modal-ok');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = {
                name: document.getElementById('name').value,
                email: document.getElementById('email').value,
                phone: document.getElementById('phone').value,
                subject: document.getElementById('subject').value,
                message: document.getElementById('message').value
            };
            
            // Basic validation
            if (!validateContactForm(formData)) {
                return;
            }
            
            // In a real implementation, you would send the data to a server here
            // For now, we'll just show a success message
            
            // Show success modal
            successModal.classList.add('active');
            document.body.style.overflow = 'hidden';
            
            // Reset form
            contactForm.reset();
            
            // Log form data (for demo purposes)
            console.log('Form submitted:', formData);
        });
    }
    
    // Modal close functionality
    if (modalClose) {
        modalClose.addEventListener('click', closeModal);
    }
    
    if (modalOk) {
        modalOk.addEventListener('click', closeModal);
    }
    
    // Close modal when clicking outside
    if (successModal) {
        successModal.addEventListener('click', function(e) {
            if (e.target === successModal) {
                closeModal();
            }
        });
    }
    
    // Close modal with Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && successModal.classList.contains('active')) {
            closeModal();
        }
    });
    
    // Form validation
    function validateContactForm(data) {
        // Clear previous errors
        clearErrors();
        
        let isValid = true;
        
        // Name validation
        if (!data.name.trim()) {
            showError('name', 'Please enter your name');
            isValid = false;
        }
        
        // Email validation
        if (!data.email.trim()) {
            showError('email', 'Please enter your email address');
            isValid = false;
        } else if (!validateEmail(data.email)) {
            showError('email', 'Please enter a valid email address');
            isValid = false;
        }
        
        // Subject validation
        if (!data.subject) {
            showError('subject', 'Please select a subject');
            isValid = false;
        }
        
        // Message validation
        if (!data.message.trim()) {
            showError('message', 'Please enter your message');
            isValid = false;
        } else if (data.message.trim().length < 10) {
            showError('message', 'Message must be at least 10 characters long');
            isValid = false;
        }
        
        return isValid;
    }
    
    function showError(fieldId, message) {
        const field = document.getElementById(fieldId);
        const formGroup = field.closest('.form-group');
        
        // Create error message element
        const errorElement = document.createElement('div');
        errorElement.className = 'error-message';
        errorElement.textContent = message;
        errorElement.style.color = '#e63946';
        errorElement.style.fontSize = '0.9rem';
        errorElement.style.marginTop = '5px';
        
        // Add error class to input
        field.style.borderColor = '#e63946';
        
        // Add error message
        formGroup.appendChild(errorElement);
        
        // Focus on field with error
        field.focus();
    }
    
    function clearErrors() {
        // Remove all error messages
        document.querySelectorAll('.error-message').forEach(el => el.remove());
        
        // Reset border colors
        document.querySelectorAll('.form-group input, .form-group select, .form-group textarea').forEach(el => {
            el.style.borderColor = '';
        });
    }
    
    function closeModal() {
        successModal.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
    
    // WhatsApp click handler
    const whatsappItems = document.querySelectorAll('.contact-item:has(.fa-whatsapp)');
    
    whatsappItems.forEach(item => {
        item.addEventListener('click', function() {
            const phoneNumber = '+212632847039';
            const message = encodeURIComponent('Hello, I would like more information about FC Champions');
            window.open(`https://wa.me/${phoneNumber}?text=${message}`, '_blank');
        });
    });
});