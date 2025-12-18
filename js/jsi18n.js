/**
 * YAKATI GROUP - i18n (FR/EN)
 * - Ajoute un switch FR/EN dans la nav (via components.js)
 * - Remplace les textes via sélecteurs (aucune modif de structure HTML nécessaire)
 * - Persiste la langue en localStorage
 */

(function () {
  const STORAGE_KEY = "yakati_lang";
  const SUPPORTED = ["fr", "en"];

  const DICT = {
    fr: {
      // Titles
      "meta.title.index": "Yakati Group - Transport Intermodal & Services Professionnels",
      "meta.title.services": "Nos Services - Yakati Group",
      "meta.title.apropos": "À propos - Yakati Group",
      "meta.title.contact": "Contact - Yakati Group",
      "meta.title.mentions": "Mentions légales - Yakati Group",
      "meta.title.confidentialite": "Politique de confidentialité - Yakati Group",
      "meta.title.cgv": "Conditions Générales de Vente - Yakati Group",

      // Nav
      "nav.home": "Accueil",
      "nav.services": "Services",
      "nav.about": "À propos",
      "nav.contact": "Contact",
      "nav.cta": "Prenons contact",

      // Home
      "home.hero.text":
        "Offrir des services et produits durables, culturels et innovants à travers 4 pôles : logistique, bien-être, événementiel et beauté, tout en valorisant les savoir-faire africains.",
      "home.hero.btnServices": "Découvrir nos services →",
      "home.hero.btnAbout": "En savoir plus",
      "home.services.title": "Nos services",
      "home.services.subtitle": "4 pôles d'excellence pour répondre à tous vos besoins",
      "home.services.logistics":
        "Solutions logistiques durables et connectées à l'Afrique pour vos besoins de transit et import-export.",
      "home.services.healthy":
        "Produits naturels (tisanes, thés, épices) qui allient santé, authenticité et durabilité.",
      "home.services.event":
        "Organisation d'événements élégants : mariages, événements culturels, d'entreprise ou privés.",
      "home.services.beauty":
        "Soins et cosmétiques naturels qui révèlent votre éclat en respectant votre peau.",
      "home.services.coaching":
        "Accompagnement stratégique et coaching business pour développer votre activité.",
      "home.services.foundation":
        "Engagement social et solidaire pour valoriser les savoir-faire africains.",
      "home.services.allBtn": "Découvrir tous nos services →",

      // CTA (shared)
      "cta.title": "Prêt à optimiser vos opérations ?",
      "cta.text":
        "Contactez-nous dès aujourd'hui pour discuter de vos besoins et découvrir comment nous pouvons vous accompagner dans la réussite de vos projets.",
      "cta.contact": "Nous contacter",
      "cta.call": "Nous appeler",

      // Services page
      "services.h1": "Nos services professionnels",
      "services.lead":
        "Des solutions complètes et sur mesure pour répondre à tous vos besoins. Yakati Group met son expertise à votre service à travers 4 pôles d'excellence.",
      "services.logistics":
        "Des solutions logistiques durables et connectées à l'Afrique. Yakati Logistics vous accompagne dans tous vos besoins de transit et d'import-export avec une expertise reconnue.",
      "services.healthy":
        "Bien-être naturel, enraciné dans les traditions africaines. Découvrez notre gamme de tisanes, thés et épices soigneusement sélectionnés pour votre santé.",
      "services.event":
        "Des événements élégants et inspirés, à votre image. Mariages, événements culturels ou professionnels, nous créons des moments inoubliables.",
      "services.beauty":
        "La beauté au naturel, célébrant chaque identité. Nos soins et cosmétiques naturels révèlent votre éclat tout en respectant votre peau.",
      "services.coaching":
        "Accompagnement stratégique, coaching business et logistique personnalisé pour développer votre activité et atteindre vos objectifs.",
      "services.foundation":
        "Engagement social et solidaire au cœur de notre mission. Nous valorisons les savoir-faire africains et soutenons les communautés locales.",

      // About
      "about.h1": "À propos – Notre histoire",
      "about.p1":
        "Fondé par une femme visionnaire, <strong>YAKATI GROUP</strong> est né du désir d'unir tradition et modernité, en valorisant les richesses africaines tout en offrant des services innovants et accessibles.",
      "about.p2":
        "Voyageuse, entrepreneure et engagée, la fondatrice a voulu offrir un cadre où l'Afrique s'exporte avec excellence et où chaque service reflète des valeurs d'authenticité, de durabilité et de solidarité.",
      "about.p3":
        "Notre mission est de valoriser les richesses africaines tout en proposant des services innovants et accessibles à tous. Nous créons des ponts entre les diasporas, les créateurs et les consommateurs pour un impact positif et durable.",
      "about.values.title": "Nos valeurs",
      "about.values.subtitle": "Les principes qui guident chacune de nos actions et décisions",
      "about.value1.title": "Transmission",
      "about.value1.text":
        "Valoriser les savoir-faire africains et partager notre héritage culturel avec le monde entier.",
      "about.value2.title": "Éthique",
      "about.value2.text":
        "Privilégier la durabilité et l'authenticité dans tous nos produits et services pour un impact positif.",
      "about.value3.title": "Innovation",
      "about.value3.text":
        "Proposer des services utiles, modernes et accessibles à tous nos clients avec créativité.",
      "about.value4.title": "Solidarité",
      "about.value4.text":
        "Créer des ponts entre diasporas, créateurs et consommateurs pour un impact positif et durable.",

      // Contact
      "contact.h1": "Contactez-nous",
      "contact.lead":
        "Vous avez un projet ? Une question ? N'hésitez pas à nous contacter. Notre équipe vous répondra dans les plus brefs délais.",
      "contact.card.email": "Email",
      "contact.card.phone": "Téléphone",
      "contact.card.address": "Adresse",
      "contact.card.email.aria": "Envoyer un email à Yakati Group",
      "contact.card.phone.aria": "Appeler Yakati Group",
      "contact.card.address.aria": "Voir l'adresse sur Google Maps",

      "contact.form.title": "Envoyez-nous un message",
      "contact.form.subtitle":
        "Une question ? Un projet ? N'hésitez pas à nous écrire, nous vous répondrons rapidement.",
      "contact.info.title": "Informations de contact",
      "contact.info.emailTitle": "Email professionnel",
      "contact.info.phoneTitle": "Téléphone",
      "contact.info.locationTitle": "Localisation",
      "contact.info.hoursTitle": "Horaires",
      "contact.info.hours": "Lundi - Vendredi: 9h00 - 18h00<br>Samedi - Dimanche: Fermé",

      "form.nameLabel": "Nom complet *",
      "form.namePh": "Votre nom",
      "form.emailLabel": "Email *",
      "form.emailPh": "votre@email.com",
      "form.phoneLabel": "Téléphone",
      "form.phonePh": "+32 XXX XX XX XX",
      "form.messageLabel": "Message *",
      "form.messagePh": "Décrivez votre projet ou votre demande...",
      "form.submit": "Envoyer le message",

      "contact.map.title": "Notre localisation",
      "contact.iframe.title": "Localisation Yakati Group - Liège, Belgique",

      // Footer
      "footer.about":
        "Un groupe panafricain offrant des services et produits durables, culturels et innovants à travers 4 pôles : logistique, bien-être, événementiel et beauté.",
      "footer.quickLinks": "Liens rapides",
      "footer.contact": "Contact",
      "footer.follow": "Suivez-nous",
      "footer.copyright": "© 2025 Yakati Group. Tous droits réservés.",
      "footer.legal.mentions": "Mentions légales",
      "footer.legal.privacy": "Politique de confidentialité",
      "footer.legal.cgv": "CGV",

      // Legal - Mentions
      "mentions.title": "Mentions légales",
      "mentions.h2.publisher": "Éditeur du site",
      "mentions.publisher.html":
        "<strong>Yakati Group</strong><br>Liège, Belgique<br>Email : <a href=\"mailto:info@yakati.be\" style=\"color: #c67d3d;\">info@yakati.be</a><br>Téléphone : <a href=\"tel:+32497321201\" style=\"color: #c67d3d;\">+32 (0)497 32 12 01</a>",
      "mentions.h2.director": "Directeur de la publication",
      "mentions.director": "Le directeur de la publication du site est la fondatrice de Yakati Group.",
      "mentions.h2.hosting": "Hébergement",
      "mentions.hosting.html":
         "Ce site est hébergé par <strong>Github</strong><br>Pour plus d'informations, consultez : <a href='https://github.com/10mau/yakatigroup.github.io' target='_blank' rel='noopener' style='color: #c67d3d;'>Github</a>",
      "mentions.h2.ip": "Propriété intellectuelle",
      "mentions.ip":
        "L'ensemble de ce site relève de la législation belge et internationale sur le droit d'auteur et la propriété intellectuelle. Tous les droits de reproduction sont réservés, y compris pour les documents téléchargeables et les représentations iconographiques et photographiques.",
      "mentions.h2.credits": "Crédits",
      "mentions.credits": "Ce site a été conçu et développé par l'équipe Yakati Group.",

      // Legal - Privacy
      "privacy.title": "Politique de confidentialité",
      "privacy.h2.collect": "Collecte des données",
      "privacy.collect":
        "Yakati Group collecte uniquement les données personnelles que vous nous communiquez volontairement via les formulaires de contact présents sur notre site. Ces informations incluent généralement : votre nom, prénom, adresse email, numéro de téléphone et le contenu de votre message.",
      "privacy.h2.use": "Utilisation des données",
      "privacy.use": "Les données collectées sont utilisées exclusivement pour :",
      "privacy.use.li1": "Répondre à vos demandes de contact",
      "privacy.use.li2": "Vous fournir des informations sur nos services",
      "privacy.use.li3": "Améliorer la qualité de nos prestations",
      "privacy.h2.protect": "Protection des données",
      "privacy.protect":
        "Nous mettons en œuvre toutes les mesures techniques et organisationnelles appropriées pour protéger vos données personnelles contre la destruction accidentelle ou illicite, la perte accidentelle, l'altération, la diffusion ou l'accès non autorisé.",
      "privacy.h2.rights": "Vos droits",
      "privacy.rights.html":
        "Conformément au Règlement Général sur la Protection des Données (RGPD), vous disposez d'un droit d'accès, de rectification, d'effacement, de limitation du traitement, d'opposition et de portabilité de vos données personnelles. Pour exercer ces droits, contactez-nous à : <a href=\"mailto:info@yakati.be\" style=\"color: #c67d3d;\">info@yakati.be</a>",
      "privacy.h2.cookies": "Cookies",
      "privacy.cookies":
        "Notre site utilise des cookies techniques nécessaires à son bon fonctionnement. Aucun cookie de suivi ou publicitaire n'est utilisé sans votre consentement préalable.",
      "privacy.h2.keep": "Conservation des données",
      "privacy.keep":
        "Vos données personnelles sont conservées pendant la durée nécessaire aux finalités pour lesquelles elles ont été collectées, et dans le respect des obligations légales.",

      // Legal - CGV
      "cgv.title": "Conditions Générales de Vente",
      "cgv.a1.h2": "Article 1 - Objet",
      "cgv.a1.p":
        "Les présentes Conditions Générales de Vente (CGV) régissent les relations contractuelles entre Yakati Group et ses clients dans le cadre de la vente de ses services et produits.",
      "cgv.a2.h2": "Article 2 - Prix",
      "cgv.a2.p":
        "Les prix de nos services et produits sont indiqués en euros (€), hors taxes et hors frais de livraison. Yakati Group se réserve le droit de modifier ses prix à tout moment, tout en garantissant au client l'application du tarif en vigueur au moment de sa commande.",
      "cgv.a3.h2": "Article 3 - Commandes",
      "cgv.a3.p":
        "Toute commande implique l'acceptation sans réserve des présentes CGV. Le client reconnaît avoir pris connaissance de l'ensemble des présentes CGV et les avoir acceptées avant de passer commande.",
      "cgv.a4.h2": "Article 4 - Livraison",
      "cgv.a4.p":
        "Les délais de livraison sont indiqués à titre indicatif lors de la commande. Yakati Group s'engage à faire ses meilleurs efforts pour respecter ces délais, mais ne saurait être tenue responsable des retards dus à des circonstances indépendantes de sa volonté.",
      "cgv.a5.h2": "Article 5 - Paiement",
      "cgv.a5.p":
        "Le paiement est exigible immédiatement à la commande. Yakati Group accepte les modes de paiement suivants : virement bancaire, carte bancaire, et tout autre moyen de paiement convenu entre les parties.",
      "cgv.a6.h2": "Article 6 - Droit de rétractation",
      "cgv.a6.p":
        "Conformément à la législation en vigueur, le client dispose d'un délai de 14 jours à compter de la réception de sa commande pour exercer son droit de rétractation, sans avoir à justifier de motifs ni à payer de pénalités.",
      "cgv.a7.h2": "Article 7 - Garanties",
      "cgv.a7.p":
        "Tous nos produits et services bénéficient de la garantie légale de conformité et de la garantie contre les vices cachés, conformément à la législation en vigueur.",
      "cgv.a8.h2": "Article 8 - Litiges",
      "cgv.a8.p":
        "Les présentes CGV sont soumises au droit belge. En cas de litige, et après échec de toute tentative de recherche d'une solution amiable, les tribunaux de Liège seront seuls compétents.",
      "cgv.a9.h2": "Article 9 - Contact",
      "cgv.a9.html":
        "Pour toute question relative aux présentes CGV, vous pouvez nous contacter :<br>Email : <a href=\"mailto:info@yakati.be\" style=\"color: #c67d3d;\">info@yakati.be</a><br>Téléphone : <a href=\"tel:+32497321201\" style=\"color: #c67d3d;\">+32 (0)497 32 12 01</a>",

      // main.js (form + notifications + email)
      "js.required": "Veuillez remplir tous les champs obligatoires.",
      "js.emailInvalid": "Veuillez entrer une adresse email valide.",
      "js.openMailClient": "Votre client email va s'ouvrir. Envoyez le message pour nous contacter.",
      "js.subject": "Nouveau message depuis le site Yakati Group",
      "js.phoneNotProvided": "Non renseigné",
      "js.mail.name": "Nom",
      "js.mail.email": "Email",
      "js.mail.phone": "Téléphone",
      "js.mail.message": "Message",
    },

    en: {
      // Titles
      "meta.title.index": "Yakati Group - Intermodal Transport & Professional Services",
      "meta.title.services": "Our Services - Yakati Group",
      "meta.title.apropos": "About - Yakati Group",
      "meta.title.contact": "Contact - Yakati Group",
      "meta.title.mentions": "Legal Notice - Yakati Group",
      "meta.title.confidentialite": "Privacy Policy - Yakati Group",
      "meta.title.cgv": "Terms & Conditions of Sale - Yakati Group",

      // Nav
      "nav.home": "Home",
      "nav.services": "Services",
      "nav.about": "About",
      "nav.contact": "Contact",
      "nav.cta": "Let’s talk",

      // Home
      "home.hero.text":
        "Deliver sustainable, cultural and innovative services and products through 4 divisions: logistics, wellness, events and beauty, while showcasing African expertise.",
      "home.hero.btnServices": "Explore our services →",
      "home.hero.btnAbout": "Learn more",
      "home.services.title": "Our services",
      "home.services.subtitle": "4 areas of excellence to meet all your needs",
      "home.services.logistics":
        "Sustainable logistics solutions connected to Africa for your transit and import-export needs.",
      "home.services.healthy":
        "Natural products (herbal teas, teas, spices) combining health, authenticity and sustainability.",
      "home.services.event":
        "Elegant event planning: weddings, cultural events, corporate or private events.",
      "home.services.beauty":
        "Natural skincare and cosmetics that enhance your glow while respecting your skin.",
      "home.services.coaching":
        "Strategic support and business coaching to grow your activity.",
      "home.services.foundation":
        "Social and solidarity commitment to showcase African know-how.",
      "home.services.allBtn": "Discover all our services →",

      // CTA
      "cta.title": "Ready to optimize your operations?",
      "cta.text":
        "Contact us today to discuss your needs and discover how we can help you succeed with your projects.",
      "cta.contact": "Contact us",
      "cta.call": "Call us",

      // Services page
      "services.h1": "Our professional services",
      "services.lead":
        "Complete, tailored solutions to meet all your needs. Yakati Group brings its expertise through 4 areas of excellence.",
      "services.logistics":
        "Sustainable logistics solutions connected to Africa. Yakati Logistics supports all your transit and import-export needs with proven expertise.",
      "services.healthy":
        "Natural wellness rooted in African traditions. Discover our selection of herbal teas, teas and spices chosen for your health.",
      "services.event":
        "Elegant, inspiring events tailored to you. Weddings, cultural or corporate events—we create unforgettable moments.",
      "services.beauty":
        "Natural beauty that celebrates every identity. Our natural skincare and cosmetics enhance your glow while respecting your skin.",
      "services.coaching":
        "Strategic support, business coaching and personalized logistics consulting to help you reach your goals.",
      "services.foundation":
        "Social and solidarity commitment at the heart of our mission. We promote African know-how and support local communities.",

      // About
      "about.h1": "About – Our story",
      "about.p1":
        "Founded by a visionary woman, <strong>YAKATI GROUP</strong> was born from the desire to unite tradition and modernity—highlighting African richness while offering innovative, accessible services.",
      "about.p2":
        "A traveler, entrepreneur and committed leader, the founder wanted to build a space where Africa is exported with excellence and each service reflects authenticity, sustainability and solidarity.",
      "about.p3":
        "Our mission is to promote African richness while offering innovative and accessible services for everyone. We build bridges between diasporas, creators and consumers for a positive, lasting impact.",
      "about.values.title": "Our values",
      "about.values.subtitle": "The principles that guide every action and decision",
      "about.value1.title": "Heritage",
      "about.value1.text": "Showcasing African know-how and sharing our cultural heritage with the world.",
      "about.value2.title": "Ethics",
      "about.value2.text": "Prioritizing sustainability and authenticity in everything we do for a positive impact.",
      "about.value3.title": "Innovation",
      "about.value3.text": "Creating useful, modern and accessible services for all our clients with creativity.",
      "about.value4.title": "Solidarity",
      "about.value4.text": "Building bridges between diasporas, creators and consumers for a positive, lasting impact.",

      // Contact
      "contact.h1": "Contact us",
      "contact.lead":
        "Have a project? A question? Feel free to reach out. Our team will get back to you as soon as possible.",
      "contact.card.email": "Email",
      "contact.card.phone": "Phone",
      "contact.card.address": "Address",
      "contact.card.email.aria": "Send an email to Yakati Group",
      "contact.card.phone.aria": "Call Yakati Group",
      "contact.card.address.aria": "View the address on Google Maps",

      "contact.form.title": "Send us a message",
      "contact.form.subtitle":
        "A question? A project? Write to us—we’ll reply quickly.",
      "contact.info.title": "Contact information",
      "contact.info.emailTitle": "Business email",
      "contact.info.phoneTitle": "Phone",
      "contact.info.locationTitle": "Location",
      "contact.info.hoursTitle": "Hours",
      "contact.info.hours": "Monday - Friday: 9:00 - 18:00<br>Saturday - Sunday: Closed",

      "form.nameLabel": "Full name *",
      "form.namePh": "Your name",
      "form.emailLabel": "Email *",
      "form.emailPh": "your@email.com",
      "form.phoneLabel": "Phone",
      "form.phonePh": "+32 XXX XX XX XX",
      "form.messageLabel": "Message *",
      "form.messagePh": "Describe your project or request...",
      "form.submit": "Send message",

      "contact.map.title": "Our location",
      "contact.iframe.title": "Yakati Group location - Liège, Belgium",

      // Footer
      "footer.about":
        "A pan-African group offering sustainable, cultural and innovative services and products through 4 divisions: logistics, wellness, events and beauty.",
      "footer.quickLinks": "Quick links",
      "footer.contact": "Contact",
      "footer.follow": "Follow us",
      "footer.copyright": "© 2025 Yakati Group. All rights reserved.",
      "footer.legal.mentions": "Legal notice",
      "footer.legal.privacy": "Privacy policy",
      "footer.legal.cgv": "Terms",

      // Legal - Mentions
      "mentions.title": "Legal notice",
      "mentions.h2.publisher": "Website publisher",
      "mentions.publisher.html":
        "<strong>Yakati Group</strong><br>Liège, Belgium<br>Email: <a href=\"mailto:info@yakati.be\" style=\"color: #c67d3d;\">info@yakati.be</a><br>Phone: <a href=\"tel:+32497321201\" style=\"color: #c67d3d;\">+32 (0)497 32 12 01</a>",
      "mentions.h2.director": "Publication director",
      "mentions.director": "The publication director of the website is the founder of Yakati Group.",
      "mentions.h2.hosting": "Hosting",
      "mentions.hosting.html":
        "This website is hosted by <strong>Lovable.dev</strong><br>More info: <a href=\"https://lovable.dev\" target=\"_blank\" rel=\"noopener\" style=\"color: #c67d3d;\">lovable.dev</a>",
      "mentions.h2.ip": "Intellectual property",
      "mentions.ip":
        "This website is subject to Belgian and international copyright and intellectual property laws. All reproduction rights are reserved, including downloadable documents and iconographic and photographic representations.",
      "mentions.h2.credits": "Credits",
      "mentions.credits": "This website was designed and developed by the Yakati Group team.",

      // Legal - Privacy
      "privacy.title": "Privacy policy",
      "privacy.h2.collect": "Data collection",
      "privacy.collect":
        "Yakati Group collects only the personal data you voluntarily provide via the contact forms on our website. This typically includes: your first and last name, email address, phone number, and your message.",
      "privacy.h2.use": "Use of data",
      "privacy.use": "Collected data is used exclusively to:",
      "privacy.use.li1": "Reply to your contact requests",
      "privacy.use.li2": "Provide you with information about our services",
      "privacy.use.li3": "Improve the quality of our services",
      "privacy.h2.protect": "Data protection",
      "privacy.protect":
        "We implement appropriate technical and organizational measures to protect your personal data against accidental or unlawful destruction, loss, alteration, disclosure, or unauthorized access.",
      "privacy.h2.rights": "Your rights",
      "privacy.rights.html":
        "In accordance with the GDPR, you have the right to access, rectify, erase, restrict processing, object, and data portability. To exercise these rights, contact us at: <a href=\"mailto:info@yakati.be\" style=\"color: #c67d3d;\">info@yakati.be</a>",
      "privacy.h2.cookies": "Cookies",
      "privacy.cookies":
        "Our website uses technical cookies necessary for proper operation. No tracking or advertising cookies are used without your prior consent.",
      "privacy.h2.keep": "Data retention",
      "privacy.keep":
        "Your personal data is kept for as long as necessary for the purposes for which it was collected, in compliance with legal obligations.",

      // Legal - CGV
      "cgv.title": "Terms & Conditions of Sale",
      "cgv.a1.h2": "Article 1 - Purpose",
      "cgv.a1.p":
        "These Terms & Conditions of Sale govern the contractual relationship between Yakati Group and its customers for the sale of its services and products.",
      "cgv.a2.h2": "Article 2 - Pricing",
      "cgv.a2.p":
        "Prices are indicated in euros (€), excluding taxes and delivery fees. Yakati Group may change prices at any time, while guaranteeing the price applicable at the time of order.",
      "cgv.a3.h2": "Article 3 - Orders",
      "cgv.a3.p":
        "Any order implies unconditional acceptance of these terms. The customer acknowledges having read and accepted them before ordering.",
      "cgv.a4.h2": "Article 4 - Delivery",
      "cgv.a4.p":
        "Delivery times are indicative at the time of order. Yakati Group will do its best to meet them but cannot be held responsible for delays due to circumstances beyond its control.",
      "cgv.a5.h2": "Article 5 - Payment",
      "cgv.a5.p":
        "Payment is due immediately upon order. Yakati Group accepts bank transfer, credit card, and any other mutually agreed method.",
      "cgv.a6.h2": "Article 6 - Right of withdrawal",
      "cgv.a6.p":
        "In accordance with applicable law, the customer has 14 days from receipt to exercise the right of withdrawal, without justification or penalties.",
      "cgv.a7.h2": "Article 7 - Warranties",
      "cgv.a7.p":
        "All our products and services benefit from the legal warranty of conformity and warranty against hidden defects, in accordance with applicable law.",
      "cgv.a8.h2": "Article 8 - Disputes",
      "cgv.a8.p":
        "These terms are governed by Belgian law. In case of dispute, after unsuccessful amicable attempts, the courts of Liège shall have exclusive jurisdiction.",
      "cgv.a9.h2": "Article 9 - Contact",
      "cgv.a9.html":
        "For any question regarding these terms, you can contact us:<br>Email: <a href=\"mailto:info@yakati.be\" style=\"color: #c67d3d;\">info@yakati.be</a><br>Phone: <a href=\"tel:+32497321201\" style=\"color: #c67d3d;\">+32 (0)497 32 12 01</a>",

      // main.js
      "js.required": "Please fill in all required fields.",
      "js.emailInvalid": "Please enter a valid email address.",
      "js.openMailClient": "Your email client will open. Send the message to contact us.",
      "js.subject": "New message from the Yakati Group website",
      "js.phoneNotProvided": "Not provided",
      "js.mail.name": "Name",
      "js.mail.email": "Email",
      "js.mail.phone": "Phone",
      "js.mail.message": "Message",
    },
  };

  function getLang() {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved && SUPPORTED.includes(saved)) return saved;
    return "fr";  // ← Toujours FR par défaut
  }

  function setLang(lang) {
    if (!SUPPORTED.includes(lang)) return;
    localStorage.setItem(STORAGE_KEY, lang);
    applyTranslations();
  }

  function t(key) {
    const lang = getLang();
    return (DICT[lang] && DICT[lang][key]) || DICT.fr[key] || key;
  }

  // ---------- helpers ----------
  function setText(sel, key) {
    const el = document.querySelector(sel);
    if (el) el.textContent = t(key);
  }
  function setHTML(sel, key) {
    const el = document.querySelector(sel);
    if (el) el.innerHTML = t(key);
  }
  function setAttr(sel, attr, key) {
    const el = document.querySelector(sel);
    if (el) el.setAttribute(attr, t(key));
  }
  function setPlaceholder(sel, key) {
    const el = document.querySelector(sel);
    if (el) el.setAttribute("placeholder", t(key));
  }
  function setTextNodesWithIcon(sel, key) {
    const el = document.querySelector(sel);
    if (!el) return;
    const span = el.querySelector("span");
    if (span) {
      const icon = span.textContent;
      el.innerHTML = `<span>${icon}</span> ${t(key)}`;
    } else {
      el.textContent = t(key);
    }
  }
  function setNthText(allSel, index, key) {
    const els = document.querySelectorAll(allSel);
    if (els[index]) els[index].textContent = t(key);
  }
  function setNthHTML(allSel, index, key) {
    const els = document.querySelectorAll(allSel);
    if (els[index]) els[index].innerHTML = t(key);
  }

  function applyCommon() {
    // Nav
    setText('.nav-links a[href="index.html"]', "nav.home");
    setText('.nav-links a[href="services.html"]', "nav.services");
    setText('.nav-links a[href="apropos.html"]', "nav.about");
    setText('.nav-links a[href="contact.html"]:not(.btn-contact)', "nav.contact");
    setText(".nav-links .btn-contact", "nav.cta");

    // Footer (injecté par components.js)
    setHTML(".footer-about p", "footer.about");
    setNthText(".footer-section h4", 0, "footer.quickLinks");
    setNthText(".footer-section h4", 1, "footer.contact");
    setNthText(".footer-section h4", 2, "footer.follow");

    // Footer quick links
    setNthText(".footer-links a", 0, "nav.home");
    setNthText(".footer-links a", 1, "nav.services");
    setNthText(".footer-links a", 2, "nav.about");
    setNthText(".footer-links a", 3, "nav.contact");

    // Footer bottom
    setText(".footer-bottom p", "footer.copyright");
    setText('.footer-legal a[href*="page=mentions"]', "footer.legal.mentions");
    setText('.footer-legal a[href*="page=confidentialite"]', "footer.legal.privacy");
    setText('.footer-legal a[href*="page=cgv"]', "footer.legal.cgv");
  }

  function applyIndex() {
    // Home
    setText("#page-home .hero p", "home.hero.text");
    setText("#page-home .hero-buttons .btn-primary", "home.hero.btnServices");
    setText("#page-home .hero-buttons .btn-secondary", "home.hero.btnAbout");

    setText("#page-home .section-title", "home.services.title");
    setText("#page-home .section-subtitle", "home.services.subtitle");
    setText("#page-home .services-grid .service-card:nth-child(1) .service-content p", "home.services.logistics");
    setText("#page-home .services-grid .service-card:nth-child(2) .service-content p", "home.services.healthy");
    setText("#page-home .services-grid .service-card:nth-child(3) .service-content p", "home.services.event");
    setText("#page-home .services-grid .service-card:nth-child(4) .service-content p", "home.services.beauty");
    setText("#page-home .services-grid .service-card:nth-child(5) .service-content p", "home.services.coaching");
    setText("#page-home .services-grid .service-card:nth-child(6) .service-content p", "home.services.foundation");
    setText("#page-home .btn-services", "home.services.allBtn");

    // CTA (icônes conservées)
    setText("#page-home .cta-section h2", "cta.title");
    setText("#page-home .cta-section p", "cta.text");
    setTextNodesWithIcon("#page-home .cta-section .cta-buttons .btn-cta:nth-child(1)", "cta.contact");
    setTextNodesWithIcon("#page-home .cta-section .cta-buttons .btn-cta:nth-child(2)", "cta.call");

    // Legal pages (index.html?page=...)
    // Mentions
    setText("#page-mentions .legal-title", "mentions.title");
    setNthText("#page-mentions .legal-content h2", 0, "mentions.h2.publisher");
    setNthHTML("#page-mentions .legal-content p", 0, "mentions.publisher.html");
    setNthText("#page-mentions .legal-content h2", 1, "mentions.h2.director");
    setNthText("#page-mentions .legal-content p", 1, "mentions.director");
    setNthText("#page-mentions .legal-content h2", 2, "mentions.h2.hosting");
    setNthHTML("#page-mentions .legal-content p", 2, "mentions.hosting.html");
    setNthText("#page-mentions .legal-content h2", 3, "mentions.h2.ip");
    setNthText("#page-mentions .legal-content p", 3, "mentions.ip");
    setNthText("#page-mentions .legal-content h2", 4, "mentions.h2.credits");
    setNthText("#page-mentions .legal-content p", 4, "mentions.credits");

    // Confidentialité
    setText("#page-confidentialite .legal-title", "privacy.title");
    setNthText("#page-confidentialite .legal-content h2", 0, "privacy.h2.collect");
    setNthText("#page-confidentialite .legal-content p", 0, "privacy.collect");
    setNthText("#page-confidentialite .legal-content h2", 1, "privacy.h2.use");
    setNthText("#page-confidentialite .legal-content p", 1, "privacy.use");
    setNthText("#page-confidentialite .legal-content ul li", 0, "privacy.use.li1");
    setNthText("#page-confidentialite .legal-content ul li", 1, "privacy.use.li2");
    setNthText("#page-confidentialite .legal-content ul li", 2, "privacy.use.li3");
    setNthText("#page-confidentialite .legal-content h2", 2, "privacy.h2.protect");
    setNthText("#page-confidentialite .legal-content p", 2, "privacy.protect");
    setNthText("#page-confidentialite .legal-content h2", 3, "privacy.h2.rights");
    setNthHTML("#page-confidentialite .legal-content p", 3, "privacy.rights.html");
    setNthText("#page-confidentialite .legal-content h2", 4, "privacy.h2.cookies");
    setNthText("#page-confidentialite .legal-content p", 4, "privacy.cookies");
    setNthText("#page-confidentialite .legal-content h2", 5, "privacy.h2.keep");
    setNthText("#page-confidentialite .legal-content p", 5, "privacy.keep");

    // CGV
    setText("#page-cgv .legal-title", "cgv.title");
    for (let i = 0; i < 9; i++) {
      setNthText("#page-cgv .legal-content h2", i, `cgv.a${i + 1}.h2`);
    }
    setNthText("#page-cgv .legal-content p", 0, "cgv.a1.p");
    setNthText("#page-cgv .legal-content p", 1, "cgv.a2.p");
    setNthText("#page-cgv .legal-content p", 2, "cgv.a3.p");
    setNthText("#page-cgv .legal-content p", 3, "cgv.a4.p");
    setNthText("#page-cgv .legal-content p", 4, "cgv.a5.p");
    setNthText("#page-cgv .legal-content p", 5, "cgv.a6.p");
    setNthText("#page-cgv .legal-content p", 6, "cgv.a7.p");
    setNthText("#page-cgv .legal-content p", 7, "cgv.a8.p");
    setNthHTML("#page-cgv .legal-content p", 8, "cgv.a9.html");
  }

  function applyServices() {
    setText(".services-hero h1", "services.h1");
    setText(".services-hero p", "services.lead");
    setText(".services-grid .service-card:nth-child(1) .service-content p", "services.logistics");
    setText(".services-grid .service-card:nth-child(2) .service-content p", "services.healthy");
    setText(".services-grid .service-card:nth-child(3) .service-content p", "services.event");
    setText(".services-grid .service-card:nth-child(4) .service-content p", "services.beauty");
    setText(".services-grid .service-card:nth-child(5) .service-content p", "services.coaching");
    setText(".services-grid .service-card:nth-child(6) .service-content p", "services.foundation");

    setText(".cta-section h2", "cta.title");
    setText(".cta-section p", "cta.text");
    setTextNodesWithIcon(".cta-section .cta-buttons .btn-cta:nth-child(1)", "cta.contact");
    setTextNodesWithIcon(".cta-section .cta-buttons .btn-cta:nth-child(2)", "cta.call");
  }

  function applyAbout() {
    setText(".about-content h1", "about.h1");
    setNthHTML(".about-content p", 0, "about.p1");
    setNthHTML(".about-content p", 1, "about.p2");
    setNthHTML(".about-content p", 2, "about.p3");

    setText(".values-section .section-title", "about.values.title");
    setText(".values-section .section-subtitle", "about.values.subtitle");

    setText(".values-grid .value-card:nth-child(1) .value-title", "about.value1.title");
    setText(".values-grid .value-card:nth-child(1) .value-text", "about.value1.text");
    setText(".values-grid .value-card:nth-child(2) .value-title", "about.value2.title");
    setText(".values-grid .value-card:nth-child(2) .value-text", "about.value2.text");
    setText(".values-grid .value-card:nth-child(3) .value-title", "about.value3.title");
    setText(".values-grid .value-card:nth-child(3) .value-text", "about.value3.text");
    setText(".values-grid .value-card:nth-child(4) .value-title", "about.value4.title");
    setText(".values-grid .value-card:nth-child(4) .value-text", "about.value4.text");

    setText(".cta-section h2", "cta.title");
    setText(".cta-section p", "cta.text");
    setTextNodesWithIcon(".cta-section .cta-buttons .btn-cta:nth-child(1)", "cta.contact");
    setTextNodesWithIcon(".cta-section .cta-buttons .btn-cta:nth-child(2)", "cta.call");
  }

  function applyContact() {
    setText(".contact-hero h1", "contact.h1");
    setText(".contact-hero p", "contact.lead");

    // cards
    setAttr('.contact-methods .contact-card[href^="mailto:"]', "aria-label", "contact.card.email.aria");
    setAttr('.contact-methods .contact-card[href^="tel:"]', "aria-label", "contact.card.phone.aria");
    setAttr('.contact-methods .contact-card[href*="google.com/maps"]', "aria-label", "contact.card.address.aria");

    setText(".contact-methods .contact-card:nth-child(1) h3", "contact.card.email");
    setText(".contact-methods .contact-card:nth-child(2) h3", "contact.card.phone");
    setText(".contact-methods .contact-card:nth-child(3) h3", "contact.card.address");

    // form section
    setText(".contact-form-section h2", "contact.form.title");
    setText(".contact-form-section > p", "contact.form.subtitle");
    setText(".contact-info-box h3", "contact.info.title");

    // info box labels (strong)
    setNthText(".contact-info-box p strong", 0, "contact.info.emailTitle");
    setNthText(".contact-info-box p strong", 1, "contact.info.phoneTitle");
    setNthText(".contact-info-box p strong", 2, "contact.info.locationTitle");
    setNthText(".contact-info-box p strong", 3, "contact.info.hoursTitle");
    // hours content is the last line of the last <p> (we replace the whole html of that <p> after strong)
    // safer: just set the whole <p> html for hours
    const hoursP = document.querySelectorAll(".contact-info-box p")[3];
    if (hoursP) {
      const strong = hoursP.querySelector("strong");
      const strongHTML = strong ? strong.outerHTML : `<strong>${t("contact.info.hoursTitle")}</strong>`;
      hoursP.innerHTML = `${strongHTML}<br>${t("contact.info.hours")}`;
    }

    // labels + placeholders
    setText('label[for="name"]', "form.nameLabel");
    setPlaceholder("#name", "form.namePh");
    setText('label[for="email"]', "form.emailLabel");
    setPlaceholder("#email", "form.emailPh");
    setText('label[for="phone"]', "form.phoneLabel");
    setPlaceholder("#phone", "form.phonePh");
    setText('label[for="message"]', "form.messageLabel");
    setPlaceholder("#message", "form.messagePh");
    setText(".btn-submit", "form.submit");

    // map
    setText(".map-section h2", "contact.map.title");
    setAttr(".map-container iframe", "title", "contact.iframe.title");
  }

  function applyTitle() {
    const path = (location.pathname.split("/").pop() || "index.html").toLowerCase();
    if (path === "index.html" || path === "") {
      const page = new URLSearchParams(location.search).get("page");
      if (page === "mentions") document.title = t("meta.title.mentions");
      else if (page === "confidentialite") document.title = t("meta.title.confidentialite");
      else if (page === "cgv") document.title = t("meta.title.cgv");
      else document.title = t("meta.title.index");
    } else if (path === "services.html") document.title = t("meta.title.services");
    else if (path === "apropos.html") document.title = t("meta.title.apropos");
    else if (path === "contact.html") document.title = t("meta.title.contact");
  }

  function bindLangButtons() {
    document.querySelectorAll(".lang-btn").forEach((btn) => {
      if (btn.__bound) return;
      btn.__bound = true;
      btn.addEventListener("click", () => setLang(btn.getAttribute("data-lang")));
    });
  }

  function updateLangUI() {
    const lang = getLang();
    document.documentElement.setAttribute("lang", lang);
    document.querySelectorAll(".lang-btn").forEach((btn) => {
      const isActive = btn.getAttribute("data-lang") === lang;
      btn.classList.toggle("active", isActive);
      btn.setAttribute("aria-pressed", isActive ? "true" : "false");
    });
  }

  let applying = false;
  function applyTranslations() {
    if (applying) return;
    applying = true;

    applyTitle();
    applyCommon();

    const path = (location.pathname.split("/").pop() || "index.html").toLowerCase();
    if (path === "index.html" || path === "") applyIndex();
    else if (path === "services.html") applyServices();
    else if (path === "apropos.html") applyAbout();
    else if (path === "contact.html") applyContact();

    bindLangButtons();
    updateLangUI();

    applying = false;
  }

  // Expose (main.js en a besoin)
  window.i18n = { t, getLang, setLang, applyTranslations };

  // Re-appliquer après injection nav/footer + responsive menu
  let debounce;
  const mo = new MutationObserver(() => {
    clearTimeout(debounce);
    debounce = setTimeout(() => applyTranslations(), 50);
  });

  document.addEventListener("DOMContentLoaded", () => {
    applyTranslations();
    mo.observe(document.body, { childList: true, subtree: true });
  });
})();
