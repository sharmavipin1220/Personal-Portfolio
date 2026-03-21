// 1. Pro Preloader Logic
window.addEventListener('load', () => {
    let counter = 0;
    const percentageEl = document.getElementById('loader-percentage');
    const preloader = document.getElementById('preloader');
    
    let interval = setInterval(() => {
        counter += Math.floor(Math.random() * 15) + 5; 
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
    }, 60);
});

// 2. Lenis Smooth Scroll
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

// 3. Scroll Progress Bar & Header Effect
const header = document.querySelector('header');
const scrollProgress = document.querySelector('.scroll-progress');

window.addEventListener('scroll', () => {
    // Header effect
    if (window.scrollY > 50) header.classList.add('scrolled');
    else header.classList.remove('scrolled');

    // Progress bar width
    const totalScroll = document.documentElement.scrollTop;
    const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    if(scrollProgress) scrollProgress.style.width = `${(totalScroll / windowHeight) * 100}%`;
});

// 4. GSAP Animations & ScrollTrigger
gsap.registerPlugin(ScrollTrigger);

gsap.fromTo(".gs-reveal", 
    { y: 50, opacity: 0 }, 
    { y: 0, opacity: 1, duration: 1, stagger: 0.2, ease: "power3.out", delay: 0.8 } // Delayed for preloader
);
gsap.fromTo(".gs-reveal-scale", 
    { scale: 0.9, opacity: 0, rotationY: -20, rotationX: 15 }, 
    { scale: 1, opacity: 1, rotationY: -15, rotationX: 10, duration: 1.5, ease: "power3.out", delay: 1.2 }
);

gsap.utils.toArray('.section-header, .feature-card, .pricing-card, .faq-container').forEach((el) => {
    gsap.fromTo(el, 
        { y: 50, opacity: 0 },
        {
            scrollTrigger: { trigger: el, start: "top 85%" },
            y: 0, opacity: 1, duration: 0.8, ease: "power2.out"
        }
    );
});

// 5. Video Demo Modal Logic
const openDemoBtn = document.getElementById('open-demo');
const closeDemoBtn = document.getElementById('close-demo');
const videoModal = document.getElementById('video-modal');
const demoVideo = document.getElementById('demo-video');

// You can replace this YouTube ID with any real product demo
const videoSrc = "https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1"; 

if (openDemoBtn && videoModal) {
    openDemoBtn.addEventListener('click', (e) => {
        e.preventDefault();
        videoModal.classList.add('active');
        demoVideo.src = videoSrc; // Load and play video
        document.body.style.overflow = 'hidden'; // Stop background scrolling
    });
}
if (closeDemoBtn && videoModal) {
    closeDemoBtn.addEventListener('click', () => {
        videoModal.classList.remove('active');
        setTimeout(() => demoVideo.src = "", 400); // Stop video audio
        document.body.style.overflow = '';
    });
}
window.addEventListener('click', (e) => {
    if (e.target === videoModal) {
        videoModal.classList.remove('active');
        setTimeout(() => demoVideo.src = "", 400);
        document.body.style.overflow = '';
    }
});

// 6. Interactive Particles Background
if(window.tsParticles) {
    tsParticles.load("tsparticles", {
        particles: {
            number: { value: 30, density: { enable: true, value_area: 800 } },
            color: { value: "#00f2fe" },
            links: { enable: true, color: "#4facfe", distance: 150, opacity: 0.2, width: 1 },
            move: { enable: true, speed: 1, direction: "none", random: true, straight: false, out_mode: "out" },
            size: { value: 3, random: true },
            opacity: { value: 0.4, random: false }
        },
        interactivity: { detect_on: "window", events: { onhover: { enable: true, mode: "grab" }, resize: true } },
        retina_detect: true
    });
}

// 7. Magnetic Hover Effect (Glitch Fix Applied)
const magneticElements = document.querySelectorAll('.magnetic');
magneticElements.forEach((el) => {
    el.addEventListener('mousemove', (e) => {
        const position = el.getBoundingClientRect();
        const x = e.clientX - position.left - position.width / 2;
        const y = e.clientY - position.top - position.height / 2;
        
        el.style.transition = 'none';
        el.style.transform = `translate(${x * 0.3}px, ${y * 0.5}px)`;
    });
    
    el.addEventListener('mouseout', () => {
        el.style.transition = 'transform 0.4s cubic-bezier(0.25, 1, 0.5, 1)';
        el.style.transform = 'translate(0px, 0px)';
        setTimeout(() => { el.style.transition = ''; }, 400);
    });
});

// 8. Parallax Effect on Hero Visual
const parallaxElement = document.querySelector('.parallax-element');
if(parallaxElement && window.innerWidth > 900) {
    document.addEventListener('mousemove', (e) => {
        let xAxis = (window.innerWidth / 2 - e.pageX) / 40;
        let yAxis = (window.innerHeight / 2 - e.pageY) / 40;
        parallaxElement.style.transform = `rotateY(calc(-15deg + ${xAxis}deg)) rotateX(calc(10deg + ${yAxis}deg))`;
    });
}

