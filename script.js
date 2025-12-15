
document.addEventListener('DOMContentLoaded', () => {
    // Smooth scrolling for navigation links
    document.querySelectorAll('.main-nav a').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();

            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);

            if (targetElement) {
                const headerOffset = document.querySelector('.main-header').offsetHeight; // Get header height
                const elementPosition = targetElement.getBoundingClientRect().top + window.pageYOffset;
                const offsetPosition = elementPosition - headerOffset - 20; // Subtract header height and a bit more for spacing

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Highlight active navigation link on scroll
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.main-nav a');

    const observerOptions = {
        root: null, // viewport
        rootMargin: '-50% 0px -50% 0px', // When 50% of the section is in view
        threshold: 0
    };

    const sectionObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Remove 'active' class from all links
                navLinks.forEach(link => link.classList.remove('active'));

                // Add 'active' class to the corresponding link
                const targetId = `#${entry.target.id}`;
                const activeLink = document.querySelector(`.main-nav a[href="${targetId}"]`);
                if (activeLink) {
                    activeLink.classList.add('active');
                }
            }
        });
    }, observerOptions);

    sections.forEach(section => {
        sectionObserver.observe(section);
    });

    // Initial check for active link when page loads (e.g., if loaded with a hash in URL)
    const currentHash = window.location.hash;
    if (currentHash) {
        const initialActiveLink = document.querySelector(`.main-nav a[href="${currentHash}"]`);
        if (initialActiveLink) {
            navLinks.forEach(link => link.classList.remove('active'));
            initialActiveLink.classList.add('active');
        }
    } else {
        // If no hash, default to making 'About' active, or the first section
        const firstNavLink = document.querySelector('.main-nav a[href="#about"]');
        if (firstNavLink) {
            firstNavLink.classList.add('active');
        }
    }

});
