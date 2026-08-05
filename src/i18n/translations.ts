import { Language } from '../types';

export const TRANSLATIONS: Record<Language, Record<string, string>> = {
  fr: {
    // Nav
    nav_about: "À propos",
    nav_domains: "Domaines",
    nav_process: "Processus",
    nav_gallery: "Galerie & Partenariats",
    nav_apply: "Candidature",
    nav_contact_wa: "Espace Admin",

    // Hero
    hero_badge: "Association officielle de financement",
    hero_title_1: "Agir.",
    hero_title_2: "Résoudre.",
    hero_title_3: "Assurer votre avenir.",
    hero_desc: "ARA accompagne les porteurs de projets sérieux avec des financements adaptés. Parce que ",
    hero_desc_highlight: "parfois une simple opportunité peut changer des vies.",
    hero_btn_apply: "✦ Déposer ma candidature",
    hero_btn_how: "Comment ça marche →",

    // Ticker
    ticker_1: "✦ Parfois une simple opportunité peut changer des vies",
    ticker_2: "🌍 ARA – Agir Résous Assurance",
    ticker_3: "💡 Votre projet mérite d'exister",
    ticker_4: "🤝 Solidarité · Transparence · Engagement",
    ticker_5: "🚀 Des financements pour vos rêves",

    // About
    about_label: "Qui sommes-nous ?",
    about_title: "Une association au service ",
    about_title_highlight: "de vos projets",
    about_p1: "ARA – Agir Résous Assurance est une association à but non lucratif dédiée à l'accompagnement des personnes ayant un projet concret et sérieux. Nous croyons que chaque idée mérite une chance d'exister.",
    about_p2: "Notre programme s'adresse aux entrepreneurs, artisans, porteurs de projets communautaires et créateurs qui manquent de ressources financières mais pas d'ambition.",
    about_p3: "Chaque dossier est examiné avec attention par notre comité d'experts, en toute transparence, équité et bienveillance.",
    about_tag_1: "🤝 Solidarité",
    about_tag_2: "💡 Innovation",
    about_tag_3: "🌍 Impact social",
    about_tag_4: "✅ Transparence",
    about_badge: "🏆 +500 projets financés",

    // Stats
    stats_label: "Notre impact",
    stats_title: "ARA en chiffres",
    stats_sub: "Des résultats concrets pour des centaines de familles et d'entrepreneurs engagés.",
    stat_1_label: "🎯 Projets financés",
    stat_2_label: "🌍 Pays couverts",
    stat_3_label: "⭐ Taux de satisfaction",
    stat_4_label: "⚡ Délai de réponse",

    // Domains
    domains_label: "Nos domaines",
    domains_title: "Secteurs ",
    domains_title_highlight: "financés",
    domains_sub: "ARA soutient une large variété de secteurs d'activité stratégiques pour le développement local et communautaire.",
    dom_1: "Agriculture & Élevage",
    dom_2: "Commerce & Distribution",
    dom_3: "Construction & BTP",
    dom_4: "Technologie & Numérique",
    dom_5: "Éducation & Formation",
    dom_6: "Santé & Bien-être",
    dom_7: "Arts & Culture",
    dom_8: "Environnement & Énergie",

    // Process
    process_label: "Notre processus",
    process_title: "Comment ça ",
    process_title_highlight: "marche ?",
    process_sub: "Un accompagnement structuré, transparent et rapide en 4 étapes clés.",
    step_1_title: "Déposez votre candidature",
    step_1_desc: "Remplissez le formulaire en ligne et décrivez votre projet en détail avec vos besoins.",
    step_2_title: "Étude de votre dossier",
    step_2_desc: "Notre comité analyse votre demande avec rigueur sous 24 à 48 heures ouvrées.",
    step_3_title: "Entretien de validation",
    step_3_desc: "Un conseiller dédié vous contacte directement pour échanger et finaliser votre dossier.",
    step_4_title: "Financement accordé",
    step_4_desc: "Votre financement est alloué rapidement pour vous permettre de concrétiser votre projet !",

    // Gallery & Collaborations
    gallery_label: "Galerie & Partenariats",
    gallery_title: "Collaborations ",
    gallery_title_highlight: "associatives & Projets",
    gallery_sub: "Découvrez nos partenariats sur le terrain avec des associations, coopératives et acteurs locaux.",
    gallery_filter_all: "Toutes les photos",
    gallery_filter_collab: "🤝 Collaborations Associatives",
    gallery_filter_community: "🏡 Projets Communautaires",
    gallery_filter_partnerships: "📜 Partenariats & Signatures",

    // Testimonial
    testi_label: "Témoignage",
    testi_title: "Ce que disent nos ",
    testi_title_highlight: "bénéficiaires",
    testi_quote: "Bonjour à tous. Je sais qu'il y a beaucoup d'arnaques sur internet quand on parle d'aides financières. C'est pour cela que je partage mon expérience personnelle. J'ai bénéficié du programme ARA – Agir Résous Avance, et grâce à cela mon projet est devenu réalité. Des aides allant de 500 000 XPF à 35 000 000 XPF sont proposées pour accompagner les personnes qui ont un projet sérieux. Si vous avez une idée ou un projet que vous voulez réaliser, cela peut être une vraie opportunité pour vous.",
    testi_author: "Marie T.",
    testi_role: "Bénéficiaire du programme ARA – Polynésie française",

    // Application Form
    form_label: "Candidature",
    form_title: "Déposez votre ",
    form_title_highlight: "dossier",
    form_sub: "Remplissez le formulaire ci-dessous pour présenter votre projet à notre comité.",
    form_nom: "Nom *",
    form_prenom: "Prénom *",
    form_cp: "Code postal *",
    form_ville: "Ville *",
    form_adresse: "Adresse complète *",
    form_pays: "Pays *",
    form_pays_placeholder: "🌍 Sélectionnez votre pays",
    form_profession: "Profession *",
    form_email: "E-mail *",
    form_projet: "Décrivez votre projet *",
    form_projet_placeholder: "Présentez votre projet : objectifs, impact attendu, budget estimé...",
    form_montant: "Montant souhaité",
    form_montant_placeholder: "-- Sélectionnez une tranche --",
    form_submit: "✦ Envoyer ma candidature",

    // Success Modal
    modal_success_title: "Demande envoyée avec succès !",
    modal_success_desc: "Votre candidature a bien été enregistrée. Notre équipe vous contactera dans les 24 à 48 heures ouvrées.",
    modal_success_wa_info: "Pour accélérer le traitement de votre dossier, vous pouvez nous contacter directement :",
    modal_success_btn_wa: "Confirmer sur WhatsApp",
    modal_success_btn_fb: "Rejoindre notre page Facebook",

    // Live Chat Assistant
    chat_title: "Assistant ARA",
    chat_subtitle: "En ligne • Réponse rapide",
    chat_welcome: "Bonjour ! Bienvenue chez ARA – Agir Résous Assurance. Comment puis-je vous aider aujourd'hui concernant nos financements de projets ?",
    chat_input_placeholder: "Posez votre question...",
    chat_send: "Envoyer",
    chat_quick_1: "Comment postuler ?",
    chat_quick_2: "Montants disponibles ?",
    chat_quick_3: "Quels sont les délais ?",
    chat_quick_4: "Critères d'éligibilité ?",

    // Footer
    footer_desc: "Association dédiée au financement et à l'accompagnement de projets sérieux pour un impact réel et durable.",
    footer_slogan: "\"Parfois une simple opportunité peut changer des vies\"",
    footer_nav_title: "Navigation",
    footer_contact_title: "Contact officiel",
    footer_rights: "Tous droits réservés.",
    footer_top: "Haut de page"
  },

  de: {
    // Nav
    nav_about: "Über uns",
    nav_domains: "Bereiche",
    nav_process: "Ablauf",
    nav_gallery: "Galerie & Partner",
    nav_apply: "Bewerbung",
    nav_contact_wa: "+33 6 48 70 68 66",

    // Hero
    hero_badge: "Offizieller Förderverein",
    hero_title_1: "Handeln.",
    hero_title_2: "Lösen.",
    hero_title_3: "Zukunft sichern.",
    hero_desc: "ARA unterstützt ernsthafte Projektträger mit maßgeschneiderten Finanzierungen. Denn ",
    hero_desc_highlight: "manchmal kann eine einzige Chance Leben verändern.",
    hero_btn_apply: "✦ Jetzt Bewerbung einreichen",
    hero_btn_how: "So funktioniert es →",

    // Ticker
    ticker_1: "✦ Manchmal kann eine einzige Chance Leben verändern",
    ticker_2: "🌍 ARA – Handeln Lösen Absichern",
    ticker_3: "💡 Ihr Projekt verdient eine Chance",
    ticker_4: "🤝 Solidarität · Transparenz · Engagement",
    ticker_5: "🚀 Finanzierung für Ihre Träume",

    // About
    about_label: "Wer sind wir?",
    about_title: "Ein Verein im Dienste ",
    about_title_highlight: "Ihrer Projekte",
    about_p1: "ARA – Agir Résous Assurance ist ein gemeinnütziger Verein, der Menschen mit konkreten und ernsthaften Projekten unterstützt. Wir glauben, dass jede Idee eine Chance verdient.",
    about_p2: "Unser Programm richtet sich an Unternehmer, Handwerker, Gemeinschaftsprojekte und Gründer, denen es an finanziellen Mitteln, nicht aber an Ambitionen fehlt.",
    about_p3: "Jede Bewerbung wird von unserem Expertenkomitee mit großer Sorgfalt, Transparenz und Fairness geprüft.",
    about_tag_1: "🤝 Solidarität",
    about_tag_2: "💡 Innovation",
    about_tag_3: "🌍 Soziale Wirkung",
    about_tag_4: "✅ Transparenz",
    about_badge: "🏆 +500 geförderte Projekte",

    // Stats
    stats_label: "Unsere Wirkung",
    stats_title: "ARA in Zahlen",
    stats_sub: "Konkrete Ergebnisse für Hunderte engagierter Familien und Unternehmer.",
    stat_1_label: "🎯 Geförderte Projekte",
    stat_2_label: "🌍 Abgedeckte Länder",
    stat_3_label: "⭐ Zufriedenheitsrate",
    stat_4_label: "⚡ Antwortzeit",

    // Domains
    domains_label: "Unsere Bereiche",
    domains_title: "Geförderte ",
    domains_title_highlight: "Sektoren",
    domains_sub: "ARA unterstützt eine Vielzahl strategischer Sektoren für die lokale und regionale Entwicklung.",
    dom_1: "Landwirtschaft & Viehzucht",
    dom_2: "Handel & Vertrieb",
    dom_3: "Baugewerbe & Bauwesen",
    dom_4: "Technologie & Digitales",
    dom_5: "Bildung & Ausbildung",
    dom_6: "Gesundheit & Wohlbefinden",
    dom_7: "Kunst & Kultur",
    dom_8: "Umwelt & Energie",

    // Process
    process_label: "Unser Ablauf",
    process_title: "Wie es ",
    process_title_highlight: "funktioniert",
    process_sub: "Eine strukturierte, transparente und schnelle Begleitung in 4 Schritten.",
    step_1_title: "Bewerbung einreichen",
    step_1_desc: "Füllen Sie das Online-Formular aus und beschreiben Sie Ihr Projekt detailliert.",
    step_2_title: "Prüfung Ihrer Unterlagen",
    step_2_desc: "Unser Komitee prüft Ihren Antrag sorgfältig innerhalb von 24 bis 48 Arbeitsstunden.",
    step_3_title: "Bestätigungsgespräch",
    step_3_desc: "Ein Berater kontaktiert Sie direkt, um Ihr Dossier zu besprechen und abzusprengen.",
    step_4_title: "Förderung gewährt",
    step_4_desc: "Ihre Finanzierung wird schnell zugewiesen, damit Sie Ihr Projekt verwirklichen können!",

    // Gallery & Collaborations
    gallery_label: "Galerie & Partnerschaften",
    gallery_title: "Vereins-Kollaborationen ",
    gallery_title_highlight: "& Projekte",
    gallery_sub: "Entdecken Sie unsere Partnerschaften vor Ort mit Vereinen, Genossenschaften und lokalen Akteuren.",
    gallery_filter_all: "Alle Fotos",
    gallery_filter_collab: "🤝 Vereins-Kollaborationen",
    gallery_filter_community: "🏡 Gemeinschaftsprojekte",
    gallery_filter_partnerships: "📜 Partnerschaften & Verträge",

    // Testimonial
    testi_label: "Erfahrungsbericht",
    testi_title: "Was unsere ",
    testi_title_highlight: "Begünstigten sagen",
    testi_quote: "Hallo zusammen. Ich weiß, dass es im Internet viele Betrügereien gibt, wenn es um finanzielle Hilfe geht. Deshalb teile ich meine persönliche Erfahrung. Ich habe vom ARA-Programm profitiert und dank dessen wurde mein Projekt Realität. Förderungen von 4.200 € bis 294.000 € werden angeboten, um Menschen mit ernsthaften Projekten zu begleiten. Dies kann eine echte Chance für Sie sein.",
    testi_author: "Marie T.",
    testi_role: "Begünstigte des ARA-Programms – Französisch-Polynesien",

    // Application Form
    form_label: "Bewerbung",
    form_title: "Reichen Sie Ihr ",
    form_title_highlight: "Dossier ein",
    form_sub: "Füllen Sie das Formular unten aus, um Ihr Projekt unserem Komitee vorzustellen.",
    form_nom: "Nachname *",
    form_prenom: "Vorname *",
    form_cp: "Postleitzahl *",
    form_ville: "Stadt *",
    form_adresse: "Vollständige Adresse *",
    form_pays: "Land *",
    form_pays_placeholder: "🌍 Wählen Sie Ihr Land",
    form_profession: "Beruf *",
    form_email: "E-Mail *",
    form_projet: "Beschreiben Sie Ihr Projekt *",
    form_projet_placeholder: "Stellen Sie Ihr Projekt vor: Ziele, erwartete Wirkung, geschätztes Budget...",
    form_montant: "Gewünschter Betrag",
    form_montant_placeholder: "-- Bereich auswählen --",
    form_submit: "✦ Bewerbung absenden",

    // Success Modal
    modal_success_title: "Antrag erfolgreich gesendet!",
    modal_success_desc: "Ihre Bewerbung wurde registriert. Unser Team wird Sie innerhalb von 24 bis 48 Arbeitsstunden kontaktieren.",
    modal_success_wa_info: "Um die Bearbeitung zu beschleunigen, können Sie uns direkt kontaktieren:",
    modal_success_btn_wa: "Auf WhatsApp bestätigen",
    modal_success_btn_fb: "Unsere Facebook-Seite besuchen",

    // Live Chat Assistant
    chat_title: "ARA Assistent",
    chat_subtitle: "Online • Schnelle Antwort",
    chat_welcome: "Hallo! Willkommen bei ARA – Agir Résous Assurance. Wie kann ich Ihnen heute bezüglich unserer Projektfinanzierungen helfen?",
    chat_input_placeholder: "Stellen Sie Ihre Frage...",
    chat_send: "Senden",
    chat_quick_1: "Wie bewerbe ich mich?",
    chat_quick_2: "Verfügbare Beträge?",
    chat_quick_3: "Bearbeitungszeit?",
    chat_quick_4: "WhatsApp Kontakt",

    // Footer
    footer_desc: "Verein zur Finanzierung und Begleitung ernsthafter Projekte für nachhaltige Wirkung.",
    footer_slogan: "\"Manchmal kann eine einzige Chance Leben verändern\"",
    footer_nav_title: "Navigation",
    footer_contact_title: "Offizieller Kontakt",
    footer_rights: "Alle Rechte vorbehalten.",
    footer_top: "Nach oben"
  },

  en: {
    // Nav
    nav_about: "About Us",
    nav_domains: "Domains",
    nav_process: "Process",
    nav_gallery: "Gallery & Partners",
    nav_apply: "Application",
    nav_contact_wa: "+33 6 48 70 68 66",

    // Hero
    hero_badge: "Official Funding Association",
    hero_title_1: "Act.",
    hero_title_2: "Solve.",
    hero_title_3: "Secure Your Future.",
    hero_desc: "ARA supports serious project creators with tailored funding. Because ",
    hero_desc_highlight: "sometimes a single opportunity can change lives.",
    hero_btn_apply: "✦ Submit My Application",
    hero_btn_how: "How it works →",

    // Ticker
    ticker_1: "✦ Sometimes a single opportunity can change lives",
    ticker_2: "🌍 ARA – Act Solve Assure",
    ticker_3: "💡 Your project deserves to exist",
    ticker_4: "🤝 Solidarity · Transparency · Commitment",
    ticker_5: "🚀 Funding for your dreams",

    // About
    about_label: "Who are we?",
    about_title: "An association dedicated to ",
    about_title_highlight: "your projects",
    about_p1: "ARA – Agir Résous Assurance is a non-profit association supporting individuals with concrete, viable projects. We believe every idea deserves a chance.",
    about_p2: "Our program is designed for entrepreneurs, artisans, community leaders, and founders who lack financial resources but not ambition.",
    about_p3: "Every application is reviewed with care, transparency, and fairness by our panel of experts.",
    about_tag_1: "🤝 Solidarity",
    about_tag_2: "💡 Innovation",
    about_tag_3: "🌍 Social Impact",
    about_tag_4: "✅ Transparency",
    about_badge: "🏆 +500 projects funded",

    // Stats
    stats_label: "Our Impact",
    stats_title: "ARA in numbers",
    stats_sub: "Real results for hundreds of committed families and entrepreneurs.",
    stat_1_label: "🎯 Funded Projects",
    stat_2_label: "🌍 Countries Covered",
    stat_3_label: "⭐ Satisfaction Rate",
    stat_4_label: "⚡ Response Time",

    // Domains
    domains_label: "Our Domains",
    domains_title: "Funded ",
    domains_title_highlight: "Sectors",
    domains_sub: "ARA supports a wide variety of key sectors vital for local and community development.",
    dom_1: "Agriculture & Livestock",
    dom_2: "Commerce & Distribution",
    dom_3: "Construction & Civil Engineering",
    dom_4: "Technology & Digital",
    dom_5: "Education & Training",
    dom_6: "Health & Wellbeing",
    dom_7: "Arts & Culture",
    dom_8: "Environment & Energy",

    // Process
    process_label: "Our Process",
    process_title: "How it ",
    process_title_highlight: "works?",
    process_sub: "Structured, transparent, and fast support in 4 simple steps.",
    step_1_title: "Submit Your Application",
    step_1_desc: "Fill out the online form and describe your project and financial needs.",
    step_2_title: "Application Review",
    step_2_desc: "Our committee reviews your request thoroughly within 24 to 48 business hours.",
    step_3_title: "Validation Interview",
    step_3_desc: "A dedicated advisor reaches out to discuss and finalize your file.",
    step_4_title: "Funding Granted",
    step_4_desc: "Your grant is quickly disbursed so you can bring your project to life!",

    // Gallery & Collaborations
    gallery_label: "Gallery & Collaborations",
    gallery_title: "Association ",
    gallery_title_highlight: "Collaborations & Projects",
    gallery_sub: "Discover our field partnerships with associations, cooperatives, and local organizations.",
    gallery_filter_all: "All Photos",
    gallery_filter_collab: "🤝 Association Collaborations",
    gallery_filter_community: "🏡 Community Projects",
    gallery_filter_partnerships: "📜 Partnerships & Agreements",

    // Testimonial
    testi_label: "Testimonial",
    testi_title: "What our ",
    testi_title_highlight: "beneficiaries say",
    testi_quote: "Hello everyone. I know there are many online scams regarding financial aid. That is why I am sharing my personal experience. I benefited from the ARA program and thanks to it, my project became a reality. Grants ranging from €4,200 to €294,000 are available for serious applicants. This can be a real opportunity for you.",
    testi_author: "Marie T.",
    testi_role: "ARA Program Beneficiary – French Polynesia",

    // Application Form
    form_label: "Application",
    form_title: "Submit your ",
    form_title_highlight: "file",
    form_sub: "Fill out the form below to present your project to our funding committee.",
    form_nom: "Last Name *",
    form_prenom: "First Name *",
    form_cp: "Zip / Postal Code *",
    form_ville: "City *",
    form_adresse: "Full Address *",
    form_pays: "Country *",
    form_pays_placeholder: "🌍 Select your country",
    form_profession: "Profession *",
    form_email: "Email *",
    form_projet: "Describe your project *",
    form_projet_placeholder: "Present your project: goals, expected impact, estimated budget...",
    form_montant: "Requested Amount",
    form_montant_placeholder: "-- Select a range --",
    form_submit: "✦ Submit Application",

    // Success Modal
    modal_success_title: "Application Submitted Successfully!",
    modal_success_desc: "Your application has been registered. Our team will contact you within 24 to 48 business hours.",
    modal_success_wa_info: "To speed up processing, you can contact us directly:",
    modal_success_btn_wa: "Confirm on WhatsApp",
    modal_success_btn_fb: "Visit Our Facebook Page",

    // Live Chat Assistant
    chat_title: "ARA Assistant",
    chat_subtitle: "Online • Quick Response",
    chat_welcome: "Hello! Welcome to ARA – Agir Résous Assurance. How can I help you today regarding our project funding grants?",
    chat_input_placeholder: "Ask your question...",
    chat_send: "Send",
    chat_quick_1: "How to apply?",
    chat_quick_2: "Available amounts?",
    chat_quick_3: "Turnaround time?",
    chat_quick_4: "Chat on WhatsApp",

    // Footer
    footer_desc: "Non-profit association dedicated to funding and supporting serious projects for long-term impact.",
    footer_slogan: "\"Sometimes a single opportunity can change lives\"",
    footer_nav_title: "Navigation",
    footer_contact_title: "Official Contact",
    footer_rights: "All rights reserved.",
    footer_top: "Back to top"
  },

  es: {
    // Nav
    nav_about: "Sobre nosotros",
    nav_domains: "Áreas",
    nav_process: "Proceso",
    nav_gallery: "Galería y Socios",
    nav_apply: "Solicitud",
    nav_contact_wa: "+33 6 48 70 68 66",

    // Hero
    hero_badge: "Asociación oficial de financiación",
    hero_title_1: "Actuar.",
    hero_title_2: "Resolver.",
    hero_title_3: "Asegurar su futuro.",
    hero_desc: "ARA apoya a emprendedores serios con financiación adaptada. Porque ",
    hero_desc_highlight: "a veces una sola oportunidad puede cambiar vidas.",
    hero_btn_apply: "✦ Enviar mi solicitud",
    hero_btn_how: "Cómo funciona →",

    // Ticker
    ticker_1: "✦ A veces una sola oportunidad puede cambiar vidas",
    ticker_2: "🌍 ARA – Actuar Resolver Asegurar",
    ticker_3: "💡 Su proyecto merece existir",
    ticker_4: "🤝 Solidaridad · Transparencia · Compromiso",
    ticker_5: "🚀 Financiación para sus sueños",

    // About
    about_label: "¿Quiénes somos?",
    about_title: "Una asociación al servicio ",
    about_title_highlight: "de sus proyectos",
    about_p1: "ARA – Agir Résous Assurance es una asociación sin ánimo de lucro dedicada a apoyar a personas con proyectos concretos y viables.",
    about_p2: "Nuestro programa está dirigido a emprendedores, artesanos y líderes comunitarios con visión y determinación.",
    about_p3: "Cada solicitud es revisada por nuestro equipo con transparencia, equidad y profesionalidad.",
    about_tag_1: "🤝 Solidaridad",
    about_tag_2: "💡 Innovación",
    about_tag_3: "🌍 Impacto Social",
    about_tag_4: "✅ Transparencia",
    about_badge: "🏆 +500 proyectos financiados",

    // Stats
    stats_label: "Nuestro Impacto",
    stats_title: "ARA en cifras",
    stats_sub: "Resultados reales para cientos de familias y emprendedores.",
    stat_1_label: "🎯 Proyectos Financiados",
    stat_2_label: "🌍 Países Cubiertos",
    stat_3_label: "⭐ Tasa de Satisfacción",
    stat_4_label: "⚡ Tiempo de Respuesta",

    // Domains
    domains_label: "Nuestras Áreas",
    domains_title: "Sectores ",
    domains_title_highlight: "financiados",
    domains_sub: "ARA apoya diversos sectores estratégicos para el desarrollo local.",
    dom_1: "Agricultura y Ganadería",
    dom_2: "Comercio y Distribución",
    dom_3: "Construcción u Obras",
    dom_4: "Tecnología y Digital",
    dom_5: "Educación y Formación",
    dom_6: "Salud y Bienestar",
    dom_7: "Arte y Cultura",
    dom_8: "Medio Ambiente y Energía",

    // Process
    process_label: "Nuestro Proceso",
    process_title: "¿Cómo ",
    process_title_highlight: "funciona?",
    process_sub: "Un acompañamiento estructurado en 4 sencillos pasos.",
    step_1_title: "Enviar solicitud",
    step_1_desc: "Complete el formulario en línea describiendo su proyecto.",
    step_2_title: "Revisión de expediente",
    step_2_desc: "Nuestro comité evalúa su solicitud en 24-48 horas laborables.",
    step_3_title: "Entrevista de validación",
    step_3_desc: "Un asesor le contacta para definir los detalles de la ayuda.",
    step_4_title: "Financiación otorgada",
    step_4_desc: "Su fondo se asigna rápidamente para hacer realidad su idea.",

    // Gallery & Collaborations
    gallery_label: "Galería y Alianzas",
    gallery_title: "Colaboraciones ",
    gallery_title_highlight: "y Proyectos",
    gallery_sub: "Descubra nuestros proyectos sobre el terreno junto a asociaciones locales.",
    gallery_filter_all: "Todas las fotos",
    gallery_filter_collab: "🤝 Colaboraciones",
    gallery_filter_community: "🏡 Proyectos Comunitarios",
    gallery_filter_partnerships: "📜 Firma de Acuerdos",

    // Testimonial
    testi_label: "Testimonio",
    testi_title: "Lo que dicen nuestros ",
    testi_title_highlight: "beneficiarios",
    testi_quote: "Hola a todos. Sé que hay estafas en línea sobre ayudas financieras, por eso comparto mi experiencia real. Me beneficié del programa ARA y mi proyecto se hizo realidad. Se ofrecen fondos adaptados para proyectos serios.",
    testi_author: "Marie T.",
    testi_role: "Beneficiaria del programa ARA",

    // Application Form
    form_label: "Solicitud",
    form_title: "Presente su ",
    form_title_highlight: "expediente",
    form_sub: "Complete el formulario para presentar su proyecto a nuestro comité.",
    form_nom: "Apellido *",
    form_prenom: "Nombre *",
    form_cp: "Código Postal *",
    form_ville: "Ciudad *",
    form_adresse: "Dirección completa *",
    form_pays: "País *",
    form_pays_placeholder: "🌍 Seleccione su país",
    form_profession: "Profesión *",
    form_email: "Correo electrónico *",
    form_projet: "Describa su proyecto *",
    form_projet_placeholder: "Presente su proyecto: objetivos, impacto, presupuesto estimado...",
    form_montant: "Monto deseado",
    form_montant_placeholder: "-- Seleccionar rango --",
    form_submit: "✦ Enviar solicitud",

    // Success Modal
    modal_success_title: "¡Solicitud enviada con éxito!",
    modal_success_desc: "Su expediente ha sido registrado. Nos pondremos en contacto en 24 a 48 horas.",
    modal_success_wa_info: "Para acelerar la atención, puede escribirnos directamente:",
    modal_success_btn_wa: "Confirmar por WhatsApp",
    modal_success_btn_fb: "Visitar nuestra página de Facebook",

    // Live Chat Assistant
    chat_title: "Asistente ARA",
    chat_subtitle: "En línea • Respuesta rápida",
    chat_welcome: "¡Hola! Bienvenido a ARA – Agir Résous Assurance. ¿En qué podemos ayudarle hoy con la financiación de su proyecto?",
    chat_input_placeholder: "Escriba su consulta...",
    chat_send: "Enviar",
    chat_quick_1: "¿Cómo solicitar?",
    chat_quick_2: "¿Montos disponibles?",
    chat_quick_3: "¿Tiempos de respuesta?",
    chat_quick_4: "Contactar por WhatsApp",

    // Footer
    footer_desc: "Asociación sin ánimo de lucro dedicada a la financiación de proyectos serios.",
    footer_slogan: "\"A veces una sola oportunidad puede cambiar vidas\"",
    footer_nav_title: "Navegación",
    footer_contact_title: "Contacto Oficial",
    footer_rights: "Todos los derechos reservados.",
    footer_top: "Volver arriba"
  },

  pt: {
    // Nav
    nav_about: "Sobre nós",
    nav_domains: "Áreas",
    nav_process: "Processo",
    nav_gallery: "Galeria & Parcerias",
    nav_apply: "Candidatura",
    nav_contact_wa: "+33 6 48 70 68 66",

    // Hero
    hero_badge: "Associação oficial de financiamento",
    hero_title_1: "Agir.",
    hero_title_2: "Resolver.",
    hero_title_3: "Garantir o seu futuro.",
    hero_desc: "A ARA apoia empreendedores com projetos sérios através de financiamentos adaptados. Porque ",
    hero_desc_highlight: "às vezes uma única oportunidade pode mudar vidas.",
    hero_btn_apply: "✦ Enviar candidatura",
    hero_btn_how: "Como funciona →",

    // Ticker
    ticker_1: "✦ Às vezes uma única oportunidade pode mudar vidas",
    ticker_2: "🌍 ARA – Agir Resolver Garantir",
    ticker_3: "💡 O seu projeto merece existir",
    ticker_4: "🤝 Solidariedade · Transparência · Compromisso",
    ticker_5: "🚀 Financiamento para os seus sonhos",

    // About
    about_label: "Quem somos?",
    about_title: "Uma associação ao serviço ",
    about_title_highlight: "dos seus projetos",
    about_p1: "A ARA – Agir Résous Assurance é uma associação sem fins lucrativos dedicada a apoiar projetos concretos.",
    about_p2: "O nosso programa apoia empreendedores, artesãos e líderes comunitários com visão.",
    about_p3: "Cada candidatura é analisada com transparência e rigor pela nossa comissão.",
    about_tag_1: "🤝 Solidariedade",
    about_tag_2: "💡 Inovação",
    about_tag_3: "🌍 Impacto Social",
    about_tag_4: "✅ Transparência",
    about_badge: "🏆 +500 projetos financiados",

    // Stats
    stats_label: "Nosso Impacto",
    stats_title: "ARA em números",
    stats_sub: "Resultados concretos para centenas de famílias e empreendedores.",
    stat_1_label: "🎯 Projetos Financiados",
    stat_2_label: "🌍 Países Cobertos",
    stat_3_label: "⭐ Taxa de Satisfação",
    stat_4_label: "⚡ Tempo de Resposta",

    // Domains
    domains_label: "Nossas Áreas",
    domains_title: "Sectores ",
    domains_title_highlight: "financiados",
    domains_sub: "A ARA apoia diversos sectores essenciais para o desenvolvimento local.",
    dom_1: "Agricultura e Pecuária",
    dom_2: "Comércio e Distribuição",
    dom_3: "Construção e Obras",
    dom_4: "Tecnologia e Digital",
    dom_5: "Educação e Formação",
    dom_6: "Saúde e Bem-estar",
    dom_7: "Arte e Cultura",
    dom_8: "Ambiente e Energia",

    // Process
    process_label: "Nosso Processo",
    process_title: "Como ",
    process_title_highlight: "funciona?",
    process_sub: "Um acompanhamento transparente em 4 passos simples.",
    step_1_title: "Enviar candidatura",
    step_1_desc: "Preencha o formulário online e descreva o seu projeto.",
    step_2_title: "Análise do processo",
    step_2_desc: "A comissão analisa o seu pedido em 24 a 48 horas úteis.",
    step_3_title: "Entrevista de validação",
    step_3_desc: "Um conselheiro entra em contacto para definir os detalhes.",
    step_4_title: "Financiamento concedido",
    step_4_desc: "O seu financiamento é libertado rapidamente para concretizar o seu sonho.",

    // Gallery & Collaborations
    gallery_label: "Galeria & Parcerias",
    gallery_title: "Colaborações ",
    gallery_title_highlight: "e Projetos",
    gallery_sub: "Conheça as nossas parcerias no terreno com associações e cooperativas.",
    gallery_filter_all: "Todas as fotos",
    gallery_filter_collab: "🤝 Colaborações",
    gallery_filter_community: "🏡 Projetos Comunitários",
    gallery_filter_partnerships: "📜 Acordos & Parcerias",

    // Testimonial
    testi_label: "Testemunho",
    testi_title: "O que dizem os nossos ",
    testi_title_highlight: "beneficiários",
    testi_quote: "Olá a todos. Sei que há muitas burlas online, por isso partilho a minha experiência real. Beneficiei do programa ARA e o meu projeto tornou-se realidade.",
    testi_author: "Marie T.",
    testi_role: "Beneficiária do programa ARA",

    // Application Form
    form_label: "Candidatura",
    form_title: "Submeta o seu ",
    form_title_highlight: "processo",
    form_sub: "Preencha o formulário abaixo para apresentar o seu projeto.",
    form_nom: "Apelido *",
    form_prenom: "Nome *",
    form_cp: "Código Postal *",
    form_ville: "Cidade *",
    form_adresse: "Endereço completo *",
    form_pays: "País *",
    form_pays_placeholder: "🌍 Selecione o seu país",
    form_profession: "Profissão *",
    form_email: "E-mail *",
    form_projet: "Descreva o seu projeto *",
    form_projet_placeholder: "Apresente o seu projeto: objetivos, impacto, orçamento...",
    form_montant: "Montante pretendido",
    form_montant_placeholder: "-- Selecionar intervalo --",
    form_submit: "✦ Enviar candidatura",

    // Success Modal
    modal_success_title: "Candidatura enviada com sucesso!",
    modal_success_desc: "O seu processo foi registado. A nossa equipa entrará em contacto em 24 a 48 horas úteis.",
    modal_success_wa_info: "Para acelerar o atendimento, pode falar connosco diretamente:",
    modal_success_btn_wa: "Confirmar no WhatsApp",
    modal_success_btn_fb: "Visitar página do Facebook",

    // Live Chat Assistant
    chat_title: "Assistente ARA",
    chat_subtitle: "Online • Resposta rápida",
    chat_welcome: "Olá! Bem-vindo à ARA – Agir Résous Assurance. Como podemos ajudá-lo hoje relativamente ao financiamento do seu projeto?",
    chat_input_placeholder: "Escreva a sua questão...",
    chat_send: "Enviar",
    chat_quick_1: "Como candidatar?",
    chat_quick_2: "Montantes disponíveis?",
    chat_quick_3: "Prazos de resposta?",
    chat_quick_4: "Falar no WhatsApp",

    // Footer
    footer_desc: "Associação sem fins lucrativos dedicada ao financiamento de projetos sérios.",
    footer_slogan: "\"Às vezes uma única oportunidade pode mudar vidas\"",
    footer_nav_title: "Navegação",
    footer_contact_title: "Contacto Oficial",
    footer_rights: "Todos os direitos reservados.",
    footer_top: "Voltar ao topo"
  }
};
