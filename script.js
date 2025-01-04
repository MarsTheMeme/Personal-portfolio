// Smooth Scrolling for Navigation Links
const navLinks = document.querySelectorAll('.nav-link');

for (const link of navLinks) {
    link.addEventListener('click', smoothScroll);
}

// Smooth Scroll for "Get in Touch" Buttons
const getInTouchBtns = document.querySelectorAll('#floating-btn, #home-get-in-touch');
getInTouchBtns.forEach(btn => {
    btn.addEventListener('click', smoothScroll);
});

function smoothScroll(e) {
    e.preventDefault();
    const href = this.getAttribute('href');

    document.querySelector(href).scrollIntoView({
        behavior: 'smooth'
    });
}

// Scroll Snapping Transition
const sections = document.querySelectorAll('.section');
let isScrolling = false;

window.addEventListener('wheel', (e) => {
    if (isScrolling) return;
    isScrolling = true;

    const delta = Math.sign(e.deltaY);
    const activeSection = document.elementFromPoint(window.innerWidth / 2, window.innerHeight / 2).closest('.section');
    let nextSection;

    if (delta > 0) {
        nextSection = activeSection.nextElementSibling;
    } else {
        nextSection = activeSection.previousElementSibling;
    }

    if (nextSection && nextSection.classList.contains('section')) {
        nextSection.scrollIntoView({ behavior: 'smooth' });
    }

    setTimeout(() => {
        isScrolling = false;
    }, 1000);
});

// Fly-in Animation on Scroll
const flyInElements = document.querySelectorAll('.fly-in');

const observerOptions = {
    threshold: 0.1
};

const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

flyInElements.forEach(element => {
    observer.observe(element);
});

// Animate "Get in Touch" Button Under Home Screen
window.addEventListener('scroll', () => {
    const homeSection = document.getElementById('home');
    const homeGetInTouchBtn = document.getElementById('home-get-in-touch');
    const scrollPosition = window.scrollY;

    if (scrollPosition > homeSection.offsetHeight - 100) {
        homeGetInTouchBtn.classList.add('move-to-corner');
    } else {
        homeGetInTouchBtn.classList.remove('move-to-corner');
    }
});

// Fluid Animation on Home Page
const canvas = document.getElementById('fluid-canvas');
const ctx = canvas.getContext('2d');
let width, height;
let particles = [];

function initCanvas() {
    resizeCanvas();
    createParticles();
    animate();
}

function resizeCanvas() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
}

window.addEventListener('resize', () => {
    resizeCanvas();
});

function createParticles() {
    particles = [];
    const numberOfParticles = 100;

    for (let i = 0; i < numberOfParticles; i++) {
        particles.push(new Particle());
    }
}

function Particle() {
    this.x = Math.random() * width;
    this.y = Math.random() * height;
    this.vx = (Math.random() - 0.5) * 1;
    this.vy = (Math.random() - 0.5) * 1;
    this.size = Math.random() * 2 + 1;
    this.color = 'rgba(97, 218, 251, 0.7)'; // Same blue as the font color
}

Particle.prototype.update = function() {
    this.x += this.vx;
    this.y += this.vy;

    if (this.x < 0 || this.x > width) this.vx *= -1;
    if (this.y < 0 || this.y > height) this.vy *= -1;
};

Particle.prototype.draw = function() {
    ctx.beginPath();
    ctx.fillStyle = this.color;
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fill();
};

function animate() {
    ctx.clearRect(0, 0, width, height);
    particles.forEach(particle => {
        particle.update();
        particle.draw();
    });
    requestAnimationFrame(animate);
}

// Initialize 3D Tilt Effect on Profile Picture
VanillaTilt.init(document.querySelector(".about-image img"), {
    max: 25,
    speed: 400,
    glare: true,
    "max-glare": 0.5,
});

// Optional: Initialize 3D Tilt Effect on Cards
VanillaTilt.init(document.querySelectorAll(".card, .skill-card, .project-card, .experience-card"), {
    max: 15,
    speed: 400,
    glare: true,
    "max-glare": 0.2,
});

document.addEventListener('DOMContentLoaded', initCanvas);
