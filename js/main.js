/*--------------------------------------------------------------
# CHW Website - Enhanced JavaScript
--------------------------------------------------------------*/
class CHWWebsite {
    constructor() {
        this.init();
        this.notifications = [];
    }

    init() {
        this.setupNavigation();
        this.setupMobileMenu();
        this.setupScrollAnimations();
        this.setupFormHandling();
        this.setupSmoothScrolling();
        this.addLoadingComplete();
    }

    // Enhanced Navigation
    setupNavigation() {
        const header = document.querySelector('.header');
        let lastScrollY = window.scrollY;

        window.addEventListener('scroll', () => {
            const currentScrollY = window.scrollY;
            
            // Add scrolled class
            if (currentScrollY > 100) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }

            lastScrollY = currentScrollY;
        });

        // Set active nav link
        this.setActiveNavLink();
    }

    setActiveNavLink() {
        const currentPage = window.location.pathname.split('/').pop() || 'index.html';
        const navLinks = document.querySelectorAll('.nav-link');
        
        navLinks.forEach(link => {
            const href = link.getAttribute('href');
            if (href === currentPage || 
                (currentPage === '' && href === 'index.html') ||
                (currentPage === 'index.html' && href === 'index.html')) {
                link.classList.add('active');
            }
        });
    }

    // Enhanced Mobile Menu
    setupMobileMenu() {
        const toggle = document.querySelector('.nav-toggle');
        const menu = document.querySelector('.nav-menu');
        
        if (toggle && menu) {
            toggle.addEventListener('click', (e) => {
                e.stopPropagation();
                this.toggleMobileMenu();
            });

            // Close menu when clicking nav links
            const navLinks = menu.querySelectorAll('.nav-link');
            navLinks.forEach(link => {
                link.addEventListener('click', () => {
                    this.closeMobileMenu();
                });
            });

            // Close menu when clicking outside
            document.addEventListener('click', (e) => {
                if (!toggle.contains(e.target) && !menu.contains(e.target)) {
                    this.closeMobileMenu();
                }
            });

            // Close menu on escape key
            document.addEventListener('keydown', (e) => {
                if (e.key === 'Escape') {
                    this.closeMobileMenu();
                }
            });
        }
    }

    toggleMobileMenu() {
        const toggle = document.querySelector('.nav-toggle');
        const menu = document.querySelector('.nav-menu');
        
        toggle.classList.toggle('active');
        menu.classList.toggle('active');
        document.body.classList.toggle('menu-open');
    }

    closeMobileMenu() {
        const toggle = document.querySelector('.nav-toggle');
        const menu = document.querySelector('.nav-menu');
        
        if (toggle && menu) {
            toggle.classList.remove('active');
            menu.classList.remove('active');
            document.body.classList.remove('menu-open');
        }
    }

    // Enhanced Scroll Animations
    setupScrollAnimations() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('in-view');
                }
            });
        }, observerOptions);

        // Observe all elements with animate-on-scroll class
        const animateElements = document.querySelectorAll('.animate-on-scroll');
        animateElements.forEach(el => {
            observer.observe(el);
        });

        // Add staggered delays to children
        const staggerContainers = document.querySelectorAll('.stagger-children');
        staggerContainers.forEach(container => {
            const children = container.querySelectorAll('.animate-on-scroll');
            children.forEach((child, index) => {
                child.style.transitionDelay = `${index * 0.1}s`;
            });
        });
    }

    // Enhanced Form Handling
    setupFormHandling() {
        const forms = document.querySelectorAll('form');
        
        forms.forEach(form => {
            form.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handleFormSubmission(form);
            });
        });
    }

    async handleFormSubmission(form) {
        const formData = new FormData(form);
        const data = Object.fromEntries(formData);
        
        // Validate form
        if (!this.validateForm(form, data)) {
            return;
        }

        // Show loading state
        const submitButton = form.querySelector('button[type="submit"]');
        const originalText = submitButton.textContent;
        this.setLoadingState(submitButton, true);

        try {
            // Simulate API call (replace with actual implementation)
            await this.simulateAPICall(data);
            
            this.showNotification('success', 'Message sent successfully!', 'Thank you for reaching out. We\'ll get back to you within 24 hours.');
            form.reset();
            
        } catch (error) {
            this.showNotification('error', 'Something went wrong', 'Please try again or contact us directly.');
        } finally {
            this.setLoadingState(submitButton, false, originalText);
        }
    }

    validateForm(form, data) {
        const errors = [];
        const requiredFields = form.querySelectorAll('[required]');
        
        requiredFields.forEach(field => {
            const value = data[field.name];
            if (!value || value.trim === '') {
                errors.push(`${field.labels[0]?.textContent || field.name} is required`);
            }
        });

        // Email validation
        const emailField = form.querySelector('input[type="email"]');
        if (emailField && data[emailField.name]) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(data[emailField.name])) {
                errors.push('Please enter a valid email address');
            }
        }

        if (errors.length > 0) {
            this.showNotification('error', 'Please correct the following:', errors.join('<br>'));
            return false;
        }

        return true;
    }

    setLoadingState(button, loading, originalText = '') {
        if (loading) {
            button.setAttribute('data-loading', 'true');
            button.disabled = true;
            button.textContent = 'Sending...';
        } else {
            button.removeAttribute('data-loading');
            button.disabled = false;
            button.textContent = originalText;
        }
    }

    async simulateAPICall(data) {
        // Simulate network delay
        await new Promise(resolve => setTimeout(resolve, 2000));
        
        // Log form data (replace with actual API call)
        console.log('Form submission:', data);
        
        // Simulate occasional failure for testing
        if (Math.random() < 0.1) {
            throw new Error('Simulated API failure');
        }
    }

    // Enhanced Notification System
    showNotification(type, title, message) {
        const notification = document.createElement('div');
        const id = Date.now();
        
        notification.className = `notification notification--${type}`;
        notification.innerHTML = `
            <div class="notification__content">
                <div class="notification__icon">
                    ${type === 'success' ? '✓' : type === 'error' ? '⚠' : 'ℹ'}
                </div>
                <div class="notification__text">
                    <h4>${title}</h4>
                    <p>${message}</p>
                </div>
                <button class="notification__close" onclick="this.parentElement.parentElement.remove()">
                    ×
                </button>
            </div>
        `;

        document.body.appendChild(notification);
        
        // Trigger show animation
        setTimeout(() => notification.classList.add('show'), 100);
        
        // Auto remove after 5 seconds
        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => {
                if (notification.parentElement) {
                    notification.remove();
                }
            }, 300);
        }, 5000);

        this.notifications.push({ id, element: notification });
    }

    // Smooth Scrolling
    setupSmoothScrolling() {
        const links = document.querySelectorAll('a[href^="#"]');
        
        links.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const targetId = link.getAttribute('href');
                const targetElement = document.querySelector(targetId);
                
                if (targetElement) {
                    const headerHeight = document.querySelector('.header').offsetHeight;
                    const offsetTop = targetElement.offsetTop - headerHeight - 20;
                    
                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                    });
                    
                    this.closeMobileMenu();
                }
            });
        });
    }

    // Add loading complete class
    addLoadingComplete() {
        window.addEventListener('load', () => {
            document.body.classList.add('loaded');
        });
    }

    // Utility Methods
    debounce(func, wait) {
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

    throttle(func, limit) {
        let inThrottle;
        return function() {
            const args = arguments;
            const context = this;
            if (!inThrottle) {
                func.apply(context, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        };
    }
}

// Enhanced Newsletter Signup
class NewsletterManager {
    constructor() {
        this.init();
    }

    init() {
        this.setupNewsletterForms();
    }

    setupNewsletterForms() {
        const forms = document.querySelectorAll('.newsletter-form, .waitlist-form');
        
        forms.forEach(form => {
            form.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handleNewsletterSignup(form);
            });
        });
    }

    async handleNewsletterSignup(form) {
        const formData = new FormData(form);
        const data = Object.fromEntries(formData);
        
        // Handle checkboxes
        const checkboxes = form.querySelectorAll('input[type="checkbox"]:checked');
        if (checkboxes.length > 0) {
            data.interests = Array.from(checkboxes).map(cb => cb.value);
        }

        const submitButton = form.querySelector('button[type="submit"]');
        const originalText = submitButton.textContent;
        
        // Show loading state
        submitButton.textContent = 'Joining...';
        submitButton.disabled = true;

        try {
            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 1500));
            
            this.showNewsletterSuccess(form);
            form.reset();
            
        } catch (error) {
            console.error('Newsletter signup failed:', error);
        } finally {
            submitButton.textContent = originalText;
            submitButton.disabled = false;
        }

        console.log('Newsletter signup:', data);
    }

    showNewsletterSuccess(form) {
        const successMessage = document.createElement('div');
        successMessage.className = 'form-success';
        successMessage.innerHTML = `
            <h4>🌸 Welcome to our community!</h4>
            <p>Thank you for joining. You'll receive your first newsletter soon!</p>
        `;
        
        form.parentNode.insertBefore(successMessage, form);
        
        // Remove success message after 8 seconds
        setTimeout(() => {
            successMessage.remove();
        }, 8000);
    }
}

