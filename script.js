// Wait for DOM content to load
document.addEventListener('DOMContentLoaded', () => {
    
    /* 1. Typing Animation for Hero Subtitle */
    const typedTextSpan = document.getElementById('typed-text');
    const words = ["Cybersecurity", "Software Testing", "Secure Coding", "Web Development"];
    const typingSpeed = 100;
    const erasingSpeed = 50;
    const newWordDelay = 2000;
    let wordIndex = 0;
    let charIndex = 0;

    function type() {
        if (charIndex < words[wordIndex].length) {
            typedTextSpan.textContent += words[wordIndex].charAt(charIndex);
            charIndex++;
            setTimeout(type, typingSpeed);
        } else {
            setTimeout(erase, newWordDelay);
        }
    }

    function erase() {
        if (charIndex > 0) {
            typedTextSpan.textContent = words[wordIndex].substring(0, charIndex - 1);
            charIndex--;
            setTimeout(erase, erasingSpeed);
        } else {
            wordIndex = (wordIndex + 1) % words.length;
            setTimeout(type, typingSpeed + 100);
        }
    }

    // Start the typing animation
    if (words.length) setTimeout(type, 1000);


    /* 2. Mobile Navigation Toggle */
    const navToggle = document.getElementById('nav-toggle');
    const navLinks = document.querySelector('.nav-links');
    const navLinkItems = document.querySelectorAll('.nav-links a');

    if (navToggle) {
        navToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            // Toggle icon menu / close
            const icon = navToggle.querySelector('i');
            if (icon.classList.contains('fa-bars')) {
                icon.classList.replace('fa-bars', 'fa-xmark');
            } else {
                icon.classList.replace('fa-xmark', 'fa-bars');
            }
        });
    }

    // Close menu when clicking on any link
    navLinkItems.forEach(item => {
        item.addEventListener('click', () => {
            navLinks.classList.remove('active');
            const icon = navToggle.querySelector('i');
            if (icon) icon.classList.replace('fa-xmark', 'fa-bars');
        });
    });


    /* 3. Scroll Intersection Observer for Nav Links and Skill Animation */
    const sections = document.querySelectorAll('section');
    const progressBars = document.querySelectorAll('.progress');
    
    // Skill bars animation function
    function animateSkills() {
        progressBars.forEach(bar => {
            // Get original width from inline styling
            const originalWidth = bar.getAttribute('style').match(/\d+/)[0];
            bar.style.width = `${originalWidth}%`;
        });
    }

    const observerOptions = {
        threshold: 0.25,
        rootMargin: "0px"
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Update nav link active state
                const id = entry.target.getAttribute('id');
                navLinkItems.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${id}`) {
                        link.classList.add('active');
                    }
                });

                // Trigger skills animation when section is in view
                if (id === 'skills') {
                    animateSkills();
                }
            }
        });
    }, observerOptions);

    sections.forEach(section => {
        observer.observe(section);
    });


    /* 4. Project Filters */
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from all buttons
            filterButtons.forEach(b => b.classList.remove('active'));
            // Add active class to current button
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            projectCards.forEach(card => {
                if (filterValue === 'all' || card.getAttribute('data-category') === filterValue) {
                    card.style.display = 'flex';
                    // Trigger fade in animation
                    card.style.opacity = '0';
                    setTimeout(() => {
                        card.style.opacity = '1';
                    }, 50);
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });


    /* 5. Contact Form Interactive Submit Simulation */
    const contactForm = document.getElementById('contact-form');
    const formStatus = document.getElementById('form-status');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Disable button during sending simulation
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const originalBtnText = submitBtn.innerHTML;
            submitBtn.disabled = true;
            submitBtn.innerHTML = 'Sending... <i class="fa-solid fa-spinner fa-spin"></i>';
            formStatus.className = 'form-status';
            formStatus.textContent = '';

            // Simulate form submission (e.g. mock API request delay)
            setTimeout(() => {
                // Clear input fields
                contactForm.reset();
                
                // Show success status
                formStatus.classList.add('success');
                formStatus.textContent = 'Thank you! Your message has been sent successfully. Manoj will get back to you shortly.';
                
                // Reset button state
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalBtnText;

                // Clear success message after 5 seconds
                setTimeout(() => {
                    formStatus.textContent = '';
                }, 5000);
            }, 1500);
        });
    }
});
