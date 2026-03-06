/* ===================================================
   COFFEE CAFE — JavaScript
   =================================================== */

// ─── Menu Data ────────────────────────────────────────
const menuData = {
  hot: [
    { name: 'Classic Espresso',   price: '₹149', desc: 'Rich, bold single-origin shot pulled to perfection.', emoji: '☕', bg: 'linear-gradient(135deg,#3b2a1a,#5a3d2b)' },
    { name: 'Cappuccino',         price: '₹199', desc: 'Velvety steamed milk with a cloud of microfoam.', emoji: '🤎', bg: 'linear-gradient(135deg,#4a2c2a,#6b3e3a)' },
    { name: 'Caramel Latte',      price: '₹249', desc: 'Smooth latte drizzled with golden caramel swirl.', emoji: '🍯', bg: 'linear-gradient(135deg,#4a3520,#6b5030)' },
    { name: 'Hazelnut Mocha',     price: '₹279', desc: 'Rich chocolate meets toasted hazelnut — pure bliss.', emoji: '🌰', bg: 'linear-gradient(135deg,#3a2a20,#5a4030)' },
    { name: 'Vanilla Flat White', price: '₹229', desc: 'Silky micro-foam with aromatic Madagascar vanilla.', emoji: '🍦', bg: 'linear-gradient(135deg,#3d3025,#5e4a38)' },
    { name: 'Irish Coffee',       price: '₹299', desc: 'Classic coffee with a whiskey-flavored twist & cream.', emoji: '🥃', bg: 'linear-gradient(135deg,#2d2a1f,#4a4530)' },
  ],
  cold: [
    { name: 'Iced Americano',     price: '₹179', desc: 'Bold espresso over ice — clean and refreshing.', emoji: '🧊', bg: 'linear-gradient(135deg,#1a2d3d,#2a4a5e)' },
    { name: 'Cold Brew',          price: '₹219', desc: '18-hour steeped, ultra-smooth, naturally sweet.', emoji: '🥶', bg: 'linear-gradient(135deg,#1f2a35,#304050)' },
    { name: 'Iced Caramel Macchiato', price: '₹259', desc: 'Layers of vanilla, milk, espresso & caramel.', emoji: '🍮', bg: 'linear-gradient(135deg,#30281a,#504830)' },
    { name: 'Mango Smoothie',     price: '₹199', desc: 'Tropical Alphonso mango blended to creamy perfection.', emoji: '🥭', bg: 'linear-gradient(135deg,#3d3018,#5a4a28)' },
    { name: 'Berry Bliss Frappe', price: '₹239', desc: 'Mixed berry frappe topped with whipped cream.', emoji: '🍇', bg: 'linear-gradient(135deg,#2d1a30,#4a2d50)' },
    { name: 'Matcha Latte',       price: '₹249', desc: 'Ceremonial-grade matcha whisked with oat milk.', emoji: '🍵', bg: 'linear-gradient(135deg,#1a3020,#2a4a30)' },
  ],
  pastries: [
    { name: 'Chocolate Croissant', price: '₹159', desc: 'Buttery, flaky layers with rich dark chocolate.', emoji: '🥐', bg: 'linear-gradient(135deg,#3a2a15,#5a4228)' },
    { name: 'Blueberry Muffin',    price: '₹129', desc: 'Moist, fluffy, loaded with fresh blueberries.', emoji: '🧁', bg: 'linear-gradient(135deg,#1f1a35,#352d50)' },
    { name: 'Classic Cheesecake',  price: '₹249', desc: 'New York-style creamy cheesecake on buttery crust.', emoji: '🍰', bg: 'linear-gradient(135deg,#35281a,#50402a)' },
    { name: 'Cinnamon Roll',      price: '₹149', desc: 'Warm, gooey, with cream cheese frosting.', emoji: '🍩', bg: 'linear-gradient(135deg,#352515,#503a22)' },
    { name: 'Avocado Toast',      price: '₹199', desc: 'Sourdough with smashed avo, chili flakes & seeds.', emoji: '🥑', bg: 'linear-gradient(135deg,#1a3020,#2a4a30)' },
    { name: 'Tiramisu',           price: '₹279', desc: 'Italian classic with espresso-soaked ladyfingers.', emoji: '🍫', bg: 'linear-gradient(135deg,#2a1f18,#45352a)' },
  ],
};

