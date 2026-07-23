/* ==========================================================================
   1. Loading Screen
   ========================================================================== */
window.addEventListener('load', () => {
    const loader = document.getElementById('loader');
    setTimeout(() => {
        loader.style.opacity = '0';
        loader.style.visibility = 'hidden';
    }, 800); // Slight delay for visual effect
});

/* ==========================================================================
   2. Theme Toggle (Dark/Light Mode)
   ========================================================================== */
const themeToggle = document.getElementById('theme-toggle');
const body = document.body;
const icon = themeToggle.querySelector('i');

// Check Local Storage for Theme Preference
const currentTheme = localStorage.getItem('theme');
if (currentTheme === 'light') {
    body.classList.replace('dark-mode', 'light-mode');
    icon.classList.replace('fa-sun', 'fa-moon');
}

themeToggle.addEventListener('click', () => {
    if (body.classList.contains('dark-mode')) {
        body.classList.replace('dark-mode', 'light-mode');
        icon.classList.replace('fa-sun', 'fa-moon');
        localStorage.setItem('theme', 'light');
    } else {
        body.classList.replace('light-mode', 'dark-mode');
        icon.classList.replace('fa-moon', 'fa-sun');
        localStorage.setItem('theme', 'dark');
    }
});

/* ==========================================================================
   3. Navbar & Scroll Progress
   ========================================================================== */
const navbar = document.getElementById('navbar');
const scrollProgress = document.getElementById('scroll-progress');
const backToTop = document.getElementById('back-to-top');

window.addEventListener('scroll', () => {
    // Sticky Navbar
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }

    // Scroll Progress Bar
    const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (winScroll / height) * 100;
    scrollProgress.style.width = scrolled + "%";

    // Back to top button
    if (window.scrollY > 500) {
        backToTop.classList.add('show');
    } else {
        backToTop.classList.remove('show');
    }
});

// Back to top click
backToTop.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

/* ==========================================================================
   4. Mobile Menu (Hamburger)
   ========================================================================== */
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobile-menu');
const mobileLinks = mobileMenu.querySelectorAll('a');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    // Simple animation for hamburger bars
    if (hamburger.classList.contains('active')) {
        hamburger.children[0].style.transform = 'rotate(-45deg) translate(-5px, 6px)';
        hamburger.children[1].style.opacity = '0';
        hamburger.children[2].style.transform = 'rotate(45deg) translate(-5px, -6px)';
        mobileMenu.classList.add('active');
    } else {
        hamburger.children[0].style.transform = 'none';
        hamburger.children[1].style.opacity = '1';
        hamburger.children[2].style.transform = 'none';
        mobileMenu.classList.remove('active');
    }
});

// Close mobile menu on link click
mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
        hamburger.children[0].style.transform = 'none';
        hamburger.children[1].style.opacity = '1';
        hamburger.children[2].style.transform = 'none';
        hamburger.classList.remove('active');
        mobileMenu.classList.remove('active');
    });
});

/* ==========================================================================
   5. Custom Typing Effect (Vanilla JS)
   ========================================================================== */
const typingText = document.getElementById("typing-text");
const words = ["Software Engineering Student", "Java Developer", "Aspiring Full Stack Developer", "Problem Solver"];
let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;

function type() {
    const currentWord = words[wordIndex];
    
    if (isDeleting) {
        typingText.textContent = currentWord.substring(0, charIndex - 1);
        charIndex--;
    } else {
        typingText.textContent = currentWord.substring(0, charIndex + 1);
        charIndex++;
    }

    let typeSpeed = isDeleting ? 50 : 100;

    if (!isDeleting && charIndex === currentWord.length) {
        typeSpeed = 2000; // Pause at end of word
        isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        typeSpeed = 500; // Pause before new word
    }

    setTimeout(type, typeSpeed);
}

// Start typing effect on load
document.addEventListener("DOMContentLoaded", () => {
    setTimeout(type, 1000);
});

/* ==========================================================================
   6. Scroll Reveal Animation (Intersection Observer)
   ========================================================================== */
const revealElements = document.querySelectorAll('.reveal');

const revealCallback = (entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
            // Optional: Unobserve after revealing for performance
            // observer.unobserve(entry.target); 
        }
    });
};

const revealOptions = {
    threshold: 0.15,
    rootMargin: "0px 0px -50px 0px"
};

const revealObserver = new IntersectionObserver(revealCallback, revealOptions);

revealElements.forEach(el => {
    revealObserver.observe(el);
});

/* ==========================================================================
   7. Active Navigation Highlight
   ========================================================================== */
const sections = document.querySelectorAll('section');
const navItems = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (scrollY >= (sectionTop - 200)) {
            current = section.getAttribute('id');
        }
    });

    navItems.forEach(item => {
        item.classList.remove('active');
        if (item.getAttribute('href').includes(current)) {
            item.classList.add('active');
        }
    });
});

/* ==========================================================================
   8. Certificate Modal Logic
   ========================================================================== */
const modal = document.getElementById("cert-modal");
const imgTrigger = document.getElementById("cert-trigger");
const modalImg = document.getElementById("modal-img");
const captionText = document.getElementById("caption");
const closeModal = document.querySelector(".close-modal");

if(imgTrigger) {
    imgTrigger.addEventListener("click", function(){
        modal.style.display = "block";
        const img = this.querySelector("img");
        modalImg.src = img.src;
        // Disable body scroll when modal is open
        document.body.style.overflow = "hidden";
    });
}

if(closeModal) {
    closeModal.addEventListener("click", function() {
        modal.style.display = "none";
        // Re-enable body scroll
        document.body.style.overflow = "auto";
    });
}

// Close on outside click
window.addEventListener("click", function(event) {
    if (event.target == modal) {
        modal.style.display = "none";
        document.body.style.overflow = "auto";
    }
});

/* ==========================================================================
   9. Contact Form Validation
   ========================================================================== */
const form = document.getElementById('contact-form');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const subjectInput = document.getElementById('subject');
const messageInput = document.getElementById('message');
const successMsg = document.getElementById('form-success');

// Regex for Email Validation
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function showError(input, elementId) {
    input.parentElement.classList.add('error');
}

function clearError(input) {
    input.parentElement.classList.remove('error');
}

if(form) {
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        let isValid = true;
        
        // Name Validation
        if(nameInput.value.trim() === '') {
            showError(nameInput);
            isValid = false;
        } else {
            clearError(nameInput);
        }

        // Email Validation
        if(!emailRegex.test(emailInput.value.trim())) {
            showError(emailInput);
            isValid = false;
        } else {
            clearError(emailInput);
        }

        // Subject Validation
        if(subjectInput.value.trim() === '') {
            showError(subjectInput);
            isValid = false;
        } else {
            clearError(subjectInput);
        }

        // Message Validation
        if(messageInput.value.trim() === '') {
            showError(messageInput);
            isValid = false;
        } else {
            clearError(messageInput);
        }

        if(isValid) {
            // Simulate Form Submission Success
            successMsg.style.display = 'block';
            form.reset();
            
            // Hide success message after 5 seconds
            setTimeout(() => {
                successMsg.style.display = 'none';
            }, 5000);
        }
    });
    
    // Clear errors on input
    const inputs = [nameInput, emailInput, subjectInput, messageInput];
    inputs.forEach(input => {
        input.addEventListener('input', () => {
            clearError(input);
        });
    });
}