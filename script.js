// Preloader Logic
window.addEventListener('load', () => {
    setTimeout(() => {
        const preloader = document.getElementById('preloader');
        preloader.classList.add('preloader-hidden');
        
        // Completely remove from DOM after fade out
        setTimeout(() => {
            preloader.style.display = 'none';
        }, 500);
    }, 1500);
});

// Toggle the navigation menu
function toggleMenu() {
    const navLinks = document.getElementById('navLinks');
    const menuBtn = document.querySelector('.menu-btn');
    
    navLinks.classList.toggle('active');
    menuBtn.classList.toggle('active'); // Triggers the CSS animation for the "X"
}

// Close menu if clicked outside
document.addEventListener('click', function(event) {
    const nav = document.querySelector('nav');
    const navLinks = document.getElementById('navLinks');
    const menuBtn = document.querySelector('.menu-btn');
    
    // If the click is outside the navigation menu AND the menu is open
    if (!nav.contains(event.target) && navLinks.classList.contains('active')) {
        navLinks.classList.remove('active');
        menuBtn.classList.remove('active'); // Resets the "X" back to hamburger lines
    }
});

// Handle Contact Form Submission Animation
function sendMessage(event) {
    event.preventDefault(); // Prevent page reload

    const form = document.getElementById('contactForm');
    const btn = document.getElementById('submitBtn');
    const btnText = document.getElementById('btnText');
    const successMsg = document.getElementById('successMessage');

    // Change to "Sending" state (Spinner appears)
    btn.classList.add('sending');

    // Simulate network delay
    setTimeout(() => {
        // Change to "Sent" state
        btn.classList.remove('sending');
        btn.classList.add('sent');
        btnText.innerHTML = 'Sent ✓';
        btnText.style.opacity = '1';
        
        // Show success message
        successMsg.classList.add('show');
        form.reset();

        // Reset back to normal after 4 seconds
        setTimeout(() => {
            btn.classList.remove('sent');
            btnText.innerHTML = 'Send Message';
            successMsg.classList.remove('show');
        }, 4000);

    }, 1500);
}