// ─── DOM Elements ─────────────────────────────────────
const navbar         = document.getElementById('navbar');
const navToggle      = document.getElementById('navToggle');
const navLinks       = document.getElementById('navLinks');
const menuGrid       = document.getElementById('menuGrid');
const menuTabs       = document.querySelectorAll('.menu__tab');
const backToTopBtn   = document.getElementById('backToTop');
const contactForm    = document.getElementById('contactForm');
const orderModal     = document.getElementById('orderModal');
const modalClose     = document.getElementById('modalClose');
const orderForm      = document.getElementById('orderForm');
const orderSuccess   = document.getElementById('orderSuccess');
const orderAnother   = document.getElementById('orderAnother');
const testimonialSlider = document.getElementById('testimonialSlider');
const testimonialDots   = document.getElementById('testimonialDots');
const newsletterForm    = document.getElementById('newsletterForm');

// ─── Render Menu ──────────────────────────────────────
function renderMenu(category) {
  const items = menuData[category];
  menuGrid.innerHTML = items.map(item => `
    <div class="menu-card">
      <div class="menu-card__image" style="background:${item.bg}">
        <span>${item.emoji}</span>
      </div>
      <div class="menu-card__body">
        <div class="menu-card__top">
          <h3 class="menu-card__name">${item.name}</h3>
          <span class="menu-card__price">${item.price}</span>
        </div>
        <p class="menu-card__desc">${item.desc}</p>
        <button class="menu-card__order" onclick="openOrderModal('${item.name} – ${item.price}')">
          Order Now →
        </button>
      </div>
    </div>
  `).join('');
}

// ─── Menu Tab Switching ───────────────────────────────
menuTabs.forEach(tab => {
  tab.addEventListener('click', () => {
    menuTabs.forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    renderMenu(tab.dataset.category);
  });
});

// Initial render
renderMenu('hot');

// ─── Mobile Nav Toggle ────────────────────────────────
navToggle.addEventListener('click', () => {
  navToggle.classList.toggle('open');
  navLinks.classList.toggle('open');
});

// Close nav on link click
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navToggle.classList.remove('open');
    navLinks.classList.remove('open');
  });
});

// ─── Navbar Scroll Effect ─────────────────────────────
let lastScroll = 0;
window.addEventListener('scroll', () => {
  const st = window.scrollY;

  // Navbar glass effect
  navbar.classList.toggle('scrolled', st > 60);

  // Back to top button
  backToTopBtn.classList.toggle('visible', st > 500);

  lastScroll = st;
});

// ─── Back to Top ──────────────────────────────────────
backToTopBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ─── Active Nav Link Highlight ────────────────────────
const sections = document.querySelectorAll('section, header');
const navItems = navLinks.querySelectorAll('a:not(.btn)');

const observerOptions = { root: null, rootMargin: '-40% 0px -60% 0px', threshold: 0 };

const sectionObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.id;
      navItems.forEach(item => {
        item.classList.toggle('active', item.getAttribute('href') === `#${id}`);
      });
    }
  });
}, observerOptions);

sections.forEach(section => {
  if (section.id) sectionObserver.observe(section);
});

// ─── Scroll Reveal ────────────────────────────────────
const revealElements = document.querySelectorAll(
  '.feature-card, .about__grid, .contact__grid, .testimonials__slider, .section-title, .section-label'
);

revealElements.forEach(el => el.classList.add('reveal'));

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('revealed');
    }
  });
}, { root: null, threshold: 0.15 });

revealElements.forEach(el => revealObserver.observe(el));

// ─── Counter Animation ───────────────────────────────
const statNums = document.querySelectorAll('.about__stat-num');

const counterObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el = entry.target;
      const target = parseInt(el.dataset.target);
      animateCounter(el, target);
      counterObserver.unobserve(el);
    }
  });
}, { threshold: 0.5 });

statNums.forEach(el => counterObserver.observe(el));

function animateCounter(el, target) {
  const duration = 1800;
  const start = performance.now();

  function update(now) {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.floor(eased * target).toLocaleString();
    if (progress < 1) requestAnimationFrame(update);
  }

  requestAnimationFrame(update);
}

// ─── Testimonial Slider ──────────────────────────────
const testimonials = testimonialSlider.querySelectorAll('.testimonial-card');
let currentTestimonial = 0;

