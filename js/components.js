/**
 * YAKATI GROUP - COMPOSANTS RÉUTILISABLES
 * Ce fichier contient les templates pour la navigation et le footer
 */

// Template de la navigation
const navTemplate = `
  <div class="logo">
    <img src="assets/logo.png" class="logo-img" alt="Yakati Group - Logo" loading="lazy">
    <div class="logo-text">YAKATI<br>GROUP</div>
  </div>
  <div class="nav-links">
    <a href="index.html">Accueil</a>
    <a href="services.html">Services</a>
    <a href="apropos.html">À propos</a>
    <a href="contact.html">Contact</a>
    <a href="contact.html" class="btn-contact">Prenons contact</a>

    <div class="lang-switch" role="group" aria-label="Language switcher">
  <button type="button" class="lang-btn active" data-lang="fr" aria-pressed="true">FR</button>
  <button type="button" class="lang-btn" data-lang="en" aria-pressed="false">EN</button>
</div>
  </div>
`;

// Template du footer
const footerTemplate = `
  <div class="footer-content">
    <div class="footer-about">
      <div class="footer-logo">
        <img src="assets/logo.png" alt="Yakati Group - Logo" class="footer-logo-img" loading="lazy">
        <div class="logo-text">YAKATI<br>GROUP</div>
      </div>
      <p>Un groupe panafricain offrant des services et produits durables, culturels et innovants à travers 4 pôles : logistique, bien-être, événementiel et beauté.</p>
    </div>

    <div class="footer-section">
      <h4>Liens rapides</h4>
      <div class="footer-links">
        <a href="index.html">Accueil</a>
        <a href="services.html">Services</a>
        <a href="apropos.html">À propos</a>
        <a href="contact.html">Contact</a>
      </div>
    </div>

   <div class="footer-section">
  <h4>Contact</h4>
  <div class="contact-info">

    <!-- Email -->
    <p>
      <a href="mailto:info@yakati.be" style="color: inherit; text-decoration: none;">
        <svg class="contact-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="width:20px; height:20px; vertical-align:middle; margin-right:8px;">
          <rect x="3" y="5" width="18" height="14" rx="3"></rect>
          <path d="M3 7l9 6 9-6"></path>
        </svg>
        info@yakati.be
      </a>
    </p>

    <!-- Téléphone -->
    <p>
      <a href="tel:+32497321201" style="color: inherit; text-decoration: none;">
        <svg class="contact-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="width:20px; height:20px; vertical-align:middle; margin-right:8px;">
          <path d="M22 16.92v2a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.18 2 2 0 0 1 4.1 2h2a2 2 0 0 1 2 1.72c.12.9.34 1.77.65 2.6a2 2 0 0 1-.45 2.11L7.1 9.9a16 16 0 0 0 6 6l1.47-1.2a2 2 0 0 1 2.11-.45c.83.31 1.7.53 2.6.65A2 2 0 0 1 22 16.92z"/>
        </svg>
        +32 (0)497 32 12 01
      </a>
    </p>

    <!-- Adresse -->
    <p>
      <a href="https://www.google.com/maps/search/?api=1&query=Liège,+Belgique" target="_blank" rel="noopener" style="color: inherit; text-decoration: none;">
        <svg class="contact-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="width:20px; height:20px; vertical-align:middle; margin-right:8px;">
          <path d="M12 21s-6-5.1-6-10a6 6 0 1 1 12 0c0 4.9-6 10-6 10z"></path>
          <circle cx="12" cy="11" r="2.5"></circle>
        </svg>
        Liège, Belgique/Belgium
      </a>
    </p>

  </div>
</div>

    <div class="footer-section">
      <h4>Suivez-nous</h4>
      <div class="social-links">
        <a href="https://www.instagram.com/yakatigroup/" target="_blank" rel="noopener" aria-label="Instagram">
          <svg class="icon" viewBox="0 0 24 24" fill="none">
            <rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" stroke-width="2"/>
            <circle cx="12" cy="12" r="4.5" stroke="currentColor" stroke-width="2"/>
            <circle cx="17.5" cy="6.5" r="1.2" fill="currentColor"/>
          </svg>
        </a>
        <a href="https://www.facebook.com/yakatigroup" target="_blank" rel="noopener" aria-label="Facebook">
          <svg class="icon" viewBox="0 0 24 24" fill="none">
            <path d="M13 10h3V7h-3c-1.7 0-3 1.3-3 3v2H7v3h3v6h3v-6h3l1-3h-4v-2c0-.6.4-1 1-1Z" fill="currentColor"/>
          </svg>
        </a>
        <a href="https://www.tiktok.com/@yakatigroup" target="_blank" rel="noopener" aria-label="TikTok">
          <svg class="icon" viewBox="0 0 24 24" fill="none">
            <path d="M14 3v8.5a4.5 4.5 0 1 1-3.5-4.4V10a2 2 0 1 0 2 2V3h1.5c1.1 2 2.9 3.3 5 3.5V9c-1.8-.2-3.5-1-5-2.3V14a5.5 5.5 0 1 1-5.5-5.5c.7 0 1.4.1 2 .4V3H14Z" fill="currentColor"/>
          </svg>
        </a>
        <a href="https://wa.me/32497321201" target="_blank" rel="noopener" aria-label="WhatsApp">
          <svg class="icon" viewBox="0 0 24 24" fill="none">
            <path d="M20 12a8 8 0 0 1-12.1 6.9L4 21l2.1-3.9A8 8 0 1 1 20 12Z" stroke="currentColor" stroke-width="2"/>
            <path d="M8.5 9.5c.3 2.3 2.2 4.1 4.5 4.5M13 14l1.5-1.2M10.5 10.5 12 9" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
          </svg>
        </a>
      </div>
    </div>
  </div>

  <div class="footer-bottom">
    <p>© 2025 Yakati Group. Tous droits réservés.</p>
    <div class="footer-legal">
      <a href="index.html?page=mentions">Mentions légales</a>
      <a href="index.html?page=confidentialite">Politique de confidentialité</a>
      <a href="index.html?page=cgv">CGV</a>
    </div>
  </div>
`;

/**
 * Initialise les composants sur la page
 */
function initializeComponents() {
  // Injecter la navigation
  const navElement = document.getElementById('main-nav');
  if (navElement) {
    navElement.innerHTML = navTemplate;
    highlightCurrentPage();
  }

  // Injecter le footer
  const footerElement = document.getElementById('main-footer');
  if (footerElement) {
    footerElement.innerHTML = footerTemplate;
  }
}

/**
 * Met en évidence la page active dans la navigation
 */
function highlightCurrentPage() {
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  const navLinks = document.querySelectorAll('.nav-links a:not(.btn-contact)');

  navLinks.forEach(link => {
    const linkPage = link.getAttribute('href');
    if (linkPage === currentPage || (currentPage === '' && linkPage === 'index.html')) {
      link.style.color = '#c67d3d';
      link.style.fontWeight = '600';
    }
  });
}

// Exécuter l'initialisation au chargement du DOM
document.addEventListener('DOMContentLoaded', initializeComponents);
