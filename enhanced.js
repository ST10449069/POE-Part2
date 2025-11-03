// enhanced.js - Additional JavaScript functionality for PAUL Bakery

document.addEventListener('DOMContentLoaded', function() {
    
    // ===== LIGHTBOX FUNCTIONALITY =====
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxClose = document.getElementById('lightbox-close');
    const lightboxPrev = document.getElementById('lightbox-prev');
    const lightboxNext = document.getElementById('lightbox-next');
    const galleryItems = document.querySelectorAll('.gallery-item');
    
    let currentImageIndex = 0;
    const images = [];
    
    // Initialize lightbox if elements exist
    if (lightbox && galleryItems.length > 0) {
        // Collect all gallery images
        galleryItems.forEach((item, index) => {
            const img = item.querySelector('img');
            if (img) {
                images.push(img.src);
                item.addEventListener('click', () => openLightbox(index));
            }
        });
        
        // Lightbox navigation
        lightboxClose.addEventListener('click', closeLightbox);
        lightboxPrev.addEventListener('click', showPrevImage);
        lightboxNext.addEventListener('click', showNextImage);
        
        // Close lightbox on background click
        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox) {
                closeLightbox();
            }
        });
        
        // Keyboard navigation
        document.addEventListener('keydown', (e) => {
            if (lightbox.classList.contains('active')) {
                if (e.key === 'Escape') closeLightbox();
                if (e.key === 'ArrowLeft') showPrevImage();
                if (e.key === 'ArrowRight') showNextImage();
            }
        });
    }
    
    function openLightbox(index) {
        currentImageIndex = index;
        lightboxImg.src = images[currentImageIndex];
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden'; // Prevent scrolling
    }
    
    function closeLightbox() {
        lightbox.classList.remove('active');
        document.body.style.overflow = ''; // Restore scrolling
    }
    
    function showPrevImage() {
        currentImageIndex = (currentImageIndex - 1 + images.length) % images.length;
        lightboxImg.src = images[currentImageIndex];
    }
    
    function showNextImage() {
        currentImageIndex = (currentImageIndex + 1) % images.length;
        lightboxImg.src = images[currentImageIndex];
    }
    
    // ===== SEARCH FUNCTIONALITY =====
    const searchInput = document.getElementById('search-input');
    const searchButton = document.getElementById('search-button');
    const menuItems = document.querySelectorAll('.menu-item, .pastry-card');
    
    if (searchInput && searchButton && menuItems.length > 0) {
        searchButton.addEventListener('click', performSearch);
        searchInput.addEventListener('keyup', (e) => {
            if (e.key === 'Enter') {
                performSearch();
            }
        });
    }
    
    function performSearch() {
        const searchTerm = searchInput.value.toLowerCase().trim();
        
        if (searchTerm === '') {
            // Show all items if search is empty
            menuItems.forEach(item => {
                item.style.display = 'block';
                item.classList.add('fade-in');
            });
            return;
        }
        
        menuItems.forEach(item => {
            const title = item.querySelector('h3').textContent.toLowerCase();
            const description = item.querySelector('p').textContent.toLowerCase();
            
            if (title.includes(searchTerm) || description.includes(searchTerm)) {
                item.style.display = 'block';
                item.classList.add('fade-in');
            } else {
                item.style.display = 'none';
            }
        });
    }
    
    // ===== TAB FUNCTIONALITY =====
    const tabs = document.querySelectorAll('.tab');
    const tabContents = document.querySelectorAll('.tab-content');
    
    if (tabs.length > 0 && tabContents.length > 0) {
        tabs.forEach(tab => {
            tab.addEventListener('click', () => {
                const target = tab.getAttribute('data-tab');
                
                // Update active tab
                tabs.forEach(t => t.classList.remove('active'));
                tab.classList.add('active');
                
                // Show target content
                tabContents.forEach(content => {
                    content.classList.remove('active');
                    if (content.id === target) {
                        content.classList.add('active');
                    }
                });
            });
        });
    }
    
    // ===== FORM VALIDATION =====
    const contactForm = document.getElementById('contact-form');
    const enquiryForm = document.getElementById('enquiry-form');
    
    // Contact form validation
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            if (validateContactForm()) {
                submitContactForm();
            }
        });
        
        // Real-time validation
        const contactInputs = contactForm.querySelectorAll('input, textarea, select');
        contactInputs.forEach(input => {
            input.addEventListener('blur', function() {
                validateField(this);
            });
        });
    }
    
    // Enquiry form validation
    if (enquiryForm) {
        enquiryForm.addEventListener('submit', function(e) {
            e.preventDefault();
            if (validateEnquiryForm()) {
                submitEnquiryForm();
            }
        });
        
        // Real-time validation
        const enquiryInputs = enquiryForm.querySelectorAll('input, textarea, select');
        enquiryInputs.forEach(input => {
            input.addEventListener('blur', function() {
                validateField(this);
            });
        });
        
        // Calculate cost if applicable
        const quantityInput = enquiryForm.querySelector('#quantity');
        const costDisplay = enquiryForm.querySelector('#cost-display');
        
        if (quantityInput && costDisplay) {
            quantityInput.addEventListener('input', calculateCost);
        }
    }
    
    function validateContactForm() {
        let isValid = true;
        const inputs = contactForm.querySelectorAll('input, textarea, select');
        
        inputs.forEach(input => {
            if (!validateField(input)) {
                isValid = false;
            }
        });
        
        return isValid;
    }
    
    function validateEnquiryForm() {
        let isValid = true;
        const inputs = enquiryForm.querySelectorAll('input, textarea, select');
        
        inputs.forEach(input => {
            if (!validateField(input)) {
                isValid = false;
            }
        });
        
        return isValid;
    }
    
    function validateField(field) {
        const value = field.value.trim();
        const fieldName = field.getAttribute('name') || field.id;
        const errorElement = field.parentNode.querySelector('.form-error');
        
        // Clear previous error
        field.parentNode.classList.remove('error');
        if (errorElement) {
            errorElement.textContent = '';
        }
        
        // Required field validation
        if (field.hasAttribute('required') && value === '') {
            showFieldError(field, `${getFieldLabel(fieldName)} is required`);
            return false;
        }
        
        // Email validation
        if (field.type === 'email' && value !== '') {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(value)) {
                showFieldError(field, 'Please enter a valid email address');
                return false;
            }
        }
        
        // Phone validation
        if (field.type === 'tel' && value !== '') {
            const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
            if (!phoneRegex.test(value.replace(/[\s\-\(\)]/g, ''))) {
                showFieldError(field, 'Please enter a valid phone number');
                return false;
            }
        }
        
        // Minimum length validation
        if (field.hasAttribute('minlength') && value.length < field.getAttribute('minlength')) {
            showFieldError(field, `${getFieldLabel(fieldName)} must be at least ${field.getAttribute('minlength')} characters`);
            return false;
        }
        
        return true;
    }
    
    function showFieldError(field, message) {
        field.parentNode.classList.add('error');
        const errorElement = field.parentNode.querySelector('.form-error');
        if (errorElement) {
            errorElement.textContent = message;
        }
    }
    
    function getFieldLabel(fieldName) {
        const labels = {
            'name': 'Name',
            'email': 'Email',
            'phone': 'Phone',
            'subject': 'Subject',
            'message': 'Message',
            'enquiry-type': 'Enquiry type',
            'quantity': 'Quantity',
            'date': 'Date'
        };
        
        return labels[fieldName] || fieldName;
    }
    
    function calculateCost() {
        const quantity = parseInt(document.getElementById('quantity').value) || 0;
        const basePrice = 50; // Example base price
        const totalCost = quantity * basePrice;
        
        const costDisplay = document.getElementById('cost-display');
        if (costDisplay) {
            costDisplay.textContent = `Estimated cost: R${totalCost}`;
        }
    }
    
    function submitContactForm() {
        const formData = new FormData(contactForm);
        const submitButton = contactForm.querySelector('button[type="submit"]');
        const loadingSpinner = contactForm.querySelector('.loading-spinner');
        const successMessage = contactForm.querySelector('.form-success');
        
        // Show loading state
        submitButton.disabled = true;
        if (loadingSpinner) loadingSpinner.classList.add('active');
        
        // Simulate form submission (replace with actual AJAX call)
        setTimeout(() => {
            // Hide loading state
            submitButton.disabled = false;
            if (loadingSpinner) loadingSpinner.classList.remove('active');
            
            // Show success message
            if (successMessage) {
                successMessage.classList.add('active');
                successMessage.textContent = 'Thank you for your message! We will get back to you soon.';
            }
            
            // Reset form
            contactForm.reset();
            
            // Scroll to success message
            if (successMessage) {
                successMessage.scrollIntoView({ behavior: 'smooth' });
            }
        }, 2000);
    }
    
    function submitEnquiryForm() {
        const formData = new FormData(enquiryForm);
        const submitButton = enquiryForm.querySelector('button[type="submit"]');
        const loadingSpinner = enquiryForm.querySelector('.loading-spinner');
        const successMessage = enquiryForm.querySelector('.form-success');
        
        // Show loading state
        submitButton.disabled = true;
        if (loadingSpinner) loadingSpinner.classList.add('active');
        
        // Simulate form submission (replace with actual AJAX call)
        setTimeout(() => {
            // Hide loading state
            submitButton.disabled = false;
            if (loadingSpinner) loadingSpinner.classList.remove('active');
            
            // Show success message
            if (successMessage) {
                successMessage.classList.add('active');
                successMessage.textContent = 'Thank you for your enquiry! We will process your request and get back to you shortly.';
            }
            
            // Reset form
            enquiryForm.reset();
            
            // Scroll to success message
            if (successMessage) {
                successMessage.scrollIntoView({ behavior: 'smooth' });
            }
        }, 2000);
    }
    
    // ===== BACK TO TOP BUTTON =====
    const backToTopButton = document.getElementById('back-to-top');
    
    if (backToTopButton) {
        window.addEventListener('scroll', () => {
            if (window.pageYOffset > 300) {
                backToTopButton.classList.add('visible');
            } else {
                backToTopButton.classList.remove('visible');
            }
        });
        
        backToTopButton.addEventListener('click', (e) => {
            e.preventDefault();
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
    
    // ===== SMOOTH SCROLLING FOR ANCHOR LINKS =====
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
    
    // ===== ENHANCED MAP FUNCTIONALITY =====
    // This would integrate with a mapping library like Leaflet or Google Maps
    // For now, we'll enhance the existing iframe functionality
    
    const mapButtons = document.querySelectorAll('.map-btn');
    
    if (mapButtons.length > 0) {
        // Already implemented in locations.html
        console.log('Map functionality enhanced');
    }
    
    // ===== ANIMATION ON SCROLL =====
    const animateOnScroll = function() {
        const elements = document.querySelectorAll('.menu-item, .pastry-card, .feature-card, .team-member');
        
        elements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            const elementVisible = 150;
            
            if (elementTop < window.innerHeight - elementVisible) {
                element.classList.add('slide-up');
            }
        });
    };
    
    // Initial check
    animateOnScroll();
    
    // Check on scroll
    window.addEventListener('scroll', animateOnScroll);
});