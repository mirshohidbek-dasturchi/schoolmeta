/**
 * Meta IT School - Core Interactive JavaScript
 * High-tech Dark Mode interactions, Modal System, Form Validation & Animations
 */

document.addEventListener('DOMContentLoaded', () => {
    // --- 1. DOM ELEMENTS ---
    const navbar = document.querySelector('.navbar-wrapper');
    const hamburgerBtn = document.getElementById('hamburgerBtn');
    const navLinks = document.getElementById('navLinks');
    const navItems = document.querySelectorAll('.nav-item');
    const backToTopBtn = document.getElementById('backToTopBtn');

    // Modals
    const regModal = document.getElementById('registrationModal');
    const modalCloseBtn = document.getElementById('modalCloseBtn');
    const openModalButtons = document.querySelectorAll('.open-modal-btn');
    const regForm = document.getElementById('registrationForm');
    const submitRegBtn = document.getElementById('submitRegBtn');

    const successModal = document.getElementById('successModal');
    const successCloseBtn = document.getElementById('successCloseBtn');
    const submissionSummary = document.getElementById('submissionSummary');

    // Forms
    const quickContactForm = document.getElementById('quickContactForm');
    const newsletterForm = document.getElementById('newsletterForm');

    // Radio Track Inputs
    const trackFrontend = document.getElementById('trackFrontend');
    const trackBackend = document.getElementById('trackBackend');
    const trackCyber = document.getElementById('trackCyber');

    // --- 2. STICKY NAVBAR & ACTIVE LINK ON SCROLL ---
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // Back to top button visibility
        if (window.scrollY > 400) {
            backToTopBtn.classList.add('visible');
        } else {
            backToTopBtn.classList.remove('visible');
        }

        // Scrollspy for 9 Sections
        updateActiveNavOnScroll();
    });

    // Back to top click
    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // Mobile Hamburger Menu
    hamburgerBtn.addEventListener('click', () => {
        hamburgerBtn.classList.toggle('active');
        navLinks.classList.toggle('active');
    });

    // Close mobile menu when a nav link is clicked
    navItems.forEach(item => {
        item.addEventListener('click', () => {
            hamburgerBtn.classList.remove('active');
            navLinks.classList.remove('active');
        });
    });

    // Scrollspy function
    const sections = document.querySelectorAll('section[id], footer[id]');
    function updateActiveNavOnScroll() {
        const scrollPos = window.scrollY + 120;

        sections.forEach(sec => {
            const top = sec.offsetTop;
            const height = sec.offsetHeight;
            const id = sec.getAttribute('id');

            if (scrollPos >= top && scrollPos < top + height) {
                navItems.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${id}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }

    // --- 3. REGISTRATION MODAL CONTROLLER ---
    function openRegistrationModal(preselectedTrack = null) {
        if (preselectedTrack) {
            if (preselectedTrack === 'frontend' && trackFrontend) {
                trackFrontend.checked = true;
            } else if (preselectedTrack === 'backend' && trackBackend) {
                trackBackend.checked = true;
            } else if (preselectedTrack === 'cyber' && trackCyber) {
                trackCyber.checked = true;
            }
        }
        regModal.classList.add('active');
        document.body.style.overflow = 'hidden'; // Prevent background scroll
    }

    function closeRegistrationModal() {
        regModal.classList.remove('active');
        document.body.style.overflow = '';
    }

    // Open modal triggers
    openModalButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const track = btn.getAttribute('data-track');
            openRegistrationModal(track);
        });
    });

    // Close button
    modalCloseBtn.addEventListener('click', closeRegistrationModal);

    // Close modal on click outside dialog
    regModal.addEventListener('click', (e) => {
        if (e.target === regModal) {
            closeRegistrationModal();
        }
    });

    // ESC key close
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            if (regModal.classList.contains('active')) {
                closeRegistrationModal();
            }
            if (successModal.classList.contains('active')) {
                closeSuccessModal();
            }
        }
    });

    // --- 4. SUCCESS MODAL CONTROLLER ---
    function openSuccessModal(details) {
        submissionSummary.innerHTML = `
            <div><strong>👤 F.I.SH:</strong> ${details.fullName}</div>
            <div><strong>📞 Telefon:</strong> ${details.phone}</div>
            <div><strong>💻 Tanlangan Yo'nalish:</strong> <span class="text-cyan">${details.track}</span></div>
            <div><strong>⏰ Dars Vaqti:</strong> ${details.time}</div>
            <div><strong>💰 Oylik To'lov:</strong> <span class="text-glow-accent">480 000 so'm / oyiga</span></div>
            <div class="mt-2 text-muted" style="font-size:0.8rem;">(Birinchi sinov darsi — mutlaqo bepul!)</div>
        `;
        successModal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function closeSuccessModal() {
        successModal.classList.remove('active');
        document.body.style.overflow = '';
    }

    successCloseBtn.addEventListener('click', closeSuccessModal);
    successModal.addEventListener('click', (e) => {
        if (e.target === successModal) {
            closeSuccessModal();
        }
    });

    // --- 5. REGISTRATION FORM SUBMISSION ---
    regForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const fullName = document.getElementById('regFullName').value.trim();
        const phone = document.getElementById('regPhone').value.trim();
        const selectedTrackInput = document.querySelector('input[name="selectedTrack"]:checked');
        const studyTime = document.getElementById('studyTime').value;

        if (!fullName || !phone || !selectedTrackInput) {
            alert("Iltimos, barcha majburiy maydonlarni to'ldiring!");
            return;
        }

        // Show loading state on button
        const originalBtnHTML = submitRegBtn.innerHTML;
        submitRegBtn.disabled = true;
        submitRegBtn.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> <span>Yuborilmoqda...</span>`;

        // Simulate network API request
        setTimeout(() => {
            submitRegBtn.disabled = false;
            submitRegBtn.innerHTML = originalBtnHTML;
            regForm.reset();
            closeRegistrationModal();

            // Open Success Modal with detailed feedback
            openSuccessModal({
                fullName: fullName,
                phone: phone,
                track: selectedTrackInput.value,
                time: studyTime
            });
        }, 800);
    });

    // --- 6. QUICK CONTACT FORM SUBMISSION ---
    if (quickContactForm) {
        quickContactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('cName').value.trim();
            const phone = document.getElementById('cPhone').value.trim();
            const course = document.getElementById('cTrackSelect').value;

            // Open Success Modal
            openSuccessModal({
                fullName: name,
                phone: phone,
                track: course || "Meta IT Konsultatsiya",
                time: "Tezkor aloqa (10-15 daqiqa ichida)"
            });

            quickContactForm.reset();
        });
    }

    // Newsletter Form
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            alert("Rahmat! Siz Meta IT School yangiliklari va grantlariga muvaffaqiyatli obuna bo'ldingiz.");
            newsletterForm.reset();
        });
    }

    // --- 7. PHONE INPUT FORMAT HELPER ---
    const phoneInputs = document.querySelectorAll('input[type="tel"]');
    phoneInputs.forEach(input => {
        input.addEventListener('focus', () => {
            if (!input.value) {
                input.value = '+998 ';
            }
        });
    });

    // --- 8. SUBTLE MATRIX / NEON PARTICLES CANVAS ---
    initCyberCanvas();

    function initCyberCanvas() {
        const canvas = document.getElementById('matrixCanvas');
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        let width = canvas.width = window.innerWidth;
        let height = canvas.height = window.innerHeight;

        window.addEventListener('resize', () => {
            width = canvas.width = window.innerWidth;
            height = canvas.height = window.innerHeight;
        });

        // Floating tech particles
        const particles = [];
        const particleCount = Math.min(Math.floor(width / 25), 45);

        for (let i = 0; i < particleCount; i++) {
            particles.push({
                x: Math.random() * width,
                y: Math.random() * height,
                vx: (Math.random() - 0.5) * 0.4,
                vy: (Math.random() - 0.5) * 0.4,
                size: Math.random() * 2 + 1,
                color: Math.random() > 0.5 ? 'rgba(0, 242, 254, ' : 'rgba(168, 85, 247, '
            });
        }

        function render() {
            ctx.clearRect(0, 0, width, height);

            particles.forEach((p, idx) => {
                p.x += p.vx;
                p.y += p.vy;

                if (p.x < 0) p.x = width;
                if (p.x > width) p.x = 0;
                if (p.y < 0) p.y = height;
                if (p.y > height) p.y = 0;

                ctx.beginPath();
                ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
                ctx.fillStyle = p.color + '0.7)';
                ctx.fill();

                // Draw lines between near particles
                for (let j = idx + 1; j < particles.length; j++) {
                    const p2 = particles[j];
                    const dx = p.x - p2.x;
                    const dy = p.y - p2.y;
                    const dist = Math.sqrt(dx * dx + dy * dy);

                    if (dist < 110) {
                        ctx.beginPath();
                        ctx.moveTo(p.x, p.y);
                        ctx.lineTo(p2.x, p2.y);
                        ctx.strokeStyle = `rgba(0, 242, 254, ${0.12 * (1 - dist / 110)})`;
                        ctx.lineWidth = 0.6;
                        ctx.stroke();
                    }
                }
            });

            requestAnimationFrame(render);
        }

        render();
    }
});
