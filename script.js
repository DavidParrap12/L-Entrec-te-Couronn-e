 // Scroll reveal
const reveals = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add('visible'); }
    });
}, { threshold: 0.12 });
    reveals.forEach(el => observer.observe(el));

  // Nav bg on scroll
const nav = document.querySelector('nav');
    window.addEventListener('scroll', () => {
        nav.style.background = window.scrollY > 60
        ? 'rgba(13,10,6,0.97)'
        : 'rgba(13,10,6,0.88)';
    });
 
  // Form submit
function handleSubmit(e) {
    e.preventDefault();
    const btn = e.target.querySelector('.btn-form');
    btn.textContent = '✓ Réservation envoyée';
    btn.style.background = '#2a5a2a';
    setTimeout(() => {
        btn.textContent = 'Confirmer la Réservation';
        btn.style.background = '';
        e.target.reset();
        }, 3000);
}

  // Set min date to today
const dateInput = document.querySelector('input[type="date"]');
    if (dateInput) {
    dateInput.min = new Date().toISOString().split('T')[0];
}