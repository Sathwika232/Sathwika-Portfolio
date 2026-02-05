// ========================================
// DOM Elements
// ========================================
const navbar = document.getElementById('navbar');
const navToggle = document.getElementById('nav-toggle');
const navMenu = document.getElementById('nav-menu');
const navLinks = document.querySelectorAll('.nav-link');
const scrollTopBtn = document.getElementById('scroll-top');
const typedTextElement = document.getElementById('typed-text');
const contactForm = document.getElementById('contact-form');
const skillFills = document.querySelectorAll('.skill-fill');

// ========================================
// Typing Effect
// ========================================
const fullText = "A passionate and motivated software developer with knowledge of Java, HTML, CSS, JavaScript, and basic backend concepts, aiming to build meaningful software solutions.";
let charIndex = 0;

function typeText() {
  if (charIndex <= fullText.length) {
    typedTextElement.innerHTML = fullText.slice(0, charIndex) + '<span class="cursor">|</span>';
    charIndex++;
    setTimeout(typeText, 30);
  } else {
    // Keep blinking cursor
    setInterval(() => {
      const cursor = typedTextElement.querySelector('.cursor');
      if (cursor) {
        cursor.style.opacity = cursor.style.opacity === '0' ? '1' : '0';
      }
    }, 500);
  }
}

// Start typing effect when page loads
document.addEventListener('DOMContentLoaded', typeText);

// ========================================
// Navigation
// ========================================

// Mobile menu toggle
navToggle.addEventListener('click', () => {
  navMenu.classList.toggle('active');
  const icon = navToggle.querySelector('i');
  icon.classList.toggle('fa-bars');
  icon.classList.toggle('fa-times');
});

// Close mobile menu when clicking a link
navLinks.forEach(link => {
  link.addEventListener('click', () => {
    navMenu.classList.remove('active');
    const icon = navToggle.querySelector('i');
    icon.classList.add('fa-bars');
    icon.classList.remove('fa-times');
  });
});

// Navbar scroll effect
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// Active nav link on scroll
function updateActiveNavLink() {
  const sections = document.querySelectorAll('section[id]');
  const scrollPos = window.scrollY + 100;

  sections.forEach(section => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.offsetHeight;
    const sectionId = section.getAttribute('id');

    if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
      navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${sectionId}`) {
          link.classList.add('active');
        }
      });
    }
  });
}

window.addEventListener('scroll', updateActiveNavLink);

// ========================================
// Scroll to Top Button
// ========================================
window.addEventListener('scroll', () => {
  if (window.scrollY > 300) {
    scrollTopBtn.classList.add('visible');
  } else {
    scrollTopBtn.classList.remove('visible');
  }
});

scrollTopBtn.addEventListener('click', () => {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
});

// ========================================
// Skill Bars Animation
// ========================================
function animateSkillBars() {
  skillFills.forEach(fill => {
    const width = fill.getAttribute('data-width');
    const rect = fill.getBoundingClientRect();
    
    if (rect.top < window.innerHeight && rect.bottom > 0) {
      fill.style.width = width + '%';
    }
  });
}

window.addEventListener('scroll', animateSkillBars);
window.addEventListener('load', animateSkillBars);

// ========================================
// Reveal on Scroll Animation
// ========================================
function revealOnScroll() {
  const reveals = document.querySelectorAll('.glass-card, .section-header');
  
  reveals.forEach(element => {
    const elementTop = element.getBoundingClientRect().top;
    const elementVisible = 150;
    
    if (elementTop < window.innerHeight - elementVisible) {
      element.classList.add('reveal', 'active');
    }
  });
}

window.addEventListener('scroll', revealOnScroll);
window.addEventListener('load', revealOnScroll);

// ========================================
// Contact Form Handling
// ========================================
contactForm.addEventListener('submit', (e) => {
  e.preventDefault();
  
  const formData = new FormData(contactForm);
  const data = {
    name: formData.get('name'),
    email: formData.get('email'),
    message: formData.get('message')
  };
  
  // Log form data (in production, you'd send this to a server)
  console.log('Form submitted:', data);
  
  // Show success message
  alert('Thank you for your message! I will get back to you soon.');
  
  // Reset form
  contactForm.reset();
});

// ========================================
// Smooth Scroll for Anchor Links
// ========================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    
    if (target) {
      const offsetTop = target.offsetTop - 80; // Account for fixed navbar
      
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
      });
    }
  });
});

// ========================================
// Add hover effects for cards
// ========================================
const cards = document.querySelectorAll('.glass-card');

cards.forEach(card => {
  card.addEventListener('mouseenter', function() {
    this.style.transform = 'translateY(-4px)';
  });
  
  card.addEventListener('mouseleave', function() {
    this.style.transform = 'translateY(0)';
  });
});

// ========================================
// Parallax effect for decorations
// ========================================
window.addEventListener('scroll', () => {
  const decorations = document.querySelectorAll('.hero-bg-decoration, .hero-bg-decoration-2');
  const scrolled = window.scrollY;
  
  decorations.forEach((decoration, index) => {
    const speed = index === 0 ? 0.3 : 0.2;
    decoration.style.transform = `translateY(${scrolled * speed}px)`;
  });
});

// ========================================
// Initialize
// ========================================
console.log('Portfolio loaded successfully!');
