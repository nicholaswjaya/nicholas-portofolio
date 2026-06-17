document.addEventListener('DOMContentLoaded', function () {
    const navToggle = document.querySelector('.nav-toggle');
    const navbar = document.querySelector('.navbar');
    const navLinks = document.querySelector('.nav-links');

    if (!navToggle || !navbar || !navLinks) return;

    navToggle.addEventListener('click', function () {
        const isOpen = navToggle.getAttribute('aria-expanded') === 'true';
        navToggle.setAttribute('aria-expanded', String(!isOpen));
        navbar.classList.toggle('nav-open');
    });

    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', function () {
            if (navbar.classList.contains('nav-open')) {
                navToggle.setAttribute('aria-expanded', 'false');
                navbar.classList.remove('nav-open');
            }
        });
    });

    document.addEventListener('click', function (event) {
        if (!navbar.contains(event.target) && navbar.classList.contains('nav-open')) {
            navToggle.setAttribute('aria-expanded', 'false');
            navbar.classList.remove('nav-open');
        }
    });
});
