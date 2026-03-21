// 1. Mobile Touch Detection & Cursor Logic
const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
const cursor = document.getElementById("cursor");
const cursorTrail = document.getElementById("cursor-trail");

if (isTouchDevice) {
    if(cursor) cursor.style.display = 'none';
    if(cursorTrail) cursorTrail.style.display = 'none';
}

// 2. Lenis Smooth Scroll (Butter Smooth Scrolling)
const lenis = new Lenis({
    duration: 1.2,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smooth: true,
});
function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
}
requestAnimationFrame(raf);

// 3. Pro Preloader with Counter (0 to 100%)
window.addEventListener('load', () => {
    let counter = 0;
    const percentageEl = document.getElementById('loader-percentage');
    const preloader = document.getElementById('preloader');
    
    let interval = setInterval(() => {
        counter += Math.floor(Math.random() * 10) + 5; 
        if (counter >= 100) {
            counter = 100;
            clearInterval(interval);
            setTimeout(() => {
                if(preloader) {
                    preloader.style.transform = 'translateY(-100%)'; 
                    preloader.style.opacity = '0';
                    setTimeout(() => preloader.style.display = 'none', 800);
                }
            }, 500);
        }
        if(percentageEl) percentageEl.textContent = counter + '%';
    }, 80);
});

// 4. Custom Cursor Animation (Only for Desktop)
let targetX = window.innerWidth / 2, targetY = window.innerHeight / 2;
let trailX = targetX, trailY = targetY;
let isMoving = false;

if (!isTouchDevice) {
    document.addEventListener("mousemove", (e) => {
        targetX = e.clientX;
        targetY = e.clientY;
        if(!isMoving) { requestAnimationFrame(updateAnimations); isMoving = true; }
    });
}

const parallaxElements = document.querySelectorAll('.parallax-el');
function updateAnimations() {
    if(cursor) { cursor.style.left = targetX + "px"; cursor.style.top = targetY + "px"; }
    
    trailX += (targetX - trailX) * 0.2;
    trailY += (targetY - trailY) * 0.2;
    if(cursorTrail) { cursorTrail.style.left = trailX + "px"; cursorTrail.style.top = trailY + "px"; }

    if(!isTouchDevice) {
        const pX = (window.innerWidth / 2 - targetX) / 100;
        const pY = (window.innerHeight / 2 - targetY) / 100;
        parallaxElements.forEach(el => {
            const speed = el.getAttribute('data-speed');
            if(speed) el.style.transform = `translate(calc(-50% + ${pX * speed * 100}px), calc(-50% + ${pY * speed * 100}px))`;
        });
    }

    if(Math.abs(targetX - trailX) > 0.1 || Math.abs(targetY - trailY) > 0.1) {
        requestAnimationFrame(updateAnimations);
    } else {
        isMoving = false;
    }
}

if(!isTouchDevice) {
    document.querySelectorAll("a, button, .skill-item, .project-card, .contact-card, .magnetic").forEach(item => {
        item.addEventListener("mouseenter", () => {
            if(cursor) { cursor.style.transform = "translate(-50%, -50%) scale(2.5)"; cursor.style.background = "transparent"; cursor.style.border = "1px solid var(--primary)"; }
            if(cursorTrail) cursorTrail.style.opacity = "0";
        });
        item.addEventListener("mouseleave", () => {
            if(cursor) { cursor.style.transform = "translate(-50%, -50%) scale(1)"; cursor.style.background = "var(--primary)"; cursor.style.border = "none"; }
            if(cursorTrail) cursorTrail.style.opacity = "1";
        });
    });
}

// 5. Flashlight Effect for Cards
function handleFlashlight(e, container, itemClass) {
    if(!container || isTouchDevice) return; 
    for(const card of container.getElementsByClassName(itemClass)) {
        const rect = card.getBoundingClientRect();
        card.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
        card.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
    }
}
const cardsContainer = document.getElementById("cards-container");
const skillsContainer = document.getElementById("skills-container");
if (cardsContainer) cardsContainer.onmousemove = e => handleFlashlight(e, cardsContainer, "card-inner");
if (skillsContainer) skillsContainer.onmousemove = e => handleFlashlight(e, skillsContainer, "skill-item");

// 6. Dynamic Typing Text
const texts = ["Front-End Developer.", "Building Scalable Web Apps.", "UI/UX Enthusiast."]; 
let count = 0, index = 0, currentText = "", letter = "", isDeleting = false;

