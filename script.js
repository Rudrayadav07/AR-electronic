/* ============================================
   AR Electronics — Interactive Script V2
   Refined: cleaner, lighter, practical
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
  initScrollAnimations();
  initNavbarScroll();
  initBackToTop();
  initSmoothScroll();
  initStickyCtaVisibility();
  initTrustStripScroll();
  initActiveNavHighlight();
});

// ——— Scroll Reveal (IntersectionObserver) ———
function initScrollAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, {
    rootMargin: '0px 0px -40px 0px',
    threshold: 0.1
  });

  document.querySelectorAll('.fade-up').forEach(el => observer.observe(el));
}

// ——— Navbar Scroll Shadow ———
function initNavbarScroll() {
  const navbar = document.getElementById('navbar');

  window.addEventListener('scroll', () => {
    if (window.pageYOffset > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }, { passive: true });
}

// ——— Back to Top ———
function initBackToTop() {
  const btn = document.getElementById('back-to-top');

  window.addEventListener('scroll', () => {
    if (window.pageYOffset > 500) {
      btn.classList.add('visible');
    } else {
      btn.classList.remove('visible');
    }
  }, { passive: true });
}

// ——— FAQ Toggle ———
function toggleFaq(questionEl) {
  const faqItem = questionEl.parentElement;
  const answer = faqItem.querySelector('.faq-answer');
  const answerInner = answer.querySelector('.faq-answer-inner');
  const isActive = faqItem.classList.contains('active');

  // Close all
  document.querySelectorAll('.faq-item').forEach(item => {
    item.classList.remove('active');
    item.querySelector('.faq-answer').style.maxHeight = '0';
  });

  // Open clicked if it was closed
  if (!isActive) {
    faqItem.classList.add('active');
    answer.style.maxHeight = answerInner.scrollHeight + 20 + 'px';
  }
}

// ——— Smooth Scroll ———
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;

      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        const navH = document.getElementById('navbar').offsetHeight;
        const pos = target.getBoundingClientRect().top + window.pageYOffset - navH - 12;

        window.scrollTo({ top: pos, behavior: 'smooth' });
      }
    });
  });
}

// ——— Contact Form → WhatsApp ———
function handleFormSubmit(event) {
  event.preventDefault();

  const form = event.target;
  const data = Object.fromEntries(new FormData(form));

  const message = `Hi, I'd like to request appliance repair service.

📋 *Service Request:*
👤 Name: ${data.fullName || '-'}
📞 Phone: ${data.phone || '-'}
🔧 Appliance: ${data.applianceType || '-'}
📝 Issue: ${data.problem || '-'}
📍 Area: ${data.area || '-'}

Please confirm my booking.`;

  const url = `https://wa.me/919691988732?text=${encodeURIComponent(message)}`;

  // Button feedback
  const btn = document.getElementById('form-submit-btn');
  const orig = btn.innerHTML;
  btn.innerHTML = '<i class="fas fa-check-circle"></i> Sending to WhatsApp...';
  btn.style.background = '#00b894';
  btn.disabled = true;

  setTimeout(() => {
    window.open(url, '_blank');
    setTimeout(() => {
      btn.innerHTML = orig;
      btn.style.background = '';
      btn.disabled = false;
      form.reset();
    }, 2000);
  }, 500);
}

// ——— Sticky CTA Visibility ———
function initStickyCtaVisibility() {
  const stickyCta = document.getElementById('sticky-cta');
  if (!stickyCta) return;

  let ticking = false;

  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(() => {
        stickyCta.style.transform = window.pageYOffset > 350
          ? 'translateY(0)'
          : 'translateY(100%)';
        ticking = false;
      });
      ticking = true;
    }
  }, { passive: true });
}

// ——— Trust Strip Auto-Scroll (Mobile) ———
function initTrustStripScroll() {
  const strip = document.querySelector('.trust-strip-inner');
  if (!strip || window.innerWidth >= 768) return;

  let pos = 0;
  let dir = 1;
  let interval;

  function start() {
    interval = setInterval(() => {
      pos += dir * 0.8;
      if (pos >= strip.scrollWidth - strip.clientWidth) dir = -1;
      else if (pos <= 0) dir = 1;
      strip.scrollLeft = pos;
    }, 30);
  }

  function stop() { clearInterval(interval); }

  start();
  strip.addEventListener('touchstart', stop, { passive: true });
  strip.addEventListener('touchend', () => {
    pos = strip.scrollLeft;
    setTimeout(start, 3000);
  }, { passive: true });
}

// ——— Active Nav Highlighting ———
function initActiveNavHighlight() {
  const sections = document.querySelectorAll('section[id]');
  const links = document.querySelectorAll('.navbar-links a');
  if (!links.length) return;

  window.addEventListener('scroll', () => {
    let current = '';
    const scrollPos = window.pageYOffset + 100;

    sections.forEach(section => {
      if (scrollPos >= section.offsetTop && scrollPos < section.offsetTop + section.offsetHeight) {
        current = section.getAttribute('id');
      }
    });

    links.forEach(link => {
      link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
    });
  }, { passive: true });
}
