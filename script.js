/* ── Enter transition ── */
document.getElementById('enterBtn').addEventListener('click', () => {
    const splash = document.getElementById('splash');
    const site = document.getElementById('site');

    splash.classList.add('exit');

    setTimeout(() => {
        splash.classList.add('gone');
        site.classList.add('visible');
        document.body.style.overflowY = 'auto';
    }, 950);
});

/* Prevent scroll while splash is up */
document.body.style.overflowY = 'hidden';

/* ── Nav scroll ── */
const nav = document.getElementById('main-nav');
window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 60);
}, { passive: true });

/* ── Scroll-reveal ── */
const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
        if (e.isIntersecting) {
            e.target.classList.add('visible');
            observer.unobserve(e.target);
        }
    });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.reveal, .reveal-left, .reveal-right')
    .forEach(el => observer.observe(el));
