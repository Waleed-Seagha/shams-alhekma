// Theme Toggle Functionality
const themeToggle = document.getElementById('themeToggle');
const htmlElement = document.documentElement;

// Check for saved theme preference or default to 'light'
const currentTheme = localStorage.getItem('theme') || 'light';
htmlElement.setAttribute('data-theme', currentTheme);
if (themeToggle) {
	themeToggle.setAttribute('aria-pressed', String(currentTheme === 'dark'));
}

themeToggle?.addEventListener('click', () => {
	const theme = htmlElement.getAttribute('data-theme');
	const newTheme = theme === 'light' ? 'dark' : 'light';
	htmlElement.setAttribute('data-theme', newTheme);
	localStorage.setItem('theme', newTheme);
	themeToggle.setAttribute('aria-pressed', String(newTheme === 'dark'));
});

// Brand (visual identity) switcher
const brandToggle = document.getElementById('brandToggle');
const brandOrder = ['royal', 'aurora', 'emerald', 'mono-gold'];
const savedBrand = localStorage.getItem('brand') || 'royal';
htmlElement.setAttribute('data-brand', savedBrand);
brandToggle?.addEventListener('click', () => {
	const current = htmlElement.getAttribute('data-brand') || 'royal';
	const idx = brandOrder.indexOf(current);
	const next = brandOrder[(idx + 1) % brandOrder.length];
	htmlElement.setAttribute('data-brand', next);
	localStorage.setItem('brand', next);
});

// Mobile Nav Toggle
const navToggle = document.getElementById('navToggle');
const mainNav = document.getElementById('mainNav');
navToggle?.addEventListener('click', () => {
	const expanded = navToggle.getAttribute('aria-expanded') === 'true';
	navToggle.setAttribute('aria-expanded', String(!expanded));
	mainNav?.classList.toggle('is-open');
});
// Close nav on link click (mobile)
mainNav?.querySelectorAll('a').forEach(a => {
	a.addEventListener('click', () => {
		if (mainNav.classList.contains('is-open')) {
			mainNav.classList.remove('is-open');
			navToggle?.setAttribute('aria-expanded', 'false');
		}
	});
});

// Bubble 3D Interaction
const bubbles = document.querySelectorAll('.bubble');

