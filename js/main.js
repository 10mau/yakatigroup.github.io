/**
 * YAKATI GROUP - SCRIPT PRINCIPAL
 * Gestion des interactions et animations du site
 */

document.addEventListener('DOMContentLoaded', function() {

  // ===================================
  // GESTION DU SCROLL INDICATOR
  // ===================================
  const scrollIndicator = document.querySelector('.scroll-indicator');
  if (scrollIndicator) {
    scrollIndicator.addEventListener('click', function() {
      window.scrollTo({
        top: window.innerHeight,
        behavior: 'smooth'
      });
    });
  }

  // ===================================
  // ANIMATION AU SCROLL
  // ===================================
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, observerOptions);

  // Observer les cartes de services et de valeurs
  const animatedElements = document.querySelectorAll('.service-card, .value-card, .contact-card');
  animatedElements.forEach(element => {
    element.style.opacity = '0';
    element.style.transform = 'translateY(20px)';
    element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(element);
  });

  // ===================================
  // GESTION DU FORMULAIRE DE CONTACT
  // ===================================
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
      e.preventDefault();

      // Récupération des données du formulaire
      const formData = {
        name: document.getElementById('name').value,
        email: document.getElementById('email').value,
        phone: document.getElementById('phone').value || (window.i18n ? window.i18n.t('js.phoneNotProvided') : 'Non renseigné'),
        message: document.getElementById('message').value
      };

      // Validation basique
      if (!formData.name || !formData.email || !formData.message) {
        showNotification(window.i18n ? window.i18n.t('js.required') : 'Veuillez remplir tous les champs obligatoires.', 'error');
        return;
      }

      // Validation de l'email
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(formData.email)) {
        showNotification(window.i18n ? window.i18n.t('js.emailInvalid') : 'Veuillez entrer une adresse email valide.', 'error');
        return;
      }

      // Construction du corps de l'email (multilang)
      const subject = encodeURIComponent(window.i18n ? window.i18n.t('js.subject') : 'Nouveau message depuis le site Yakati Group');

      const lblName = window.i18n ? window.i18n.t('js.mail.name') : 'Nom';
      const lblEmail = window.i18n ? window.i18n.t('js.mail.email') : 'Email';
      const lblPhone = window.i18n ? window.i18n.t('js.mail.phone') : 'Téléphone';
      const lblMsg = window.i18n ? window.i18n.t('js.mail.message') : 'Message';

      const body = encodeURIComponent(
        `${lblName}: ${formData.name}\n` +
        `${lblEmail}: ${formData.email}\n` +
        `${lblPhone}: ${formData.phone}\n\n` +
        `${lblMsg}:\n${formData.message}`
      );

      // Ouverture du client email
      window.location.href = `mailto:info@yakati.be?subject=${subject}&body=${body}`;

      // Notification de succès
      showNotification(window.i18n ? window.i18n.t('js.openMailClient') : 'Votre client email va s\'ouvrir. Envoyez le message pour nous contacter.', 'success');

      // Réinitialisation du formulaire après un court délai
      setTimeout(() => {
        contactForm.reset();
      }, 1000);
    });
  }

  // ===================================
  // SYSTÈME DE NOTIFICATIONS
  // ===================================
  function showNotification(message, type = 'info') {
    // Supprimer les notifications existantes
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
      existingNotification.remove();
    }

    // Créer la notification
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;

    // Styles de la notification
    Object.assign(notification.style, {
      position: 'fixed',
      top: '20px',
      right: '20px',
      padding: '15px 25px',
      borderRadius: '8px',
      backgroundColor: type === 'success' ? '#4caf50' : type === 'error' ? '#f44336' : '#2196F3',
      color: '#fff',
      fontWeight: '500',
      fontSize: '14px',
      boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
      zIndex: '9999',
      animation: 'slideIn 0.3s ease',
      maxWidth: '400px'
    });

    document.body.appendChild(notification);

    // Supprimer la notification après 5 secondes
    setTimeout(() => {
      notification.style.animation = 'slideOut 0.3s ease';
      setTimeout(() => notification.remove(), 300);
    }, 5000);
  }

  // Ajouter les animations CSS pour les notifications
  const style = document.createElement('style');
  style.textContent = `
    @keyframes slideIn {
      from {
        transform: translateX(400px);
        opacity: 0;
      }
      to {
        transform: translateX(0);
        opacity: 1;
      }
    }
    @keyframes slideOut {
      from {
        transform: translateX(0);
        opacity: 1;
      }
      to {
        transform: translateX(400px);
        opacity: 0;
      }
    }
  `;
  document.head.appendChild(style);

  // ===================================
  // NAVIGATION STICKY
  // ===================================
  let lastScrollTop = 0;
  const nav = document.querySelector('nav');

  if (nav) {
    window.addEventListener('scroll', function() {
      const scrollTop = window.pageYOffset || document.documentElement.scrollTop;

      if (scrollTop > lastScrollTop && scrollTop > 100) {
        // Scroll vers le bas
        nav.style.transform = 'translateY(-100%)';
      } else {
        // Scroll vers le haut
        nav.style.transform = 'translateY(0)';
      }

      lastScrollTop = scrollTop;
    });

    nav.style.transition = 'transform 0.3s ease';
  }

  // ===================================
  // SMOOTH SCROLL POUR TOUS LES LIENS
  // ===================================
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      if (href !== '#' && href !== '') {
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
          target.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          });
        }
      }
    });
  });

  // ===================================
  // LAZY LOADING DES IMAGES
  // ===================================
  const images = document.querySelectorAll('img[loading="lazy"]');
  if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const img = entry.target;
          img.src = img.dataset.src || img.src;
          img.classList.add('loaded');
          observer.unobserve(img);
        }
      });
    });

    images.forEach(img => imageObserver.observe(img));
  }

  // ===================================
  // GESTION RESPONSIVE DU MENU
  // ===================================
  function handleResponsiveMenu() {
    if (window.innerWidth <= 768) {
      const navLinks = document.querySelector('.nav-links');
      if (navLinks && !document.querySelector('.mobile-menu-toggle')) {
        // Créer le bouton menu mobile
        const toggleButton = document.createElement('button');
        toggleButton.className = 'mobile-menu-toggle';
        toggleButton.innerHTML = '☰';
        toggleButton.style.cssText = `
          display: block;
          background: none;
          border: none;
          font-size: 24px;
          color: #3d2817;
          cursor: pointer;
          padding: 10px;
        `;

        nav.appendChild(toggleButton);

        // Toggle du menu
        toggleButton.addEventListener('click', () => {
          navLinks.classList.toggle('active');
          toggleButton.innerHTML = navLinks.classList.contains('active') ? '✕' : '☰';
        });

        // Style pour le menu mobile
        navLinks.style.cssText = `
          position: fixed;
          top: 90px;
          right: -100%;
          background: rgba(245, 240, 232, 0.98);
          flex-direction: column;
          padding: 30px;
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
          transition: right 0.3s ease;
          width: 250px;
          border-radius: 12px 0 0 12px;
        `;

        navLinks.classList.add('mobile-menu');
      }
    }
  }

  // Ajouter style pour le menu actif
  const mobileStyle = document.createElement('style');
  mobileStyle.textContent = `
    .nav-links.active {
      right: 0 !important;
    }
  `;
  document.head.appendChild(mobileStyle);

  // Initialiser le menu responsive
  handleResponsiveMenu();
  window.addEventListener('resize', handleResponsiveMenu);

  // ===================================
  // CONSOLE LOG - INFO DÉVELOPPEUR
  // ===================================
  console.log('%c🎨 Yakati Group', 'color: #c67d3d; font-size: 24px; font-weight: bold;');
  console.log('%cSite développé avec ❤️', 'color: #6b4423; font-size: 14px;');
});
