document.addEventListener("DOMContentLoaded", () => {
    const CERTIFICATES = [
        {
            id: "oracle-ai",
            title: "Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate",
            issuer: "Oracle University",
            date: "Mar 01, 2026",
            meta: "Credential ID: 103421784OCI25AICFA • Valid until Mar 01, 2028",
            thumb: "assets/thumbs/oracle-ai.webp",
            file: "certificates/Oracle ai.pdf",
            categories: ["cloud-ai", "featured"],
            featured: true
        },
        {
            id: "oracle-data",
            title: "Oracle Data Platform 2025 Certified Foundations Associate",
            issuer: "Oracle University",
            date: "Mar 06, 2026",
            meta: "Credential ID: 103421784OCI25DCFA",
            thumb: "assets/thumbs/oracle-data.webp",
            file: "certificates/Oracle.pdf",
            categories: ["cloud-ai", "featured"],
            featured: true
        },
        {
            id: "infosys-nocode",
            title: "Build Generative AI Apps and Solutions with No-Code Tools",
            issuer: "Infosys Springboard",
            date: "Nov 13, 2025",
            meta: "Course completed Aug 17, 2025 • Issued Nov 13, 2025",
            thumb: "assets/thumbs/infosys-nocode.webp",
            file: "certificates/1-94c36095-0aa2-46ac-83f6-c98e1158333e.pdf",
            categories: ["cloud-ai"],
            featured: false
        },
        {
            id: "udemy-genai",
            title: "Master Generative AI & Generative AI Tools (ChatGPT & more)",
            issuer: "Udemy",
            date: "Aug 17, 2025",
            meta: "14 Total Hours • Instructor: Saad A",
            thumb: "assets/thumbs/udemy-genai.webp",
            file: "certificates/UC-f04a09c3-663b-4d26-9454-3cd10742efd1.pdf",
            categories: ["cloud-ai"],
            featured: false
        },
        {
            id: "infosys-prompt",
            title: "ChatGPT-4 Prompt Engineering: ChatGPT, Generative AI & LLM",
            issuer: "Infosys Springboard",
            date: "Aug 16, 2025",
            meta: "Course completed Aug 11, 2025 • Issued Aug 16, 2025",
            thumb: "assets/thumbs/infosys-prompt.webp",
            file: "certificates/1-472e41c1-26c6-4f16-a96e-51d6c2dd257c.pdf",
            categories: ["cloud-ai"],
            featured: false
        },
        {
            id: "lpu-dsd",
            title: "Digital System Design (Skill Development Course — Grade A)",
            issuer: "LPU • Centre for Professional Enhancement",
            date: "Aug 13, 2025",
            meta: "Jun 10 – Jul 16, 2025 • Certificate No. 406082",
            thumb: "assets/thumbs/lpu-dsd.webp",
            file: "certificates/summertraning.png",
            categories: ["core-cs"],
            featured: false
        },
        {
            id: "lpu-java",
            title: "Java Programming (72 Hours Online Course)",
            issuer: "LPU • iamneo Platform",
            date: "May 05, 2025",
            meta: "Duration: Jan 2025 – May 2025",
            thumb: "assets/thumbs/lpu-java.webp",
            file: "certificates/https___s3.amazonaws.com_exams-media_Java Programming_Student Certificate_Updated_12312738@neocolab.ai.pdf",
            categories: ["fullstack"],
            featured: false
        },
        {
            id: "lpu-dsa",
            title: "Data Structures and Algorithms (72 Hours Online Course)",
            issuer: "LPU • iamneo Platform",
            date: "Dec 05, 2024",
            meta: "Duration: Aug 12 – Dec 02, 2024 • CV Training",
            thumb: "assets/thumbs/lpu-dsa.webp",
            file: "certificates/https___s3.amazonaws.com_exams-media_2027_StudentS certificate for CSE205_12312738@neocolab.ai.pdf",
            categories: ["core-cs", "featured"],
            featured: true
        },
        {
            id: "lpu-oop",
            title: "Object Oriented Programming (72 Hours Online Course)",
            issuer: "LPU • iamneo Platform",
            date: "Dec 05, 2024",
            meta: "Duration: Aug 12 – Dec 02, 2024",
            thumb: "assets/thumbs/lpu-oop.webp",
            file: "certificates/https___s3.amazonaws.com_exams-media_2027_Student certificate for CSE202 Updated_12312738@neocolab.ai.pdf",
            categories: ["core-cs"],
            featured: false
        },
        {
            id: "coursera-tcpip",
            title: "TCP/IP and Advanced Topics",
            issuer: "University of Colorado System (Coursera)",
            date: "Nov 12, 2024",
            meta: "Verified Course Certificate • Coursera",
            thumb: "assets/thumbs/coursera-tcpip.webp",
            file: "certificates/Coursera 64G3GS0XHMEP.pdf",
            categories: ["networking"],
            featured: false
        },
        {
            id: "coursera-p2p",
            title: "Peer-to-Peer Protocols and Local Area Networks",
            issuer: "University of Colorado System (Coursera)",
            date: "Oct 25, 2024",
            meta: "Verified Course Certificate • Coursera",
            thumb: "assets/thumbs/coursera-p2p.webp",
            file: "certificates/Coursera AYSHGBUL34EG.pdf",
            categories: ["networking"],
            featured: false
        },
        {
            id: "coursera-network-fund",
            title: "Fundamentals of Network Communication",
            issuer: "University of Colorado System (Coursera)",
            date: "Sep 24, 2024",
            meta: "Verified Course Certificate • Listed on CV",
            thumb: "assets/thumbs/coursera-network-fund.webp",
            file: "certificates/Coursera 65NHQ53GNI4R.pdf",
            categories: ["networking", "featured"],
            featured: true
        },
        {
            id: "coursera-google-net",
            title: "The Bits and Bytes of Computer Networking",
            issuer: "Google (Coursera)",
            date: "Sep 13, 2024",
            meta: "Google Career Certificates • Coursera",
            thumb: "assets/thumbs/coursera-google-net.webp",
            file: "certificates/Coursera R84O15B81XR5.pdf",
            categories: ["networking"],
            featured: false
        },
        {
            id: "coursera-ibm-hw",
            title: "Introduction to Hardware and Operating Systems",
            issuer: "IBM (Coursera)",
            date: "Sep 13, 2024",
            meta: "IBM Skills Network • Coursera",
            thumb: "assets/thumbs/coursera-ibm-hw.webp",
            file: "certificates/Coursera 3GZTPK1IYXMY.pdf",
            categories: ["core-cs"],
            featured: false
        },
        {
            id: "mindsparc-python",
            title: "25 Hours of Python Live MOOC Course",
            issuer: "Tech MindSparc Innovations",
            date: "Mar 29, 2024",
            meta: "Feb 20 – Mar 20, 2024 • ID: TMI20231641",
            thumb: "assets/thumbs/mindsparc-python.webp",
            file: "certificates/Screenshot 2024-03-30 131723.png",
            categories: ["fullstack"],
            featured: false
        },
        {
            id: "devtown-react",
            title: "7-Days Bootcamp on JavaScript & React.JS from A to Z",
            issuer: "DevTown • GDSC GIET & AWS Builders",
            date: "Mar 20, 2024",
            meta: "7-Day Intensive Frontend Bootcamp",
            thumb: "assets/thumbs/devtown-react.webp",
            file: "certificates/bootcamp js&rect js a to z.pdf",
            categories: ["fullstack"],
            featured: false
        },
        {
            id: "devtown-appreciation",
            title: "Certificate of Appreciation — Community Support",
            issuer: "DevTown • MSME & Startup India",
            date: "Mar 10, 2024",
            meta: "Community Contribution Recognition",
            thumb: "assets/thumbs/devtown-appreciation.webp",
            file: "certificates/ZmRrtR.pdf",
            categories: ["workshops"],
            featured: false
        },
        {
            id: "code-a-hunt",
            title: "Code-A-Hunt 24-Hour Hackathon",
            issuer: "CodingBlocks LPU",
            date: "Mar 01, 2024",
            meta: "Feb 29 – Mar 01, 2024 • Certificate of Participation",
            thumb: "assets/thumbs/code-a-hunt.webp",
            file: "certificates/hack code a hunt.pdf",
            categories: ["workshops"],
            featured: false
        },
        {
            id: "cyberdrill",
            title: "CyberDrill: Cyber Security Workshop",
            issuer: "AnshInfo Tech & InnovXus",
            date: "Feb 16, 2024",
            meta: "Certificate No: 35F162024",
            thumb: "assets/thumbs/cyberdrill.webp",
            file: "certificates/Cyber drill.png",
            categories: ["workshops"],
            featured: false
        },
        {
            id: "udemy-python",
            title: "Python Complete Course For Python Beginners",
            issuer: "Udemy",
            date: "Dec 06, 2023",
            meta: "7.5 Total Hours • Listed on CV",
            thumb: "assets/thumbs/udemy-python.webp",
            file: "certificates/python ud.pdf",
            categories: ["fullstack", "featured"],
            featured: true
        },
        {
            id: "forage-cadp",
            title: "Corporate Analyst Development Program (CADP) Job Simulation",
            issuer: "Forage",
            date: "Oct 28, 2023",
            meta: "Excel Data Analysis, Dashboard & Process Mapping",
            thumb: "assets/thumbs/forage-cadp.webp",
            file: "certificates/cadp.pdf",
            categories: ["workshops"],
            featured: false
        },
        {
            id: "fcc-rwd",
            title: "Legacy Responsive Web Design V8 (300 Hours)",
            issuer: "freeCodeCamp",
            date: "Sep 26, 2023",
            meta: "Developer Certification (~300 hours of coursework)",
            thumb: "assets/thumbs/fcc-rwd.webp",
            file: "certificates/Screenshot 2025-11-12 234720.png",
            categories: ["fullstack"],
            featured: false
        },
        {
            id: "mlsa-hackethics",
            title: "HackEthics — 4 Days Ethical Hacking Workshop",
            issuer: "Microsoft Learn Student Ambassadors",
            date: "Workshop",
            meta: "Spirit Organization & MLSA • Cybersecurity Fundamentals",
            thumb: "assets/thumbs/mlsa-hackethics.webp",
            file: "certificates/Chetti Ganesh_certificate (1).pdf",
            categories: ["workshops"],
            featured: false
        },
        {
            id: "skillsoft-automata",
            title: "Computational Theory: Language Principle & Finite Automata",
            issuer: "Skillsoft",
            date: "Completed",
            meta: "Course Completion Badge",
            thumb: "assets/thumbs/skillsoft-automata.webp",
            file: "certificates/02b3f1d2-c0d5-4977-835e-94876424a1cb.pdf",
            categories: ["core-cs"],
            featured: false
        }
    ];

    /* --- Sticky Navbar & Mobile Menu --- */
    const navbar = document.getElementById("navbar");
    const hamburger = document.getElementById("hamburger");
    const navLinks = document.getElementById("nav-links");
    const navItems = document.querySelectorAll(".nav-link");

    function closeMobileMenu() {
        if (!navLinks || !hamburger) return;
        navLinks.classList.remove("open");
        hamburger.setAttribute("aria-expanded", "false");
        const icon = hamburger.querySelector("i");
        if (icon) {
            icon.classList.remove("fa-times");
            icon.classList.add("fa-bars");
        }
    }

    if (hamburger && navLinks) {
        hamburger.addEventListener("click", () => {
            const isOpen = navLinks.classList.toggle("open");
            hamburger.setAttribute("aria-expanded", String(isOpen));
            const icon = hamburger.querySelector("i");
            if (icon) {
                icon.classList.toggle("fa-bars", !isOpen);
                icon.classList.toggle("fa-times", isOpen);
            }
        });

        navItems.forEach((link) => link.addEventListener("click", closeMobileMenu));
    }

    /* --- Scroll Spy & Navbar Shadow --- */
    const sections = document.querySelectorAll("main section[id]");

    function updateActiveNav() {
        if (navbar) {
            navbar.classList.toggle("scrolled", window.scrollY > 24);
        }

        const scrollPos = window.scrollY + 140;
        let currentId = "home";
        sections.forEach((sec) => {
            if (scrollPos >= sec.offsetTop) {
                const id = sec.getAttribute("id");
                // Map achievements back to education or keep nav focused on top links
                if (id) currentId = id;
            }
        });

        navItems.forEach((link) => {
            const href = link.getAttribute("href") || "";
            link.classList.toggle("active", href === `#${currentId}`);
        });
    }

    window.addEventListener("scroll", updateActiveNav, { passive: true });
    updateActiveNav();

    /* --- Scroll Reveal Observer --- */
    const revealEls = document.querySelectorAll(".reveal");
    if ("IntersectionObserver" in window) {
        const revealObserver = new IntersectionObserver(
            (entries, observer) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("is-visible");
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.12 }
        );
        revealEls.forEach((el) => revealObserver.observe(el));
    } else {
        revealEls.forEach((el) => el.classList.add("is-visible"));
    }

    /* --- Certificates Gallery & Lightbox Modal --- */
    const certsGrid = document.getElementById("certs-grid");
    const filterButtons = document.querySelectorAll(".filter-btn");
    const toggleAllBtn = document.getElementById("toggle-all-certs");
    const modal = document.getElementById("cert-modal");
    const modalTitle = document.getElementById("modal-cert-title");
    const modalIssuer = document.getElementById("modal-cert-issuer");
    const modalMeta = document.getElementById("modal-cert-meta");
    const modalImg = document.getElementById("modal-cert-img");
    const modalOpenOriginal = document.getElementById("modal-open-original");
    const modalCounter = document.getElementById("modal-counter");
    const modalCloseBtn = document.getElementById("modal-close-btn");
    const modalPrevBtn = document.getElementById("modal-prev-btn");
    const modalNextBtn = document.getElementById("modal-next-btn");

    const INITIAL_VISIBLE_ALL = 6;
    let activeFilter = "all";
    let showAllInAllMode = false;
    let currentFilteredList = [...CERTIFICATES];
    let currentModalIndex = 0;

    function createCertCard(cert) {
        const card = document.createElement("article");
        card.className = "cert-card glass-card";
        card.dataset.id = cert.id;

        const safeFileUrl = encodeURI(cert.file);
        const featuredBadge = cert.featured
            ? `<span class="cert-featured-badge">CV Highlight</span>`
            : "";

        card.innerHTML = `
            <div class="cert-thumb-wrap">
                <img src="${cert.thumb}" alt="${cert.title} certificate preview" class="cert-thumb" loading="lazy">
                ${featuredBadge}
                <div class="cert-thumb-overlay">
                    <button type="button" class="cert-quick-view" data-cert-id="${cert.id}">
                        <i class="fas fa-expand" aria-hidden="true"></i>
                        <span>Preview</span>
                    </button>
                </div>
            </div>
            <div class="cert-body">
                <div class="cert-meta-row">
                    <span class="cert-issuer">${cert.issuer}</span>
                    <span class="cert-date">${cert.date}</span>
                </div>
                <h3 class="cert-title">${cert.title}</h3>
                <div class="cert-actions">
                    <button type="button" class="cert-view-btn" data-cert-id="${cert.id}">
                        <i class="fas fa-eye" aria-hidden="true"></i>
                        <span>View Certificate</span>
                    </button>
                    <a href="${safeFileUrl}" target="_blank" rel="noopener noreferrer" class="cert-file-link">
                        <span>Open File</span>
                        <i class="fas fa-arrow-up-right-from-square" aria-hidden="true"></i>
                    </a>
                </div>
            </div>
        `;
        return card;
    }

    function renderCertificates() {
        if (!certsGrid) return;

        currentFilteredList =
            activeFilter === "all"
                ? [...CERTIFICATES]
                : CERTIFICATES.filter((c) => c.categories.includes(activeFilter));

        const itemsToRender =
            activeFilter === "all" && !showAllInAllMode
                ? currentFilteredList.slice(0, INITIAL_VISIBLE_ALL)
                : currentFilteredList;

        certsGrid.innerHTML = "";
        const fragment = document.createDocumentFragment();
        itemsToRender.forEach((cert) => fragment.appendChild(createCertCard(cert)));
        certsGrid.appendChild(fragment);

        if (toggleAllBtn) {
            if (activeFilter === "all" && currentFilteredList.length > INITIAL_VISIBLE_ALL) {
                toggleAllBtn.style.display = "inline-flex";
                toggleAllBtn.innerHTML = showAllInAllMode
                    ? `<i class="fas fa-compress" aria-hidden="true"></i><span>Show Fewer Certificates</span>`
                    : `<i class="fas fa-layer-group" aria-hidden="true"></i><span>Show All ${currentFilteredList.length} Certificates</span>`;
            } else {
                toggleAllBtn.style.display = "none";
            }
        }
    }

    filterButtons.forEach((btn) => {
        btn.addEventListener("click", () => {
            activeFilter = btn.dataset.filter || "all";
            showAllInAllMode = false;

            filterButtons.forEach((b) => {
                const isActive = b === btn;
                b.classList.toggle("active", isActive);
                b.setAttribute("aria-selected", String(isActive));
            });

            renderCertificates();
        });
    });

    if (toggleAllBtn) {
        toggleAllBtn.addEventListener("click", () => {
            showAllInAllMode = !showAllInAllMode;
            renderCertificates();
        });
    }

    function updateModalContent() {
        const cert = currentFilteredList[currentModalIndex];
        if (!cert || !modal) return;

        modalIssuer.textContent = cert.issuer;
        modalTitle.textContent = cert.title;
        modalMeta.textContent = `${cert.date} • ${cert.meta}`;
        modalImg.src = cert.thumb;
        modalImg.alt = `${cert.title} certificate`;
        modalOpenOriginal.href = encodeURI(cert.file);
        modalCounter.textContent = `${currentModalIndex + 1} / ${currentFilteredList.length}`;
    }

    function openModalById(certId) {
        const idx = currentFilteredList.findIndex((c) => c.id === certId);
        if (idx === -1 || !modal) return;
        currentModalIndex = idx;
        updateModalContent();
        modal.hidden = false;
        document.body.style.overflow = "hidden";
        modalCloseBtn?.focus();
    }

    function closeModal() {
        if (!modal || modal.hidden) return;
        modal.hidden = true;
        document.body.style.overflow = "";
    }

    function stepModal(delta) {
        if (currentFilteredList.length === 0) return;
        currentModalIndex =
            (currentModalIndex + delta + currentFilteredList.length) % currentFilteredList.length;
        updateModalContent();
    }

    if (certsGrid) {
        certsGrid.addEventListener("click", (e) => {
            const trigger = e.target.closest("[data-cert-id]");
            if (trigger) {
                openModalById(trigger.dataset.certId);
            }
        });
    }

    modalCloseBtn?.addEventListener("click", closeModal);
    modalPrevBtn?.addEventListener("click", () => stepModal(-1));
    modalNextBtn?.addEventListener("click", () => stepModal(1));

    modal?.addEventListener("click", (e) => {
        if (e.target.dataset.closeModal === "true") {
            closeModal();
        }
    });

    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") {
            closeMobileMenu();
            closeModal();
        } else if (modal && !modal.hidden) {
            if (e.key === "ArrowLeft") stepModal(-1);
            if (e.key === "ArrowRight") stepModal(1);
        }
    });

    renderCertificates();

    /* --- Copy Email Helper --- */
    const copyEmailBtn = document.getElementById("copy-email-btn");
    if (copyEmailBtn) {
        copyEmailBtn.addEventListener("click", async () => {
            const value = copyEmailBtn.dataset.copy || "chettiganesh137@gmail.com";
            try {
                await navigator.clipboard.writeText(value);
                copyEmailBtn.classList.add("copied");
                copyEmailBtn.innerHTML = `<i class="fas fa-check" aria-hidden="true"></i>`;
                setTimeout(() => {
                    copyEmailBtn.classList.remove("copied");
                    copyEmailBtn.innerHTML = `<i class="far fa-copy" aria-hidden="true"></i>`;
                }, 2000);
            } catch {
                window.location.href = `mailto:${value}`;
            }
        });
    }

    /* --- Contact Form (Static-Friendly Mailto Composer) --- */
    const contactForm = document.getElementById("contact-form");
    const formStatus = document.getElementById("form-status");

    if (contactForm && formStatus) {
        contactForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const name = document.getElementById("contact-name").value.trim();
            const email = document.getElementById("contact-email").value.trim();
            const subject = document.getElementById("contact-subject").value.trim();
            const message = document.getElementById("contact-message").value.trim();

            if (!name || !email || !subject || !message) {
                formStatus.textContent = "Please complete all fields before sending.";
                formStatus.className = "form-status error";
                return;
            }

            const body = `Hi Ganesh,\n\n${message}\n\nBest regards,\n${name}\n(${email})`;
            const mailtoUrl = `mailto:chettiganesh137@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

            formStatus.textContent =
                "Opening your email client with your pre-filled message to chettiganesh137@gmail.com.";
            formStatus.className = "form-status success";
            window.location.href = mailtoUrl;
        });
    }
});
