/* ======================================== */
/* HOMEPRO WEBSITE - MAIN JAVASCRIPT */
/* Handles smooth scrolling, navigation, and interactive elements */
/* ======================================== */

document.addEventListener('DOMContentLoaded', function() {
    
    /* ===================================== */
    /* 1. SMOOTH SCROLLING & ACTIVE NAV LINK */
    /* ===================================== */
    
    const scrollLinks = document.querySelectorAll('.scroll-link');
    const navbarCollapse = document.querySelector('.navbar-collapse');
    
    // Add smooth scrolling and close mobile menu on link click
    scrollLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                // Close mobile menu if open
                if (navbarCollapse && navbarCollapse.classList.contains('show')) {
                    const toggler = document.querySelector('.navbar-toggler');
                    toggler.click();
                }
                
                // Smooth scroll with offset for sticky navbar
                const navHeight = document.querySelector('.navbar-custom').offsetHeight;
                const targetPosition = targetSection.offsetTop - navHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
                
                // Update active nav link
                updateActiveNavLink(targetId);
            }
        });
    });
    
    /* ===================================== */
    /* 2. UPDATE ACTIVE NAV LINK ON SCROLL */
    /* ===================================== */
    
    function updateActiveNavLink(targetId) {
        scrollLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === targetId) {
                link.classList.add('active');
            }
        });
    }
    
    // Update active link on scroll
    window.addEventListener('scroll', function() {
        const scrollPosition = window.scrollY + 200;
        
        scrollLinks.forEach(link => {
            const targetId = link.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const sectionTop = targetSection.offsetTop;
                const sectionBottom = sectionTop + targetSection.offsetHeight;
                
                if (scrollPosition >= sectionTop && scrollPosition < sectionBottom) {
                    scrollLinks.forEach(l => l.classList.remove('active'));
                    link.classList.add('active');
                }
            }
        });
    });
    
    /* ===================================== */
    /* 3. NAVBAR STICKY BEHAVIOR */
    /* ===================================== */
    
    const navbar = document.querySelector('.navbar-custom');
    let lastScrollTop = 0;
    
    window.addEventListener('scroll', function() {
        let currentScroll = window.scrollY;
        
        // Add shadow on scroll
        if (currentScroll > 10) {
            navbar.style.boxShadow = 'var(--shadow-lg)';
        } else {
            navbar.style.boxShadow = 'var(--shadow-base)';
        }
        
        lastScrollTop = currentScroll;
    });
    
    /* ===================================== */
    /* 4. MOBILE MENU CLOSE ON BODY CLICK */
    /* ===================================== */
    
    document.addEventListener('click', function(event) {
        if (navbarCollapse && navbarCollapse.classList.contains('show')) {
            const navbar = document.querySelector('.navbar-custom');
            if (!navbar.contains(event.target)) {
                const toggler = document.querySelector('.navbar-toggler');
                toggler.click();
            }
        }
    });
    
    /* ===================================== */
    /* 5. FORM VALIDATION - Newsletter */
    /* ===================================== */
    
    const newsletterForm = document.querySelector('.newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const emailInput = this.querySelector('.newsletter-input');
            const email = emailInput.value.trim();
            
            // Basic email validation
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            
            if (emailRegex.test(email)) {
                // Success feedback
                console.log('Newsletter subscription:', email);
                emailInput.value = '';
                
                // Show success message (could be a toast notification)
                const originalPlaceholder = emailInput.placeholder;
                emailInput.placeholder = 'Thank you! Check your email.';
                emailInput.style.backgroundColor = '#f0f9ff';
                
                setTimeout(() => {
                    emailInput.placeholder = originalPlaceholder;
                    emailInput.style.backgroundColor = 'white';
                }, 3000);
            } else {
                // Show error
                emailInput.style.borderColor = '#EF4444';
                emailInput.style.boxShadow = '0 0 0 3px rgba(239, 68, 68, 0.1)';
                
                setTimeout(() => {
                    emailInput.style.borderColor = '';
                    emailInput.style.boxShadow = '';
                }, 3000);
            }
        });
    }
    
    /* ===================================== */
    /* 6. CTA BUTTONS - Call Handler */
    /* ===================================== */
    
    const callButtons = document.querySelectorAll('.btn-call-now, .btn-final-cta, .btn-faq-cta');
    
    callButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Simulate phone call (replace with actual phone URL in production)
            const phoneNumber = '+15551234567';
            
            // On mobile, use tel: protocol
            if (/Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent)) {
                window.location.href = `tel:${phoneNumber}`;
            } else {
                // On desktop, could show a modal or other UX
                console.log('Call', phoneNumber);
            }
        });
    });
    
    /* ===================================== */
    /* 7. INTERSECTION OBSERVER - Animations */
    /* ===================================== */
    
    // Intersection Observer for fade-in animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    // Add animation class to observable elements
    document.querySelectorAll('[data-animate]').forEach(el => {
        observer.observe(el);
    });
    
    /* ===================================== */
    /* 8. CAROUSEL ACCESSIBILITY */
    /* ===================================== */
    
    // Ensure carousel auto-plays but respects user preference
    const carousel = document.querySelector('.testimonials-carousel');
    if (carousel) {
        // Check for prefers-reduced-motion
        const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        
        if (prefersReducedMotion) {
            const bootstrapCarousel = bootstrap.Carousel.getInstance(carousel);
            if (bootstrapCarousel) {
                bootstrapCarousel.pause();
            }
        }
    }
    
    /* ===================================== */
    /* 9. ACCORDION ACCESSIBILITY */
    /* ===================================== */
    
    // Enhance accordion keyboard navigation
    const accordionButtons = document.querySelectorAll('.faq-accordion-button');
    
    accordionButtons.forEach(button => {
        button.addEventListener('keydown', function(e) {
            if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
                e.preventDefault();
                
                const buttons = Array.from(accordionButtons);
                const currentIndex = buttons.indexOf(this);
                let nextIndex;
                
                if (e.key === 'ArrowDown') {
                    nextIndex = currentIndex === buttons.length - 1 ? 0 : currentIndex + 1;
                } else {
                    nextIndex = currentIndex === 0 ? buttons.length - 1 : currentIndex - 1;
                }
                
                buttons[nextIndex].focus();
            }
        });
    });
    
    /* ===================================== */
    /* 10. PERFORMANCE - Lazy Loading Images */
    /* ===================================== */
    
    // Modern browsers support loading="lazy" natively
    // But we can enhance with IntersectionObserver for older browsers
    if (!('loading' in HTMLImageElement.prototype)) {
        const imageObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src || img.src;
                    img.classList.add('loaded');
                    imageObserver.unobserve(img);
                }
            });
        });
        
        document.querySelectorAll('img[data-src]').forEach(img => {
            imageObserver.observe(img);
        });
    }
    
    /* ===================================== */
    /* 11. SCROLL TO TOP BUTTON */
    /* ===================================== */
    
    // Create scroll to top button
    const scrollTopButton = document.createElement('button');
    scrollTopButton.className = 'scroll-to-top-btn';
    scrollTopButton.setAttribute('aria-label', 'Scroll to top');
    scrollTopButton.innerHTML = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12 5V19M12 5L5 12M12 5L19 12" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    document.body.appendChild(scrollTopButton);
    
    // Show/hide scroll to top button
    window.addEventListener('scroll', function() {
        if (window.scrollY > 300) {
            scrollTopButton.classList.add('visible');
        } else {
            scrollTopButton.classList.remove('visible');
        }
    });
    
    // Scroll to top
    scrollTopButton.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    /* ===================================== */
    /* 12. CONSOLE INITIALIZATION MESSAGE */
    /* ===================================== */
    
    console.log('%c🏠 HomePro Website', 'color: #00A0FF; font-size: 16px; font-weight: bold;');
    console.log('%cAll systems operational. Navigation, animations, and interactions ready.', 'color: #00B67A; font-size: 12px;');
    
});

