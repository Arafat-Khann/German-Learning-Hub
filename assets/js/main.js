(function () {
  'use strict';

  function initMobileNav() {
    var btn = document.getElementById('nav-toggle');
    var menu = document.getElementById('nav-menu');
    if (!btn || !menu) return;
    btn.addEventListener('click', function () {
      menu.classList.toggle('hidden');
    });
  }

  function initWhatsAppChat() {
    if (document.querySelector('.whatsapp-chat-button, [aria-label="Chat on WhatsApp"]')) return;

    var link = document.createElement('a');
    link.href = 'https://wa.me/923348531900';
    link.target = '_blank';
    link.rel = 'noopener';
    link.ariaLabel = 'Chat on WhatsApp';
    link.className = 'whatsapp-chat-button';
    link.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="w-6 h-6" aria-hidden="true"><path d="M20.52 3.48A11.88 11.88 0 0 0 12.01 0C5.37 0 .09 4.98.09 11.1c0 1.95.5 3.86 1.46 5.57L0 24l7.6-1.99a11.03 11.03 0 0 0 4.41.9h.01c6.64 0 11.91-4.98 11.91-11.1 0-2.98-1.16-5.76-3.48-7.33zM12.01 21.3c-1.27 0-2.51-.34-3.59-.98l-.26-.16-4.5 1.18 1.18-4.37-.17-.28A8.78 8.78 0 0 1 3.23 11.1c0-4.86 4.07-8.8 8.78-8.8 2.35 0 4.56.92 6.22 2.6a8.6 8.6 0 0 1 2.59 6.2c0 4.86-4.07 8.78-8.81 8.78z" /><path d="M17.6 14.1c-.3-.15-1.75-.86-2.02-.96-.27-.1-.47-.15-.67.15-.2.3-.76.96-.93 1.16-.17.2-.34.23-.64.08-1.74-.86-2.88-1.55-4.04-3.54-.3-.47.3-.44.88-1.46.1-.23.05-.43-.02-.6-.07-.16-.67-1.6-.92-2.19-.24-.57-.49-.49-.67-.5l-.57-.01c-.2 0-.52.07-.79.33-.27.27-1.04 1.01-1.04 2.46 0 1.45 1.07 2.85 1.21 3.05.14.2 2.09 3.37 5.07 4.73 2.98 1.36 2.98.91 3.52.85.55-.07 1.76-.72 2.01-1.42.25-.7.25-1.3.18-1.42-.07-.11-.27-.17-.57-.31z" /></svg>';

    document.body.appendChild(link);
  }

  function initPage() {
    initMobileNav();
    initWhatsAppChat();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initPage);
  } else {
    initPage();
  }
})();
