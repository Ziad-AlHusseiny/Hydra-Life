/**
 * HydraLife - Main JavaScript
 */

document.addEventListener('DOMContentLoaded', () => {
    
    // 0. Dark Mode Theme Toggle
    const themeToggle = document.getElementById('themeToggle');
    
    // Check saved theme or system preference
    const savedTheme = localStorage.getItem('hydralife_theme');
    if (savedTheme) {
        document.documentElement.setAttribute('data-theme', savedTheme);
    } else {
        document.documentElement.setAttribute('data-theme', 'dark');
    }

    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            const currentTheme = document.documentElement.getAttribute('data-theme');
            const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
            
            // Add gradual transition class
            document.documentElement.classList.add('theme-transition');
            
            // Apply new theme
            document.documentElement.setAttribute('data-theme', newTheme);
            localStorage.setItem('hydralife_theme', newTheme);
            
            // Remove transition class after animation resolves (0.8s)
            window.setTimeout(() => {
                document.documentElement.classList.remove('theme-transition');
            }, 800);
        });
    }

    // 1. Sticky Navbar & Active Link Update
    const navbar = document.getElementById('navbar');
    const sections = document.querySelectorAll('.section');
    const navLinks = document.querySelectorAll('.nav-links a');
    
    // Mobile menu elements
    const mobileBtn = document.querySelector('.mobile-menu-btn');
    const navMenu = document.querySelector('.nav-links');

    window.addEventListener('scroll', () => {
        // Sticky effect
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.add('scrolled'); // Force scrolled style always if preferred, or toggle
            if(window.scrollY < 10) navbar.classList.remove('scrolled');
        }

        // Active link update
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (scrollY >= (sectionTop - 200)) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').includes(current)) {
                link.classList.add('active');
            }
        });
    });

    // 2. Mobile Menu Toggle
    if (mobileBtn) {
        mobileBtn.addEventListener('click', () => {
            mobileBtn.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
    }

    // Close mobile menu when clicking a link
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (navMenu.classList.contains('active')) {
                mobileBtn.classList.remove('active');
                navMenu.classList.remove('active');
            }
        });
    });

    // 3. Smooth Anchor Navigation
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });

    // 4. Water Intake Calculator
    const calcForm = document.getElementById('waterCalcForm');
    const calcResult = document.getElementById('calcResult');
    const resultVal = document.getElementById('resultVal');
    const recalcBtn = document.getElementById('recalcBtn');

    if (calcForm) {
        calcForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const weight = parseFloat(document.getElementById('weight').value);
            const activity = document.getElementById('activity').value;
            const isHot = document.getElementById('climate').checked;
            
            if (!weight || weight < 30) return;

            // Basic calculation logic (practical estimate)
            // Base: 35ml per kg of body weight
            let baseNeed = (weight * 35) / 1000; // in Liters
            
            // Adjust for activity
            if (activity === 'med') baseNeed += 0.4;
            if (activity === 'high') baseNeed += 0.8;
            
            // Adjust for climate
            if (isHot) baseNeed += 0.5;
            
            // Create a range (+/- 0.3L)
            const lowerBound = Math.max(1.5, (baseNeed - 0.3)).toFixed(1);
            const upperBound = (baseNeed + 0.3).toFixed(1);
            
            resultVal.textContent = `${lowerBound} - ${upperBound}`;
            
            calcForm.style.display = 'none';
            calcResult.style.display = 'block';
        });
    }

    if (recalcBtn) {
        recalcBtn.addEventListener('click', () => {
            calcResult.style.display = 'none';
            calcForm.style.display = 'block';
            calcForm.reset();
        });
    }

    // 5. Lifestyle Tabs
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from all
            tabBtns.forEach(b => b.classList.remove('active'));
            tabContents.forEach(c => c.classList.remove('active'));
            
            // Add active class to clicked
            btn.classList.add('active');
            const targetTab = document.getElementById(`tab-${btn.dataset.tab}`);
            if (targetTab) {
                targetTab.classList.add('active');
            }
        });
    });

    // 6. FAQ Accordion
    const accordionHeaders = document.querySelectorAll('.accordion-header');

    accordionHeaders.forEach(header => {
        header.addEventListener('click', () => {
            const item = header.parentElement;
            const content = header.nextElementSibling;
            const isActive = item.classList.contains('active');
            
            // Close all items
            document.querySelectorAll('.accordion-item').forEach(accItem => {
                accItem.classList.remove('active');
                accItem.querySelector('.accordion-header').setAttribute('aria-expanded', 'false');
                accItem.querySelector('.accordion-content').style.maxHeight = null;
            });

            // If it wasn't active, open it
            if (!isActive) {
                item.classList.add('active');
                header.setAttribute('aria-expanded', 'true');
                content.style.maxHeight = content.scrollHeight + 'px';
            }
        });
    });

    // 7. Scroll Reveal Animation Setup
    // Initialize initial state for some elements before observing
    const revealElements = document.querySelectorAll('.premium-card, .symptom-card, .timeline-item, .myth-card');
    revealElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
    });

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, {
        root: null,
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    });

    revealElements.forEach(el => {
        observer.observe(el);
    });

    // Initial check for sticky nav if loaded somewhat scrolled down
    if (window.scrollY > 10) {
        navbar.classList.add('scrolled');
    }
});
