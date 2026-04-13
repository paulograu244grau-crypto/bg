const defaultConfig = {
  hero_title: 'BG BAGUAL\nBARBEARIA',
  hero_subtitle: 'Tradicao e estilo gaucho no corte',
  about_text:
    'A BG Bagual Barbearia nasceu com a missao de resgatar a tradicao do corte masculino com a identidade gaucha. Aqui, cada cliente e tratado como um verdadeiro bagual, com respeito, estilo e dedicacao. Nosso espaco foi pensado pra voce relaxar enquanto cuida da aparencia.',
  cta_button: 'AGENDE AGORA',
  address_text: 'Atendimento com hora marcada\nConsulte o local no Instagram',
  phone_text: 'Clique no botao verde para chamar',
  whatsapp_link: 'https://api.whatsapp.com/send?text=Ola%2C%20quero%20agendar%20na%20BG%20Bagual%20Barbearia',
  background_color: '#0a0a0a',
  surface_color: '#111108',
  text_color: '#e8e0d0',
  accent_color: '#c8a44e',
  font_family: 'DM Sans',
  font_size: 16,
};

function applyConfig(config = {}) {
  const c = { ...defaultConfig, ...config };

  const heroTitle = document.getElementById('el-hero-title');
  if (heroTitle) {
    heroTitle.innerHTML = c.hero_title.replace(/\n/g, '<br>');
  }

  const heroSub = document.getElementById('el-hero-subtitle');
  if (heroSub) {
    heroSub.textContent = c.hero_subtitle;
  }

  const aboutText = document.getElementById('el-about-text');
  if (aboutText) {
    aboutText.textContent = c.about_text;
  }

  const ctaBtn = document.getElementById('el-cta-btn');
  if (ctaBtn) {
    ctaBtn.textContent = c.cta_button;
  }

  const addr = document.getElementById('el-address');
  if (addr) {
    addr.innerHTML = c.address_text.replace(/\n/g, '<br>');
  }

  const phone = document.getElementById('el-phone');
  if (phone) {
    phone.textContent = c.phone_text;
  }

  document.querySelectorAll('[data-whatsapp-link]').forEach((link) => {
    link.setAttribute('href', c.whatsapp_link);
  });

  document.body.style.backgroundColor = c.background_color;
  document.body.style.color = c.text_color;

  document.querySelectorAll('.service-card, .bg-\\[\\#111108\\]').forEach((el) => {
    el.style.backgroundColor = c.surface_color;
  });

  document.documentElement.style.setProperty('--accent-color', c.accent_color);
  const fontStack = `'${c.font_family}', 'DM Sans', sans-serif`;
  document.body.style.fontFamily = fontStack;
  document.body.style.fontSize = `${c.font_size}px`;
}

function setupMobileMenu() {
  const button = document.getElementById('mobile-menu-btn');
  const menu = document.getElementById('mobile-menu');
  if (!button || !menu) return;

  button.addEventListener('click', () => {
    menu.classList.toggle('hidden');
  });

  document.querySelectorAll('#mobile-menu a').forEach((link) => {
    link.addEventListener('click', () => menu.classList.add('hidden'));
  });
}

function setupNavbarScrollEffect() {
  const nav = document.getElementById('navbar');
  if (!nav) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 60) {
      nav.style.background = 'rgba(10,10,10,0.95)';
      nav.style.backdropFilter = 'blur(10px)';
    } else {
      nav.style.background = 'transparent';
      nav.style.backdropFilter = 'none';
    }
  });
}

function setupScrollReveal() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    },
    { threshold: 0.15 }
  );

  document.querySelectorAll('.scroll-section').forEach((section) => observer.observe(section));
}

function setupSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (event) => {
      const href = anchor.getAttribute('href');
      if (!href) return;

      const target = document.querySelector(href);
      if (!target) return;

      event.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
    });
  });
}

document.addEventListener('DOMContentLoaded', () => {
  applyConfig();
  setupMobileMenu();
  setupNavbarScrollEffect();
  setupScrollReveal();
  setupSmoothScroll();

  if (window.lucide) {
    window.lucide.createIcons();
  }
});
