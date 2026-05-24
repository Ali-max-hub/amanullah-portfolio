// Loading Screen
window.addEventListener('load', function() {
    const loadingDiv = document.getElementById('loadingOverlay');
    const mainContent = document.getElementById('mainContent');
    
    const quotes = [
        "✨ Code. Create. Conquer.",
        "🔐 Cybersecurity is not a hobby, it's a mindset.",
        "🌐 Building the web, one commit at a time.",
        "💡 Problem solver by passion.",
        "🚀 From Tando Jam to global impact."
    ];
    
    let idx = 0;
    const motoEl = document.getElementById('motivationText');
    
    if (motoEl) {
        const interval = setInterval(function() {
            idx = (idx + 1) % quotes.length;
            motoEl.textContent = quotes[idx];
        }, 800);
        window.motoInterval = interval;
    }
    
    setTimeout(function() {
        if (window.motoInterval) clearInterval(window.motoInterval);
        if (loadingDiv) {
            loadingDiv.style.opacity = '0';
            setTimeout(function() {
                loadingDiv.style.display = 'none';
                if (mainContent) mainContent.style.opacity = '1';
                initCircularProgress();
                duplicateAchievementsForScroll();
                setupCVDownload();
                initTypingAnimation();
                createParticles();
                initAOS();
            }, 500);
        }
    }, 3000);
});

// Typing Animation
function initTypingAnimation() {
    const words = ["Developer", "Cybersecurity Enthusiast", "Problem Solver", "Student"];
    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    const typedTextElement = document.querySelector('.typed-text');
    
    if (!typedTextElement) return;
    
    function typeEffect() {
        const currentWord = words[wordIndex];
        
        if (isDeleting) {
            typedTextElement.textContent = currentWord.substring(0, charIndex - 1);
            charIndex--;
        } else {
            typedTextElement.textContent = currentWord.substring(0, charIndex + 1);
            charIndex++;
        }
        
        if (!isDeleting && charIndex === currentWord.length) {
            isDeleting = true;
            setTimeout(typeEffect, 2000);
            return;
        }
        
        if (isDeleting && charIndex === 0) {
            isDeleting = false;
            wordIndex = (wordIndex + 1) % words.length;
        }
        
        const speed = isDeleting ? 100 : 150;
        setTimeout(typeEffect, speed);
    }
    
    typeEffect();
}

// Create Floating Particles
function createParticles() {
    const particlesContainer = document.getElementById('particles');
    if (!particlesContainer) return;
    
    for (let i = 0; i < 50; i++) {
        const particle = document.createElement('div');
        particle.classList.add('particle');
        const size = Math.random() * 5 + 2;
        particle.style.width = size + 'px';
        particle.style.height = size + 'px';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.animationDuration = Math.random() * 10 + 5 + 's';
        particle.style.animationDelay = Math.random() * 5 + 's';
        particle.style.opacity = Math.random() * 0.5;
        particlesContainer.appendChild(particle);
    }
}

// Initialize AOS
function initAOS() {
    if (typeof AOS !== 'undefined') {
        AOS.init({
            duration: 800,
            once: true,
            offset: 100
        });
    }
}

// Duplicate achievements for seamless infinite scroll
function duplicateAchievementsForScroll() {
    const track = document.getElementById('achievementsTrack');
    if (track && track.children.length > 0) {
        const originalItems = Array.from(track.children);
        originalItems.forEach(function(item) {
            const clone = item.cloneNode(true);
            track.appendChild(clone);
        });
    }
}

// Circular Progress Animation
function initCircularProgress() {
    const circles = document.querySelectorAll('.circular-progress');
    circles.forEach(function(circle) {
        const percent = parseInt(circle.getAttribute('data-percent'), 10);
        const percentSpan = circle.querySelector('.percent-value');
        let currentVal = 0;
        const progressCircleDiv = circle.querySelector('.progress-circle');
        
        const interval = setInterval(function() {
            if (currentVal >= percent) {
                clearInterval(interval);
                return;
            }
            currentVal++;
            percentSpan.innerText = currentVal + '%';
            const deg = (currentVal / 100) * 360;
            progressCircleDiv.style.background = 'conic-gradient(#7c3aed ' + deg + 'deg, #e2e8f0 ' + deg + 'deg)';
        }, 15);
    });
}

// CV Download
function setupCVDownload() {
    const btn = document.getElementById('downloadCVBtn');
    if (btn) {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            const cvPath = 'cv/Amanullah_cv.pdf';
            const link = document.createElement('a');
            link.href = cvPath;
            link.download = 'Amanullah_Rahu_CV.pdf';
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
        });
    }
}

// Dark/Light Mode Toggle
const themeToggle = document.getElementById('themeToggle');
if (themeToggle) {
    themeToggle.addEventListener('click', function() {
        const body = document.body;
        const sunIcon = themeToggle.querySelector('.fa-sun');
        const moonIcon = themeToggle.querySelector('.fa-moon');
        
        if (body.classList.contains('light-mode')) {
            body.classList.remove('light-mode');
            body.classList.add('dark-mode');
            if (sunIcon) sunIcon.style.display = 'none';
            if (moonIcon) moonIcon.style.display = 'inline-block';
            localStorage.setItem('theme', 'dark');
        } else {
            body.classList.remove('dark-mode');
            body.classList.add('light-mode');
            if (sunIcon) sunIcon.style.display = 'inline-block';
            if (moonIcon) moonIcon.style.display = 'none';
            localStorage.setItem('theme', 'light');
        }
    });
    
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        document.body.classList.remove('light-mode');
        document.body.classList.add('dark-mode');
        const sunIcon = themeToggle.querySelector('.fa-sun');
        const moonIcon = themeToggle.querySelector('.fa-moon');
        if (sunIcon) sunIcon.style.display = 'none';
        if (moonIcon) moonIcon.style.display = 'inline-block';
    }
}

// Mobile Menu Toggle
const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('nav');

if (menuToggle && nav) {
    menuToggle.addEventListener('click', function() {
        if (nav.style.display === 'flex') {
            nav.style.display = 'none';
        } else {
            nav.style.display = 'flex';
            nav.style.flexDirection = 'column';
            nav.style.position = 'absolute';
            nav.style.top = '70px';
            nav.style.left = '0';
            nav.style.right = '0';
            nav.style.background = 'white';
            nav.style.padding = '1rem';
            nav.style.boxShadow = '0 10px 20px rgba(0,0,0,0.1)';
            nav.style.gap = '1rem';
            nav.style.alignItems = 'center';
            nav.style.zIndex = '999';
            
            if (document.body.classList.contains('dark-mode')) {
                nav.style.background = '#1e293b';
            }
        }
    });
    
    window.addEventListener('resize', function() {
        if (window.innerWidth > 768) {
            nav.style.display = 'flex';
            nav.style.flexDirection = 'row';
            nav.style.position = 'static';
            nav.style.background = 'transparent';
            nav.style.padding = '0';
            nav.style.boxShadow = 'none';
        } else {
            nav.style.display = 'none';
        }
    });
}

// Smooth scrolling
document.querySelectorAll('a[href^="#"]').forEach(function(anchor) {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});