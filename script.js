// Progressive reveal enhancement
document.documentElement.classList.add('js-reveal');

// Pre-page planetary orbit loader lifecycle
const pageLoader = document.getElementById('pageLoader');
const skipLoaderBtn = document.getElementById('skipLoader');
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
let loaderDismissed = false;

function dismissLoader() {
    if (loaderDismissed) return;
    loaderDismissed = true;
    document.body.classList.remove('is-loading');

    if (!pageLoader) return;
    pageLoader.classList.add('is-leaving');
    setTimeout(() => {
        pageLoader.hidden = true;
    }, prefersReducedMotion ? 50 : 460);
}

if (pageLoader) {
    const minDisplayMs = prefersReducedMotion ? 250 : 1850;
    const minTimer = new Promise((resolve) => setTimeout(resolve, minDisplayMs));
    const pageReady = document.readyState === 'complete'
        ? Promise.resolve()
        : new Promise((resolve) => window.addEventListener('load', resolve, { once: true }));
    const safetyCap = new Promise((resolve) => setTimeout(resolve, 3200));

    Promise.race([Promise.all([minTimer, pageReady]), safetyCap]).then(dismissLoader);

    if (skipLoaderBtn) {
        skipLoaderBtn.addEventListener('click', dismissLoader);
    }
} else {
    document.body.classList.remove('is-loading');
}

// Kinetic typing headline loop
const phrases = [
    "Hi, I'm KoL.",
    "A Backend Engineer.",
    "I design APIs & resilient systems."
];
const typeLine = document.getElementById('typeLine');

if (typeLine && !prefersReducedMotion) {
    let phraseIndex = 0;
    let characterIndex = phrases[0].length;
    let deleting = true;
    const TYPE_SPEED = 52;
    const DELETE_SPEED = 28;
    const HOLD = 1800;
    const GAP = 360;

    function tick() {
        const currentPhrase = phrases[phraseIndex];
        const textNode = typeLine.firstChild;
        if (!textNode) return;

        if (!deleting) {
            characterIndex++;
            textNode.nodeValue = currentPhrase.slice(0, characterIndex);
            if (characterIndex === currentPhrase.length) {
                deleting = true;
                return setTimeout(tick, HOLD);
            }
            return setTimeout(tick, TYPE_SPEED);
        }

        characterIndex--;
        textNode.nodeValue = currentPhrase.slice(0, characterIndex);
        if (characterIndex === 0) {
            deleting = false;
            phraseIndex = (phraseIndex + 1) % phrases.length;
            return setTimeout(tick, GAP);
        }
        return setTimeout(tick, DELETE_SPEED);
    }

    setTimeout(tick, 3200);
}

// Dual-theme switcher
const themeToggle = document.getElementById('themeToggle');
const savedTheme = localStorage.getItem('kol-theme');

function applyTheme(theme) {
    const isDark = theme === 'dark';
    const value = isDark ? 'dark' : 'light';
    document.documentElement.dataset.theme = value;
    document.body.dataset.theme = value;
    if (!themeToggle) return;
    themeToggle.setAttribute('aria-label', isDark ? 'Switch to light theme' : 'Switch to dark theme');
    themeToggle.querySelector('.theme-text').textContent = isDark ? 'Light mode' : 'Dark mode';
    themeToggle.querySelector('.theme-icon').textContent = isDark ? '☼' : '☾';
}

applyTheme(savedTheme === 'dark' ? 'dark' : 'light');

if (themeToggle) {
    themeToggle.addEventListener('click', () => {
        const nextTheme = document.body.dataset.theme === 'dark' ? 'light' : 'dark';
        applyTheme(nextTheme);
        localStorage.setItem('kol-theme', nextTheme);
    });
}

// Scroll progress bar
const scrollProgress = document.getElementById('scrollProgress');
function updateScrollProgress() {
    if (!scrollProgress) return;
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const progress = maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;
    scrollProgress.style.transform = `scaleX(${progress})`;
}

window.addEventListener('scroll', updateScrollProgress, { passive: true });
updateScrollProgress();

