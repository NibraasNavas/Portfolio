/* ==========================================================================
   NIBRAAS NAVAS PORTFOLIO — INTERACTIVE SCRIPTS
   Theme: Smokey Blue (#2D394A) & Morlet Red (#562025)
   ========================================================================== */

// --- Global Toast Notification Utility ---
function showToast(message, isSuccess = true) {
    let container = document.getElementById('toast-container');
    if (!container) {
        container = document.createElement('div');
        container.id = 'toast-container';
        container.className = 'toast-container';
        document.body.appendChild(container);
    }

    const toast = document.createElement('div');
    toast.className = 'toast';
    const icon = isSuccess ? 'fa-circle-check' : 'fa-circle-exclamation';
    toast.innerHTML = `<i class="fa-solid ${icon}"></i> <span>${message}</span>`;

    container.appendChild(toast);

    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateY(10px)';
        toast.style.transition = 'all 0.3s ease';
        setTimeout(() => toast.remove(), 300);
    }, 4500);
}

window.showToast = showToast;

document.addEventListener('DOMContentLoaded', () => {

    // --- 0. Check URL params for successful form submission redirect ---
    const urlParams = new URLSearchParams(window.location.search);
    if (urlParams.get('success') === 'true') {
        showToast("Thank you! Your message was successfully sent to Nibraas.");
        // Clean URL without refresh
        const cleanUrl = window.location.protocol + "//" + window.location.host + window.location.pathname + window.location.hash;
        window.history.replaceState({ path: cleanUrl }, '', cleanUrl);
    }

    // --- 1. Theme Management (Smokey Dark / Warm Editorial) ---
    const themeToggleBtn = document.getElementById('theme-toggle');
    const themeToggleText = document.getElementById('theme-toggle-text');
    const body = document.body;

    const savedTheme = localStorage.getItem('nibraas-portfolio-theme') || 'dark';

    if (savedTheme === 'warm') {
        body.classList.add('theme-warm');
        if (themeToggleText) themeToggleText.textContent = 'Smokey Dark';
    } else {
        body.classList.remove('theme-warm');
        if (themeToggleText) themeToggleText.textContent = 'Warm Mode';
    }

    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', () => {
            const isWarm = body.classList.toggle('theme-warm');
            const currentTheme = isWarm ? 'warm' : 'dark';
            localStorage.setItem('nibraas-portfolio-theme', currentTheme);

            if (themeToggleText) {
                themeToggleText.textContent = isWarm ? 'Smokey Dark' : 'Warm Mode';
            }

            showToast(isWarm ? "Switched to Warm Editorial Mode" : "Switched to Smokey Dark Mode");
        });
    }

    // --- 2. Mobile Menu Navigation ---
    const mobileToggle = document.getElementById('mobile-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-item-link');

    if (mobileToggle && navMenu) {
        mobileToggle.addEventListener('click', () => {
            const isOpen = navMenu.classList.toggle('open');
            mobileToggle.setAttribute('aria-expanded', String(isOpen));
            const icon = mobileToggle.querySelector('i');
            if (icon) {
                icon.classList.toggle('fa-bars-staggered');
                icon.classList.toggle('fa-xmark');
            }
        });

        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('open');
                mobileToggle.setAttribute('aria-expanded', 'false');
                const icon = mobileToggle.querySelector('i');
                if (icon) {
                    icon.classList.add('fa-bars-staggered');
                    icon.classList.remove('fa-xmark');
                }
            });
        });
    }

    // --- 3. Navbar Scrollspy & Shadow State ---
    const navbar = document.getElementById('navbar');
    const sections = document.querySelectorAll('section[id]');

    window.addEventListener('scroll', () => {
        const scrollY = window.pageYOffset;

        if (navbar) {
            if (scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        }

        // Active link tracking
        sections.forEach(section => {
            const sectionHeight = section.offsetHeight;
            const sectionTop = section.offsetTop - 120;
            const sectionId = section.getAttribute('id');

            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    });

    // --- 4. Skills Filtering Matrix ---
    const filterChips = document.querySelectorAll('.filter-chip');
    const skillCards = document.querySelectorAll('.skill-matrix-card');

    filterChips.forEach(chip => {
        chip.addEventListener('click', () => {
            const filter = chip.getAttribute('data-filter');

            filterChips.forEach(c => c.classList.remove('active'));
            chip.classList.add('active');

            skillCards.forEach(card => {
                const category = card.getAttribute('data-category');
                if (filter === 'all' || category === filter) {
                    card.style.display = 'flex';
                    card.style.animation = 'toast-in 0.35s ease forwards';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });

    // --- 5. Mailto Sync ---
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const subjectInput = document.getElementById('subject');
    const messageTextarea = document.getElementById('message');
    const directMailtoLink = document.getElementById('direct-mailto-link');

    function updateMailtoLink() {
        if (!directMailtoLink) return;
        const s = subjectInput ? subjectInput.value.trim() : 'Portfolio Inquiry';
        const m = messageTextarea ? messageTextarea.value.trim() : '';
        const n = nameInput ? nameInput.value.trim() : '';
        const e = emailInput ? emailInput.value.trim() : '';

        const bodyContent = `From: ${n} ${e ? `(${e})` : ''}\n\n${m}`;
        directMailtoLink.href = `mailto:nibraasnikz@gmail.com?subject=${encodeURIComponent(s || 'Portfolio Inquiry')}&body=${encodeURIComponent(bodyContent)}`;
    }

    if (nameInput) nameInput.addEventListener('input', updateMailtoLink);
    if (emailInput) emailInput.addEventListener('input', updateMailtoLink);
    if (subjectInput) subjectInput.addEventListener('input', updateMailtoLink);
    if (messageTextarea) messageTextarea.addEventListener('input', updateMailtoLink);

    // --- 6. Instant Copy-to-Clipboard ---
    const copyButtons = document.querySelectorAll('.copy-btn');
    copyButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const textToCopy = btn.getAttribute('data-copy');
            if (textToCopy) {
                navigator.clipboard.writeText(textToCopy).then(() => {
                    showToast(`Copied ${textToCopy} to clipboard!`);
                    const icon = btn.querySelector('i');
                    if (icon) {
                        icon.classList.remove('fa-copy');
                        icon.classList.add('fa-check');
                        setTimeout(() => {
                            icon.classList.remove('fa-check');
                            icon.classList.add('fa-copy');
                        }, 2000);
                    }
                }).catch(() => {
                    showToast(`Email: ${textToCopy}`);
                });
            }
        });
    });

    // --- 7. Form Submission Loading Feedback ---
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            const submitBtn = document.getElementById('submit-btn');
            if (submitBtn) {
                submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Submitting to Nibraas...';
                submitBtn.style.opacity = '0.85';
            }
        });
    }

});