function type() {
    if (count === texts.length) count = 0;
    currentText = texts[count];
    letter = isDeleting ? currentText.slice(0, --index) : currentText.slice(0, ++index);

    const typingElement = document.getElementById("typing-text");
    if(typingElement) typingElement.textContent = letter;
    
    let typeSpeed = isDeleting ? 40 : 100;
    if (!isDeleting && letter.length === currentText.length) { typeSpeed = 2000; isDeleting = true; } 
    else if (isDeleting && letter.length === 0) { isDeleting = false; count++; typeSpeed = 500; }
    
    setTimeout(type, typeSpeed);
}
document.addEventListener("DOMContentLoaded", () => { setTimeout(type, 1000); });

// 7. Header & Mobile Menu
const header = document.getElementById('header');
const scrollProgress = document.querySelector('.scroll-progress');
const hamburger = document.querySelector(".hamburger");
const navLinks = document.querySelector(".nav-links");

window.addEventListener('scroll', () => {
    const totalScroll = document.documentElement.scrollTop;
    const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    if(scrollProgress) scrollProgress.style.width = `${(totalScroll / windowHeight) * 100}%`;
    if (totalScroll > 50 && header) header.classList.add('scrolled');
    else if(header) header.classList.remove('scrolled');
});

if(hamburger && navLinks) {
    hamburger.addEventListener("click", () => {
        navLinks.classList.toggle("active");
        hamburger.classList.toggle("active");
    });
    document.querySelectorAll(".nav-links a").forEach(link => {
        link.addEventListener("click", () => {
            navLinks.classList.remove("active");
            hamburger.classList.remove("active");
        });
    });
}

// 8. Theme Toggle
const themeToggle = document.getElementById("theme-toggle");
const body = document.body;
if (localStorage.getItem('theme') === 'light') {
    body.classList.add('light-mode');
    if(themeToggle) themeToggle.innerHTML = '<i class="fa-solid fa-sun"></i>';
}
if(themeToggle) {
    themeToggle.addEventListener("click", () => {
        body.classList.toggle("light-mode");
        const isLight = body.classList.contains("light-mode");
        themeToggle.innerHTML = isLight ? '<i class="fa-solid fa-sun"></i>' : '<i class="fa-solid fa-moon"></i>';
        localStorage.setItem('theme', isLight ? 'light' : 'dark');
    });
}

// 9. GSAP Animations & ScrollTriggers
if(window.gsap && window.ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);

    // Hero Reveal
    gsap.from(".hero h1, .hero .subtitle, .hero .description", {
        y: 50, opacity: 0, duration: 1, stagger: 0.2, ease: "power3.out", delay: 1.5 
    });

    // Skills Bento Grid
    gsap.utils.toArray('.skill-item').forEach((item, index) => {
        gsap.from(item, {
            scrollTrigger: { trigger: "#skills-container", start: "top 85%" },
            y: 80, opacity: 0, duration: 0.8, ease: "back.out(1.7)", delay: index * 0.1
        });
    });

    // Timeline Items
    gsap.utils.toArray('.timeline-item').forEach((item) => {
        gsap.from(item, {
            scrollTrigger: { trigger: item, start: "top 85%" },
            x: -50, opacity: 0, duration: 0.8, ease: "power2.out"
        });
    });

    // Projects Grid
    gsap.from(".project-card", {
        scrollTrigger: { trigger: "#projects", start: "top 80%" },
        y: 60, opacity: 0, duration: 0.8, stagger: 0.2, ease: "power2.out"
    });
}

// 10. Toast Notification & Forms
function showToast(message, iconClass = "fa-solid fa-circle-check") {
    const container = document.getElementById("toast-container");
    if (!container) return;
    const toast = document.createElement("div");
    toast.className = "custom-toast";
    toast.innerHTML = `<i class="${iconClass}"></i> <span>${message}</span>`;
    container.appendChild(toast);
    setTimeout(() => toast.classList.add("show"), 50);
    setTimeout(() => { toast.classList.remove("show"); setTimeout(() => toast.remove(), 400); }, 3000);
}

document.getElementById('download-cv')?.addEventListener('click', () => {
    showToast("Resume Downloading...", "fa-solid fa-download");
});

document.getElementById('contactForm')?.addEventListener('submit', (e) => {
    e.preventDefault(); 
    const btn = document.getElementById('submitBtn');
    btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Sending...';
    setTimeout(() => {
        showToast("Message sent successfully!", "fa-solid fa-paper-plane");
        btn.innerHTML = 'Send Message <i class="fa-solid fa-paper-plane"></i>';
        e.target.reset();
    }, 1500); 
});

// 11. Project Modal Logic
const modal = document.getElementById('project-modal');
const closeModalBtn = document.querySelector('.close-modal');

