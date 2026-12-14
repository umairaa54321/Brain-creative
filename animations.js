/* ============================================================
   BRAIN CREATIVES — FINAL ANIMATIONS JS
   ============================================================ */

/* 1. PAGE LOADER */
window.addEventListener('load', () => {
    const loader = document.querySelector('.page-loader');
    if (loader) {
        setTimeout(() => loader.classList.add('hidden'), 400);
    }
});

/* 2. SCROLL PROGRESS BAR */
function updateScrollProgress() {
    const bar = document.querySelector('.scroll-progress');
    if (!bar) return;
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const percent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    bar.style.width = percent + '%';
}

/* 3. SCROLL REVEAL (Smooth Fade-in) */
function initScrollReveal() {
    const reveals = document.querySelectorAll('.reveal, .reveal-stagger');
    if (reveals.length === 0) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    reveals.forEach(el => observer.observe(el));
}

/* 4. BACK TO TOP */
function initBackToTop() {
    const btn = document.createElement('button');
    btn.className = 'back-to-top';
    btn.innerHTML = '↑';
    document.body.appendChild(btn);

    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            btn.classList.add('visible');
        } else {
            btn.classList.remove('visible');
        }
    });

    btn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

/* 5. PAGE TRANSITION (SIRF BLACK SCREEN) */
function initPageTransition() {
    const curtain = document.createElement('div');
    curtain.className = 'page-transition';
    document.body.appendChild(curtain);

    const links = document.querySelectorAll('a[href$=".html"]');
    links.forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            if (link.hostname !== window.location.hostname) return;
            if (window.location.pathname.endsWith(href)) return;

            e.preventDefault();
            
            // Black screen ON
            curtain.classList.add('active');
            
            // 400ms baad page change (jab screen puri black ho jaye)
            setTimeout(() => {
                window.location.href = href;
            }, 400); 
        });
    });

    // Page load hote hi screen se black hatado
    curtain.classList.remove('active');
}

/* 6. HERO LETTER SPLIT */
function initHeroLetters() {
    const heading = document.querySelector('.hero h1');
    if (!heading || heading.dataset.split === 'true') return;

    const text = heading.textContent.trim();
    heading.textContent = '';
    heading.dataset.split = 'true';

    text.split('').forEach((char, i) => {
        const span = document.createElement('span');
        span.className = 'letter';
        span.textContent = char === ' ' ? '\u00A0' : char;
        span.style.animationDelay = (i * 0.04) + 's';
        heading.appendChild(span);
    });
}

/* 7. INIT ALL */
document.addEventListener('DOMContentLoaded', () => {
    updateScrollProgress();
    initScrollReveal();
    initBackToTop();
    initPageTransition();
    initHeroLetters();

    window.addEventListener('scroll', updateScrollProgress, { passive: true });
});