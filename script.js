/**
 * VASUKI BASUR PORTFOLIO - INTERACTIVE CONTROLLER
 * Cyber Emerald & Mint Neon Theme
 */

document.addEventListener("DOMContentLoaded", () => {
    // ---------------------------------------------------------------
    // 1. Mobile Menu Toggle
    // ---------------------------------------------------------------
    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");

    if (menuToggle && navLinks) {
        menuToggle.addEventListener("click", () => {
            navLinks.classList.toggle("active");
        });

        // Close menu on nav item click
        navLinks.querySelectorAll("a").forEach(link => {
            link.addEventListener("click", () => {
                navLinks.classList.remove("active");
            });
        });

        // Close menu when clicking outside
        document.addEventListener("click", (e) => {
            if (!navLinks.contains(e.target) && !menuToggle.contains(e.target)) {
                navLinks.classList.remove("active");
            }
        });
    }

    // ---------------------------------------------------------------
    // 2. Dark / Light Mode Switcher with SVG Icon Morph
    // ---------------------------------------------------------------
    const themeToggle = document.getElementById("themeToggle");
    const themeIcon = document.getElementById("themeIcon");

    const sunSvg = `
        <circle cx="12" cy="12" r="5"></circle>
        <line x1="12" y1="1" x2="12" y2="3"></line>
        <line x1="12" y1="21" x2="12" y2="23"></line>
        <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
        <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
        <line x1="1" y1="12" x2="3" y2="12"></line>
        <line x1="21" y1="12" x2="23" y2="12"></line>
        <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
        <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
    `;

    const moonSvg = `
        <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
    `;

    function updateThemeIcon(isLight) {
        if (!themeIcon) return;
        themeIcon.innerHTML = isLight ? moonSvg : sunSvg;
        themeIcon.setAttribute("stroke", isLight ? "var(--mint-neon)" : "var(--mint-neon)");
    }

    // Check saved theme
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "light") {
        document.body.classList.add("light-mode");
        updateThemeIcon(true);
    } else {
        updateThemeIcon(false);
    }

    if (themeToggle) {
        themeToggle.addEventListener("click", () => {
            const isLight = document.body.classList.toggle("light-mode");
            localStorage.setItem("theme", isLight ? "light" : "dark");
            updateThemeIcon(isLight);
            showToast(isLight ? "Switched to Light Mode" : "Switched to Cyber Dark Mode");
        });
    }

    // ---------------------------------------------------------------
    // 3. Dynamic Typing Animation in Hero
    // ---------------------------------------------------------------
    const typedRole = document.getElementById("typedRole");
    const roles = [
        "Computer Science Engineer",
        "Full-Stack Web Developer",
        "AI & Machine Learning Explorer",
        "Algorithmic Problem Solver",
        "Passionate Tech Builder"
    ];

    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingDelay = 110;

    function typeEffect() {
        if (!typedRole) return;
        const currentRole = roles[roleIndex];

        if (isDeleting) {
            typedRole.textContent = currentRole.substring(0, charIndex - 1);
            charIndex--;
            typingDelay = 55;
        } else {
            typedRole.textContent = currentRole.substring(0, charIndex + 1);
            charIndex++;
            typingDelay = 110;
        }

        if (!isDeleting && charIndex === currentRole.length) {
            isDeleting = true;
            typingDelay = 1800; // Pause at full word
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
            typingDelay = 400; // Pause before typing new word
        }

        setTimeout(typeEffect, typingDelay);
    }

    typeEffect();

    // ---------------------------------------------------------------
    // 4. Scroll Handling (Progress Bar, Sticky Nav, Back to Top, Scrollspy)
    // ---------------------------------------------------------------
    const progressBar = document.getElementById("scrollProgress");
    const navbar = document.getElementById("navbar");
    const backToTop = document.getElementById("backToTop");
    const sections = document.querySelectorAll("section[id]");
    const navItems = document.querySelectorAll(".nav-links a");

    window.addEventListener("scroll", () => {
        const scrollY = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;

        // Progress bar width
        if (progressBar && docHeight > 0) {
            const progress = (scrollY / docHeight) * 100;
            progressBar.style.width = `${progress}%`;
        }

        // Navbar scrolled state
        if (navbar) {
            if (scrollY > 30) {
                navbar.classList.add("scrolled");
            } else {
                navbar.classList.remove("scrolled");
            }
        }

        // Back to top visibility
        if (backToTop) {
            if (scrollY > 380) {
                backToTop.classList.add("visible");
            } else {
                backToTop.classList.remove("visible");
            }
        }

        // Active Section Scrollspy
        let currentSectionId = "";
        sections.forEach(sec => {
            const secTop = sec.offsetTop - 120;
            const secHeight = sec.offsetHeight;
            if (scrollY >= secTop && scrollY < secTop + secHeight) {
                currentSectionId = sec.getAttribute("id");
            }
        });

        navItems.forEach(link => {
            link.classList.remove("active");
            if (link.getAttribute("href") === `#${currentSectionId}`) {
                link.classList.add("active");
            }
        });
    });

    if (backToTop) {
        backToTop.addEventListener("click", () => {
            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
        });
    }

    // ---------------------------------------------------------------
    // 5. Copy Email Helper & Toast Notifications
    // ---------------------------------------------------------------
    const copyEmailBtn = document.getElementById("copyEmailBtn");
    const toastNotice = document.getElementById("toastNotice");
    const toastText = document.getElementById("toastText");
    let toastTimeout = null;

    function showToast(message) {
        if (!toastNotice || !toastText) return;
        toastText.textContent = message;
        toastNotice.classList.add("show");

        clearTimeout(toastTimeout);
        toastTimeout = setTimeout(() => {
            toastNotice.classList.remove("show");
        }, 2800);
    }

    if (copyEmailBtn) {
        copyEmailBtn.addEventListener("click", () => {
            const email = "vasukibasur@gmail.com";
            navigator.clipboard.writeText(email)
                .then(() => {
                    showToast("Email copied to clipboard! 📋");
                })
                .catch(() => {
                    // Fallback
                    showToast(`vasukibasur@gmail.com`);
                });
        });
    }

    // ---------------------------------------------------------------
    // 6. Interactive Contact Form Submission Feedback
    // ---------------------------------------------------------------
    const contactForm = document.getElementById("contactForm");
    const submitBtn = document.getElementById("submitBtn");

    if (contactForm && submitBtn) {
        contactForm.addEventListener("submit", (e) => {
            submitBtn.disabled = true;
            submitBtn.innerHTML = `
                <span>Sending...</span>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" style="animation: spin 1s linear infinite;">
                    <circle cx="12" cy="12" r="10" stroke-opacity="0.25"></circle>
                    <path d="M12 2a10 10 0 0 1 10 10"></path>
                </svg>
            `;
        });
    }

    // ---------------------------------------------------------------
    // 7. Interactive Certificate Click/Touch Handlers
    // ---------------------------------------------------------------
    const certCards = document.querySelectorAll(".certification-card, .exp-cert-btn, .timeline-cert-btn");
    certCards.forEach(card => {
        if (card.classList.contains("pending-cert")) {
            card.addEventListener("click", (e) => {
                e.preventDefault();
                const title = card.querySelector("h3") ? card.querySelector("h3").textContent : "Certification";
                showToast(`Certificate for ${title} will be available soon! 📄`);
            });
        } else if (card.hasAttribute("href")) {
            card.addEventListener("click", () => {
                showToast("Opening certificate document... 📄");
            });
        }
    });
});