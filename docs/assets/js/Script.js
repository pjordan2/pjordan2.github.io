// Navigation functionality
function showSection(sectionName) {
    // Hide all sections
    const sections = document.querySelectorAll('.section');
    sections.forEach(section => {
        section.classList.remove('active');
    });

    // Show selected section
    document.getElementById(sectionName).classList.add('active');

    // Update active nav link
    const navLinks = document.querySelectorAll('.nav-links a');
    navLinks.forEach(link => {
        link.classList.remove('active');
    });
    event.target.classList.add('active');

    // Close mobile menu if open
    document.querySelector('.nav-links').classList.remove('active');
}

// Mobile menu toggle
function toggleMobileMenu() {
    const navLinks = document.querySelector('.nav-links');
    navLinks.classList.toggle('active');
}

// Show a status message under the contact form ('success', 'error' or '' while sending)
function setFormStatus(form, type, text) {
    const status = form.querySelector('.form-status');
    status.className = type ? `form-status ${type}` : 'form-status';
    status.textContent = text;
}

// Form submission
async function handleFormSubmit(event) {
    event.preventDefault();
    const form = event.target;
    const formData = new FormData(form);
    const name = formData.get('name').trim();
    const email = formData.get('email').trim();
    const subject = formData.get('subject').trim();
    const message = formData.get('message').trim();

    // Validate form data
    if (!name || !email || !subject || !message) {
        setFormStatus(form, 'error', 'Please fill in all fields.');
        return;
    }
    if (!email.includes('@')) {
        setFormStatus(form, 'error', 'Please enter a valid email address.');
        return;
    }

    // Lock the form while sending so it can't be sent twice or edited mid-send
    const submitButton = form.querySelector('.submit-btn');
    const fields = form.querySelectorAll('input, textarea');
    const buttonText = submitButton.textContent;
    submitButton.disabled = true;
    submitButton.textContent = 'Sending...';
    fields.forEach(field => { field.readOnly = true; });
    setFormStatus(form, '', 'Sending your message...');

    try {
        // Send form data to Formspree
        const response = await fetch('https://formspree.io/f/mzzgoepk', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json'
            },
            body: JSON.stringify({ name, email, subject, message })
        });
        if (!response.ok) {
            throw new Error(`Formspree responded with ${response.status}`);
        }

        // Only clear the form once the message has been accepted
        form.reset();
        setFormStatus(form, 'success', "Your message was sent. Thanks for reaching out, I'll get back to you as soon as possible!");
    } catch (error) {
        console.error('Contact form failed to send:', error);
        setFormStatus(form, 'error', "Your message didn't send, but nothing you typed was lost. Please try again, or email me at porscha.h292@gmail.com.");
    } finally {
        submitButton.disabled = false;
        submitButton.textContent = buttonText;
        fields.forEach(field => { field.readOnly = false; });
    }
}

// Resume download
function downloadResume() {
    const resumeFilePath = 'https://drive.google.com/file/d/1yw2LJcDky9Kfo_nVKvuJX_mbpE12vvRr/view?usp=sharing';
}

// Smooth scrolling and navbar background change on scroll
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.background = 'rgba(0, 0, 0, 0.98)';
        navbar.style.boxShadow = '0 2px 10px rgba(135, 206, 235, 0.2)';
    } else {
        navbar.style.background = 'rgba(0, 0, 0, 0.95)';
        navbar.style.boxShadow = 'none';
    }
});


// Close mobile menu when clicking outside
document.addEventListener('click', function(event) {
    const navLinks = document.querySelector('.nav-links');
    const mobileMenu = document.querySelector('.mobile-menu');

    if (!navLinks.contains(event.target) && !mobileMenu.contains(event.target)) {
        navLinks.classList.remove('active');
    }
});


// Add loading animation
window.addEventListener('load', function() {
    const homeSection = document.getElementById('home');
    homeSection.style.animation = 'fadeInUp 0.8s ease';
});