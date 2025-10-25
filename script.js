document.addEventListener('DOMContentLoaded', () => {
    // ===== MOBILE NAVIGATION =====
    const burger = document.querySelector('.burger');
    const nav = document.querySelector('.nav-links');
    const navLinks = document.querySelectorAll('.nav-links li');

    // Toggle navigation menu
    burger.addEventListener('click', () => {
        nav.classList.toggle('nav-active');

        // Animate navigation links
        navLinks.forEach((link, index) => {
            if (link.style.animation) {
                link.style.animation = '';
            } else {
                link.style.animation = `navLinkFade 0.5s ease forwards ${index / 7 + 0.3}s`;
            }
        });

        // Burger animation
        burger.classList.toggle('toggle');
    });

    // Close navigation when a link is clicked
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            nav.classList.remove('nav-active');
            burger.classList.remove('toggle');
            navLinks.forEach(item => item.style.animation = '');
        });
    });

    // ===== SMOOTH SCROLLING =====
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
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

    // ===== STATS COUNTER ANIMATION =====
    const statsSection = document.querySelector('.stats');
    let statsAnimated = false;

    const animateStats = () => {
        const statNumbers = document.querySelectorAll('.stat-number');
        
        statNumbers.forEach((stat, index) => {
            const targets = [5, 50, 1]; // Target values: 5 years, 50+ team, 1M lives
            const suffixes = ['', '+', 'M'];
            const target = targets[index];
            const suffix = suffixes[index];
            const duration = 2000; // 2 seconds
            const steps = 60;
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
    };

    // Trigger stats animation when section is visible
    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !statsAnimated) {
                statsAnimated = true;
                animateStats();
                statsObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.3 });

    if (statsSection) {
        statsObserver.observe(statsSection);
    }

    // ===== HERO PARALLAX EFFECT =====
    const hero = document.querySelector('.hero');
    
    window.addEventListener('scroll', () => {
        if (hero) {
            const scrollPosition = window.scrollY;
            hero.style.backgroundPositionY = -(scrollPosition * 0.3) + 'px';
        }
    });

    // ===== BACK TO TOP BUTTON =====
    window.scrollToTop = function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    };

    // ===== CARD BUTTONS INTERACTION =====
    const cardButtons = document.querySelectorAll('.card-btn');
    
    cardButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            const card = this.closest('.card');
            const cardTitle = card.querySelector('h3').textContent;
            
            // You can customize this action - for now it shows an alert
            // Replace with modal, navigation, or other functionality
            alert(`Learn more about: ${cardTitle}\n\nThis feature will be implemented soon!`);
        });
    });

    // ===== DONATE BUTTON =====
    const donateBtn = document.querySelector('.donate-btn');
    
    if (donateBtn) {
        donateBtn.addEventListener('click', function() {
            // Replace with your donation page URL or modal
            alert('Donation feature coming soon!\n\nThank you for your interest in supporting our cause.');
        });
    }

    // ===== GET INVOLVED BUTTON =====
    const getInvolvedBtn = document.querySelector('.get-involved-text .btn-primary');
    
    if (getInvolvedBtn) {
        getInvolvedBtn.addEventListener('click', function() {
            // Navigate to contact section or show form
            const contactSection = document.querySelector('#contact');
            if (contactSection) {
                contactSection.scrollIntoView({ behavior: 'smooth' });
            }
        });
    }

    // ===== LEARN MORE BUTTON (Focus Areas) =====
    const learnMoreBtn = document.querySelector('.focus-text .btn-primary');
    
    if (learnMoreBtn) {
        learnMoreBtn.addEventListener('click', function() {
            // Navigate to our work page or section
            const ourWorkLink = document.querySelector('a[href="ourwork.html"]');
            if (ourWorkLink) {
                window.location.href = 'ourwork.html';
            }
        });
    }

    // ===== NAVBAR SCROLL EFFECT =====
    let lastScroll = 0;
    const navbar = document.querySelector('nav');

    window.addEventListener('scroll', () => {
        const currentScroll = window.scrollY;

        if (currentScroll > 100) {
            navbar.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
        } else {
            navbar.style.boxShadow = 'none';
        }

        lastScroll = currentScroll;
    });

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

    // ===== CONSOLE WELCOME MESSAGE =====
    console.log('%c🌟 Passion and Purpose for Youth 🌟', 'color: #4CAF50; font-size: 20px; font-weight: bold;');
    console.log('%cEmpowering youth for sustainable development', 'color: #666; font-size: 14px;');
});