/* ======================================== */
/* SCROLL TO TOP BUTTON STYLES (in CSS) */
/* ======================================== */

// Add styles dynamically if not in CSS
const style = document.createElement('style');
style.textContent = `
    .scroll-to-top-btn {
        position: fixed;
        bottom: 30px;
        right: 30px;
        width: 50px;
        height: 50px;
        border-radius: 50%;
        background: linear-gradient(135deg, #00A0FF, #0088DD);
        color: white;
        border: none;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        opacity: 0;
        visibility: hidden;
        transform: translateY(20px);
        transition: all 0.3s ease-in-out;
        z-index: 999;
        box-shadow: 0 10px 30px rgba(0, 160, 255, 0.3);
    }
    
    .scroll-to-top-btn.visible {
        opacity: 1;
        visibility: visible;
        transform: translateY(0);
    }
    
    .scroll-to-top-btn:hover {
        transform: translateY(-4px);
        box-shadow: 0 15px 40px rgba(0, 160, 255, 0.4);
    }
    
    .scroll-to-top-btn:active {
        transform: translateY(-2px);
    }
    
    .scroll-to-top-btn svg {
        width: 24px;
        height: 24px;
    }
    
    @media (max-width: 576px) {
        .scroll-to-top-btn {
            width: 44px;
            height: 44px;
            bottom: 20px;
            right: 20px;
        }
    }
`;

if (document.head) {
    document.head.appendChild(style);
}

/* ======================================== */
/* END OF MAIN.JS */
/* ======================================== */