document.querySelectorAll('.details-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.preventDefault();
        const card = e.target.closest('.project-card');
        const title = card.querySelector('.project-title').textContent;
        const desc = card.querySelector('.project-desc').textContent;
        const imgSrc = card.querySelector('.project-image').src;
        const tagsHTML = card.querySelector('.project-tags').innerHTML;
        const linksHTML = card.querySelector('.project-links').innerHTML;

        document.getElementById('modal-title').textContent = title;
        document.getElementById('modal-desc').textContent = desc;
        document.getElementById('modal-img').src = imgSrc;
        document.getElementById('modal-tags').innerHTML = tagsHTML;
        
        const modalLinks = document.getElementById('modal-links');
        modalLinks.innerHTML = linksHTML;
        const detailBtnInsideModal = modalLinks.querySelector('.details-btn');
        if(detailBtnInsideModal) detailBtnInsideModal.remove();

        modal.classList.add('active');
        document.body.style.overflow = 'hidden'; 
    });
});

closeModalBtn?.addEventListener('click', () => {
    modal.classList.remove('active');
    document.body.style.overflow = '';
});
window.addEventListener('click', (e) => {
    if (e.target === modal) {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    }
});

// 12. Micro-Interactions (Ripple & Audio Click)
const clickSound = document.getElementById("click-sound");

document.querySelectorAll('.btn, .magnetic, .filter-btn, .nav-links a, .social-icon, .contact-card').forEach(btn => {
    // Audio
    btn.addEventListener('click', function() {
        if (clickSound) {
            clickSound.currentTime = 0; 
            clickSound.volume = 0.15; 
            clickSound.play().catch(e => console.log('Audio blocked by browser.'));
        }
    });

    // Ripple
    btn.addEventListener('click', function (e) {
        const rect = this.getBoundingClientRect();
        let x = e.clientX - rect.left;
        let y = e.clientY - rect.top;
        
        let ripples = document.createElement('span');
        ripples.style.left = x + 'px';
        ripples.style.top = y + 'px';
        ripples.classList.add('ripple');
        this.appendChild(ripples);
        
        setTimeout(() => { ripples.remove() }, 600);
    });
});

// 13. Copy Email & Scroll Top
document.querySelectorAll('a[href^="mailto:"]').forEach(card => {
    card.addEventListener('click', (e) => {
        if(card.classList.contains('contact-card')){
            e.preventDefault();
            navigator.clipboard.writeText("ivipin1220@gmail.com").then(() => showToast("Email copied to clipboard!", "fa-solid fa-copy"));
            setTimeout(() => { window.location.href = "mailto:ivipin1220@gmail.com"; }, 1500);
        }
    });
});

const scrollTopBtn = document.getElementById("scrollTopBtn");
window.addEventListener("scroll", () => {
    if (window.scrollY > 400) scrollTopBtn?.classList.add("show-btn");
    else scrollTopBtn?.classList.remove("show-btn");
});
scrollTopBtn?.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

// 14. Particles & Filters
if(window.tsParticles) {
    tsParticles.load("tsparticles", {
        particles: {
            number: { value: isTouchDevice ? 20 : 40, density: { enable: true, value_area: 800 } }, 
            color: { value: "#00f2fe" }, 
            links: { enable: true, color: "#4facfe", distance: 150, opacity: 0.3, width: 1 },
            move: { enable: true, speed: 1, direction: "none", random: false, straight: false, out_mode: "out" },
            size: { value: 3, random: true },
            opacity: { value: 0.5, random: false }
        },
        interactivity: { detect_on: "canvas", events: { onhover: { enable: !isTouchDevice, mode: "grab" }, resize: true } },
        retina_detect: true
    });
}

document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const filterValue = btn.getAttribute('data-filter');
        document.querySelectorAll('.project-card').forEach(card => {
            const categories = card.getAttribute('data-category').split(' ');
            if (filterValue === 'all' || categories.includes(filterValue)) {
                card.style.display = 'block';
                setTimeout(() => { card.style.opacity = '1'; card.style.transform = 'scale(1)'; }, 50);
            } else {
                card.style.opacity = '0';
                card.style.transform = 'scale(0.9)';
                setTimeout(() => { card.style.display = 'none'; }, 300); 
            }
        });
        ScrollTrigger.refresh(); // Refresh GSAP triggers after filter
    });
});

function updateTime() {
    const timeElement = document.getElementById("live-time");
    if(timeElement) timeElement.textContent = new Date().toLocaleTimeString('en-US', { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: true });
}
setInterval(updateTime, 1000); updateTime();