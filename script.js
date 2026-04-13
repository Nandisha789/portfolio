/* ══════════════════════════════════════════════
   PORTFOLIO SCRIPT  —  Nandisha S
══════════════════════════════════════════════ */

/* ── 1. Footer year ─────────────────────────── */
document.getElementById('year').textContent = new Date().getFullYear();

/* ── 2. Navbar: scrolled class + active link ── */
const navbar   = document.getElementById('navbar');
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

function updateNav () {
  /* scrolled style */
  navbar.classList.toggle('scrolled', window.scrollY > 40);

  /* active link: highlight the section whose top is closest above viewport centre */
  const mid = window.scrollY + window.innerHeight * 0.45;
  let current = '';

  sections.forEach(sec => {
    if (sec.offsetTop <= mid) current = sec.id;
  });

  navLinks.forEach(link => {
    link.classList.toggle(
      'active',
      link.getAttribute('href') === `#${current}`
    );
  });
}

window.addEventListener('scroll', updateNav, { passive: true });
updateNav();

/* ── 3. Hamburger menu ──────────────────────── */
const hamburger = document.getElementById('hamburger');
const navMenu   = document.getElementById('nav-links');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  navMenu.classList.toggle('open');
});

/* Close menu on nav-link click (mobile) */
navLinks.forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    navMenu.classList.remove('open');
  });
});

/* ── 4. Scroll-reveal (IntersectionObserver) ── */
const revealEls = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        /* stagger siblings slightly */
        const siblings = Array.from(
          entry.target.parentElement.querySelectorAll('.reveal:not(.visible)')
        );
        const delay = siblings.indexOf(entry.target) * 80;

        setTimeout(() => {
          entry.target.classList.add('visible');
        }, delay);

        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12, rootMargin: '0px 0px -60px 0px' }
);

revealEls.forEach(el => revealObserver.observe(el));

/* ── 5. Smooth anchor scrolling (offset for navbar) ── */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (!target) return;
    e.preventDefault();

    const navH   = navbar.offsetHeight;
    const top    = target.getBoundingClientRect().top + window.scrollY - navH - 12;

    window.scrollTo({ top, behavior: 'smooth' });
  });
});

/* ── 6. Typing cursor effect on hero tagline ── */
const tagline    = document.querySelector('.hero-tagline');
const fullText   = tagline ? tagline.textContent.trim() : '';

if (tagline && fullText) {
  tagline.textContent = '';
  tagline.style.borderRight = '2px solid var(--clr-warm)';
  tagline.style.display     = 'inline-block';
  tagline.style.whiteSpace  = 'nowrap';
  tagline.style.overflow    = 'hidden';

  let idx = 0;
  const type = () => {
    if (idx <= fullText.length) {
      tagline.textContent = fullText.slice(0, idx);
      idx++;
      setTimeout(type, 55);
    } else {
      /* blinking cursor after typing */
      tagline.style.animation = 'blink .8s step-end infinite';
    }
  };

  /* inject blink keyframes dynamically */
  const style = document.createElement('style');
  style.textContent = `
    @keyframes blink {
      0%,100% { border-color: var(--clr-warm); }
      50%      { border-color: transparent; }
    }
  `;
  document.head.appendChild(style);

  /* start typing after hero reveal */
  setTimeout(type, 600);
}

/* ── 7. Badge hover tilt micro-interaction ── */
document.querySelectorAll('.badge, .tech-chip').forEach(badge => {
  badge.addEventListener('mousemove', (e) => {
    const rect = badge.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width  - 0.5) * 14;
    const y = ((e.clientY - rect.top)  / rect.height - 0.5) * -14;
    badge.style.transform = `scale(1.07) rotateX(${y}deg) rotateY(${x}deg)`;
  });
  badge.addEventListener('mouseleave', () => {
    badge.style.transform = '';
  });
});

/* ── 8. Project card spotlight glow on hover ── */
document.querySelectorAll('.project-card:not(.project-card-placeholder)').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect   = card.getBoundingClientRect();
    const x      = ((e.clientX - rect.left) / rect.width)  * 100;
    const y      = ((e.clientY - rect.top)  / rect.height) * 100;
    card.style.background = `
      radial-gradient(
        circle at ${x}% ${y}%,
        rgba(212,232,219,.55) 0%,
        #ffffff 55%
      )
    `;
  });
  card.addEventListener('mouseleave', () => {
    card.style.background = '';
  });
});

/* ── 9. Cert card entrance counter ─────────── */
/* (no numbers needed here — left as future hook) */

/* ── 10. Scroll-progress indicator ──────────── */
const progressBar = document.createElement('div');
progressBar.id    = 'scroll-progress';
Object.assign(progressBar.style, {
  position:   'fixed',
  top:        '0',
  left:       '0',
  height:     '3px',
  width:      '0%',
  background: 'linear-gradient(90deg, var(--clr-green-dark), var(--clr-green-light))',
  zIndex:     '9999',
  transition: 'width .1s linear',
  borderRadius: '0 2px 2px 0',
});
document.body.prepend(progressBar);

window.addEventListener('scroll', () => {
  const scrolled = window.scrollY;
  const total    = document.documentElement.scrollHeight - window.innerHeight;
  progressBar.style.width = `${(scrolled / total) * 100}%`;
}, { passive: true });