// Create dots
testimonials.forEach((_, i) => {
  const dot = document.createElement('button');
  dot.className = `testimonials__dot${i === 0 ? ' active' : ''}`;
  dot.setAttribute('aria-label', `Go to review ${i + 1}`);
  dot.addEventListener('click', () => goToTestimonial(i));
  testimonialDots.appendChild(dot);
});

function goToTestimonial(index) {
  testimonials[currentTestimonial].classList.remove('active');
  testimonialDots.children[currentTestimonial].classList.remove('active');
  currentTestimonial = index;
  testimonials[currentTestimonial].classList.add('active');
  testimonialDots.children[currentTestimonial].classList.add('active');
}

// Auto-rotate testimonials
setInterval(() => {
  goToTestimonial((currentTestimonial + 1) % testimonials.length);
}, 5000);

// ─── Order Modal ──────────────────────────────────────
function openOrderModal(itemName) {
  orderModal.classList.add('open');
  document.body.style.overflow = 'hidden';
  orderForm.style.display = 'block';
  orderSuccess.style.display = 'none';

  // Pre-select item if available
  if (itemName) {
    const select = document.getElementById('orderItem');
    for (let i = 0; i < select.options.length; i++) {
      if (select.options[i].value.includes(itemName.split(' – ')[0])) {
        select.selectedIndex = i;
        break;
      }
    }
  }
}

function closeOrderModal() {
  orderModal.classList.remove('open');
  document.body.style.overflow = '';
}

// Open modal from nav / hero links
document.querySelectorAll('a[href="#order"]').forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    openOrderModal();
  });
});

modalClose.addEventListener('click', closeOrderModal);
orderModal.addEventListener('click', (e) => {
  if (e.target === orderModal) closeOrderModal();
});

// Escape key to close modal
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeOrderModal();
});

// Order form submit
orderForm.addEventListener('submit', (e) => {
  e.preventDefault();
  orderForm.style.display = 'none';
  orderSuccess.style.display = 'block';
});

orderAnother.addEventListener('click', () => {
  orderForm.reset();
  orderForm.style.display = 'block';
  orderSuccess.style.display = 'none';
});

// ─── Contact Form ─────────────────────────────────────
contactForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const btn = contactForm.querySelector('button[type="submit"]');
  const original = btn.textContent;
  btn.textContent = '✓ Message Sent!';
  btn.style.background = 'linear-gradient(135deg, #2d8a4e, #1a6b35)';
  setTimeout(() => {
    btn.textContent = original;
    btn.style.background = '';
    contactForm.reset();
  }, 2500);
});

// ─── Newsletter Form ──────────────────────────────────
newsletterForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const btn = newsletterForm.querySelector('button');
  btn.textContent = '✓';
  setTimeout(() => {
    btn.textContent = '→';
    newsletterForm.reset();
  }, 2000);
});

// ─── Hero Particle Effect ─────────────────────────────
const particlesContainer = document.getElementById('heroParticles');

function createParticle() {
  const particle = document.createElement('div');
  const size = Math.random() * 4 + 2;
  const x = Math.random() * 100;
  const duration = Math.random() * 8 + 6;
  const delay = Math.random() * 4;

  Object.assign(particle.style, {
    position: 'absolute',
    width: size + 'px',
    height: size + 'px',
    borderRadius: '50%',
    background: `rgba(201, 148, 58, ${Math.random() * 0.3 + 0.1})`,
    left: x + '%',
    bottom: '-10px',
    animation: `floatUp ${duration}s ease-in ${delay}s infinite`,
  });

  particlesContainer.appendChild(particle);
}

// Create floating particles
for (let i = 0; i < 30; i++) createParticle();

// Add keyframes for particles
const style = document.createElement('style');
style.textContent = `
  @keyframes floatUp {
    0% { transform: translateY(0) rotate(0deg); opacity: 0; }
    10% { opacity: 1; }
    90% { opacity: 1; }
    100% { transform: translateY(-100vh) rotate(360deg); opacity: 0; }
  }
`;
document.head.appendChild(style);

// ─── Smooth scrolling for all internal links ─────────
document.querySelectorAll('a[href^="#"]:not([href="#order"])').forEach(link => {
  link.addEventListener('click', (e) => {
    const target = document.querySelector(link.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});