// 9. Flashlight Effect on Bento Cards
const cards = document.querySelectorAll(".magnetic-card");
cards.forEach(card => {
    card.addEventListener("mousemove", e => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        card.style.setProperty("--mouse-x", `${x}px`);
        card.style.setProperty("--mouse-y", `${y}px`);
    });
});

// 10. Theme Toggle
const themeToggle = document.getElementById("theme-toggle");
const body = document.body;
if (localStorage.getItem('landing-theme') === 'light') {
    body.classList.add('light-mode');
    if(themeToggle) themeToggle.innerHTML = '<i class="fa-solid fa-sun"></i>';
}
if(themeToggle) {
    themeToggle.addEventListener("click", () => {
        body.classList.toggle("light-mode");
        const isLight = body.classList.contains("light-mode");
        themeToggle.innerHTML = isLight ? '<i class="fa-solid fa-sun"></i>' : '<i class="fa-solid fa-moon"></i>';
        localStorage.setItem('landing-theme', isLight ? 'light' : 'dark');
    });
}

// 11. FAQ Accordion Logic
const faqItems = document.querySelectorAll('.faq-item');
faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    question.addEventListener('click', () => {
        const isActive = item.classList.contains('active');
        faqItems.forEach(otherItem => {
            otherItem.classList.remove('active');
            otherItem.querySelector('.faq-answer').style.maxHeight = null;
        });
        if (!isActive) {
            item.classList.add('active');
            const answer = item.querySelector('.faq-answer');
            answer.style.maxHeight = answer.scrollHeight + "px";
        }
    });
});

// 12. Button Ripple & Audio Effects
const clickSound = document.getElementById("click-sound");
document.querySelectorAll('.btn, .magnetic, .faq-question').forEach(btn => {
    btn.addEventListener('click', function() {
        if (clickSound) {
            clickSound.currentTime = 0; 
            clickSound.volume = 0.15; 
            clickSound.play().catch(e => console.log('Audio play blocked.'));
        }
    });

    btn.addEventListener('click', function (e) {
        if(!this.classList.contains('btn')) return; 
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
// --- (Yahan upar apna purana script.js ka code rehne dena: GSAP, Parallax, Lenis, Theme toggle etc.) ---

// 13. LordIcon Animated Hover Trigger (Bento Grid)
const featureCards = document.querySelectorAll('.feature-card');
featureCards.forEach(card => {
    const icon = card.querySelector('lord-icon');
    if (icon) {
        // Play animation when hovering the entire card, not just the icon
        card.addEventListener('mouseenter', () => {
            icon.player.play();
        });
    }
});

// 14. Waitlist Form & Toast Notification System
function showToast(message, iconClass = "fa-solid fa-circle-check") {
    const container = document.getElementById("toast-container");
    if (!container) return;
    
    const toast = document.createElement("div");
    toast.className = "custom-toast";
    toast.innerHTML = `<i class="${iconClass}"></i> <span>${message}</span>`;
    
    container.appendChild(toast);
    
    // Animate In
    setTimeout(() => toast.classList.add("show"), 50);
    
    // Animate Out
    setTimeout(() => { 
        toast.classList.remove("show"); 
        setTimeout(() => toast.remove(), 400); 
    }, 4000);
}

const waitlistForm = document.getElementById('waitlist-form');
if (waitlistForm) {
    waitlistForm.addEventListener('submit', (e) => {
        e.preventDefault(); // Stop page reload
        
        const btn = document.getElementById('waitlist-btn');
        const originalText = btn.innerHTML;
        const emailInput = document.getElementById('waitlist-email');
        
        if (emailInput.value) {
            // Show loading state
            btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Subscribing...';
            btn.style.pointerEvents = 'none'; // Prevent double click
            
            // Simulate API Call (Delay of 1.5 seconds)
            setTimeout(() => {
                showToast("Welcome! You've been added to the waitlist.", "fa-solid fa-rocket");
                btn.innerHTML = 'Subscribed! <i class="fa-solid fa-check"></i>';
                emailInput.value = ''; // Clear input
                
                // Reset button text after a while
                setTimeout(() => {
                    btn.innerHTML = originalText;
                    btn.style.pointerEvents = 'auto';
                }, 3000);
                
            }, 1500);
        }
    });
}

// Ensure new sections are caught by GSAP reveal logic
gsap.utils.toArray('.testimonial-card, .cta-container').forEach((el) => {
    gsap.fromTo(el, 
        { y: 50, opacity: 0 },
        {
            scrollTrigger: { trigger: el, start: "top 85%" },
            y: 0, opacity: 1, duration: 0.8, ease: "power2.out"
        }
    );
});