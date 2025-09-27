document.addEventListener('DOMContentLoaded', function() {
    
    // Inisialisasi Library
    AOS.init({ duration: 800, once: true, offset: 50 });
    const typing = new Typed('#typing-effect', {
        strings: ['My-Profile'],
        typeSpeed: 70, backSpeed: 40, loop: true
    });

    // --- FUNGSI HEADER MENJADI SOLID SAAT SCROLL ---
    const header = document.querySelector('.header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // --- FUNGSI ANIMASI GARIS TIMELINE SAAT SCROLL ---
    const timeline = document.querySelector('.timeline');
    function animateTimeline() {
        if (!timeline) return;
        const timelineTop = timeline.offsetTop;
        const timelineHeight = timeline.offsetHeight;
        const windowHeight = window.innerHeight;
        const scrollY = window.scrollY;
        const startPoint = timelineTop - windowHeight;
        const endPoint = timelineTop + timelineHeight - windowHeight;
        let progress = 0;
        if (scrollY > startPoint) {
            progress = (scrollY - startPoint) / (endPoint - startPoint);
        }
        progress = Math.min(1, Math.max(0, progress));
        timeline.style.setProperty('--timeline-progress', progress);
    }
    window.addEventListener('scroll', animateTimeline);
    window.addEventListener('load', animateTimeline);

    // --- FUNGSI KURSOR KUSTOM (Diperbaiki agar Super Halus) ---
    const cursorOuter = document.querySelector('.custom-cursor-outer');
    const cursorInner = document.querySelector('.custom-cursor-inner');
    if (cursorOuter && window.matchMedia("(pointer: fine)").matches) {
        let mouseX = 0, mouseY = 0;
        let outerX = 0, outerY = 0;
        let innerX = 0, innerY = 0;
        const speedOuter = 0.1;
        const speedInner = 0.4;
        document.addEventListener('mousemove', function(e) {
            mouseX = e.clientX;
            mouseY = e.clientY;
        });
        const animateCursor = () => {
            let deltaOuterX = mouseX - outerX;
            let deltaOuterY = mouseY - outerY;
            let deltaInnerX = mouseX - innerX;
            let deltaInnerY = mouseY - innerY;
            outerX += deltaOuterX * speedOuter;
            outerY += deltaOuterY * speedOuter;
            innerX += deltaInnerX * speedInner;
            innerY += deltaInnerY * speedInner;
            cursorOuter.style.transform = `translate(${outerX}px, ${outerY}px)`;
            cursorInner.style.transform = `translate(${innerX}px, ${innerY}px)`;
            requestAnimationFrame(animateCursor);
        };
        animateCursor();
        document.querySelectorAll('a, button, .flip-card-container').forEach(el => {
            el.addEventListener('mouseenter', () => cursorOuter.classList.add('grow'));
            el.addEventListener('mouseleave', () => cursorOuter.classList.remove('grow'));
        });
    }

    // --- FUNGSI TOGGLE MODE TERANG/GELAP ---
    const themeToggle = document.getElementById('theme-toggle');
    const body = document.body;
    if (localStorage.getItem('theme') === 'light') {
        body.classList.replace('dark-mode', 'light-mode');
    }
    themeToggle.addEventListener('click', () => {
        if (body.classList.contains('dark-mode')) {
            body.classList.replace('dark-mode', 'light-mode');
            localStorage.setItem('theme', 'light');
        } else {
            body.classList.replace('light-mode', 'dark-mode');
            localStorage.setItem('theme', 'dark');
        }
    });

    // --- FUNGSI EFEK FLIP TOMBOL ---
    const flipButton = document.getElementById('lets-talk-button');
    if(flipButton) {
        flipButton.addEventListener('click', function(event) {
            event.preventDefault(); 
            this.classList.toggle('active');
            setTimeout(() => {
                window.location.href = '#contact';
                setTimeout(() => this.classList.remove('active'), 500);
            }, 700);
        });
    }
    
    // --- FUNGSI MENU HAMBURGER MOBILE ---
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        const icon = hamburger.querySelector('i');
        icon.classList.toggle('fa-bars');
        icon.classList.toggle('fa-times');
    });
    document.querySelectorAll('.nav-menu a').forEach(link => {
        link.addEventListener('click', () => {
            if (navMenu.classList.contains('active')) {
                navMenu.classList.remove('active');
                const icon = hamburger.querySelector('i');
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
    });
});