document.addEventListener('DOMContentLoaded', () => {
    // ===== MOBILE NAVIGATION WITH PROPER HAMBURGER MENU =====
    const burger = document.querySelector('.burger');
    const nav = document.querySelector('.nav-links');
    const navLinks = document.querySelectorAll('.nav-links li');
    const body = document.body;

    // Create overlay element for mobile menu
    const overlay = document.createElement('div');
    overlay.classList.add('nav-overlay');
    document.body.appendChild(overlay);

    // Toggle navigation menu
    if (burger) {
        burger.addEventListener('click', (e) => {
            e.stopPropagation();
            toggleMenu();
        });
    }

    // Close menu when overlay is clicked
    overlay.addEventListener('click', () => {
        closeMenu();
    });

    function toggleMenu() {
        const isActive = nav.classList.contains('nav-active');
        
        if (isActive) {
            closeMenu();
        } else {
            openMenu();
        }
    }

    function openMenu() {
        nav.classList.add('nav-active');
        burger.classList.add('toggle');
        overlay.classList.add('active');
        body.classList.add('menu-open');

        // Animate navigation links
        navLinks.forEach((link, index) => {
            link.style.animation = `navLinkFade 0.5s ease forwards ${index / 7 + 0.3}s`;
        });
    }

    function closeMenu() {
        nav.classList.remove('nav-active');
        burger.classList.remove('toggle');
        overlay.classList.remove('active');
        body.classList.remove('menu-open');

        // Reset animations
        navLinks.forEach(link => {
            link.style.animation = '';
        });
    }

    // Close navigation when a link is clicked
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            closeMenu();
        });
    });

    // Close menu when pressing Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && nav.classList.contains('nav-active')) {
            closeMenu();
        }
    });

    // ===== SMOOTH SCROLLING =====
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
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

    // ===== STATS COUNTER ANIMATION =====
    const statsSection = document.querySelector('.stats');
    let statsAnimated = false;

    const animateStats = () => {
        const statNumbers = document.querySelectorAll('.stat-number');
        
        statNumbers.forEach((stat, index) => {
            const targets = [5, 50, 1]; // Target values: 5 years, 50+ team, 1M lives
            const suffixes = ['', '+', 'M'];
            const target = targets[index];
            const suffix = suffixes[index];
            const duration = 2000; // 2 seconds
            const steps = 60;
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
    };

    // Trigger stats animation when section is visible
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
    
    window.addEventListener('scroll', () => {
        if (hero) {
            const scrollPosition = window.scrollY;
            hero.style.backgroundPositionY = -(scrollPosition * 0.3) + 'px';
        }

        // Update navbar shadow
        updateNavbarShadow();
    });

    // ===== NAVBAR SCROLL EFFECT =====
    function updateNavbarShadow() {
        const navbar = document.querySelector('nav');
        const currentScroll = window.scrollY;

        if (currentScroll > 100) {
            navbar.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
        } else {
            navbar.style.boxShadow = 'none';
        }
    }

    // ===== BACK TO TOP BUTTON =====
    window.scrollToTop = function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    };

    // ===== CARD BUTTONS INTERACTION =====
    const cardButtons = document.querySelectorAll('.card-btn');
    
    cardButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            const card = this.closest('.card');
            const cardTitle = card.querySelector('h3').textContent;
            
            // You can customize this action - for now it shows an alert
            // Replace with modal, navigation, or other functionality
            alert(`Learn more about: ${cardTitle}\n\nThis feature will be implemented soon!`);
        });
    });

    // ===== DONATE BUTTON =====
    const donateBtn = document.querySelector('.donate-btn');
    
    if (donateBtn) {
        donateBtn.addEventListener('click', function() {
            // Replace with your donation page URL or modal
            alert('Donation feature coming soon!\n\nThank you for your interest in supporting our cause.');
        });
    }

    // Handle mobile menu donate button click
    const navLinksContainer = document.querySelector('.nav-links');
    if (navLinksContainer && window.innerWidth <= 768) {
        navLinksContainer.addEventListener('click', (e) => {
            if (e.target === navLinksContainer && e.offsetY > navLinksContainer.offsetHeight - 100) {
                alert('Donation feature coming soon!\n\nThank you for your interest in supporting our cause.');
                closeMenu();
            }
        });
    }

    // ===== GET INVOLVED BUTTON =====
    const getInvolvedBtn = document.querySelector('.get-involved-text .btn-primary');
    
    if (getInvolvedBtn) {
        getInvolvedBtn.addEventListener('click', function() {
            // Navigate to contact section or show form
            const contactSection = document.querySelector('#contact');
            if (contactSection) {
                contactSection.scrollIntoView({ behavior: 'smooth' });
            }
        });
    }

    // ===== LEARN MORE BUTTON (Focus Areas) =====
    const learnMoreBtn = document.querySelector('.focus-text .btn-primary');
    
    if (learnMoreBtn) {
        learnMoreBtn.addEventListener('click', function() {
            // Navigate to our work page or section
            const ourWorkLink = document.querySelector('a[href="ourwork.html"]');
            if (ourWorkLink) {
                window.location.href = 'ourwork.html';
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

    // ===== HANDLE WINDOW RESIZE =====
    let resizeTimer;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => {
            // Close menu if window is resized to desktop size while menu is open
            if (window.innerWidth > 768 && nav.classList.contains('nav-active')) {
                closeMenu();
            }
        }, 250);
    });

    // ===== CONSOLE WELCOME MESSAGE =====
    console.log('%c🌟 Passion and Purpose for Youth 🌟', 'color: #4CAF50; font-size: 20px; font-weight: bold;');
    console.log('%cEmpowering youth for sustainable development', 'color: #666; font-size: 14px;');
});