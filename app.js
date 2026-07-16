/**
 * Apollo Autoworks Semarang - Main Script
 * Premium Interactive Features & Client-Side Logic
 */

document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. Custom Glowing Cursor ---
    const cursor = document.getElementById('custom-cursor');
    const cursorDot = document.getElementById('custom-cursor-dot');
    
    document.addEventListener('mousemove', (e) => {
        const x = e.clientX;
        const y = e.clientY;
        
        if (cursor) {
            cursor.style.left = `${x}px`;
            cursor.style.top = `${y}px`;
        }
        if (cursorDot) {
            cursorDot.style.left = `${x}px`;
            cursorDot.style.top = `${y}px`;
        }
    });
    
    // Add expand states on hoverable items
    const hoverables = document.querySelectorAll('a, button, select, input, textarea, .faq-trigger, .filter-btn, .slider-handle, .gallery-item-inner');
    hoverables.forEach(item => {
        item.addEventListener('mouseenter', () => {
            cursor.classList.add('expand');
        });
        item.addEventListener('mouseleave', () => {
            cursor.classList.remove('expand');
        });
    });

    // Magnetize/Tilt effect on images & cards
    const magnetImgs = document.querySelectorAll('.about-img, .gallery-item-inner img');
    magnetImgs.forEach(img => {
        img.addEventListener('mousemove', (e) => {
            const rect = img.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width/2;
            const y = e.clientY - rect.top - rect.height/2;
            img.style.transform = `scale(1.05) translate(${x * 0.15}px, ${y * 0.15}px)`;
        });
        img.addEventListener('mouseleave', () => {
            img.style.transform = '';
        });
    });


    // --- 2. Floating Particles on Hero Section ---
    const canvas = document.getElementById('particles-canvas');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        let particlesArray = [];
        
        function resizeCanvas() {
            canvas.width = canvas.parentElement.offsetWidth;
            canvas.height = canvas.parentElement.offsetHeight;
        }
        resizeCanvas();
        window.addEventListener('resize', resizeCanvas);
        
        class Particle {
            constructor() {
                this.x = Math.random() * canvas.width;
                this.y = Math.random() * canvas.height;
                this.size = Math.random() * 2 + 0.5;
                this.speedX = Math.random() * 0.4 - 0.2;
                this.speedY = Math.random() * -0.5 - 0.1; // Float upwards
                this.opacity = Math.random() * 0.5 + 0.1;
            }
            update() {
                this.x += this.speedX;
                this.y += this.speedY;
                
                // Wrap around screen edges
                if (this.y < 0) {
                    this.y = canvas.height;
                    this.x = Math.random() * canvas.width;
                }
                if (this.x < 0 || this.x > canvas.width) {
                    this.x = Math.random() * canvas.width;
                }
            }
            draw() {
                ctx.save();
                ctx.globalAlpha = this.opacity;
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.fillStyle = '#F47A20'; // Glowing orange particles
                ctx.shadowBlur = 8;
                ctx.shadowColor = '#F47A20';
                ctx.fill();
                ctx.restore();
            }
        }
        
        function initParticles() {
            particlesArray = [];
            const numberOfParticles = Math.floor((canvas.width * canvas.height) / 15000);
            for (let i = 0; i < Math.min(numberOfParticles, 80); i++) {
                particlesArray.push(new Particle());
            }
        }
        initParticles();
        
        function animateParticles() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            for (let i = 0; i < particlesArray.length; i++) {
                particlesArray[i].update();
                particlesArray[i].draw();
            }
            requestAnimationFrame(animateParticles);
        }
        animateParticles();
        window.addEventListener('resize', initParticles);
    }


    // --- 3. Scroll Interactions (Navbar, Progress, Floating Button) ---
    const navbar = document.getElementById('navbar');
    const scrollProgress = document.getElementById('scroll-progress');
    const floatingBookBtn = document.getElementById('floating-book-now');
    
    window.addEventListener('scroll', () => {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        
        // Sticky Navbar
        if (scrollTop > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        
        // Scroll Progress Bar
        const scrollPercent = (scrollTop / docHeight) * 100;
        if (scrollProgress) {
            scrollProgress.style.width = `${scrollPercent}%`;
        }
        
        // Floating "Book Now" Button visibility
        if (scrollTop > window.innerHeight * 0.7) {
            floatingBookBtn.classList.add('show');
        } else {
            floatingBookBtn.classList.remove('show');
        }
    });


    // --- 4. Mobile Menu Drawer ---
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    
    if (mobileMenuBtn && navMenu) {
        mobileMenuBtn.addEventListener('click', () => {
            mobileMenuBtn.classList.toggle('active');
            navMenu.classList.toggle('open');
        });
        
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                mobileMenuBtn.classList.remove('active');
                navMenu.classList.remove('open');
            });
        });
    }


    // --- 5. 3D Tilt Effect on Hover Cards ---
    const glassCards = document.querySelectorAll('.why-card, .booking-glass-card, .info-card, .contact-card, .hero-glass-card');
    
    glassCards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left; // mouse x coordinate relative to card
            const y = e.clientY - rect.top;  // mouse y coordinate relative to card
            
            card.style.setProperty('--mouse-x', `${x}px`);
            card.style.setProperty('--mouse-y', `${y}px`);
            
            // 3D rotation calculations
            if (card.hasAttribute('data-tilt')) {
                const centerX = rect.width / 2;
                const centerY = rect.height / 2;
                const rotateX = ((y - centerY) / centerY) * -8; // Max 8 degrees tilt
                const rotateY = ((x - centerX) / centerX) * 8;
                
                card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-5px)`;
            }
        });
        
        card.addEventListener('mouseleave', () => {
            if (card.hasAttribute('data-tilt')) {
                card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)';
            }
        });
    });


    // --- 6. Count-Up Statistics Animation ---
    const statNumbers = document.querySelectorAll('.stat-number');
    let statsAnimated = false;
    
    const animateStats = () => {
        statNumbers.forEach(stat => {
            const target = parseInt(stat.getAttribute('data-target'), 10);
            const duration = 2000; // 2 seconds animation
            const startTime = performance.now();
            const startVal = target === 2024 ? 2000 : 0;
            
            const updateCount = (currentTime) => {
                const elapsed = currentTime - startTime;
                const progress = Math.min(elapsed / duration, 1);
                
                // Ease out cubic
                const easeProgress = 1 - Math.pow(1 - progress, 3);
                const currentVal = Math.floor(startVal + (target - startVal) * easeProgress);
                
                if (target === 98) {
                    stat.textContent = `${currentVal}%`;
                } else if (target === 500) {
                    stat.textContent = `${currentVal}+`;
                } else if (target === 5) {
                    stat.textContent = `${currentVal}+`;
                } else {
                    stat.textContent = currentVal;
                }
                
                if (progress < 1) {
                    requestAnimationFrame(updateCount);
                } else {
                    if (target === 98) stat.textContent = '98%';
                    if (target === 500) stat.textContent = '500+';
                    if (target === 5) stat.textContent = '5+';
                    if (target === 2024) stat.textContent = '2024';
                }
            };
            
            requestAnimationFrame(updateCount);
        });
    };
    
    const statsSection = document.getElementById('about');
    if (statsSection && statNumbers.length > 0) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !statsAnimated) {
                    animateStats();
                    statsAnimated = true;
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.3 });
        
        observer.observe(statsSection);
    }


    // --- 7. Service Process Timeline Scrolling fill ---
    const processSection = document.getElementById('process');
    const fillLine = document.getElementById('timeline-line-fill');
    const timelineSteps = document.querySelectorAll('.timeline-step');
    
    if (processSection && fillLine) {
        window.addEventListener('scroll', () => {
            const rect = processSection.getBoundingClientRect();
            const sectionHeight = rect.height;
            const scrollIn = window.innerHeight - rect.top;
            
            if (scrollIn > 150 && rect.top < window.innerHeight) {
                // Determine completion ratio
                const ratio = Math.min(Math.max((scrollIn - 150) / (sectionHeight - 150), 0), 1);
                fillLine.style.width = `${ratio * 100}%`;
                
                // Progressively activate steps
                timelineSteps.forEach((step, idx) => {
                    const activationRatio = (idx + 0.5) / timelineSteps.length;
                    if (ratio >= activationRatio) {
                        step.classList.add('active');
                    } else {
                        step.classList.remove('active');
                    }
                });
            }
        });
    }


    // --- 8. Before & After Drag Comparison Slider ---
    const slider = document.getElementById('comparison-slider');
    const beforeImg = document.querySelector('.image-before');
    const handle = document.querySelector('.slider-handle');
    
    if (slider && beforeImg && handle) {
        let isDragging = false;
        
        const setSliderPosition = (x) => {
            const rect = slider.getBoundingClientRect();
            let offsetX = x - rect.left;
            
            // Bounds check
            if (offsetX < 0) offsetX = 0;
            if (offsetX > rect.width) offsetX = rect.width;
            
            const percentage = (offsetX / rect.width) * 100;
            beforeImg.style.width = `${percentage}%`;
            handle.style.left = `${percentage}%`;
        };
        
        // Touch events
        slider.addEventListener('touchstart', (e) => {
            isDragging = true;
            setSliderPosition(e.touches[0].clientX);
        });
        
        window.addEventListener('touchmove', (e) => {
            if (!isDragging) return;
            setSliderPosition(e.touches[0].clientX);
        });
        
        window.addEventListener('touchend', () => {
            isDragging = false;
        });
        
        // Mouse events
        slider.addEventListener('mousedown', (e) => {
            isDragging = true;
            setSliderPosition(e.clientX);
        });
        
        window.addEventListener('mousemove', (e) => {
            if (!isDragging) return;
            setSliderPosition(e.clientX);
        });
        
        window.addEventListener('mouseup', () => {
            isDragging = false;
        });
    }


    // --- 9. Gallery Filtering & Fullscreen Lightbox ---
    const filterButtons = document.querySelectorAll('.filter-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxClose = document.getElementById('lightbox-close');
    const lightboxCaption = document.getElementById('lightbox-caption');
    
    // Filtering logic
    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            const category = btn.getAttribute('data-filter');
            
            galleryItems.forEach(item => {
                const itemCat = item.getAttribute('data-category');
                if (category === 'all' || itemCat === category) {
                    item.style.display = 'block';
                    setTimeout(() => {
                        item.style.opacity = '1';
                        item.style.transform = 'scale(1)';
                    }, 50);
                } else {
                    item.style.opacity = '0';
                    item.style.transform = 'scale(0.8)';
                    setTimeout(() => {
                        item.style.display = 'none';
                    }, 400); // Match transition duration
                }
            });
        });
    });

    // Lightbox presentation
    const itemInners = document.querySelectorAll('.gallery-item-inner');
    itemInners.forEach(inner => {
        inner.addEventListener('click', () => {
            const img = inner.querySelector('img');
            const title = inner.querySelector('.item-title').textContent;
            
            if (lightbox && lightboxImg) {
                lightboxImg.src = img.src;
                lightboxCaption.textContent = title;
                lightbox.style.display = 'block';
                document.body.style.overflow = 'hidden'; // Lock scrolling
            }
        });
    });
    
    if (lightboxClose) {
        lightboxClose.addEventListener('click', () => {
            lightbox.style.display = 'none';
            document.body.style.overflow = '';
        });
    }
    
    if (lightbox) {
        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox) {
                lightbox.style.display = 'none';
                document.body.style.overflow = '';
            }
        });
    }


    // --- 10. Testimonials Auto-Slider ---
    const slides = document.querySelectorAll('.testimonial-card');
    const dots = document.querySelectorAll('.dot');
    let currentSlide = 0;
    let slideInterval;
    
    const goToSlide = (n) => {
        slides.forEach(s => s.classList.remove('active'));
        dots.forEach(d => d.classList.remove('active'));
        
        currentSlide = (n + slides.length) % slides.length;
        slides[currentSlide].classList.add('active');
        dots[currentSlide].classList.add('active');
    };
    
    const nextSlide = () => {
        goToSlide(currentSlide + 1);
    };
    
    const startSlideShow = () => {
        slideInterval = setInterval(nextSlide, 5000); // 5 seconds
    };
    
    const stopSlideShow = () => {
        clearInterval(slideInterval);
    };
    
    if (slides.length > 0) {
        startSlideShow();
        
        dots.forEach(dot => {
            dot.addEventListener('click', () => {
                const idx = parseInt(dot.getAttribute('data-index'), 10);
                stopSlideShow();
                goToSlide(idx);
                startSlideShow();
            });
        });
    }


    // --- 11. FAQ Accordion ---
    const faqTriggers = document.querySelectorAll('.faq-trigger');
    
    faqTriggers.forEach(trigger => {
        trigger.addEventListener('click', () => {
            const faqItem = trigger.parentElement;
            const content = faqItem.querySelector('.faq-content');
            
            // Check if active
            const isActive = faqItem.classList.contains('active');
            
            // Close all items
            document.querySelectorAll('.faq-item').forEach(item => {
                item.classList.remove('active');
                item.querySelector('.faq-content').style.maxHeight = null;
            });
            
            if (!isActive) {
                faqItem.classList.add('active');
                content.style.maxHeight = `${content.scrollHeight}px`;
            }
        });
    });


    // --- 12. Booking Form Submission & WhatsApp Redirect ---
    const bookingForm = document.getElementById('booking-form');
    const formStatus = document.getElementById('form-status');
    const whatsappNum = '6282259369898'; // Client WA with country code
    
    if (bookingForm) {
        bookingForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Extract values
            const fullName = document.getElementById('full-name').value.trim();
            const phone = document.getElementById('phone-number').value.trim();
            const brand = document.getElementById('vehicle-brand').value.trim();
            const model = document.getElementById('vehicle-model').value.trim();
            const service = document.getElementById('service-type').value;
            const date = document.getElementById('preferred-date').value;
            const message = document.getElementById('message').value.trim();
            
            if (!fullName || !phone || !brand || !model || !service || !date) {
                formStatus.className = 'form-status error';
                formStatus.textContent = 'Please fill out all required fields.';
                return;
            }
            
            // Visual feedback
            formStatus.className = 'form-status success';
            formStatus.textContent = 'Redirecting to WhatsApp for confirmation...';
            
            // Format WhatsApp Message
            let waMessage = `*APOLLO AUTOWORKS BOOKING REQUEST*\n`;
            waMessage += `-------------------------------------------\n`;
            waMessage += `*Full Name:* ${fullName}\n`;
            waMessage += `*Phone:* ${phone}\n`;
            waMessage += `*Vehicle Brand:* ${brand}\n`;
            waMessage += `*Vehicle Model/Year:* ${model}\n`;
            waMessage += `*Requested Service:* ${service}\n`;
            waMessage += `*Preferred Date:* ${date}\n`;
            if (message) {
                waMessage += `*Message/Requests:* ${message}\n`;
            }
            waMessage += `-------------------------------------------`;
            
            const encodedText = encodeURIComponent(waMessage);
            const waUrl = `https://wa.me/${whatsappNum}?text=${encodedText}`;
            
            // Redirect after brief delay
            setTimeout(() => {
                window.open(waUrl, '_blank');
                bookingForm.reset();
                formStatus.textContent = '';
            }, 1200);
        });
    }


    // --- 13. Scroll-triggered Reveals & Active Link Highlighting ---
    const revealElements = document.querySelectorAll('.reveal-fade-up');
    const sections = document.querySelectorAll('.scroll-section, .hero-section');
    
    const checkScrollReveal = () => {
        const triggerBottom = (window.innerHeight / 5) * 4.5;
        
        revealElements.forEach(el => {
            const rect = el.getBoundingClientRect();
            if (rect.top < triggerBottom) {
                el.classList.add('active');
            }
        });
        
        // Navigation highlighters
        let currentSectionId = '';
        sections.forEach(sec => {
            const rect = sec.getBoundingClientRect();
            if (rect.top <= 150 && rect.top + rect.height > 150) {
                currentSectionId = sec.getAttribute('id');
            }
        });
        
        if (currentSectionId) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${currentSectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    };
    
    // Initial run & event listener
    checkScrollReveal();
    window.addEventListener('scroll', checkScrollReveal);
});