// FAQ Accordion (if needed)
class FAQManager {
    constructor() {
        this.init();
    }

    init() {
        this.setupFAQToggles();
    }

    setupFAQToggles() {
        const faqItems = document.querySelectorAll('.faq-item');
        
        faqItems.forEach(item => {
            const question = item.querySelector('.faq-question');
            const body = item.querySelector('.card__body');
            
            if (question && body) {
                // Initially hide all answers
                body.style.display = 'none';
                question.style.cursor = 'pointer';
                
                question.addEventListener('click', () => {
                    const isOpen = body.style.display === 'block';
                    
                    // Close all other FAQs
                    faqItems.forEach(otherItem => {
                        const otherBody = otherItem.querySelector('.card__body');
                        if (otherBody && otherItem !== item) {
                            otherBody.style.display = 'none';
                            otherItem.classList.remove('active');
                        }
                    });
                    
                    // Toggle current FAQ
                    if (isOpen) {
                        body.style.display = 'none';
                        item.classList.remove('active');
                    } else {
                        body.style.display = 'block';
                        item.classList.add('active');
                    }
                });
            }
        });
    }
}

// Image Lazy Loading
class ImageLoader {
    constructor() {
        this.init();
    }

    init() {
        this.setupLazyLoading();
    }

    setupLazyLoading() {
        const images = document.querySelectorAll('img[data-src]');
        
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
}

// Performance Monitor
class PerformanceMonitor {
    constructor() {
        this.init();
    }

