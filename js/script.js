document.addEventListener("DOMContentLoaded", () => {
    
    // --- Configuration ---
    const siteConfig = {
        institute: "Technoplus Computer Education",
        phone: "7890707094",
        whatsapp: "917890707094",
        website: "https://tce-india.org"
    };

    // Set current year in footer
    document.getElementById('currentYear').textContent = new Date().getFullYear();

    // --- Mobile Navigation ---
    const menuToggle = document.getElementById('menu-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = navMenu.querySelectorAll('a');

    menuToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        const isActive = navMenu.classList.contains('active');
        menuToggle.setAttribute('aria-expanded', isActive);
    });

    // Close menu when a link is clicked
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            menuToggle.setAttribute('aria-expanded', 'false');
        });
    });

    // --- Sticky Navbar ---
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.boxShadow = '0 4px 10px rgba(0,0,0,0.1)';
            navbar.style.padding = '5px 0';
        } else {
            navbar.style.boxShadow = '0 1px 3px rgba(0,0,0,0.1)';
            navbar.style.padding = '0';
        }
    });

    // --- SAP Module Tabs ---
    const tabBtns = document.querySelectorAll('.tab-btn');
    const moduleContents = document.querySelectorAll('.module-content');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from all buttons and contents
            tabBtns.forEach(b => b.classList.remove('active'));
            moduleContents.forEach(c => c.classList.remove('active'));

            // Add active class to clicked button
            btn.classList.add('active');

            // Show corresponding content
            const targetId = btn.getAttribute('data-target');
            document.getElementById(targetId).classList.add('active');
        });
    });

    // --- FAQ Accordion ---
    const accordionHeaders = document.querySelectorAll('.accordion-header');

    accordionHeaders.forEach(header => {
        header.addEventListener('click', () => {
            const content = header.nextElementSibling;
            const isExpanded = header.getAttribute('aria-expanded') === 'true';

            // Close all other accordions (optional, remove if you want multiple open)
            accordionHeaders.forEach(h => {
                h.setAttribute('aria-expanded', 'false');
                h.nextElementSibling.style.maxHeight = null;
            });

            if (!isExpanded) {
                header.setAttribute('aria-expanded', 'true');
                content.style.maxHeight = content.scrollHeight + "px";
            }
        });
    });

    // --- Scroll Animations (Intersection Observer) ---
    const animatedElements = document.querySelectorAll('.card, .p-block, .diff-card, .scenario-card, .timeline-item');
    
    // Add base class for animation
    animatedElements.forEach(el => el.classList.add('fade-in'));

    // Check for reduced motion preference
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!prefersReducedMotion && 'IntersectionObserver' in window) {
        const observer = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    observer.unobserve(entry.target);
                }
            });
        }, {
            root: null,
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });

        animatedElements.forEach(el => observer.observe(el));
    } else {
        // If observer not supported or reduced motion preferred, make all visible immediately
        animatedElements.forEach(el => el.classList.add('visible'));
    }

    // --- WhatsApp Link Generation (CTA Buttons) ---
    const whatsappBtns = document.querySelectorAll('.whatsapp-btn');
    
    whatsappBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            // Only prevent default if it's an anchor tag with href="#"
            if (btn.tagName === 'A' && btn.getAttribute('href') === '#') {
                e.preventDefault();
            }

            const moduleContext = btn.getAttribute('data-module');
            let message = '';

            switch (moduleContext) {
                case 'fico':
                    message = `Hello ${siteConfig.institute}. I am interested in SAP S/4HANA FICO Training. Please share course details, fees and upcoming batch information.`;
                    break;
                case 'mm':
                    message = `Hello ${siteConfig.institute}. I am interested in SAP S/4HANA MM Training. Please share course details, fees and upcoming batch information.`;
                    break;
                case 'sd':
                    message = `Hello ${siteConfig.institute}. I am interested in SAP S/4HANA SD Training. Please share course details, fees and upcoming batch information.`;
                    break;
                case 'guidance':
                    message = `Hello ${siteConfig.institute}. I am interested in SAP S/4HANA Training, but I am not sure whether FICO, MM or SD would be suitable for my background. Please guide me.`;
                    break;
                default:
                    message = `Hello ${siteConfig.institute}. I would like to know more about SAP S/4HANA Training for FICO, MM and SD.`;
            }

            const encodedMessage = encodeURIComponent(message);
            const whatsappURL = `https://wa.me/${siteConfig.whatsapp}?text=${encodedMessage}`;
            window.open(whatsappURL, '_blank', 'noopener,noreferrer');
        });
    });

    // --- Contact Form Submission ---
    const form = document.getElementById('sapEnquiryForm');
    const formError = document.getElementById('form-error');

    if (form) {
        form.addEventListener('submit', function (event) {
            event.preventDefault();
            formError.textContent = ''; // Clear previous errors

            // Get values
            const name = document.getElementById('name').value.trim();
            const phone = document.getElementById('phone').value.trim();
            const moduleEl = document.getElementById('module');
            const module = moduleEl.options[moduleEl.selectedIndex].value;
            
            const email = document.getElementById('email').value.trim();
            const background = document.getElementById('background').value.trim();
            const trainingModeEl = document.getElementById('trainingMode');
            const trainingMode = trainingModeEl.options[trainingModeEl.selectedIndex]?.value || "";
            const message = document.getElementById('message').value.trim();

            // Validation
            if (!name || !phone || !module) {
                formError.textContent = "Please complete all required fields.";
                return;
            }

            // Construct WhatsApp Message
            const whatsappMessage = `
Hello ${siteConfig.institute},

I am interested in SAP S/4HANA Training.

Name: ${name}
Phone: ${phone}
Interested Module: ${module}
Background: ${background || "Not provided"}
Preferred Training Mode: ${trainingMode || "Not specified"}
Email: ${email || "Not provided"}

Message:
${message || "I would like to know more about the training."}

Please share the course details, fees and upcoming batch information.
            `.trim();

            // Encode and Redirect
            const encodedMessage = encodeURIComponent(whatsappMessage);
            const whatsappURL = `https://wa.me/${siteConfig.whatsapp}?text=${encodedMessage}`;
            
            window.open(whatsappURL, '_blank', 'noopener,noreferrer');
        });
    }
});
