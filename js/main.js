(function () {
    'use strict';

    /* Mobile navigation toggle */
    const navToggle = document.querySelector('.nav-toggle');
    const nav = document.getElementById('primary-nav');

    if (navToggle && nav) {
        navToggle.addEventListener('click', function () {
            const isOpen = navToggle.getAttribute('aria-expanded') === 'true';
            navToggle.setAttribute('aria-expanded', String(!isOpen));
            nav.classList.toggle('is-open');
        });

        nav.querySelectorAll('a').forEach(function (link) {
            link.addEventListener('click', function () {
                navToggle.setAttribute('aria-expanded', 'false');
                nav.classList.remove('is-open');
            });
        });
    }

    /* Active navigation link highlighting while scrolling */
    const sections = document.querySelectorAll('main section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    if ('IntersectionObserver' in window && sections.length && navLinks.length) {
        const observer = new IntersectionObserver(
            function (entries) {
                entries.forEach(function (entry) {
                    if (entry.isIntersecting) {
                        navLinks.forEach(function (link) {
                            link.classList.toggle('is-active', link.getAttribute('href') === '#' + entry.target.id);
                        });
                    }
                });
            },
            { rootMargin: '-45% 0px -50% 0px' }
        );

        sections.forEach(function (section) {
            observer.observe(section);
        });
    }

    /* Portrait photo fallback — hide broken image, keep SVG placeholder */
    const portraitPhoto = document.querySelector('.portrait-photo');
    if (portraitPhoto) {
        const hidePhoto = function () {
            portraitPhoto.style.display = 'none';
        };
        if (portraitPhoto.complete && portraitPhoto.naturalWidth === 0) {
            hidePhoto();
        } else {
            portraitPhoto.addEventListener('error', hidePhoto);
        }
    }

    /* Automatic year in footer */
    const yearEl = document.getElementById('year');
    if (yearEl) {
        yearEl.textContent = String(new Date().getFullYear());
    }
})();