    init() {
        this.monitorPageLoad();
        this.setupErrorHandling();
    }

    monitorPageLoad() {
        window.addEventListener('load', () => {
            const loadTime = performance.now();
            console.log(`Page loaded in ${Math.round(loadTime)}ms`);
            
            // Add performance class for CSS
            if (loadTime < 1000) {
                document.body.classList.add('fast-load');
            }
        });
    }

    setupErrorHandling() {
        window.addEventListener('error', (e) => {
            console.error('JavaScript error:', e.error);
            // Could send to error tracking service
        });

        window.addEventListener('unhandledrejection', (e) => {
            console.error('Unhandled promise rejection:', e.reason);
            // Could send to error tracking service
        });
    }
}

// Accessibility Enhancements
class AccessibilityManager {
    constructor() {
        this.init();
    }

    init() {
        this.setupKeyboardNavigation();
        this.setupFocusManagement();
        this.setupScreenReaderSupport();
    }

    setupKeyboardNavigation() {
        // Enhanced keyboard navigation for mobile menu
        const navToggle = document.querySelector('.nav-toggle');
        const navMenu = document.querySelector('.nav-menu');
        
        if (navToggle && navMenu) {
            navToggle.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    navToggle.click();
                }
            });
        }

        // Trap focus in mobile menu when open
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Tab' && document.body.classList.contains('menu-open')) {
                const focusableElements = navMenu.querySelectorAll(
                    'a, button, input, textarea, select, [tabindex]:not([tabindex="-1"])'
                );
                
                const firstElement = focusableElements[0];
                const lastElement = focusableElements[focusableElements.length - 1];
                
                if (e.shiftKey) {
                    if (document.activeElement === firstElement) {
                        e.preventDefault();
                        lastElement.focus();
                    }
                } else {
                    if (document.activeElement === lastElement) {
                        e.preventDefault();
                        firstElement.focus();
                    }
                }
            }
        });
    }

    setupFocusManagement() {
        // Add focus-visible polyfill behavior
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Tab') {
                document.body.classList.add('keyboard-navigation');
            }
        });

        document.addEventListener('mousedown', () => {
            document.body.classList.remove('keyboard-navigation');
        });
    }

    setupScreenReaderSupport() {
        // Add ARIA labels where needed
        const navToggle = document.querySelector('.nav-toggle');
        if (navToggle) {
            navToggle.addEventListener('click', () => {
                const isExpanded = navToggle.getAttribute('aria-expanded') === 'true';
                navToggle.setAttribute('aria-expanded', !isExpanded);
            });
        }

        // Add live region for notifications
        const liveRegion = document.createElement('div');
        liveRegion.setAttribute('aria-live', 'polite');
        liveRegion.setAttribute('aria-atomic', 'true');
        liveRegion.className = 'sr-only';
        liveRegion.id = 'live-region';
        document.body.appendChild(liveRegion);
    }

    announceToScreenReader(message) {
        const liveRegion = document.getElementById('live-region');
        if (liveRegion) {
            liveRegion.textContent = message;
            setTimeout(() => {
                liveRegion.textContent = '';
            }, 1000);
        }
    }
}

// Initialize everything when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    // Core functionality
    const website = new CHWWebsite();
    const newsletter = new NewsletterManager();
    const faq = new FAQManager();
    const imageLoader = new ImageLoader();
    const performance = new PerformanceMonitor();
    const accessibility = new AccessibilityManager();

    // Add CSS for loaded state
    const loadedStyles = `
        .loaded .animate-on-scroll {
            opacity: 0;
            transform: translateY(30px);
            transition: var(--transition-elegant);
        }

        .loaded .animate-on-scroll.in-view {
            opacity: 1;
            transform: translateY(0);
        }

        .keyboard-navigation *:focus {
            outline: 2px solid var(--pomegranate-medium) !important;
            outline-offset: 2px !important;
        }

        .fast-load .hero {
            animation: heroFadeIn 0.8s ease-out;
        }

        @keyframes heroFadeIn {
            from {
                opacity: 0;
                transform: scale(1.02);
            }
            to {
                opacity: 1;
                transform: scale(1);
            }
        }
    `;

    const style = document.createElement('style');
    style.textContent = loadedStyles;
    document.head.appendChild(style);

    console.log('CHW Website initialized successfully');
});

// Export for potential module use
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        CHWWebsite,
        NewsletterManager,
        FAQManager,
        ImageLoader,
        PerformanceMonitor,
        AccessibilityManager
    };
}

