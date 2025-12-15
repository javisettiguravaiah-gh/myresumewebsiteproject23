
document.addEventListener('DOMContentLoaded', () => {
    // Smooth scrolling for navigation links
    document.querySelectorAll('.nav-links a').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault(); // Prevent default anchor click behavior

            const targetId = this.getAttribute('href'); // Get the href value
            const targetElement = document.querySelector(targetId); // Find the target element

            if (targetElement) {
                // Scroll to the target element with smooth behavior
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });

                // Close the mobile navigation if it's open
                if (document.body.classList.contains('nav-open')) {
                    document.body.classList.remove('nav-open');
                }
            }
        });
    });

    // Mobile navigation toggle (Hamburger menu)
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    hamburger.addEventListener('click', () => {
        // Toggle a class on the body to control nav visibility and hamburger animation
        document.body.classList.toggle('nav-open');
    });

    // Close mobile nav when clicking outside (optional, but good UX)
    document.addEventListener('click', (e) => {
        if (!navLinks.contains(e.target) && !hamburger.contains(e.target) && document.body.classList.contains('nav-open')) {
            document.body.classList.remove('nav-open');
        }
    });

    // Sticky navbar on scroll (optional, but common for modern sites)
    const navbar = document.querySelector('.navbar');
    const heroSection = document.querySelector('.hero-section');
    const heroHeight = heroSection.offsetHeight;

    window.addEventListener('scroll', () => {
        if (window.scrollY > heroHeight - navbar.offsetHeight) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
});