bubbles.forEach(bubble => {
    bubble.addEventListener('mousemove', (e) => {
        const rect = bubble.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = (y - centerY) / 8;
        const rotateY = (centerX - x) / 8;
        
        bubble.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-30px) scale(1.15)`;
    });
    
    bubble.addEventListener('mouseleave', () => {
        bubble.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0) scale(1)';
    });
    
    // Click effect
    bubble.addEventListener('click', () => {
        bubble.style.animation = 'none';
        setTimeout(() => {
            bubble.style.animation = '';
        }, 10);
        
        // Create ripple effect
        const ripple = document.createElement('div');
        ripple.style.position = 'absolute';
        ripple.style.width = '100%';
        ripple.style.height = '100%';
        ripple.style.borderRadius = '50%';
        ripple.style.border = '3px solid white';
        ripple.style.top = '0';
        ripple.style.left = '0';
        ripple.style.opacity = '0.8';
        ripple.style.pointerEvents = 'none';
        ripple.style.animation = 'ripple 0.6s ease-out';
        
        bubble.appendChild(ripple);
        
        setTimeout(() => {
            ripple.remove();
        }, 600);
    });
});

// Scroll Animation for Elements
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe detail cards
const detailCards = document.querySelectorAll('.detail-card');
detailCards.forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(card);
});

// CTA Button Click Handler
const ctaButton = document.querySelector('.cta-button');
if (ctaButton) {
    ctaButton.addEventListener('click', () => {
        // You can add registration form logic here
        alert('للتسجيل، يرجى الاتصال على: 0997850614');
    });
}

// Smooth Scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
		const href = this.getAttribute('href');
		if (href === '#top') {
			window.scrollTo({ top: 0, behavior: 'smooth' });
			return;
		}
		const target = document.querySelector(href);
		if (target) {
			target.scrollIntoView({ behavior: 'smooth', block: 'start' });
		}
    });
});

// Parallax Effect on Hero Section
window.addEventListener('scroll', () => {
	const scrolled = window.pageYOffset;
	const bg = document.querySelector('.animated-background');
	if (bg) {
		bg.style.transform = `translateY(${scrolled * 0.2}px)`;
	}
});

// Add floating animation with random delays
bubbles.forEach((bubble, index) => {
    const randomDelay = Math.random() * 2;
    const randomDuration = 6 + Math.random() * 4;
    bubble.style.animationDelay = `${randomDelay}s`;
	bubble.style.animationDuration = `${randomDuration}s`;
	// Orbit variables
	const orbitX = (Math.random() * 24 - 12).toFixed(0) + 'px';
	const orbitY = (Math.random() * -28 - 10).toFixed(0) + 'px';
	const orbitDuration = (10 + Math.random() * 8).toFixed(1) + 's';
	bubble.style.setProperty('--orbitX', orbitX);
	bubble.style.setProperty('--orbitY', orbitY);
	bubble.style.setProperty('--orbitDuration', orbitDuration);
    
    // Add subtle random rotation
    setInterval(() => {
        const randomRotate = Math.random() * 10 - 5;
        if (!bubble.matches(':hover')) {
            bubble.style.transform = `rotate(${randomRotate}deg)`;
        }
    }, 3000);
});

// Loading Animation
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.8s cubic-bezier(0.4, 0, 0.2, 1)';
        document.body.style.opacity = '1';
    }, 100);
    
    // Animate sections on scroll
    const sections = document.querySelectorAll('section');
    sections.forEach((section, index) => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(50px)';
        
        setTimeout(() => {
            section.style.transition = 'opacity 1s ease, transform 1s ease';
            section.style.opacity = '1';
            section.style.transform = 'translateY(0)';
        }, 200 * index);
    });
});

// Mouse move parallax effect
document.addEventListener('mousemove', (e) => {
    const shapes = document.querySelectorAll('.floating-shape');
    const mouseX = e.clientX / window.innerWidth;
    const mouseY = e.clientY / window.innerHeight;
    
    shapes.forEach((shape, index) => {
        const speed = (index + 1) * 0.02;
        const x = (mouseX - 0.5) * 50 * speed;
        const y = (mouseY - 0.5) * 50 * speed;
        
        shape.style.transform = `translate(${x}px, ${y}px)`;
    });
});

// 3D tilt interaction for logo (replaces spin)
const logoContainer = document.querySelector('.logo-container');
const logoImg = document.querySelector('.logo');
if (logoContainer && logoImg) {
	let rafId;
	logoContainer.addEventListener('mousemove', (e) => {
		const rect = logoContainer.getBoundingClientRect();
		const x = (e.clientX - rect.left) / rect.width - 0.5;
		const y = (e.clientY - rect.top) / rect.height - 0.5;
		const rotateX = y * -10; // max tilt
		const rotateY = x * 10;
		cancelAnimationFrame(rafId);
		rafId = requestAnimationFrame(() => {
			logoImg.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px) scale(1.06)`;
		});
	});
	logoContainer.addEventListener('mouseleave', () => {
		cancelAnimationFrame(rafId);
		logoImg.style.transform = '';
	});
}

// Add sparkle effect on bubble hover
bubbles.forEach(bubble => {
    bubble.addEventListener('mouseenter', () => {
        for (let i = 0; i < 5; i++) {
            setTimeout(() => {
                createSparkle(bubble);
            }, i * 100);
        }
    });
});

function createSparkle(parent) {
    const sparkle = document.createElement('div');
    sparkle.style.position = 'absolute';
    sparkle.style.width = '4px';
    sparkle.style.height = '4px';
    sparkle.style.background = 'white';
    sparkle.style.borderRadius = '50%';
    sparkle.style.pointerEvents = 'none';
    sparkle.style.top = Math.random() * 100 + '%';
    sparkle.style.left = Math.random() * 100 + '%';
    sparkle.style.opacity = '0';
    sparkle.style.animation = 'sparkle 1s ease-out';
    
    parent.appendChild(sparkle);
    
    setTimeout(() => {
        sparkle.remove();
    }, 1000);
}

// Add sparkle animation to CSS dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes sparkle {
        0% {
            opacity: 0;
            transform: scale(0);
        }
        50% {
            opacity: 1;
            transform: scale(1);
        }
        100% {
            opacity: 0;
            transform: scale(0) translateY(-20px);
        }
    }
`;
document.head.appendChild(style);
