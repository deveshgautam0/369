document.documentElement.classList.add('js');

const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// ---- 1. Header shadow on scroll ----
const header = document.getElementById('site-header');
if (header) {
  let ticking = false;
  window.addEventListener('scroll', () => {
    if (!ticking) {
      window.requestAnimationFrame(() => {
        header.classList.toggle('scrolled', window.scrollY > 8);
        ticking = false;
      });
      ticking = true;
    }
  }, { passive: true });
}

// ---- 2. Dropdowns ----
const dropdowns = document.querySelectorAll('[data-dropdown]');
const openTimeouts = new Map();

function closeDropdown(panelId) {
  const panel = document.getElementById(panelId);
  const trigger = document.querySelector(`[data-dropdown][aria-controls="${panelId}"]`);
  if (panel) {
    panel.classList.remove('open');
  }
  if (trigger) {
    trigger.setAttribute('aria-expanded', 'false');
  }
}

function closeAllDropdowns() {
  document.querySelectorAll('.dropdown-panel.open').forEach((p) => p.classList.remove('open'));
  document.querySelectorAll('[data-dropdown]').forEach((t) => t.setAttribute('aria-expanded', 'false'));
}

dropdowns.forEach((trigger) => {
  const key = trigger.getAttribute('data-dropdown');
  const panel = document.getElementById(`panel-${key}`);
  if (!panel) return;

  let hoverTimer;

  const open = () => {
    closeAllDropdowns();
    panel.classList.add('open');
    trigger.setAttribute('aria-expanded', 'true');
  };
  const close = () => {
    panel.classList.remove('open');
    trigger.setAttribute('aria-expanded', 'false');
  };

  trigger.addEventListener('mouseenter', () => {
    clearTimeout(hoverTimer);
    hoverTimer = setTimeout(open, 120);
  });
  trigger.addEventListener('mouseleave', () => {
    clearTimeout(hoverTimer);
    hoverTimer = setTimeout(close, 120);
  });
  panel.addEventListener('mouseenter', () => {
    clearTimeout(hoverTimer);
    open();
  });
  panel.addEventListener('mouseleave', () => {
    hoverTimer = setTimeout(close, 120);
  });
  trigger.addEventListener('click', (e) => {
    e.preventDefault();
    const expanded = trigger.getAttribute('aria-expanded') === 'true';
    if (expanded) close(); else open();
  });
  trigger.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      const expanded = trigger.getAttribute('aria-expanded') === 'true';
      if (expanded) close(); else open();
    }
    if (e.key === 'Escape') close();
  });
});

document.addEventListener('click', (e) => {
  if (!e.target.closest('.dropdown')) closeAllDropdowns();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeAllDropdowns();
});

// ---- 3. Mobile drawer ----
const drawerToggle = document.querySelector('[data-drawer-toggle]');
const drawer = document.getElementById('mobile-drawer');
const html = document.documentElement;

function openDrawer() {
  drawer.classList.add('open');
  drawerToggle.setAttribute('aria-expanded', 'true');
  html.classList.add('drawer-open');
}
function closeDrawer() {
  drawer.classList.remove('open');
  drawerToggle.setAttribute('aria-expanded', 'false');
  html.classList.remove('drawer-open');
}

drawerToggle.addEventListener('click', () => {
  const expanded = drawerToggle.getAttribute('aria-expanded') === 'true';
  expanded ? closeDrawer() : openDrawer();
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && drawer.classList.contains('open')) closeDrawer();
});

// Drawer accordions
document.querySelectorAll('[data-drawer-accordion]').forEach((btn) => {
  const panelId = btn.getAttribute('aria-controls');
  const panel = document.getElementById(panelId);
  btn.addEventListener('click', () => {
    const expanded = btn.getAttribute('aria-expanded') === 'true';
    btn.setAttribute('aria-expanded', !expanded);
    if (!expanded) panel.classList.add('open'); else panel.classList.remove('open');
  });
  btn.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && btn.getAttribute('aria-expanded') === 'true') {
      btn.setAttribute('aria-expanded', 'false');
      panel.classList.remove('open');
    }
  });
});

// Close drawer on outside click
document.addEventListener('click', (e) => {
  if (drawer.classList.contains('open') && !e.target.closest('.mobile-drawer') && !e.target.closest('[data-drawer-toggle]')) {
    closeDrawer();
  }
});

// ---- 4. FAQ accordion ----
document.querySelectorAll('.faq-button').forEach((btn) => {
  const panelId = btn.getAttribute('aria-controls');
  const panel = document.getElementById(panelId);
  btn.addEventListener('click', () => {
    const expanded = btn.getAttribute('aria-expanded') === 'true';
    // close all
    document.querySelectorAll('.faq-button').forEach((b) => {
      b.setAttribute('aria-expanded', 'false');
      const p = document.getElementById(b.getAttribute('aria-controls'));
      if (p) p.classList.remove('open');
    });
    if (!expanded) {
      btn.setAttribute('aria-expanded', 'true');
      panel.classList.add('open');
    }
  });
});

