(function () {
  'use strict';

  function initWhatsAppButton() {
    if (document.getElementById('whatsapp-quick-action')) return;

    var quickLinks = document.createElement('div');
    quickLinks.className = 'social-quick-links';

    var link = document.createElement('a');
    link.id = 'whatsapp-quick-action';
    link.href = 'https://wa.me/923348531900';
    link.target = '_blank';
    link.rel = 'noopener';
    link.setAttribute('aria-label', 'Chat on WhatsApp');
    link.className = 'whatsapp-fab';
    link.innerHTML = '<svg class="whatsapp-fab__icon" aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M20.5 3.5A11.9 11.9 0 0 0 12 0C5.4 0 .1 5.3.1 11.8c0 2.1.5 4.1 1.6 5.9L0 24l6.5-1.7a11.8 11.8 0 0 0 5.5 1.4h.1c6.5 0 11.8-5.3 11.8-11.8 0-3.2-1.2-6.1-3.4-8.4Zm-8.5 18.1h-.1a9.8 9.8 0 0 1-5-1.3l-.4-.2-3.9 1 1-3.8-.2-.4a9.8 9.8 0 0 1-1.5-5.2c0-5.4 4.4-9.8 9.9-9.8a9.8 9.8 0 0 1 7 2.9 9.8 9.8 0 0 1 2.9 7c0 5.4-4.4 9.8-9.8 9.8Zm5.7-7.4c-.3-.1-1.8-.9-2.1-1s-.5-.2-.7.2-.8 1-1 1.2-.4.2-.7.1a8 8 0 0 1-2.3-1.4 8.9 8.9 0 0 1-1.6-2c-.2-.3 0-.5.1-.6l.5-.6c.2-.2.2-.3.3-.5s0-.4 0-.5-.8-1.7-1-2.3c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4s-1 1-1 2.5 1.1 3 1.2 3.2c.2.2 2.1 3.3 5.2 4.6.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.8-.7 2.1-1.5.3-.7.3-1.3.2-1.5 0-.1-.3-.2-.6-.4Z"/></svg><span>Ask on WhatsApp</span>';

    var instagram = document.createElement('a');
    instagram.href = 'https://www.instagram.com/germanlearninghub/';
    instagram.target = '_blank';
    instagram.rel = 'noopener noreferrer';
    instagram.className = 'social-quick-link social-quick-link--instagram';
    instagram.setAttribute('aria-label', 'Visit German Learning Hub on Instagram');
    instagram.innerHTML = '<svg class="social-quick-link__icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" xmlns="http://www.w3.org/2000/svg"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="18" cy="6" r="1" fill="currentColor" stroke="none"/></svg><span>Follow on Instagram</span>';

    quickLinks.appendChild(instagram);
    quickLinks.appendChild(link);
    document.body.appendChild(quickLinks);
  }

  function initMobileNav() {
    var btn = document.getElementById('nav-toggle');
    var menu = document.getElementById('nav-menu');
    if (!btn || !menu) return;
    btn.addEventListener('click', function () {
      menu.classList.toggle('hidden');
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initMobileNav);
    document.addEventListener('DOMContentLoaded', initWhatsAppButton);
  } else {
    initMobileNav();
    initWhatsAppButton();
  }
})();