// Active navigation scroll-spy
const navLinks = [...document.querySelectorAll('.nav-links a')];
const spySections = navLinks
    .map((link) => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

if (spySections.length) {
    const spy = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            navLinks.forEach((link) => {
                link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`);
            });
        });
    }, { rootMargin: '-38% 0px -54% 0px' });

    spySections.forEach((section) => spy.observe(section));
}

// Scroll reveal observer
const revealTargets = [...document.querySelectorAll('.reveal-on-scroll')];
if (revealTargets.length) {
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add('is-visible');
            revealObserver.unobserve(entry.target);
        });
    }, { threshold: 0.12 });

    revealTargets.forEach((el, index) => {
        el.style.transitionDelay = `${Math.min(index % 4, 3) * 70}ms`;
        revealObserver.observe(el);
    });
}

// Interactive 3D Rubik's Cube
const rubikCube = document.getElementById('rubikCube');
const cubeStage = document.getElementById('cubeStage');
const faceNames = ['front', 'back', 'right', 'left', 'top', 'bottom'];

if (rubikCube) {
    for (let x = -1; x <= 1; x++) {
        for (let y = -1; y <= 1; y++) {
            for (let z = -1; z <= 1; z++) {
                const cubie = document.createElement('div');
                const seed = x * 17 + y * 31 + z * 43;
                cubie.className = 'cubie';
                cubie.style.setProperty('--final-x', `${x * 35}px`);
                cubie.style.setProperty('--final-y', `${y * 35}px`);
                cubie.style.setProperty('--final-z', `${z * 35}px`);
                cubie.style.setProperty('--scatter-x', `${x * 35 + (seed % 5) * 24}px`);
                cubie.style.setProperty('--scatter-y', `${y * 35 + ((seed + 3) % 5) * 20}px`);
                cubie.style.setProperty('--scatter-z', `${z * 35 + ((seed + 7) % 5) * 22}px`);
                cubie.style.setProperty('--scatter-rx', `${(seed % 4) * 90}deg`);
                cubie.style.setProperty('--scatter-ry', `${((seed + 1) % 4) * 90}deg`);
                cubie.style.setProperty('--scatter-rz', `${((seed + 2) % 4) * 90}deg`);
                cubie.style.setProperty('--delay', `${Math.abs(seed % 9) * -0.08}s`);

                faceNames.forEach((faceName) => {
                    const face = document.createElement('span');
                    face.className = `cubie-face ${faceName}`;
                    cubie.appendChild(face);
                });
                rubikCube.appendChild(cubie);
            }
        }
    }
}

if (cubeStage && rubikCube && !prefersReducedMotion) {
    cubeStage.addEventListener('pointermove', (event) => {
        const rect = cubeStage.getBoundingClientRect();
        const nx = (event.clientX - rect.left) / rect.width - 0.5;
        const ny = (event.clientY - rect.top) / rect.height - 0.5;
        cubeStage.classList.add('is-interacting');
        rubikCube.style.transform = `rotateX(${-24 - ny * 40}deg) rotateY(${34 + nx * 64}deg)`;
    });

    cubeStage.addEventListener('pointerleave', () => {
        cubeStage.classList.remove('is-interacting');
        rubikCube.style.transform = '';
    });

    function triggerScramble() {
        cubeStage.classList.add('is-scrambling');
        setTimeout(() => {
            cubeStage.classList.remove('is-scrambling');
        }, 520);
    }

    cubeStage.addEventListener('click', triggerScramble);
    cubeStage.addEventListener('keydown', (event) => {
        if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            triggerScramble();
        }
    });
}

// Services 3D flip cards + spotlight sheen
const flipCards = [...document.querySelectorAll('.flip-card')];
if (flipCards.length) {
    const touchOnly = window.matchMedia('(hover: none)');
    flipCards.forEach((card) => {
        card.addEventListener('click', () => {
            if (touchOnly.matches) {
                card.classList.toggle('is-flipped');
            }
        });

        card.addEventListener('keydown', (event) => {
            if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                card.classList.toggle('is-flipped');
            }
        });

        card.addEventListener('pointermove', (event) => {
            const rect = card.getBoundingClientRect();
            const x = ((event.clientX - rect.left) / rect.width) * 100;
            const y = ((event.clientY - rect.top) / rect.height) * 100;
            card.style.setProperty('--spot-x', `${x}%`);
            card.style.setProperty('--spot-y', `${y}%`);
        });
    });
}

// Project runtime filter tabs
const filterTabs = [...document.querySelectorAll('.filter-tab')];
const projectCards = [...document.querySelectorAll('.project[data-runtime]')];

if (filterTabs.length && projectCards.length) {
    filterTabs.forEach((tab) => {
        tab.addEventListener('click', () => {
            const selected = tab.dataset.filter;
            filterTabs.forEach((btn) => {
                const active = btn === tab;
                btn.classList.toggle('is-active', active);
                btn.setAttribute('aria-selected', String(active));
            });

            projectCards.forEach((card) => {
                const match = selected === 'all' || card.dataset.runtime === selected;
                card.hidden = !match;
                if (match) {
                    card.classList.add('is-visible');
                }
            });
        });
    });
}

// Project Architecture Lightbox Modal
const ARCHITECTURE_DATA = {
    formslug: {
        kicker: 'Node.js · Express · PostgreSQL · Prisma · Redis',
        title: 'FormSlug — Multi-Tenant Submission Pipeline',
        summary: 'Allows static sites to capture form payloads securely with per-project API keys, spam filtering, rate limiting, and async webhook/email dispatch.',
        nodes: ['Static Client', 'Express API + Key Auth', 'Redis Rate & Spam Check', 'PostgreSQL + Prisma', 'Webhook & Email Dispatch'],
        highlights: [
            'Per-project scoped API keys & JWT dashboard auth',
            'Redis-backed rate limiting & spam filtering',
            'PostgreSQL relational storage via Prisma ORM',
            'Outbound webhook notifications & submission analytics'
        ],
        links: [
            { label: 'Swagger Docs ↗', href: 'https://formslug.onrender.com/api/docs/' },
            { label: 'Live App ↗', href: 'https://form-slug.vercel.app/' }
        ]
    },
    ecommerce: {
        kicker: 'Node.js · Express · PostgreSQL · RBAC · Swagger',
        title: 'MultiVendor Ecommerce — Marketplace Core',
        summary: 'Separates customer checkout, vendor store/inventory management, and admin governance through strict role-based access control and transactional order workflows.',
        nodes: ['Storefront / Vendor UI', 'RBAC Auth Middleware', 'Order & Cart Service', 'PostgreSQL Inventory', 'OpenAPI / Swagger'],
        highlights: [
            'Role-based permissions for customers, vendors, and admins',
            'Vendor-isolated product catalog and inventory updates',
            'Structured order lifecycle and validation rules',
            'Interactive Swagger documentation for all endpoints'
        ],
        links: [
            { label: 'Swagger Docs ↗', href: 'https://multi-vendor-ecommerce-backend-api.onrender.com/api-docs/' }
        ]
    },
    compass: {
        kicker: 'Python · FastAPI · PostgreSQL · SQLAlchemy · Alembic',
        title: 'Compass AI — Opportunity Intelligence API',
        summary: 'Aggregates admissions, scholarships, internships, and jobs using deterministic eligibility rules alongside profile matching and deadline reminders.',
        nodes: ['User Profile', 'FastAPI Routers', 'Deterministic Rule Engine', 'SQLAlchemy + PostgreSQL', 'Deadline Tracker'],
        highlights: [
            'FastAPI endpoints with Pydantic schema validation',
            'Rules-driven eligibility filtering for predictable decisions',
            'SQLAlchemy models managed with Alembic migrations',
            'Application status tracking & deadline reminder pipelines'
        ],
        links: [
            { label: 'View on GitHub ↗', href: 'https://github.com/KoL-200/compass-ai-backend' }
        ]
    }
};

function splitLabelLines(label) {
    const words = label.split(' ');
    const lines = [];
    let current = '';
    for (const word of words) {
        const candidate = current ? `${current} ${word}` : word;
        if (candidate.length <= 15) {
            current = candidate;
        } else {
            if (current) lines.push(current);
            current = word;
        }
    }
    if (current) lines.push(current);
    return lines.slice(0, 3);
}

function renderArchitectureSvg(nodes) {
    const step = 148;
    const width = nodes.length * step + 12;
    const height = 116;
    const elements = nodes.map((label, idx) => {
        const x = 10 + idx * step;
        const y = 24;
        const boxW = 122;
        const boxH = 66;
        const lines = splitLabelLines(label);
        const startY = y + boxH / 2 - ((lines.length - 1) * 7);
        const tspans = lines
            .map((line, i) => `<tspan x="${x + boxW / 2}" dy="${i === 0 ? 0 : 14}">${line}</tspan>`)
            .join('');
        const nextArrow = idx < nodes.length - 1
            ? `<line class="arch-flow-line" x1="${x + boxW}" y1="${y + boxH / 2}" x2="${x + step}" y2="${y + boxH / 2}" />`
            : '';
        return `
            <g>
                <rect x="${x}" y="${y}" width="${boxW}" height="${boxH}" rx="8" fill="var(--surface)" stroke="var(--line)" stroke-width="1.5" />
                <text x="${x + boxW / 2}" y="${startY}" text-anchor="middle" dominant-baseline="central" font-family="'JetBrains Mono', monospace" font-size="10.5" fill="var(--ink)">${tspans}</text>
                ${nextArrow}
            </g>
        `;
    }).join('');

    return `<svg class="arch-svg" viewBox="0 0 ${width} ${height}" role="img" aria-label="System data flow diagram">${elements}</svg>`;
}

const archModal = document.getElementById('archModal');
const modalKicker = document.getElementById('modalKicker');
const modalTitle = document.getElementById('modalTitle');
const modalSummary = document.getElementById('modalSummary');
const modalDiagram = document.getElementById('modalDiagram');
const modalHighlights = document.getElementById('modalHighlights');
const modalLinks = document.getElementById('modalLinks');
const modalCloseBtn = document.getElementById('modalCloseBtn');
let lastFocusedElement = null;

function openArchitectureModal(projectId) {
    const data = ARCHITECTURE_DATA[projectId];
    if (!data || !archModal) return;

    lastFocusedElement = document.activeElement;
    modalKicker.textContent = data.kicker;
    modalTitle.textContent = data.title;
    modalSummary.textContent = data.summary;
    modalDiagram.innerHTML = renderArchitectureSvg(data.nodes);
    modalHighlights.innerHTML = data.highlights.map((item) => `<li>${item}</li>`).join('');
    modalLinks.innerHTML = data.links
        .map((link) => `<a class="project-link" href="${link.href}" target="_blank" rel="noopener">${link.label}</a>`)
        .join('');

    archModal.hidden = false;
    document.body.style.overflow = 'hidden';
    if (modalCloseBtn) modalCloseBtn.focus();
}

function closeArchitectureModal() {
    if (!archModal || archModal.hidden) return;
    archModal.hidden = true;
    document.body.style.overflow = '';
    if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
        lastFocusedElement.focus();
    }
}

document.querySelectorAll('[data-open-modal]').forEach((btn) => {
    btn.addEventListener('click', () => openArchitectureModal(btn.dataset.openModal));
});

document.querySelectorAll('[data-close-modal]').forEach((el) => {
    el.addEventListener('click', closeArchitectureModal);
});

if (modalCloseBtn) {
    modalCloseBtn.addEventListener('click', closeArchitectureModal);
}

document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
        closeArchitectureModal();
    }
});

// Copy email action
const copyEmailBtn = document.getElementById('copyEmailBtn');
if (copyEmailBtn) {
    copyEmailBtn.addEventListener('click', async () => {
        const email = copyEmailBtn.dataset.email;
        if (!email) return;
        try {
            await navigator.clipboard.writeText(email);
            copyEmailBtn.textContent = 'Copied to clipboard ✓';
        } catch {
            copyEmailBtn.textContent = email;
        }
        setTimeout(() => {
            copyEmailBtn.textContent = 'Copy Email';
        }, 2200);
    });
}

// Footer year
const footerYear = document.getElementById('footerYear');
if (footerYear) {
    footerYear.textContent = String(new Date().getFullYear());
}

// Ambient starfield
const starsLayer = document.getElementById('starsLayer');
if (starsLayer) {
    for (let i = 0; i < 140; i++) {
        const star = document.createElement('div');
        star.className = 'star';
        const size = Math.random() * 2 + 0.6;
        star.style.width = `${size}px`;
        star.style.height = `${size}px`;
        star.style.top = `${Math.random() * 100}%`;
        star.style.left = `${Math.random() * 100}%`;
        star.style.animationDelay = `${Math.random() * -5}s`;
        star.style.animationDuration = `${2.4 + Math.random() * 3.6}s`;
        starsLayer.appendChild(star);
    }
}