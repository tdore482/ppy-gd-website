// ===== PASSION AND PURPOSE YOUTH WEBSITE =====
// Complete optimized JavaScript with hamburger menu fix

document.addEventListener('DOMContentLoaded', () => {
    
    // ===== MOBILE NAVIGATION & HAMBURGER MENU =====
    const burger = document.querySelector('.burger');
    const nav = document.querySelector('.nav-links');
    const navLinks = document.querySelectorAll('.nav-links li');
    const body = document.body;

    // Create overlay for mobile menu
    const overlay = document.createElement('div');
    overlay.classList.add('nav-overlay');
    document.body.appendChild(overlay);

    // Menu control functions
    function openMenu() {
        if (!nav || !burger) return;
        
        nav.classList.add('nav-active');
        burger.classList.add('toggle');
        overlay.classList.add('active');
        body.classList.add('menu-open');

        // Animate links
        navLinks.forEach((link, index) => {
            link.style.animation = `navLinkFade 0.5s ease forwards ${index / 7 + 0.3}s`;
        });
    }

    function closeMenu() {
        if (!nav || !burger) return;
        
        nav.classList.remove('nav-active');
        burger.classList.remove('toggle');
        overlay.classList.remove('active');
        body.classList.remove('menu-open');

        // Reset animations
        navLinks.forEach(link => {
            link.style.animation = '';
        });
    }

    function toggleMenu() {
        const isActive = nav && nav.classList.contains('nav-active');
        isActive ? closeMenu() : openMenu();
    }

    // Event listeners for menu
    if (burger) {
        burger.addEventListener('click', (e) => {
            e.stopPropagation();
            toggleMenu();
        });
    }

    if (overlay) {
        overlay.addEventListener('click', closeMenu);
    }

    // Close menu when nav link is clicked
    navLinks.forEach(link => {
        link.addEventListener('click', closeMenu);
    });

    // Close menu with Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && nav && nav.classList.contains('nav-active')) {
            closeMenu();
        }
    });

    // Close menu on window resize (if changing to desktop)
    let resizeTimer;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => {
            if (window.innerWidth > 768 && nav && nav.classList.contains('nav-active')) {
                closeMenu();
            }
        }, 250);
    });

    // ===== SMOOTH SCROLLING =====
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const target = document.querySelector(targetId);
            
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // ===== SCROLL ANIMATIONS =====
    const animateElements = document.querySelectorAll('.animate-on-scroll');

    if (animateElements.length > 0) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });

        animateElements.forEach(element => {
            observer.observe(element);
        });
    }

    // ===== STATS COUNTER ANIMATION =====
    const statsSection = document.querySelector('.stats');
    let statsAnimated = false;

    function animateStats() {
        const statNumbers = document.querySelectorAll('.stat-number');
        const targets = [5, 50, 1]; // Years, Team members, Lives (M)
        const suffixes = ['', '+', 'M'];
        const duration = 2000; // 2 seconds
        const steps = 60;

        statNumbers.forEach((stat, index) => {
            const target = targets[index];
            const suffix = suffixes[index];
            const increment = target / steps;
            let current = 0;

            const timer = setInterval(() => {
                current += increment;
                if (current >= target) {
                    stat.textContent = target + suffix;
                    clearInterval(timer);
                } else {
                    stat.textContent = Math.floor(current) + suffix;
                }
            }, duration / steps);
        });
    }

    if (statsSection) {
        const statsObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !statsAnimated) {
                    statsAnimated = true;
                    animateStats();
                    statsObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.3 });

        statsObserver.observe(statsSection);
    }

    // ===== HERO PARALLAX EFFECT =====
    const hero = document.querySelector('.hero');
    
    function updateParallax() {
        if (hero) {
            const scrollPosition = window.scrollY;
            hero.style.backgroundPositionY = -(scrollPosition * 0.3) + 'px';
        }
    }

    // ===== NAVBAR SHADOW ON SCROLL =====
    function updateNavbarShadow() {
        const navbar = document.querySelector('nav');
        if (navbar) {
            const currentScroll = window.scrollY;
            navbar.style.boxShadow = currentScroll > 100 
                ? '0 2px 10px rgba(0,0,0,0.1)' 
                : 'none';
        }
    }

    // Combined scroll handler
    window.addEventListener('scroll', () => {
        updateParallax();
        updateNavbarShadow();
    });

    // ===== BACK TO TOP BUTTON =====
    window.scrollToTop = function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    };

    // ===== CARD BUTTONS =====
    const cardButtons = document.querySelectorAll('.card-btn');
    
    cardButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            const card = this.closest('.card');
            const cardTitle = card ? card.querySelector('h3')?.textContent : '';
            
            if (cardTitle) {
                alert(`Learn more about: ${cardTitle}\n\nThis feature will be implemented soon!`);
            }
        });
    });

    // ===== DONATE BUTTON =====
    const donateBtn = document.querySelector('.donate-btn');
    
    if (donateBtn) {
        donateBtn.addEventListener('click', function() {
            alert('Donation feature coming soon!\n\nThank you for your interest in supporting our cause.');
        });
    }

    // Handle mobile menu donate button (::after pseudo-element click detection)
    if (nav && window.innerWidth <= 768) {
        nav.addEventListener('click', (e) => {
            // Check if click is near bottom (where ::after donate button is)
            const navRect = nav.getBoundingClientRect();
            const clickY = e.clientY - navRect.top;
            
            if (clickY > navRect.height - 100) {
                alert('Donation feature coming soon!\n\nThank you for your interest in supporting our cause.');
                closeMenu();
            }
        });
    }

    // ===== GET INVOLVED BUTTON =====
    const getInvolvedBtn = document.querySelector('.get-involved-text .btn-primary');
    
    if (getInvolvedBtn) {
        getInvolvedBtn.addEventListener('click', function() {
            const contactSection = document.querySelector('#contact');
            if (contactSection) {
                contactSection.scrollIntoView({ 
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    }

    // ===== LEARN MORE BUTTON (Focus Areas) =====
    const learnMoreBtn = document.querySelector('.focus-text .btn-primary');
    
    if (learnMoreBtn) {
        learnMoreBtn.addEventListener('click', function() {
            // Check if ourwork.html exists, otherwise show alert
            const ourWorkLink = document.querySelector('a[href="ourwork.html"]');
            if (ourWorkLink) {
                window.location.href = 'ourwork.html';
            } else {
                alert('Our Work page coming soon!');
            }
        });
    }

    // ===== SOCIAL ICONS HOVER EFFECT =====
    const socialIcons = document.querySelectorAll('.social-icons a');
    
    socialIcons.forEach(icon => {
        icon.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-3px) scale(1.1)';
        });
        
        icon.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });

    // ===== FORM HANDLING (if contact form exists) =====
    const contactForm = document.querySelector('.contact-form');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(this);
            const name = formData.get('name');
            const email = formData.get('email');
            const message = formData.get('message');
            
            // Basic validation
            if (!name || !email || !message) {
                alert('Please fill in all fields.');
                return;
            }
            
            // Email validation
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                alert('Please enter a valid email address.');
                return;
            }
            
            // Success message (replace with actual form submission)
            alert(`Thank you, ${name}! Your message has been received.\n\nWe'll get back to you at ${email} soon.`);
            this.reset();
        });
    }

    // ===== LAZY LOADING IMAGES =====
    const images = document.querySelectorAll('img[data-src]');
    
    if (images.length > 0 && 'IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                    imageObserver.unobserve(img);
                }
            });
        });

        images.forEach(img => imageObserver.observe(img));
    }

    // ===== PERFORMANCE: DEBOUNCE SCROLL EVENTS =====
    function debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }

    // Apply debounce to scroll-heavy functions
    const debouncedParallax = debounce(updateParallax, 10);
    const debouncedNavShadow = debounce(updateNavbarShadow, 10);

    window.addEventListener('scroll', () => {
        debouncedParallax();
        debouncedNavShadow();
    });

    // ===== ACCESSIBILITY ENHANCEMENTS =====
    
    // Skip to main content
    const skipLink = document.createElement('a');
    skipLink.href = '#main';
    skipLink.className = 'skip-to-main';
    skipLink.textContent = 'Skip to main content';
    skipLink.style.cssText = `
        position: absolute;
        top: -40px;
        left: 0;
        background: var(--primary-color);
        color: white;
        padding: 8px;
        text-decoration: none;
        z-index: 100;
    `;
    skipLink.addEventListener('focus', function() {
        this.style.top = '0';
    });
    skipLink.addEventListener('blur', function() {
        this.style.top = '-40px';
    });
    document.body.insertBefore(skipLink, document.body.firstChild);

    // Focus trap in mobile menu
    function trapFocus(element) {
        const focusableElements = element.querySelectorAll(
            'a[href], button, textarea, input, select'
        );
        const firstFocusable = focusableElements[0];
        const lastFocusable = focusableElements[focusableElements.length - 1];

        element.addEventListener('keydown', function(e) {
            if (e.key !== 'Tab') return;

            if (e.shiftKey) {
                if (document.activeElement === firstFocusable) {
                    lastFocusable.focus();
                    e.preventDefault();
                }
            } else {
                if (document.activeElement === lastFocusable) {
                    firstFocusable.focus();
                    e.preventDefault();
                }
            }
        });
    }

    if (nav) {
        trapFocus(nav);
    }

    // ===== CONSOLE WELCOME MESSAGE =====
    console.log('%c🌟 Passion and Purpose for Youth 🌟', 
        'color: #027C80; font-size: 20px; font-weight: bold; text-shadow: 2px 2px 4px rgba(0,0,0,0.2);'
    );
    console.log('%cEmpowering youth for sustainable development', 
        'color: #01CBCD; font-size: 14px; font-style: italic;'
    );
    console.log('%cWebsite loaded successfully ✓', 
        'color: #4CAF50; font-size: 12px;'
    );

    // ===== INITIALIZATION COMPLETE =====
    console.log('All features initialized:', {
        'Mobile Menu': burger ? '✓' : '✗',
        'Smooth Scroll': '✓',
        'Animations': animateElements.length > 0 ? '✓' : '✗',
        'Stats Counter': statsSection ? '✓' : '✗',
        'Hero Parallax': hero ? '✓' : '✗'
    });

});