document.addEventListener('DOMContentLoaded', function () {
  // Set current year in footer
  const yearSpan = document.getElementById('year');
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }

  // Active Navigation Link Highlight
  const currentPath = window.location.pathname.split('/').pop() || 'index.html';
  const navLinks = document.querySelectorAll('.main-nav a, .site-footer nav a');
  navLinks.forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPath || (currentPath === '' && href === 'index.html')) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });

  // Mobile Menu Toggle
  const menuToggle = document.querySelector('.menu-toggle');
  const mainNav = document.getElementById('main-nav');

  if (menuToggle && mainNav) {
    menuToggle.addEventListener('click', function () {
      const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
      menuToggle.setAttribute('aria-expanded', !isExpanded);
      mainNav.classList.toggle('open');
    });

    // Close menu when clicking navigation link
    const links = mainNav.querySelectorAll('a');
    links.forEach(link => {
      link.addEventListener('click', function () {
        menuToggle.setAttribute('aria-expanded', 'false');
        mainNav.classList.remove('open');
      });
    });

    // Close menu when clicking outside
    document.addEventListener('click', function (e) {
      if (!mainNav.contains(e.target) && !menuToggle.contains(e.target) && mainNav.classList.contains('open')) {
        menuToggle.setAttribute('aria-expanded', 'false');
        mainNav.classList.remove('open');
      }
    });
  }

  // Contact Form Validation
  const form = document.getElementById('contact-form');
  if (form) {
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const phoneInput = document.getElementById('phone');
    const messageInput = document.getElementById('message');
    const feedback = document.getElementById('form-feedback');

    // Create error elements dynamically if they don't exist
    const inputs = [nameInput, emailInput, phoneInput, messageInput];
    inputs.forEach(input => {
      if (input && !input.nextElementSibling?.classList.contains('error-message')) {
        const errorSpan = document.createElement('span');
        errorSpan.className = 'error-message';
        input.parentNode.appendChild(errorSpan);
      }
    });

    // Validation functions
    function validateName() {
      const val = nameInput.value.trim();
      const errorSpan = nameInput.parentNode.querySelector('.error-message');
      if (val.length === 0) {
        showError(nameInput, errorSpan, 'Full name is required.');
        return false;
      } else if (val.length < 2) {
        showError(nameInput, errorSpan, 'Name must be at least 2 characters.');
        return false;
      } else {
        clearError(nameInput, errorSpan);
        return true;
      }
    }

    function validateEmail() {
      const val = emailInput.value.trim();
      const errorSpan = emailInput.parentNode.querySelector('.error-message');
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (val.length === 0) {
        showError(emailInput, errorSpan, 'Email address is required.');
        return false;
      } else if (!emailRegex.test(val)) {
        showError(emailInput, errorSpan, 'Please enter a valid email address.');
        return false;
      } else {
        clearError(emailInput, errorSpan);
        return true;
      }
    }

    function validatePhone() {
      if (!phoneInput) return true;
      const val = phoneInput.value.trim();
      const errorSpan = phoneInput.parentNode.querySelector('.error-message');
      const phoneRegex = /^[+]?[0-9\s-]{10,15}$/;
      if (val.length === 0) {
        showError(phoneInput, errorSpan, 'Phone number is required.');
        return false;
      } else if (!phoneRegex.test(val)) {
        showError(phoneInput, errorSpan, 'Please enter a valid phone number (at least 10 digits).');
        return false;
      } else {
        clearError(phoneInput, errorSpan);
        return true;
      }
    }

    function validateMessage() {
      const val = messageInput.value.trim();
      const errorSpan = messageInput.parentNode.querySelector('.error-message');
      if (val.length === 0) {
        showError(messageInput, errorSpan, 'Message is required.');
        return false;
      } else if (val.length < 20) {
        showError(messageInput, errorSpan, 'Message must be at least 20 characters.');
        return false;
      } else {
        clearError(messageInput, errorSpan);
        return true;
      }
    }

    function showError(input, errorSpan, message) {
      input.classList.add('invalid');
      if (errorSpan) {
        errorSpan.textContent = message;
      }
    }

    // This clears visual invalid border and error message
    function clearError(input, errorSpan) {
      input.classList.remove('invalid');
      if (errorSpan) {
        errorSpan.textContent = '';
      }
    }

    // Attach real-time listener events
    nameInput.addEventListener('input', validateName);
    emailInput.addEventListener('input', validateEmail);
    if (phoneInput) phoneInput.addEventListener('input', validatePhone);
    messageInput.addEventListener('input', validateMessage);

    nameInput.addEventListener('blur', validateName);
    emailInput.addEventListener('blur', validateEmail);
    if (phoneInput) phoneInput.addEventListener('blur', validatePhone);
    messageInput.addEventListener('blur', validateMessage);

    // Form Submission
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      
      const isNameValid = validateName();
      const isEmailValid = validateEmail();
      const isPhoneValid = validatePhone();
      const isMessageValid = validateMessage();

      if (isNameValid && isEmailValid && isPhoneValid && isMessageValid) {
        feedback.className = 'success';
        feedback.textContent = 'Thank you! Your message has been received. We will respond within 48 hours.';
        feedback.style.display = 'block';
        
        form.reset();

        // Clear any leftover inline visual classes
        inputs.forEach(input => {
          if (input) {
            input.classList.remove('invalid');
            const errSpan = input.parentNode.querySelector('.error-message');
            if (errSpan) errSpan.textContent = '';
          }
        });

        // Hide feedback after 5 seconds
        setTimeout(() => {
          feedback.style.display = 'none';
        }, 5000);
      } else {
        feedback.className = 'error';
        feedback.textContent = 'Please correct the errors above and try again.';
        feedback.style.display = 'block';
        
        // Focus the first invalid field
        if (!isNameValid) nameInput.focus();
        else if (!isEmailValid) emailInput.focus();
        else if (!isPhoneValid && phoneInput) phoneInput.focus();
        else if (!isMessageValid) messageInput.focus();
      }
    });
  }
});
