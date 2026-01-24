/**
 * Robin.W Portfolio - Main JavaScript
 * Features: Mobile navigation, smooth scrolling, form validation,
 *           interactive gallery, back-to-top button, animations
 */

document.addEventListener('DOMContentLoaded', function () {
    // ============ MOBILE NAVIGATION ============
    const burger = document.getElementById('burger');
    const nav = document.getElementById('nav');
    const navClose = document.getElementById('nav-close');
    const navLinks = document.querySelectorAll('.nav__link');

    // Toggle mobile menu
    function toggleMobileMenu() {
        burger.classList.toggle('active');
        nav.classList.toggle('active');
        document.body.style.overflow = nav.classList.contains('active') ? 'hidden' : '';
    }

    burger.addEventListener('click', toggleMobileMenu);
    navClose.addEventListener('click', toggleMobileMenu);

    // Close mobile menu when clicking on a link
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (nav.classList.contains('active')) {
                toggleMobileMenu();
            }
        });
    });

    // ============ SMOOTH SCROLLING ============
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();

            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - headerHeight;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // ============ ACTIVE NAV LINK ON SCROLL ============
    const sections = document.querySelectorAll('section[id]');

    function setActiveNavLink() {
        const scrollY = window.pageYOffset;

        sections.forEach(section => {
            const sectionHeight = section.offsetHeight;
            const sectionTop = section.offsetTop - 100;
            const sectionId = section.getAttribute('id');
            const navLink = document.querySelector(`.nav__link[href="#${sectionId}"]`);

            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                navLinks.forEach(link => link.classList.remove('active'));
                if (navLink) navLink.classList.add('active');
            }
        });
    }

    window.addEventListener('scroll', setActiveNavLink);

    // ============ BACK TO TOP BUTTON ============
    const backToTopBtn = document.getElementById('backToTop');

    function toggleBackToTop() {
        if (window.pageYOffset > 500) {
            backToTopBtn.style.opacity = '1';
            backToTopBtn.style.visibility = 'visible';
            backToTopBtn.style.transform = 'translateY(0)';
        } else {
            backToTopBtn.style.opacity = '0';
            backToTopBtn.style.visibility = 'hidden';
            backToTopBtn.style.transform = 'translateY(20px)';
        }
    }

    window.addEventListener('scroll', toggleBackToTop);
    toggleBackToTop(); // Initial check

    // ============ PHOTOGRAPHY GALLERY FILTER ============
    const filterButtons = document.querySelectorAll('.filter__btn');
    const gallerySets = document.querySelectorAll('.gallery__set');

    filterButtons.forEach(button => {
        button.addEventListener('click', function () {
            // Remove active class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));

            // Add active class to clicked button
            this.classList.add('active');

            // Get filter value
            const filterValue = this.getAttribute('data-filter');

            // Show/hide gallery sets
            gallerySets.forEach(set => {
                set.classList.remove('active');
                if (set.getAttribute('data-set') === filterValue) {
                    set.classList.add('active');
                }
            });

            // Smooth scroll to gallery
            const gallerySection = document.getElementById('photography');
            if (gallerySection) {
                gallerySection.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            }
        });
    });

    // ============ FORM VALIDATION & SUBMISSION ============
    const contactForm = document.getElementById('contactForm');

    if (contactForm) {
        contactForm.addEventListener('submit', function (e) {
            e.preventDefault();

            // Get form values
            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const message = document.getElementById('message').value.trim();

            // Simple validation
            let isValid = true;

            if (!name) {
                showError('name', 'Please enter your name');
                isValid = false;
            } else {
                clearError('name');
            }

            if (!email || !isValidEmail(email)) {
                showError('email', 'Please enter a valid email address');
                isValid = false;
            } else {
                clearError('email');
            }

            if (!message || message.length < 10) {
                showError('message', 'Please enter a message (at least 10 characters)');
                isValid = false;
            } else {
                clearError('message');
            }

            // If valid, simulate form submission
            if (isValid) {
                const submitBtn = contactForm.querySelector('button[type="submit"]');
                const originalText = submitBtn.textContent;

                // Show loading state
                submitBtn.textContent = 'Sending...';
                submitBtn.disabled = true;

                // Simulate API call
                setTimeout(() => {
                    // Success message
                    alert('Thank you, ' + name + '! Your message has been sent successfully. I\'ll get back to you soon.');

                    // Reset form
                    contactForm.reset();

                    // Reset button
                    submitBtn.textContent = originalText;
                    submitBtn.disabled = false;

                    // Scroll to top of form
                    contactForm.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
                }, 1500);
            }
        });

        // Helper functions for form validation
        function isValidEmail(email) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            return emailRegex.test(email);
        }

        function showError(fieldId, message) {
            const field = document.getElementById(fieldId);
            const formGroup = field.closest('.form__group');

            // Remove existing error
            const existingError = formGroup.querySelector('.form__error');
            if (existingError) existingError.remove();

            // Add error message
            const errorElement = document.createElement('p');
            errorElement.className = 'form__error';
            errorElement.textContent = message;
            errorElement.style.color = '#E95D90';
            errorElement.style.fontSize = '0.875rem';
            errorElement.style.marginTop = '0.5rem';

            formGroup.appendChild(errorElement);

            // Highlight field
            field.style.borderColor = '#E95D90';
        }

        function clearError(fieldId) {
            const field = document.getElementById(fieldId);
            const formGroup = field.closest('.form__group');

            // Remove error message
            const existingError = formGroup.querySelector('.form__error');
            if (existingError) existingError.remove();

            // Reset field border
            field.style.borderColor = '';
        }
    }

    // ============ VIEW ALL PROJECTS BUTTON ============
    const viewAllProjectsBtn = document.getElementById('viewAllProjects');

    if (viewAllProjectsBtn) {
        viewAllProjectsBtn.addEventListener('click', function () {
            // Create a simple modal or alert (you can replace with actual modal)
            const modalHtml = `
                <div style="position:fixed; top:0; left:0; width:100%; height:100%; background:rgba(0,0,0,0.9); z-index:2000; display:flex; align-items:center; justify-content:center; padding:1rem;">
                    <div style="background:#181823; padding:2rem; border-radius:12px; max-width:500px; width:100%; position:relative;">
                        <h3 style="color:#fff; margin-bottom:1rem;">All Projects</h3>
                        <p style="color:#8491A0; margin-bottom:1.5rem;">This would show all projects in a detailed view. For now, here are the main categories:</p>
                        <ul style="color:#fff; list-style:none; padding:0; margin-bottom:1.5rem;">
                            <li style="padding:0.5rem 0; border-bottom:1px solid #5B6876;">• Restaurant Websites</li>
                            <li style="padding:0.5rem 0; border-bottom:1px solid #5B6876;">• Mobile Applications</li>
                            <li style="padding:0.5rem 0; border-bottom:1px solid #5B6876;">• Dashboard Designs</li>
                            <li style="padding:0.5rem 0;">• 3D Visualizations</li>
                        </ul>
                        <button id="closeModal" style="background:#5221E6; color:#fff; border:none; padding:0.75rem 1.5rem; border-radius:8px; cursor:pointer; width:100%; font-weight:bold;">Close</button>
                    </div>
                </div>
            `;

            // Add modal to page
            const modalContainer = document.createElement('div');
            modalContainer.innerHTML = modalHtml;
            document.body.appendChild(modalContainer);

            // Close modal functionality
            document.getElementById('closeModal').addEventListener('click', function () {
                document.body.removeChild(modalContainer);
                document.body.style.overflow = '';
            });

            // Prevent body scroll when modal is open
            document.body.style.overflow = 'hidden';
        });
    }

    // ============ LAZY LOADING IMAGES ============
    const lazyImages = document.querySelectorAll('img[loading="lazy"]');

    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.src;
                    imageObserver.unobserve(img);
                }
            });
        });

        lazyImages.forEach(img => imageObserver.observe(img));
    }

    // ============ ANIMATE ELEMENTS ON SCROLL ============
    const animateOnScroll = function () {
        const elements = document.querySelectorAll('.experience__card, .skill__card, .project__card, .testimonial__card');

        elements.forEach(element => {
            const elementPosition = element.getBoundingClientRect().top;
            const screenPosition = window.innerHeight / 1.2;

            if (elementPosition < screenPosition) {
                element.style.opacity = '1';
                element.style.transform = 'translateY(0)';
            }
        });
    };

    // Set initial state for animated elements
    document.querySelectorAll('.experience__card, .skill__card, .project__card, .testimonial__card').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    });

    window.addEventListener('scroll', animateOnScroll);
    animateOnScroll(); // Initial check

    // ============ CURSOR EFFECT (Optional) ============
    // Uncomment to add a custom cursor effect
    /*
    const cursor = document.createElement('div');
    cursor.className = 'custom-cursor';
    document.body.appendChild(cursor);
    
    document.addEventListener('mousemove', (e) => {
        cursor.style.left = e.clientX + 'px';
        cursor.style.top = e.clientY + 'px';
    });
    
    document.querySelectorAll('a, button').forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursor.classList.add('hover');
        });
        el.addEventListener('mouseleave', () => {
            cursor.classList.remove('hover');
        });
    });
    */

    // ============ THEME TOGGLE (Optional) ============
    // Uncomment to add light/dark mode toggle
    /*
    const themeToggle = document.createElement('button');
    themeToggle.id = 'themeToggle';
    themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
    themeToggle.style.position = 'fixed';
    themeToggle.style.bottom = '2rem';
    themeToggle.style.right = '2rem';
    themeToggle.style.zIndex = '100';
    themeToggle.style.width = '50px';
    themeToggle.style.height = '50px';
    themeToggle.style.borderRadius = '50%';
    themeToggle.style.background = 'var(--color-primary)';
    themeToggle.style.color = 'white';
    themeToggle.style.border = 'none';
    themeToggle.style.cursor = 'pointer';
    themeToggle.style.boxShadow = '0 4px 12px rgba(0,0,0,0.2)';
    document.body.appendChild(themeToggle);
    
    themeToggle.addEventListener('click', () => {
        document.body.classList.toggle('light-mode');
        themeToggle.innerHTML = document.body.classList.contains('light-mode') 
            ? '<i class="fas fa-sun"></i>' 
            : '<i class="fas fa-moon"></i>';
    });
    */

    console.log('Robin.W Portfolio loaded successfully!');
});