// ---- 5. Counters ----
function formatNum(n) {
  return n.toString();
}

const counters = [];
document.querySelectorAll('[data-count]').forEach((el) => {
  const target = Number(el.getAttribute('data-count'));
  const suffix = el.getAttribute('data-suffix') || '';
  const prefix = el.getAttribute('data-prefix') || '';
  if (!Number.isFinite(target)) return;
  counters.push({ el, target, suffix, prefix, done: false });
});

function startCounter(counter) {
  if (prefersReduced) {
    counter.el.textContent = `${counter.prefix}${counter.target}${counter.suffix}`;
    counter.done = true;
    return;
  }
  let start = null;
  const duration = 1600;
  const step = (now) => {
    if (!start) start = now;
    const progress = Math.min((now - start) / duration, 1);
    const ease = 1 - Math.pow(1 - progress, 3); // ease-out
    const current = Math.floor(ease * counter.target);
    counter.el.textContent = `${counter.prefix}${formatNum(current)}${counter.suffix}`;
    if (progress < 1) {
      requestAnimationFrame(step);
    } else {
      counter.el.textContent = `${counter.prefix}${counter.target}${counter.suffix}`;
      counter.done = true;
    }
  };
  requestAnimationFrame(step);
}

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      const counter = counters.find((c) => c.el === entry.target);
      if (counter && !counter.done) startCounter(counter);
    }
  });
}, { threshold: 0.4 });
counters.forEach((c) => counterObserver.observe(c.el));

// ---- 6. Scroll reveal ----
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });
document.querySelectorAll('[data-reveal]').forEach((el) => revealObserver.observe(el));

// ---- 7. Forms ----
function showFieldError(input, message) {
  const group = input.closest('.form-group');
  if (!group) return;
  group.classList.add('has-error');
  const err = group.querySelector('.form-error');
  if (err && message) err.textContent = message;
  err.style.display = 'block';
  input.setAttribute('aria-invalid', 'true');
}
function clearFieldError(input) {
  const group = input.closest('.form-group');
  if (!group) return;
  group.classList.remove('has-error');
  const err = group.querySelector('.form-error');
  if (err) err.style.display = 'none';
  input.removeAttribute('aria-invalid');
}
function isEmailValid(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

document.querySelectorAll('form[data-form]').forEach((form) => {
  const inputs = form.querySelectorAll('input, select, textarea');
  inputs.forEach((input) => {
    input.addEventListener('blur', () => {
      if (input.required && !input.value.trim()) {
        showFieldError(input, 'This field is required.');
      } else if (input.type === 'email' && input.value.trim() && !isEmailValid(input.value)) {
        showFieldError(input, 'Please enter a valid email address.');
      } else {
        clearFieldError(input);
      }
    });
    input.addEventListener('input', () => clearFieldError(input));
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let valid = true;
    inputs.forEach((input) => {
      if (input.required && !input.value.trim()) {
        showFieldError(input, 'This field is required.');
        valid = false;
      } else if (input.type === 'email' && input.value.trim() && !isEmailValid(input.value)) {
        showFieldError(input, 'Please enter a valid email address.');
        valid = false;
      } else {
        clearFieldError(input);
      }
    });
    if (!valid) return;

    const endpoint = form.getAttribute('data-endpoint');
    if (endpoint) {
      fetch(endpoint, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' }
      }).then(() => showSuccess(form)).catch(() => showSuccess(form));
    } else {
      showSuccess(form);
    }
  });
});

function showSuccess(form) {
  const formId = form.getAttribute('data-form-id') || 'form';
  const successMsg = formId === 'newsletter' ? "Thanks, you're subscribed." : "Thanks, we'll get back to you within 24 hours.";
  const success = document.createElement('div');
  success.className = 'form-success';
  success.setAttribute('role', 'status');
  success.setAttribute('aria-live', 'polite');
  success.innerHTML = `<p style="margin:0;font-weight:600">${successMsg}</p>`;
  form.replaceWith(success);
}

// ---- 8. Chat widget ----
const chatBtn = document.querySelector('.chat-button');
const chatPanel = document.getElementById('chat-panel');
const chatClose = document.querySelector('.chat-close');

function openChat() {
  chatPanel.classList.add('open');
  chatPanel.classList.remove('chat-hidden');
  chatBtn.setAttribute('aria-expanded', 'true');
}
function closeChat() {
  chatPanel.classList.remove('open');
  chatBtn.setAttribute('aria-expanded', 'false');
}

chatBtn.addEventListener('click', openChat);
chatClose.addEventListener('click', closeChat);
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && chatPanel && chatPanel.classList.contains('open')) closeChat();
});

// ---- 9. Anchor scroll offset handled by CSS scroll-padding-top; smooth via html ----
