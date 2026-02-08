document.addEventListener('DOMContentLoaded', () => {

    // ===============================================
    // PRELOADER
    // ===============================================
    const preloader = document.querySelector('.preloader');
    const progressBar = document.querySelector('.preloader-progress');

    // Check if visited this session
    const visited = sessionStorage.getItem('visited');

    if (preloader) {
        if (visited) {
            // Already visited - hide immediately
            preloader.style.display = 'none';
            // Also ensure body is visible/scrollable immediately if needed
            document.body.classList.add('loaded');
        } else {
            // First visit - play animation

            // Simulate progress bar
            if (progressBar) {
                // Simple simulation
                setTimeout(() => progressBar.style.width = '30%', 200);
                setTimeout(() => progressBar.style.width = '60%', 800);
                setTimeout(() => progressBar.style.width = '85%', 1600);
                setTimeout(() => progressBar.style.width = '100%', 2200);
            }

            // Hide preloader after animation completion
            setTimeout(() => {
                preloader.classList.add('hidden');
                sessionStorage.setItem('visited', 'true');
                document.body.classList.add('loaded');
            }, 2800);
        }
    }

    // ===============================================
    // CUSTOM CURSOR
    // ===============================================
    const cursor = document.querySelector('.cursor-glow');
    if (cursor) {
        document.addEventListener('mousemove', (e) => {
            cursor.style.left = e.clientX + 'px';
            cursor.style.top = e.clientY + 'px';
        });
    }

    // ===============================================
    // NAVIGATION SCROLL EFFECT
    // ===============================================
    const navbar = document.querySelector('.navbar');
    if (navbar) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        });
    }

    // ===============================================
    // MOBILE MENU TOGGLE
    // ===============================================
    const mobileToggle = document.querySelector('.mobile-toggle');
    const navLinks = document.querySelector('.nav-links');

    if (mobileToggle && navLinks) {
        mobileToggle.addEventListener('click', () => {
            navLinks.style.display = navLinks.style.display === 'flex' ? 'none' : 'flex';
            if (navLinks.style.display === 'flex') {
                navLinks.style.flexDirection = 'column';
                navLinks.style.position = 'absolute';
                navLinks.style.top = '70px';
                navLinks.style.left = '0';
                navLinks.style.width = '100%';
                navLinks.style.background = '#050505';
                navLinks.style.padding = '2rem';
                navLinks.style.borderBottom = '1px solid rgba(255,255,255,0.1)';
            }
        });
    }

    // ===============================================
    // SCROLL ANIMATIONS (Intersection Observer)
    // ===============================================
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Target elements to animate
    const animateElements = document.querySelectorAll('.service-card, .project-item, .timeline-item, .about-text, .contact-wrapper, .accordion-item');
    animateElements.forEach((el, index) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.6s cubic-bezier(0.25, 1, 0.5, 1)';
        el.style.transitionDelay = `${index % 3 * 0.1}s`;
        observer.observe(el);
    });

    // CSS class handling for visibility
    const style = document.createElement('style');
    style.innerHTML = `
        .visible {
            opacity: 1 !important;
            transform: translateY(0) !important;
        }
    `;
    document.head.appendChild(style);

    // ===============================================
    // WORK FILTERS
    // ===============================================
    const filterBtns = document.querySelectorAll('.filter-btn');
    const projectItems = document.querySelectorAll('.project-item');

    if (filterBtns.length > 0) {
        filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                // Update active state
                filterBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');

                const filter = btn.getAttribute('data-filter');

                projectItems.forEach(item => {
                    const category = item.getAttribute('data-category');

                    // Reset animation for re-trigger
                    item.style.animation = 'none';
                    item.offsetHeight; /* trigger reflow */

                    if (filter === 'all' || (category && category.includes(filter))) {
                        item.style.display = 'flex';
                        item.style.animation = 'fadeInUp 0.5s ease forwards';

                        // Re-trigger observer if needed, or just force visible
                        item.style.opacity = '1';
                        item.style.transform = 'translateY(0)';
                    } else {
                        item.style.display = 'none';
                    }
                });
            });
        });

        // Add animation keyframe for filter
        const filterStyle = document.createElement('style');
        filterStyle.innerHTML = `
            @keyframes fadeInUp {
                from { opacity: 0; transform: translateY(20px); }
                to { opacity: 1; transform: translateY(0); }
            }
        `;
        document.head.appendChild(filterStyle);
    }

    // ===============================================
    // NUMBER COUNTER ANIMATION
    // ===============================================
    const statsSection = document.querySelector('.stats-row');
    let counted = false;

    const statsObserver = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting && !counted) {
            const counters = document.querySelectorAll('.stat-number');
            counters.forEach(counter => {
                const target = +counter.getAttribute('data-target');
                const duration = 2000;
                const increment = target / (duration / 16);

                let current = 0;
                const updateCounter = () => {
                    current += increment;
                    if (current < target) {
                        counter.innerText = Math.ceil(current);
                        requestAnimationFrame(updateCounter);
                    } else {
                        counter.innerText = target;
                    }
                };
                updateCounter();
            });
            counted = true;
        }
    }, { threshold: 0.5 });

    if (statsSection) {
        statsObserver.observe(statsSection);
    }

    // ===============================================
    // TILT EFFECT
    // ===============================================
    const tiltCards = document.querySelectorAll('[data-tilt]');
    tiltCards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = ((y - centerY) / centerY) * -5;
            const rotateY = ((x - centerX) / centerX) * 5;

            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale(1)';
        });
    });

    // ===============================================
    // FAQ ACCORDION
    // ===============================================
    const accordionItems = document.querySelectorAll('.accordion-item');
    accordionItems.forEach(item => {
        const header = item.querySelector('.accordion-header');
        if (header) {
            header.addEventListener('click', () => {
                accordionItems.forEach(otherItem => {
                    if (otherItem !== item && otherItem.classList.contains('active')) {
                        otherItem.classList.remove('active');
                    }
                });
                item.classList.toggle('active');
            });
        }
    });

    // ===============================================
    // CONTACT FORM MAILTO INTEGRATION
    // ===============================================
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = (contactForm.querySelector('#contact-name') || {}).value || '';
            const email = (contactForm.querySelector('#contact-email') || {}).value || '';
            const phone = (contactForm.querySelector('#contact-phone') || {}).value || '';
            const message = (contactForm.querySelector('#contact-message') || {}).value || '';
            const service = (contactForm.querySelector('#contact-service') || {}).value || '';

            const subject = encodeURIComponent(`Project Inquiry from ${name} - ${service}`);
            const body = encodeURIComponent(
                `Name: ${name}\n` +
                `Email: ${email}\n` +
                `Phone: ${phone || 'Not provided'}\n` +
                `Service Interest: ${service}\n\n` +
                `Message:\n${message}`
            );

            window.location.href = `mailto:desynrstudio@gmail.com?subject=${subject}&body=${body}`;
        });
    }

});
