export type Locale = 'en-us' | 'de-de' | 'fr-fr' | 'es-es' | 'it-it';

export interface Translations {
  nav: {
    home: string;
    destinations: string;
    beaches: string;
    itineraries: string;
    getting_here: string;
    when_to_visit: string;
  };
  hero: {
    title: string;
    subtitle: string;
    cta: string;
    cta_secondary: string;
  };
  sections: {
    featured_towns: string;
    why_visit: string;
    top_beaches: string;
    plan_your_trip: string;
    explore_more: string;
    read_more: string;
    back_to_home: string;
  };
  footer: {
    about_title: string;
    about_text: string;
    quick_links: string;
    contact_title: string;
    contact_email: string;
    copyright: string;
    tagline: string;
  };
  meta: {
    home_title: string;
    home_description: string;
    destinations_title: string;
    destinations_description: string;
    beaches_title: string;
    beaches_description: string;
    getting_here_title: string;
    getting_here_description: string;
    itineraries_title: string;
    itineraries_description: string;
    planning_title: string;
    planning_description: string;
    when_to_visit_title: string;
    when_to_visit_description: string;
  };
  lang_switcher: string;
  languages: Record<Locale, string>;
}

export const translations: Record<Locale, Translations> = {
  'en-us': {
    nav: {
      home: 'Home',
      destinations: 'Destinations',
      beaches: 'Beaches',
      itineraries: 'Itineraries',
      getting_here: 'Getting Here',
      when_to_visit: 'When to Visit',
    },
    hero: {
      title: 'Discover the Amalfi Coast',
      subtitle: 'Where cliffs meet the Mediterranean - explore Italy\'s most breathtaking coastline, from the rainbow-colored villages of Positano to the cathedral city of Amalfi.',
      cta: 'Explore Destinations',
      cta_secondary: 'Plan Your Trip',
    },
    sections: {
      featured_towns: 'Iconic Towns & Villages',
      why_visit: 'Why Visit the Amalfi Coast',
      top_beaches: 'Top Beaches',
      plan_your_trip: 'Plan Your Trip',
      explore_more: 'Explore More',
      read_more: 'Read More',
      back_to_home: 'Back to Home',
    },
    footer: {
      about_title: 'About This Guide',
      about_text: 'Amalfi Coast Travel helps travelers from around the world plan their trip to the Amalfi Coast through guides, travel tips, and much more. The entire project is lovingly curated by Alessia, directly from Massa Lubrense.',
      quick_links: 'Quick Links',
      contact_title: 'Get in Touch',
      contact_email: 'hello@amalficoast-travel.com',
      copyright: '© 2026 Amalfi & Sorrento Coast. All rights reserved.',
      tagline: 'Amalfi & Sorrento Coast - Campania, Southern Italy',
    },
    meta: {
      home_title: 'Amalfi Coast Travel Guide - Positano, Amalfi & Beyond',
      home_description: 'Complete travel guide to the Amalfi Coast, Italy. Discover Positano, Amalfi, Ravello and hidden gems. Best beaches, itineraries, how to get there, and when to visit.',
      destinations_title: 'Amalfi Coast Towns: Which Village to Choose as Your Base',
      destinations_description: 'Positano, Amalfi, Ravello, Praiano, Cetara, Vietri: what each town is good for, how well connected it is and which one to pick as your base.',
      beaches_title: 'Amalfi Coast Beaches: 15 Best Coves, Clubs and Hidden Bays',
      beaches_description: 'The 15 best beaches of the Amalfi Coast, Sorrentine Peninsula and islands, grouped by area: pebble coves, beach clubs and bays reachable only by sea.',
      getting_here_title: 'How to Go to Amalfi - Get to the Amalfi Coast Transport Guide',
      getting_here_description: 'How to go to Amalfi - Everything you need to know about getting to the Amalfi Coast: from Naples, from Rome, by ferry, by car, and by bus. Practical travel tips.',
      itineraries_title: 'Amalfi Coast Itineraries - 1 Day, 3 Days, 1 Week',
      itineraries_description: 'The best Amalfi Coast itineraries for every trip length. One day, three days, or a full week - make the most of your visit to Italy\'s Costiera Amalfitana.',
      planning_title: 'Planning - Practical Travel Guides for the Amalfi Coast',
      planning_description: 'Practical guides to plan your trip: transport, buses, ferries, parking, best seasons and local tips. Everything you need to explore the Amalfi Coast.',
      when_to_visit_title: 'Best Time to Visit the Amalfi Coast - Month by Month',
      when_to_visit_description: 'When is the best time to visit the Amalfi Coast? Month-by-month weather guide, crowd levels, prices, and seasonal highlights.',
    },
    lang_switcher: 'Language',
    languages: {
      'en-us': '🇺🇸 English (US)',
      'de-de': '🇩🇪 Deutsch',
      'fr-fr': '🇫🇷 Français',
      'es-es': '🇪🇸 Español',
      'it-it': '🇮🇹 Italiano',
    },
  },


  'de-de': {
    nav: {
      home: 'Startseite',
      destinations: 'Reiseziele',
      beaches: 'Strände',
      itineraries: 'Reiserouten',
      getting_here: 'Anreise',
      when_to_visit: 'Reisezeit',
    },
    hero: {
      title: 'Entdecken Sie die Amalfiküste',
      subtitle: 'Wo dramatische Klippen auf das Mittelmeer treffen - erkunden Sie Italiens atemberaubendste Küste, von den bunten Dörfern Positanos bis zur Kathedralenstadt Amalfi.',
      cta: 'Reiseziele entdecken',
      cta_secondary: 'Reise planen',
    },
    sections: {
      featured_towns: 'Berühmte Städte & Dörfer',
      why_visit: 'Warum die Amalfiküste besuchen?',
      top_beaches: 'Die schönsten Strände',
      plan_your_trip: 'Reise planen',
      explore_more: 'Mehr entdecken',
      read_more: 'Mehr lesen',
      back_to_home: 'Zurück zur Startseite',
    },
    footer: {
      about_title: 'Über diesen Reiseführer',
      about_text: 'Amalfi Coast Travel hilft Reisenden aus aller Welt, ihre Reise an die Amalfiküste zu planen – mit Reiseführern, Reisetipps und vielem mehr. Das gesamte Projekt wird mit ❤ von Alessia direkt aus Massa Lubrense betreut.',
      quick_links: 'Schnelllinks',
      contact_title: 'Kontakt',
      contact_email: 'hello@amalficoast-travel.com',
      copyright: '© 2026 Amalfi & Sorrento Coast. Alle Rechte vorbehalten.',
      tagline: 'Amalfi & Sorrento Coast - Campania, Southern Italy',
    },
    meta: {
      home_title: 'Amalfiküste Reiseführer - Positano, Amalfi & mehr',
      home_description: 'Kompletter Reiseführer für die Amalfiküste in Italien. Entdecken Sie Positano, Amalfi, Ravello und versteckte Perlen. Beste Strände, Reiserouten, Anreise und Reisezeit.',
      destinations_title: 'Reiseziele an der Amalfiküste - Städte & Dörfer',
      destinations_description: 'Erkunden Sie jede Stadt an der Amalfiküste: Positano, Amalfi, Ravello, Praiano, Cetara, Vietri sul Mare.',
      beaches_title: 'Strände Amalfiküste: Die 15 schönsten Buchten und Strände',
      beaches_description: 'Die 15 schönsten Strände der Amalfiküste, der Halbinsel von Sorrent und der Inseln: Kiesbuchten, Strandbäder und Buchten, die nur per Boot erreichbar sind.',
      getting_here_title: 'Anreise zur Amalfiküste - Reiseinformationen',
      getting_here_description: 'Alles Wichtige zur Anreise an die Amalfiküste: ab Neapel, ab Rom, per Fähre, mit dem Auto und per Bus.',
      itineraries_title: 'Amalfiküste Reiserouten - 1 Tag, 3 Tage, 1 Woche',
      itineraries_description: 'Die besten Reiserouten für die Amalfiküste. Ein Tag, drei Tage oder eine ganze Woche - das Beste aus Ihrem Besuch herausholen.',
      planning_title: 'Planung - Praktische Reiseführer für die Amalfiküste',
      planning_description: 'Praktische Reiseführer: Anreise, öffentliche Verkehrsmittel, Fähren, Parkplätze, beste Jahreszeiten und Insider-Tipps für die Amalfiküste.',
      when_to_visit_title: 'Beste Reisezeit für die Amalfiküste - Monat für Monat',
      when_to_visit_description: 'Wann ist die beste Reisezeit für die Amalfiküste? Monatsweiser Wetterführer, Besucherzahlen, Preise und saisonale Highlights.',
    },
    lang_switcher: 'Sprache',
    languages: {
      'en-us': '🇺🇸 English (US)',
      'de-de': '🇩🇪 Deutsch',
      'fr-fr': '🇫🇷 Français',
      'es-es': '🇪🇸 Español',
      'it-it': '🇮🇹 Italiano',
    },
  },

  'fr-fr': {
    nav: {
      home: 'Accueil',
      destinations: 'Destinations',
      beaches: 'Plages',
      itineraries: 'Itinéraires',
      getting_here: 'Comment venir',
      when_to_visit: 'Quand visiter',
    },
    hero: {
      title: 'Découvrez la Côte Amalfitaine',
      subtitle: 'Là où les falaises vertigineuses plongent dans la Méditerranée - explorez le plus beau littoral d\'Italie, des villages colorés de Positano à la majestueuse cité cathédrale d\'Amalfi.',
      cta: 'Explorer les destinations',
      cta_secondary: 'Planifier votre voyage',
    },
    sections: {
      featured_towns: 'Villes et villages emblématiques',
      why_visit: 'Pourquoi visiter la Côte Amalfitaine ?',
      top_beaches: 'Les plus belles plages',
      plan_your_trip: 'Planifier votre voyage',
      explore_more: 'Explorer davantage',
      read_more: 'En savoir plus',
      back_to_home: 'Retour à l\'accueil',
    },
    footer: {
      about_title: 'À propos de ce guide',
      about_text: 'Amalfi Coast Travel aide les voyageurs du monde entier à planifier leur séjour sur la Côte Amalfitaine grâce à des guides, des conseils de voyage et bien plus encore. L\'ensemble du projet est géré avec ❤ par Alessia, directement depuis Massa Lubrense.',
      quick_links: 'Liens rapides',
      contact_title: 'Nous contacter',
      contact_email: 'hello@amalficoast-travel.com',
      copyright: '© 2026 Amalfi & Sorrento Coast. Tous droits réservés.',
      tagline: 'Amalfi & Sorrento Coast - Campania, Southern Italy',
    },
    meta: {
      home_title: 'Guide de voyage Côte Amalfitaine - Positano, Amalfi et plus',
      home_description: 'Guide complet de la Côte Amalfitaine en Italie. Découvrez Positano, Amalfi, Ravello et des joyaux cachés. Meilleures plages, itinéraires, comment s\'y rendre et quand y aller.',
      destinations_title: 'Destinations Côte Amalfitaine - Villes et villages',
      destinations_description: 'Explorez chaque ville de la Côte Amalfitaine : Positano, Amalfi, Ravello, Praiano, Cetara, Vietri sul Mare.',
      beaches_title: 'Plages Côte Amalfitaine : les 15 Plus Belles par Zone',
      beaches_description: 'Les 15 plus belles plages de la Côte Amalfitaine, de la péninsule sorrentine et des îles : criques de galets, clubs de plage et baies accessibles par la mer.',
      getting_here_title: 'Comment se rendre sur la Côte Amalfitaine',
      getting_here_description: 'Tout sur comment rejoindre la Côte Amalfitaine : depuis Naples, depuis Rome, en ferry, en voiture et en bus.',
      itineraries_title: 'Itinéraires Côte Amalfitaine - 1 jour, 3 jours, 1 semaine',
      itineraries_description: 'Les meilleurs itinéraires pour la Côte Amalfitaine selon la durée de votre séjour. Un jour, trois jours ou une semaine entière.',
      planning_title: 'Planification - Guides pratiques pour la Côte Amalfitaine',
      planning_description: 'Guides pratiques : comment vous y rendre, transports locaux, ferries, parking, meilleures saisons et conseils d\'experts.',
      when_to_visit_title: 'Meilleure période pour visiter la Côte Amalfitaine',
      when_to_visit_description: 'Quelle est la meilleure période pour visiter la Côte Amalfitaine ? Guide météo mois par mois, affluence, prix et événements saisonniers.',
    },
    lang_switcher: 'Langue',
    languages: {
      'en-us': '🇺🇸 English (US)',
      'de-de': '🇩🇪 Deutsch',
      'fr-fr': '🇫🇷 Français',
      'es-es': '🇪🇸 Español',
      'it-it': '🇮🇹 Italiano',
    },
  },

  'es-es': {
    nav: {
      home: 'Inicio',
      destinations: 'Destinos',
      beaches: 'Playas',
      itineraries: 'Itinerarios',
      getting_here: 'Cómo llegar',
      when_to_visit: 'Cuándo visitar',
    },
    hero: {
      title: 'Descubre la Costa Amalfitana',
      subtitle: 'Donde los acantilados dramáticos se encuentran con el Mediterráneo - explora el litoral más impresionante de Italia, desde los coloridos pueblos de Positano hasta la ciudad catedralicia de Amalfi.',
      cta: 'Explorar destinos',
      cta_secondary: 'Planifica tu viaje',
    },
    sections: {
      featured_towns: 'Pueblos y ciudades icónicas',
      why_visit: '¿Por qué visitar la Costa Amalfitana?',
      top_beaches: 'Las mejores playas',
      plan_your_trip: 'Planifica tu viaje',
      explore_more: 'Explorar más',
      read_more: 'Leer más',
      back_to_home: 'Volver al inicio',
    },
    footer: {
      about_title: 'Sobre esta guía',
      about_text: 'Amalfi Coast Travel ayuda a viajeros de todo el mundo a planificar su viaje a la Costa Amalfitana a través de guías, consejos de viaje y mucho más. Todo el proyecto está cuidado con ❤ por Alessia, directamente desde Massa Lubrense.',
      quick_links: 'Enlaces rápidos',
      contact_title: 'Contacto',
      contact_email: 'hello@amalficoast-travel.com',
      copyright: '© 2026 Amalfi & Sorrento Coast. Todos los derechos reservados.',
      tagline: 'Amalfi & Sorrento Coast - Campania, Southern Italy',
    },
    meta: {
      home_title: 'Guía de la Costa Amalfitana - Positano, Amalfi y más',
      home_description: 'Guía completa de la Costa Amalfitana en Italia. Descubre Positano, Amalfi, Ravello y joyas escondidas. Las mejores playas, itinerarios, cómo llegar y cuándo ir.',
      destinations_title: 'Destinos de la Costa Amalfitana - Pueblos y ciudades',
      destinations_description: 'Explora cada pueblo de la Costa Amalfitana: Positano, Amalfi, Ravello, Praiano, Cetara, Vietri sul Mare.',
      beaches_title: 'Playas Costa Amalfitana: las 15 Mejores por Zona',
      beaches_description: 'Las 15 mejores playas de la Costa Amalfitana, la península sorrentina y las islas: calas de guijarros, clubes de playa y bahías accesibles solo por mar.',
      getting_here_title: 'Cómo llegar a la Costa Amalfitana - Guía de transporte',
      getting_here_description: 'Todo lo que necesitas saber para llegar a la Costa Amalfitana: desde Nápoles, desde Roma, en ferry, en coche y en autobús.',
      itineraries_title: 'Itinerarios Costa Amalfitana - 1 día, 3 días, 1 semana',
      itineraries_description: 'Los mejores itinerarios para la Costa Amalfitana según la duración de tu viaje. Un día, tres días o una semana completa.',
      planning_title: 'Planificación - Guías prácticas para la Costa Amalfitana',
      planning_description: 'Guías prácticas: cómo llegar, transporte local, ferries, estacionamiento, mejores épocas y consejos de expertos.',
      when_to_visit_title: 'Mejor época para visitar la Costa Amalfitana',
      when_to_visit_description: '¿Cuándo es mejor visitar la Costa Amalfitana? Guía meteorológica mes a mes, nivel de turistas, precios y eventos de temporada.',
    },
    lang_switcher: 'Idioma',
    languages: {
      'en-us': '🇺🇸 English (US)',
      'de-de': '🇩🇪 Deutsch',
      'fr-fr': '🇫🇷 Français',
      'es-es': '🇪🇸 Español',
      'it-it': '🇮🇹 Italiano',
    },
  },

  'it-it': {
    nav: {
      home: 'Home',
      destinations: 'Destinazioni',
      beaches: 'Spiagge',
      itineraries: 'Itinerari',
      getting_here: 'Come arrivare',
      when_to_visit: 'Quando visitare',
    },
    hero: {
      title: 'Scopri la Costiera Amalfitana',
      subtitle: 'Dove le scogliere incontrano il Mediterraneo - esplora la costa più bella d\'Italia, dai colorati borghi di Positano alla maestosa città cattedrale di Amalfi.',
      cta: 'Scopri le destinazioni',
      cta_secondary: 'Pianifica il viaggio',
    },
    sections: {
      featured_towns: 'Borghi e città iconiche',
      why_visit: 'Perché visitare la Costiera Amalfitana',
      top_beaches: 'Le migliori spiagge',
      plan_your_trip: 'Pianifica il tuo viaggio',
      explore_more: 'Esplora ancora',
      read_more: 'Leggi di più',
      back_to_home: 'Torna alla home',
    },
    footer: {
      about_title: 'Sulla guida',
      about_text: 'Amalfi Coast Travel aiuta i viaggiatori di tutto il mondo a pianificare il loro viaggio in Costiera Amalfitana attraverso guide, consigli di viaggio e molto altro. L\'intero progetto è curato con ❤ da Alessia, direttamente da Massa Lubrense.',
      quick_links: 'Link rapidi',
      contact_title: 'Contattaci',
      contact_email: 'hello@amalficoast-travel.com',
      copyright: '© 2026 Amalfi & Sorrento Coast. Tutti i diritti riservati.',
      tagline: 'Amalfi & Sorrento Coast - Campania, Southern Italy',
    },
    meta: {
      home_title: 'Guida alla Costiera Amalfitana - Positano, Amalfi e dintorni',
      home_description: 'Guida completa alla Costiera Amalfitana. Scopri Positano, Amalfi, Ravello e le gemme nascoste. Le migliori spiagge, itinerari, come arrivare e quando visitare.',
      destinations_title: 'Destinazioni Costiera Amalfitana - Borghi e città',
      destinations_description: 'Esplora ogni borgo della Costiera Amalfitana: Positano, Amalfi, Ravello, Praiano, Cetara, Vietri sul Mare.',
      beaches_title: 'Spiagge Costiera Amalfitana: le 15 Più Belle per Zona',
      beaches_description: 'Le 15 spiagge più belle della Costiera Amalfitana, della penisola sorrentina e delle isole, divise per zona: cale di ciottoli, stabilimenti e baie solo via mare.',
      getting_here_title: 'Come arrivare alla Costiera Amalfitana - Guida ai trasporti',
      getting_here_description: 'Tutto ciò che devi sapere per raggiungere la Costiera Amalfitana: da Napoli, da Roma, in traghetto, in auto e in autobus.',
      itineraries_title: 'Itinerari Costiera Amalfitana - 1 giorno, 3 giorni, 1 settimana',
      itineraries_description: 'I migliori itinerari per la Costiera Amalfitana a seconda della durata del soggiorno. Un giorno, tre giorni o una settimana intera.',
      planning_title: 'Pianificazione - Guide pratiche per la Costiera Amalfitana',
      planning_description: 'Guide pratiche: come arrivare, trasporti locali, traghetti, parcheggi, migliori stagioni e consigli esperti.',
      when_to_visit_title: 'Quando visitare la Costiera Amalfitana - Guida mese per mese',
      when_to_visit_description: 'Qual è il momento migliore per visitare la Costiera Amalfitana? Guida meteo mese per mese, affluenza turistica, prezzi e eventi stagionali.',
    },
    lang_switcher: 'Lingua',
    languages: {
      'en-us': '🇺🇸 English (US)',
      'de-de': '🇩🇪 Deutsch',
      'fr-fr': '🇫🇷 Français',
      'es-es': '🇪🇸 Español',
      'it-it': '🇮🇹 Italiano',
    },
  },
};

export function getDefaultLocale(): Locale {
  return 'en-us';
}

export function getTranslations(locale: Locale): Translations {
  return translations[locale] ?? translations['en-us'];
}

export type SlugMap = Record<Locale, string>;

export const slugMap: Record<string, SlugMap> = {
  destinations: {
    'en-us': 'destinations',
    'de-de': 'reiseziele',
    'fr-fr': 'destinations',
    'es-es': 'destinos',
    'it-it': 'destinazioni',
  },
  beaches: {
    'en-us': 'beaches',
    'de-de': 'strande',
    'fr-fr': 'plages',
    'es-es': 'playas',
    'it-it': 'spiagge',
  },
  'getting-here': {
    'en-us': 'guide/getting-here',
    'de-de': 'ratgeber/anreise',
    'fr-fr': 'guide/comment-venir',
    'es-es': 'guia/como-llegar',
    'it-it': 'guida/come-arrivare',
  },
  itineraries: {
    'en-us': 'itineraries',
    'de-de': 'reiserouten',
    'fr-fr': 'itineraires',
    'es-es': 'itinerarios',
    'it-it': 'itinerari',
  },
  'when-to-visit': {
    'en-us': 'guide/when-to-visit',
    'de-de': 'ratgeber/reisezeit',
    'fr-fr': 'guide/quand-visiter',
    'es-es': 'guia/cuando-visitar',
    'it-it': 'guida/quando-visitare',
  },
  planning: {
    'en-us': 'planning',
    'de-de': 'planung',
    'fr-fr': 'planification',
    'es-es': 'planificacion',
    'it-it': 'pianificazione',
  },
  planner: {
    'en-us': 'itinerary-planner',
    'de-de': 'reiserouten-planer',
    'fr-fr': 'planificateur-itineraire',
    'es-es': 'planificador-itinerario',
    'it-it': 'configuratore-itinerario',
  },
  // Destination town pages (Amalfi Coast)
  amalfi: {
    'en-us': 'amalfi-coast/amalfi',
    'de-de': 'amalfikueste/amalfi',
    'fr-fr': 'cote-amalfitaine/amalfi',
    'es-es': 'costa-amalfitana/amalfi',
    'it-it': 'costiera-amalfitana/amalfi',
  },
  positano: {
    'en-us': 'amalfi-coast/positano',
    'de-de': 'amalfikueste/positano',
    'fr-fr': 'cote-amalfitaine/positano',
    'es-es': 'costa-amalfitana/positano',
    'it-it': 'costiera-amalfitana/positano',
  },
  ravello: {
    'en-us': 'amalfi-coast/ravello',
    'de-de': 'amalfikueste/ravello',
    'fr-fr': 'cote-amalfitaine/ravello',
    'es-es': 'costa-amalfitana/ravello',
    'it-it': 'costiera-amalfitana/ravello',
  },
  praiano: {
    'en-us': 'amalfi-coast/praiano',
    'de-de': 'amalfikueste/praiano',
    'fr-fr': 'cote-amalfitaine/praiano',
    'es-es': 'costa-amalfitana/praiano',
    'it-it': 'costiera-amalfitana/praiano',
  },
  maiori: {
    'en-us': 'amalfi-coast/maiori',
    'de-de': 'amalfikueste/maiori',
    'fr-fr': 'cote-amalfitaine/maiori',
    'es-es': 'costa-amalfitana/maiori',
    'it-it': 'costiera-amalfitana/maiori',
  },
  minori: {
    'en-us': 'amalfi-coast/minori',
    'de-de': 'amalfikueste/minori',
    'fr-fr': 'cote-amalfitaine/minori',
    'es-es': 'costa-amalfitana/minori',
    'it-it': 'costiera-amalfitana/minori',
  },
  'vietri-sul-mare': {
    'en-us': 'amalfi-coast/vietri-sul-mare',
    'de-de': 'amalfikueste/vietri-sul-mare',
    'fr-fr': 'cote-amalfitaine/vietri-sul-mare',
    'es-es': 'costa-amalfitana/vietri-sul-mare',
    'it-it': 'costiera-amalfitana/vietri-sul-mare',
  },
  // Island pages
  capri: {
    'en-us': 'islands/capri',
    'de-de': 'inseln/capri',
    'fr-fr': 'iles/capri',
    'es-es': 'islas/capri',
    'it-it': 'isole/capri',
  },
  ischia: {
    'en-us': 'islands/ischia',
    'de-de': 'inseln/ischia',
    'fr-fr': 'iles/ischia',
    'es-es': 'islas/ischia',
    'it-it': 'isole/ischia',
  },
  anacapri: {
    'en-us': 'islands/anacapri',
    'de-de': 'inseln/anacapri',
    'fr-fr': 'iles/anacapri',
    'es-es': 'islas/anacapri',
    'it-it': 'isole/anacapri',
  },
  procida: {
    'en-us': 'islands/procida',
    'de-de': 'inseln/procida',
    'fr-fr': 'iles/procida',
    'es-es': 'islas/procida',
    'it-it': 'isole/procida',
  },
  forio: {
    'en-us': 'islands/forio',
    'de-de': 'inseln/forio',
    'fr-fr': 'iles/forio',
    'es-es': 'islas/forio',
    'it-it': 'isole/forio',
  },
  // Peninsula town pages
  sorrento: {
    'en-us': 'sorrento-peninsula/sorrento',
    'de-de': 'sorrentinische-halbinsel/sorrent',
    'fr-fr': 'peninsule-sorrentine/sorrente',
    'es-es': 'peninsula-sorrentina/sorrento',
    'it-it': 'penisola-sorrentina/sorrento',
  },
  'vico-equense': {
    'en-us': 'sorrento-peninsula/vico-equense',
    'de-de': 'sorrentinische-halbinsel/vico-equense',
    'fr-fr': 'peninsule-sorrentine/vico-equense',
    'es-es': 'peninsula-sorrentina/vico-equense',
    'it-it': 'penisola-sorrentina/vico-equense',
  },
  'massa-lubrense': {
    'en-us': 'sorrento-peninsula/massa-lubrense',
    'de-de': 'sorrentinische-halbinsel/massa-lubrense',
    'fr-fr': 'peninsule-sorrentine/massa-lubrense',
    'es-es': 'peninsula-sorrentina/massa-lubrense',
    'it-it': 'penisola-sorrentina/massa-lubrense',
  },
  'sant-agnello': {
    'en-us': 'sorrento-peninsula/sant-agnello',
    'de-de': 'sorrentinische-halbinsel/sant-agnello',
    'fr-fr': 'peninsule-sorrentine/sant-agnello',
    'es-es': 'peninsula-sorrentina/sant-agnello',
    'it-it': 'penisola-sorrentina/sant-agnello',
  },
  meta: {
    'en-us': 'sorrento-peninsula/meta',
    'de-de': 'sorrentinische-halbinsel/meta',
    'fr-fr': 'peninsule-sorrentine/meta',
    'es-es': 'peninsula-sorrentina/meta',
    'it-it': 'penisola-sorrentina/meta',
  },
  salerno: {
    'en-us': 'amalfi-coast/salerno',
    'de-de': 'amalfikueste/salerno',
    'fr-fr': 'cote-amalfitaine/salerne',
    'es-es': 'costa-amalfitana/salerno',
    'it-it': 'costiera-amalfitana/salerno',
  },
  agerola: {
    'en-us': 'amalfi-coast/agerola',
    'de-de': 'amalfikueste/agerola',
    'fr-fr': 'cote-amalfitaine/agerola',
    'es-es': 'costa-amalfitana/agerola',
    'it-it': 'costiera-amalfitana/agerola',
  },
  tramonti: {
    'en-us': 'amalfi-coast/tramonti',
    'de-de': 'amalfikueste/tramonti',
    'fr-fr': 'cote-amalfitaine/tramonti',
    'es-es': 'costa-amalfitana/tramonti',
    'it-it': 'costiera-amalfitana/tramonti',
  },
  furore: {
    'en-us': 'amalfi-coast/furore',
    'de-de': 'amalfikueste/furore',
    'fr-fr': 'cote-amalfitaine/furore',
    'es-es': 'costa-amalfitana/furore',
    'it-it': 'costiera-amalfitana/furore',
  },
  erchie: {
    'en-us': 'amalfi-coast/erchie',
    'de-de': 'amalfikueste/erchie',
    'fr-fr': 'cote-amalfitaine/erchie',
    'es-es': 'costa-amalfitana/erchie',
    'it-it': 'costiera-amalfitana/erchie',
  },
  'conca-dei-marini': {
    'en-us': 'amalfi-coast/conca-dei-marini',
    'de-de': 'amalfikueste/conca-dei-marini',
    'fr-fr': 'cote-amalfitaine/conca-dei-marini',
    'es-es': 'costa-amalfitana/conca-dei-marini',
    'it-it': 'costiera-amalfitana/conca-dei-marini',
  },
  cetara: {
    'en-us': 'amalfi-coast/cetara',
    'de-de': 'amalfikueste/cetara',
    'fr-fr': 'cote-amalfitaine/cetara',
    'es-es': 'costa-amalfitana/cetara',
    'it-it': 'costiera-amalfitana/cetara',
  },
  // Region hub pages
  'amalfi-coast': {
    'en-us': 'amalfi-coast',
    'de-de': 'amalfikueste',
    'fr-fr': 'cote-amalfitaine',
    'es-es': 'costa-amalfitana',
    'it-it': 'costiera-amalfitana',
  },
  islands: {
    'en-us': 'islands',
    'de-de': 'inseln',
    'fr-fr': 'iles',
    'es-es': 'islas',
    'it-it': 'isole',
  },
  'sorrento-peninsula': {
    'en-us': 'sorrento-peninsula',
    'de-de': 'sorrentinische-halbinsel',
    'fr-fr': 'peninsule-sorrentine',
    'es-es': 'peninsula-sorrentina',
    'it-it': 'penisola-sorrentina',
  },
  experiences: {
    'en-us': 'experiences',
    'de-de': 'erlebnisse',
    'fr-fr': 'experiences',
    'es-es': 'experiencias',
    'it-it': 'esperienze',
  },
  'boat-tours': {
    'en-us': 'experiences/boat-tours',
    'de-de': 'erlebnisse/bootstouren',
    'fr-fr': 'experiences/tours-en-bateau',
    'es-es': 'experiencias/tours-en-barco',
    'it-it': 'esperienze/tour-barca',
  },
  'cooking-class': {
    'en-us': 'experiences/cooking-class',
    'de-de': 'erlebnisse/kochkurs',
    'fr-fr': 'experiences/cours-de-cuisine',
    'es-es': 'experiencias/clase-cocina',
    'it-it': 'esperienze/cooking-class',
  },
  weddings: {
    'en-us': 'experiences/weddings',
    'de-de': 'erlebnisse/hochzeiten',
    'fr-fr': 'experiences/mariages',
    'es-es': 'experiencias/bodas',
    'it-it': 'esperienze/matrimoni',
  },
  'starred-restaurants': {
    'en-us': 'experiences/starred-restaurants',
    'de-de': 'erlebnisse/sterne-restaurants',
    'fr-fr': 'experiences/restaurants-etoiles',
    'es-es': 'experiencias/restaurantes-estrella',
    'it-it': 'esperienze/ristoranti-stellati',
  },
  'limoncello-tour': {
    'en-us': 'experiences/limoncello-tour',
    'de-de': 'erlebnisse/limoncello-tour',
    'fr-fr': 'experiences/tour-limoncello',
    'es-es': 'experiencias/tour-limoncello',
    'it-it': 'esperienze/limoncello-tour',
  },
  'mozzarella-experience': {
    'en-us': 'experiences/mozzarella-experience',
    'de-de': 'erlebnisse/mozzarella-erlebnis',
    'fr-fr': 'experiences/experience-mozzarella',
    'es-es': 'experiencias/experiencia-mozzarella',
    'it-it': 'esperienze/mozzarella-experience',
  },
  trekking: {
    'en-us': 'experiences/trekking',
    'de-de': 'erlebnisse/trekking',
    'fr-fr': 'experiences/trekking',
    'es-es': 'experiencias/trekking',
    'it-it': 'esperienze/trekking',
  },
  // Event slugs (same in all languages, nested under region)
  'capodanno-bizantino': { 'en-us': 'events/amalfi-coast/capodanno-bizantino', 'de-de': 'veranstaltungen/amalfikueste/capodanno-bizantino', 'fr-fr': 'evenements/cote-amalfitaine/capodanno-bizantino', 'es-es': 'eventos/costa-amalfitana/capodanno-bizantino', 'it-it': 'eventi/costiera-amalfitana/capodanno-bizantino' },
  'festa-san-gennaro-praiano': { 'en-us': 'events/amalfi-coast/festa-san-gennaro-praiano', 'de-de': 'veranstaltungen/amalfikueste/festa-san-gennaro-praiano', 'fr-fr': 'evenements/cote-amalfitaine/festa-san-gennaro-praiano', 'es-es': 'eventos/costa-amalfitana/festa-san-gennaro-praiano', 'it-it': 'eventi/costiera-amalfitana/festa-san-gennaro-praiano' },
  'festa-sant-andrea-amalfi': { 'en-us': 'events/amalfi-coast/festa-sant-andrea-amalfi', 'de-de': 'veranstaltungen/amalfikueste/festa-sant-andrea-amalfi', 'fr-fr': 'evenements/cote-amalfitaine/festa-sant-andrea-amalfi', 'es-es': 'eventos/costa-amalfitana/festa-sant-andrea-amalfi', 'it-it': 'eventi/costiera-amalfitana/festa-sant-andrea-amalfi' },
  'festival-limone-minori': { 'en-us': 'events/amalfi-coast/festival-limone-minori', 'de-de': 'veranstaltungen/amalfikueste/festival-limone-minori', 'fr-fr': 'evenements/cote-amalfitaine/festival-limone-minori', 'es-es': 'eventos/costa-amalfitana/festival-limone-minori', 'it-it': 'eventi/costiera-amalfitana/festival-limone-minori' },
  'fuochi-ferragosto-positano-maiori': { 'en-us': 'events/amalfi-coast/fuochi-ferragosto-positano-maiori', 'de-de': 'veranstaltungen/amalfikueste/fuochi-ferragosto-positano-maiori', 'fr-fr': 'evenements/cote-amalfitaine/fuochi-ferragosto-positano-maiori', 'es-es': 'eventos/costa-amalfitana/fuochi-ferragosto-positano-maiori', 'it-it': 'eventi/costiera-amalfitana/fuochi-ferragosto-positano-maiori' },
  'luminaria-san-domenico-praiano': { 'en-us': 'events/amalfi-coast/luminaria-san-domenico-praiano', 'de-de': 'veranstaltungen/amalfikueste/luminaria-san-domenico-praiano', 'fr-fr': 'evenements/cote-amalfitaine/luminaria-san-domenico-praiano', 'es-es': 'eventos/costa-amalfitana/luminaria-san-domenico-praiano', 'it-it': 'eventi/costiera-amalfitana/luminaria-san-domenico-praiano' },
  'notte-blu-vietri': { 'en-us': 'events/amalfi-coast/notte-blu-vietri', 'de-de': 'veranstaltungen/amalfikueste/notte-blu-vietri', 'fr-fr': 'evenements/cote-amalfitaine/notte-blu-vietri', 'es-es': 'eventos/costa-amalfitana/notte-blu-vietri', 'it-it': 'eventi/costiera-amalfitana/notte-blu-vietri' },
  'positano-mare-sole-cultura': { 'en-us': 'events/amalfi-coast/positano-mare-sole-cultura', 'de-de': 'veranstaltungen/amalfikueste/positano-mare-sole-cultura', 'fr-fr': 'evenements/cote-amalfitaine/positano-mare-sole-cultura', 'es-es': 'eventos/costa-amalfitana/positano-mare-sole-cultura', 'it-it': 'eventi/costiera-amalfitana/positano-mare-sole-cultura' },
  'ravello-festival': { 'en-us': 'events/amalfi-coast/ravello-festival', 'de-de': 'veranstaltungen/amalfikueste/ravello-festival', 'fr-fr': 'evenements/cote-amalfitaine/ravello-festival', 'es-es': 'eventos/costa-amalfitana/ravello-festival', 'it-it': 'eventi/costiera-amalfitana/ravello-festival' },
  'regata-storica-amalfi': { 'en-us': 'events/amalfi-coast/regata-storica-amalfi', 'de-de': 'veranstaltungen/amalfikueste/regata-storica-amalfi', 'fr-fr': 'evenements/cote-amalfitaine/regata-storica-amalfi', 'es-es': 'eventos/costa-amalfitana/regata-storica-amalfi', 'it-it': 'eventi/costiera-amalfitana/regata-storica-amalfi' },
  'sagra-del-pesce-positano': { 'en-us': 'events/amalfi-coast/sagra-del-pesce-positano', 'de-de': 'veranstaltungen/amalfikueste/sagra-del-pesce-positano', 'fr-fr': 'evenements/cote-amalfitaine/sagra-del-pesce-positano', 'es-es': 'eventos/costa-amalfitana/sagra-del-pesce-positano', 'it-it': 'eventi/costiera-amalfitana/sagra-del-pesce-positano' },
  'anacapri-settembre-borgo': { 'en-us': 'events/islands/anacapri-settembre-borgo', 'de-de': 'veranstaltungen/inseln/anacapri-settembre-borgo', 'fr-fr': 'evenements/iles/anacapri-settembre-borgo', 'es-es': 'eventos/islas/anacapri-settembre-borgo', 'it-it': 'eventi/isole/anacapri-settembre-borgo' },
  'ischia-global-film-festival': { 'en-us': 'events/islands/ischia-global-film-festival', 'de-de': 'veranstaltungen/inseln/ischia-global-film-festival', 'fr-fr': 'evenements/iles/ischia-global-film-festival', 'es-es': 'eventos/islas/ischia-global-film-festival', 'it-it': 'eventi/isole/ischia-global-film-festival' },
  'sagra-del-mare-graziella-procida': { 'en-us': 'events/islands/sagra-del-mare-graziella-procida', 'de-de': 'veranstaltungen/inseln/sagra-del-mare-graziella-procida', 'fr-fr': 'evenements/iles/sagra-del-mare-graziella-procida', 'es-es': 'eventos/islas/sagra-del-mare-graziella-procida', 'it-it': 'eventi/isole/sagra-del-mare-graziella-procida' },
  'festa-sant-antonino': { 'en-us': 'events/sorrento-peninsula/festa-sant-antonino', 'de-de': 'veranstaltungen/sorrentinische-halbinsel/festa-sant-antonino', 'fr-fr': 'evenements/peninsule-sorrentine/festa-sant-antonino', 'es-es': 'eventos/peninsula-sorrentina/festa-sant-antonino', 'it-it': 'eventi/penisola-sorrentina/festa-sant-antonino' },
  'gustamincanto-vico-equense': { 'en-us': 'events/sorrento-peninsula/gustamincanto-vico-equense', 'de-de': 'veranstaltungen/sorrentinische-halbinsel/gustamincanto-vico-equense', 'fr-fr': 'evenements/peninsule-sorrentine/gustamincanto-vico-equense', 'es-es': 'eventos/peninsula-sorrentina/gustamincanto-vico-equense', 'it-it': 'eventi/penisola-sorrentina/gustamincanto-vico-equense' },
  'madonna-della-libera': { 'en-us': 'events/sorrento-peninsula/madonna-della-libera', 'de-de': 'veranstaltungen/sorrentinische-halbinsel/madonna-della-libera', 'fr-fr': 'evenements/peninsule-sorrentine/madonna-della-libera', 'es-es': 'eventos/peninsula-sorrentina/madonna-della-libera', 'it-it': 'eventi/penisola-sorrentina/madonna-della-libera' },
  'sagra-limone-massa-lubrense': { 'en-us': 'events/sorrento-peninsula/sagra-limone-massa-lubrense', 'de-de': 'veranstaltungen/sorrentinische-halbinsel/sagra-limone-massa-lubrense', 'fr-fr': 'evenements/peninsule-sorrentine/sagra-limone-massa-lubrense', 'es-es': 'eventos/peninsula-sorrentina/sagra-limone-massa-lubrense', 'it-it': 'eventi/penisola-sorrentina/sagra-limone-massa-lubrense' },
  'sagra-melanzana-preazzano': { 'en-us': 'events/sorrento-peninsula/sagra-melanzana-preazzano', 'de-de': 'veranstaltungen/sorrentinische-halbinsel/sagra-melanzana-preazzano', 'fr-fr': 'evenements/peninsule-sorrentine/sagra-melanzana-preazzano', 'es-es': 'eventos/peninsula-sorrentina/sagra-melanzana-preazzano', 'it-it': 'eventi/penisola-sorrentina/sagra-melanzana-preazzano' },
  'sorrento-meeting-cultura': { 'en-us': 'events/sorrento-peninsula/sorrento-meeting-cultura', 'de-de': 'veranstaltungen/sorrentinische-halbinsel/sorrento-meeting-cultura', 'fr-fr': 'evenements/peninsule-sorrentine/sorrento-meeting-cultura', 'es-es': 'eventos/peninsula-sorrentina/sorrento-meeting-cultura', 'it-it': 'eventi/penisola-sorrentina/sorrento-meeting-cultura' },
  // Eventi stagionali 2026/2027
  'festa-castagna-scala': { 'en-us': 'events/amalfi-coast/festa-castagna-scala', 'de-de': 'veranstaltungen/amalfikueste/festa-castagna-scala', 'fr-fr': 'evenements/cote-amalfitaine/festa-castagna-scala', 'es-es': 'eventos/costa-amalfitana/festa-castagna-scala', 'it-it': 'eventi/costiera-amalfitana/festa-castagna-scala' },
  'luci-artista-salerno': { 'en-us': 'events/amalfi-coast/luci-artista-salerno', 'de-de': 'veranstaltungen/amalfikueste/luci-artista-salerno', 'fr-fr': 'evenements/cote-amalfitaine/luci-artista-salerno', 'es-es': 'eventos/costa-amalfitana/luci-artista-salerno', 'it-it': 'eventi/costiera-amalfitana/luci-artista-salerno' },
  'presepi-viventi-costiera': { 'en-us': 'events/amalfi-coast/presepi-viventi-costiera', 'de-de': 'veranstaltungen/amalfikueste/presepi-viventi-costiera', 'fr-fr': 'evenements/cote-amalfitaine/presepi-viventi-costiera', 'es-es': 'eventos/costa-amalfitana/presepi-viventi-costiera', 'it-it': 'eventi/costiera-amalfitana/presepi-viventi-costiera' },
  'millumino-inverno-sorrento': { 'en-us': 'events/sorrento-peninsula/millumino-inverno-sorrento', 'de-de': 'veranstaltungen/sorrentinische-halbinsel/millumino-inverno-sorrento', 'fr-fr': 'evenements/peninsule-sorrentine/millumino-inverno-sorrento', 'es-es': 'eventos/peninsula-sorrentina/millumino-inverno-sorrento', 'it-it': 'eventi/penisola-sorrentina/millumino-inverno-sorrento' },
  'capodanno-sorrento': { 'en-us': 'events/sorrento-peninsula/capodanno-sorrento', 'de-de': 'veranstaltungen/sorrentinische-halbinsel/capodanno-sorrento', 'fr-fr': 'evenements/peninsule-sorrentine/capodanno-sorrento', 'es-es': 'eventos/peninsula-sorrentina/capodanno-sorrento', 'it-it': 'eventi/penisola-sorrentina/capodanno-sorrento' },
  'mercatini-natale-sorrento': { 'en-us': 'events/sorrento-peninsula/mercatini-natale-sorrento', 'de-de': 'veranstaltungen/sorrentinische-halbinsel/mercatini-natale-sorrento', 'fr-fr': 'evenements/peninsule-sorrentine/mercatini-natale-sorrento', 'es-es': 'eventos/peninsula-sorrentina/mercatini-natale-sorrento', 'it-it': 'eventi/penisola-sorrentina/mercatini-natale-sorrento' },
  'falo-santa-lucia-sorrento': { 'en-us': 'events/sorrento-peninsula/falo-santa-lucia-sorrento', 'de-de': 'veranstaltungen/sorrentinische-halbinsel/falo-santa-lucia-sorrento', 'fr-fr': 'evenements/peninsule-sorrentine/falo-santa-lucia-sorrento', 'es-es': 'eventos/peninsula-sorrentina/falo-santa-lucia-sorrento', 'it-it': 'eventi/penisola-sorrentina/falo-santa-lucia-sorrento' },
  'presepi-penisola-sorrentina': { 'en-us': 'events/sorrento-peninsula/presepi-penisola-sorrentina', 'de-de': 'veranstaltungen/sorrentinische-halbinsel/presepi-penisola-sorrentina', 'fr-fr': 'evenements/peninsule-sorrentine/presepi-penisola-sorrentina', 'es-es': 'eventos/peninsula-sorrentina/presepi-penisola-sorrentina', 'it-it': 'eventi/penisola-sorrentina/presepi-penisola-sorrentina' },
  'presepe-vivente-sorrento': { 'en-us': 'events/sorrento-peninsula/presepe-vivente-sorrento', 'de-de': 'veranstaltungen/sorrentinische-halbinsel/presepe-vivente-sorrento', 'fr-fr': 'evenements/peninsule-sorrentine/presepe-vivente-sorrento', 'es-es': 'eventos/peninsula-sorrentina/presepe-vivente-sorrento', 'it-it': 'eventi/penisola-sorrentina/presepe-vivente-sorrento' },
  'epifania-penisola-sorrentina': { 'en-us': 'events/sorrento-peninsula/epifania-penisola-sorrentina', 'de-de': 'veranstaltungen/sorrentinische-halbinsel/epifania-penisola-sorrentina', 'fr-fr': 'evenements/peninsule-sorrentine/epifania-penisola-sorrentina', 'es-es': 'eventos/peninsula-sorrentina/epifania-penisola-sorrentina', 'it-it': 'eventi/penisola-sorrentina/epifania-penisola-sorrentina' },
  'processioni-venerdi-santo-sorrento': { 'en-us': 'events/sorrento-peninsula/processioni-venerdi-santo-sorrento', 'de-de': 'veranstaltungen/sorrentinische-halbinsel/processioni-venerdi-santo-sorrento', 'fr-fr': 'evenements/peninsule-sorrentine/processioni-venerdi-santo-sorrento', 'es-es': 'eventos/peninsula-sorrentina/processioni-venerdi-santo-sorrento', 'it-it': 'eventi/penisola-sorrentina/processioni-venerdi-santo-sorrento' },
  'misteri-procida': { 'en-us': 'events/islands/misteri-procida', 'de-de': 'veranstaltungen/inseln/misteri-procida', 'fr-fr': 'evenements/iles/misteri-procida', 'es-es': 'eventos/islas/misteri-procida', 'it-it': 'eventi/isole/misteri-procida' },
  // Beach slugs (same in all languages, nested under region)
  'fiordo-di-furore': { 'en-us': 'beaches/amalfi-coast/fiordo-di-furore', 'de-de': 'strande/amalfikueste/fiordo-di-furore', 'fr-fr': 'plages/cote-amalfitaine/fiordo-di-furore', 'es-es': 'playas/costa-amalfitana/fiordo-di-furore', 'it-it': 'spiagge/costiera-amalfitana/fiordo-di-furore' },
  'marina-di-praia': { 'en-us': 'beaches/amalfi-coast/marina-di-praia', 'de-de': 'strande/amalfikueste/marina-di-praia', 'fr-fr': 'plages/cote-amalfitaine/marina-di-praia', 'es-es': 'playas/costa-amalfitana/marina-di-praia', 'it-it': 'spiagge/costiera-amalfitana/marina-di-praia' },
  'santa-croce-amalfi': { 'en-us': 'beaches/amalfi-coast/santa-croce-amalfi', 'de-de': 'strande/amalfikueste/santa-croce-amalfi', 'fr-fr': 'plages/cote-amalfitaine/santa-croce-amalfi', 'es-es': 'playas/costa-amalfitana/santa-croce-amalfi', 'it-it': 'spiagge/costiera-amalfitana/santa-croce-amalfi' },
  'spiaggia-grande-positano': { 'en-us': 'beaches/amalfi-coast/spiaggia-grande-positano', 'de-de': 'strande/amalfikueste/spiaggia-grande-positano', 'fr-fr': 'plages/cote-amalfitaine/spiaggia-grande-positano', 'es-es': 'playas/costa-amalfitana/spiaggia-grande-positano', 'it-it': 'spiagge/costiera-amalfitana/spiaggia-grande-positano' },
  'fornillo-positano': { 'en-us': 'beaches/amalfi-coast/fornillo-positano', 'de-de': 'strande/amalfikueste/fornillo-positano', 'fr-fr': 'plages/cote-amalfitaine/fornillo-positano', 'es-es': 'playas/costa-amalfitana/fornillo-positano', 'it-it': 'spiagge/costiera-amalfitana/fornillo-positano' },
  'marina-di-conca': { 'en-us': 'beaches/amalfi-coast/marina-di-conca', 'de-de': 'strande/amalfikueste/marina-di-conca', 'fr-fr': 'plages/cote-amalfitaine/marina-di-conca', 'es-es': 'playas/costa-amalfitana/marina-di-conca', 'it-it': 'spiagge/costiera-amalfitana/marina-di-conca' },
  'gavitella-praiano': { 'en-us': 'beaches/amalfi-coast/gavitella-praiano', 'de-de': 'strande/amalfikueste/gavitella-praiano', 'fr-fr': 'plages/cote-amalfitaine/gavitella-praiano', 'es-es': 'playas/costa-amalfitana/gavitella-praiano', 'it-it': 'spiagge/costiera-amalfitana/gavitella-praiano' },
  'cala-del-pozzo-vecchio': { 'en-us': 'beaches/islands/cala-del-pozzo-vecchio', 'de-de': 'strande/inseln/cala-del-pozzo-vecchio', 'fr-fr': 'plages/iles/cala-del-pozzo-vecchio', 'es-es': 'playas/islas/cala-del-pozzo-vecchio', 'it-it': 'spiagge/isole/cala-del-pozzo-vecchio' },
  'faraglioni-capri': { 'en-us': 'beaches/islands/faraglioni-capri', 'de-de': 'strande/inseln/faraglioni-capri', 'fr-fr': 'plages/iles/faraglioni-capri', 'es-es': 'playas/islas/faraglioni-capri', 'it-it': 'spiagge/isole/faraglioni-capri' },
  'marina-piccola-capri': { 'en-us': 'beaches/islands/marina-piccola-capri', 'de-de': 'strande/inseln/marina-piccola-capri', 'fr-fr': 'plages/iles/marina-piccola-capri', 'es-es': 'playas/islas/marina-piccola-capri', 'it-it': 'spiagge/isole/marina-piccola-capri' },
  'spiaggia-maronti': { 'en-us': 'beaches/islands/spiaggia-maronti', 'de-de': 'strande/inseln/spiaggia-maronti', 'fr-fr': 'plages/iles/spiaggia-maronti', 'es-es': 'playas/islas/spiaggia-maronti', 'it-it': 'spiagge/isole/spiaggia-maronti' },
  'cala-mitigliano': { 'en-us': 'beaches/sorrentine-peninsula/cala-mitigliano', 'de-de': 'strande/sorrentinische-halbinsel/cala-mitigliano', 'fr-fr': 'plages/peninsule-sorrentine/cala-mitigliano', 'es-es': 'playas/peninsula-sorrentina/cala-mitigliano', 'it-it': 'spiagge/penisola-sorrentina/cala-mitigliano' },
  'marina-del-cantone': { 'en-us': 'beaches/sorrentine-peninsula/marina-del-cantone', 'de-de': 'strande/sorrentinische-halbinsel/marina-del-cantone', 'fr-fr': 'plages/peninsule-sorrentine/marina-del-cantone', 'es-es': 'playas/peninsula-sorrentina/marina-del-cantone', 'it-it': 'spiagge/penisola-sorrentina/marina-del-cantone' },
  'regina-giovanna': { 'en-us': 'beaches/sorrentine-peninsula/regina-giovanna', 'de-de': 'strande/sorrentinische-halbinsel/regina-giovanna', 'fr-fr': 'plages/peninsule-sorrentine/regina-giovanna', 'es-es': 'playas/peninsula-sorrentina/regina-giovanna', 'it-it': 'spiagge/penisola-sorrentina/regina-giovanna' },
  'spiaggia-di-ieranto': { 'en-us': 'beaches/sorrentine-peninsula/spiaggia-di-ieranto', 'de-de': 'strande/sorrentinische-halbinsel/spiaggia-di-ieranto', 'fr-fr': 'plages/peninsule-sorrentine/spiaggia-di-ieranto', 'es-es': 'playas/peninsula-sorrentina/spiaggia-di-ieranto', 'it-it': 'spiagge/penisola-sorrentina/ieranto' },
  // Itinerary slugs (same in all languages, nested under duration)
  'amalfi-coast-from-naples': { 'en-us': 'itineraries/1-day/amalfi-coast-from-naples', 'de-de': 'reiserouten/1-tag/amalfikueste-von-neapel', 'fr-fr': 'itineraires/1-jour/cote-amalfitaine-depuis-naples', 'es-es': 'itinerarios/1-dia/costa-amalfitana-desde-napoles', 'it-it': 'itinerari/1-giorno/costiera-amalfitana-da-napoli' },
  'amalfi-coast-from-salerno': { 'en-us': 'itineraries/1-day/amalfi-coast-from-salerno', 'de-de': 'reiserouten/1-tag/amalfikueste-von-salerno', 'fr-fr': 'itineraires/1-jour/cote-amalfitaine-depuis-salerne', 'es-es': 'itinerarios/1-dia/costa-amalfitana-desde-salerno', 'it-it': 'itinerari/1-giorno/costiera-amalfitana-da-salerno' },
  'capri-from-sorrento': { 'en-us': 'itineraries/1-day/capri-from-sorrento', 'de-de': 'reiserouten/1-tag/capri-von-sorrent', 'fr-fr': 'itineraires/1-jour/capri-depuis-sorrente', 'es-es': 'itinerarios/1-dia/capri-desde-sorrento', 'it-it': 'itinerari/1-giorno/capri-da-sorrento' },
  'path-of-the-gods-trek': { 'en-us': 'itineraries/1-day/path-of-the-gods-trek', 'de-de': 'reiserouten/1-tag/weg-der-goetter-trekking', 'fr-fr': 'itineraires/1-jour/sentier-des-dieux-trek', 'es-es': 'itinerarios/1-dia/sendero-de-los-dioses-trek', 'it-it': 'itinerari/1-giorno/trekking-sentiero-degli-dei' },
  'sorrentine-peninsula-from-naples': { 'en-us': 'itineraries/1-day/sorrentine-peninsula-from-naples', 'de-de': 'reiserouten/1-tag/sorrentinische-halbinsel-von-neapel', 'fr-fr': 'itineraires/1-jour/peninsule-sorrentine-depuis-naples', 'es-es': 'itinerarios/1-dia/peninsula-sorrentina-desde-napoles', 'it-it': 'itinerari/1-giorno/penisola-sorrentina-da-napoli' },
  'classic-amalfi-coast': { 'en-us': 'itineraries/3-days/classic-amalfi-coast', 'de-de': 'reiserouten/3-tage/klassische-amalfikueste', 'fr-fr': 'itineraires/3-jours/cote-amalfitaine-classique', 'es-es': 'itinerarios/3-dias/costa-amalfitana-clasica', 'it-it': 'itinerari/3-giorni/classico-costiera-amalfitana' },
  'islands-ischia-procida': { 'en-us': 'itineraries/3-days/islands-ischia-procida', 'de-de': 'reiserouten/3-tage/inseln-ischia-procida', 'fr-fr': 'itineraires/3-jours/iles-ischia-procida', 'es-es': 'itinerarios/3-dias/islas-ischia-procida', 'it-it': 'itinerari/3-giorni/isole-ischia-procida' },
  'sorrento-pompeii-history': { 'en-us': 'itineraries/3-days/sorrento-pompeii-history', 'de-de': 'reiserouten/3-tage/sorrent-pompeji-geschichte', 'fr-fr': 'itineraires/3-jours/sorrente-pompei-histoire', 'es-es': 'itinerarios/3-dias/sorrento-pompeya-historia', 'it-it': 'itinerari/3-giorni/sorrento-pompei-storia' },
  'grand-tour-coast-peninsula': { 'en-us': 'itineraries/7-days/grand-tour-coast-peninsula', 'de-de': 'reiserouten/7-tage/grand-tour-kueste-halbinsel', 'fr-fr': 'itineraires/7-jours/grand-tour-cote-peninsule', 'es-es': 'itinerarios/7-dias/gran-tour-costa-peninsula', 'it-it': 'itinerari/7-giorni/grand-tour-costiera-penisola' },
  'slow-travel-villages-food': { 'en-us': 'itineraries/7-days/slow-travel-villages-food', 'de-de': 'reiserouten/7-tage/slow-travel-doerfer-kulinarik', 'fr-fr': 'itineraires/7-jours/slow-travel-villages-gastronomie', 'es-es': 'itinerarios/7-dias/slow-travel-pueblos-gastronomia', 'it-it': 'itinerari/7-giorni/slow-travel-borghi-cibo' },
  // Guide sub-pages
  ferries: { 'en-us': 'guide/ferries', 'de-de': 'ratgeber/faehren', 'fr-fr': 'guide/ferries', 'es-es': 'guia/ferries', 'it-it': 'guida/traghetti' },
  'sita-bus': { 'en-us': 'guide/sita-bus', 'de-de': 'ratgeber/sita-bus', 'fr-fr': 'guide/bus-sita', 'es-es': 'guia/bus-sita', 'it-it': 'guida/bus-sita' },
  'parking-ztl': { 'en-us': 'guide/parking-ztl', 'de-de': 'ratgeber/parken-ztl', 'fr-fr': 'guide/parking-ztl', 'es-es': 'guia/aparcamiento-ztl', 'it-it': 'guida/parcheggi-ztl' },
  'targhe-alterne': { 'en-us': 'guide/alternate-license-plates', 'de-de': 'ratgeber/wechselkennzeichen', 'fr-fr': 'guide/circulation-alternee', 'es-es': 'guia/matriculas-alternas', 'it-it': 'guida/targhe-alterne' },
  // Event hub pages (with language-specific paths)
  events: { 'en-us': 'events', 'de-de': 'veranstaltungen', 'fr-fr': 'evenements', 'es-es': 'eventos', 'it-it': 'eventi' },
  // NOTE: marina-di-praia-dest entries removed (destination pages deleted, 301 redirects to beach pages)
  // Blog pages (same slug in most languages)
  'amalfi-coast-wines': { 'en-us': 'blog/amalfi-coast-wines', 'de-de': 'blog/amalfi-weine', 'fr-fr': 'blog/vins-cote-amalfi', 'es-es': 'blog/vinos-costa-amalfi', 'it-it': 'blog/vini-costa-amalfi' },
  'cetara-anchovies': { 'en-us': 'blog/cetara-anchovies', 'de-de': 'blog/cetara-sardellen', 'fr-fr': 'blog/anchois-cetara', 'es-es': 'blog/anchoas-cetara', 'it-it': 'blog/alici-di-cetara' },
  'comfortable-beaches': { 'en-us': 'blog/comfortable-beaches', 'de-de': 'blog/komfortable-ausgestattete-strande', 'fr-fr': 'blog/plages-confortables-equipees', 'es-es': 'blog/playas-comodas-equipadas', 'it-it': 'blog/spiagge-comode-attrezzate' },
  'emerald-grotto': { 'en-us': 'blog/emerald-grotto', 'de-de': 'blog/smaragd-grotte', 'fr-fr': 'blog/grotte-emeraude', 'es-es': 'blog/gruta-esmeralda', 'it-it': 'blog/grotta-dello-smeraldo' },
  'ferriere-valley': { 'en-us': 'blog/ferriere-valley', 'de-de': 'blog/ferriere-tal', 'fr-fr': 'blog/vallee-des-ferriere', 'es-es': 'blog/valle-ferriere', 'it-it': 'blog/valle-delle-ferriere' },
  'lemon-delight': { 'en-us': 'blog/lemon-delight', 'de-de': 'blog/zitronen-koestlichkeit', 'fr-fr': 'blog/delice-citron', 'es-es': 'blog/delizia-limon', 'it-it': 'blog/delizia-al-limone' },
  'sunset-beaches': { 'en-us': 'blog/sunset-beaches', 'de-de': 'blog/sonnenuntergang-strande', 'fr-fr': 'blog/coucher-soleil-plages', 'es-es': 'blog/puesta-de-sol-playas', 'it-it': 'blog/tramonto-spiaggia-costiera' },
  'wild-remote-beaches': { 'en-us': 'blog/wild-remote-beaches', 'de-de': 'blog/wilde-abgelegene-strande', 'fr-fr': 'blog/oasis-sauvages-plages', 'es-es': 'blog/oasis-salvajes-playas', 'it-it': 'blog/oasi-selvagge-spiagge-mare' },
  'atrani': { 'en-us': 'blog/atrani', 'de-de': 'blog/atrani', 'fr-fr': 'blog/atrani', 'es-es': 'blog/atrani', 'it-it': 'blog/atrani' },
  'sorrento-vs-praiano': { 'en-us': 'blog/sorrento-vs-praiano', 'de-de': 'blog/sorrento-vs-praiano', 'fr-fr': 'blog/sorrento-vs-praiano', 'es-es': 'blog/sorrento-vs-praiano', 'it-it': 'blog/sorrento-vs-praiano' },
  'sorrento-vs-positano': { 'en-us': 'blog/sorrento-vs-positano', 'de-de': 'blog/sorrento-vs-positano', 'fr-fr': 'blog/sorrento-vs-positano', 'es-es': 'blog/sorrento-vs-positano', 'it-it': 'blog/sorrento-vs-positano' },
  'positano-vs-amalfi': { 'en-us': 'blog/positano-vs-amalfi', 'de-de': 'blog/positano-vs-amalfi', 'fr-fr': 'blog/positano-vs-amalfi', 'es-es': 'blog/positano-vs-amalfi', 'it-it': 'blog/positano-vs-amalfi' },
  'sorrento-vs-amalfi': { 'en-us': 'blog/sorrento-vs-amalfi', 'de-de': 'blog/sorrento-vs-amalfi', 'fr-fr': 'blog/sorrento-vs-amalfi', 'es-es': 'blog/sorrento-vs-amalfi', 'it-it': 'blog/sorrento-vs-amalfi' },
  'capri-vs-ischia': { 'en-us': 'blog/capri-vs-ischia', 'de-de': 'blog/capri-vs-ischia', 'fr-fr': 'blog/capri-vs-ischia', 'es-es': 'blog/capri-vs-ischia', 'it-it': 'blog/capri-vs-ischia' },
  'praiano-vs-positano': { 'en-us': 'blog/praiano-vs-positano', 'de-de': 'blog/praiano-vs-positano', 'fr-fr': 'blog/praiano-vs-positano', 'es-es': 'blog/praiano-vs-positano', 'it-it': 'blog/praiano-vs-positano' },
  'maiori-vs-minori': { 'en-us': 'blog/maiori-vs-minori', 'de-de': 'blog/maiori-vs-minori', 'fr-fr': 'blog/maiori-vs-minori', 'es-es': 'blog/maiori-vs-minori', 'it-it': 'blog/maiori-vs-minori' },
  'procida-vs-ischia': { 'en-us': 'blog/procida-vs-ischia', 'de-de': 'blog/procida-vs-ischia', 'fr-fr': 'blog/procida-vs-ischia', 'es-es': 'blog/procida-vs-ischia', 'it-it': 'blog/procida-vs-ischia' },
  // Experience hub pages
  'boat-tours-hub': { 'en-us': 'experiences/boat-tours', 'de-de': 'erlebnisse/bootstouren', 'fr-fr': 'experiences/tours-en-bateau', 'es-es': 'experiencias/tours-en-barco', 'it-it': 'esperienze/tour-barca' },
  'cooking-class-hub': { 'en-us': 'experiences/cooking-class', 'de-de': 'erlebnisse/kochkurs', 'fr-fr': 'experiences/cours-de-cuisine', 'es-es': 'experiencias/clase-cocina', 'it-it': 'esperienze/cooking-class' },
  'weddings-hub': { 'en-us': 'experiences/weddings', 'de-de': 'erlebnisse/hochzeiten', 'fr-fr': 'experiences/mariages', 'es-es': 'experiencias/bodas', 'it-it': 'esperienze/matrimoni' },
  'starred-restaurants-hub': { 'en-us': 'experiences/starred-restaurants', 'de-de': 'erlebnisse/sterne-restaurants', 'fr-fr': 'experiences/restaurants-etoiles', 'es-es': 'experiencias/restaurantes-estrella', 'it-it': 'esperienze/ristoranti-stellati' },
  'limoncello-tour-hub': { 'en-us': 'experiences/limoncello-tour', 'de-de': 'erlebnisse/limoncello-tour', 'fr-fr': 'experiences/tour-limoncello', 'es-es': 'experiencias/tour-limoncello', 'it-it': 'esperienze/limoncello-tour' },
  'mozzarella-experience-hub': { 'en-us': 'experiences/mozzarella-experience', 'de-de': 'erlebnisse/mozzarella-erlebnis', 'fr-fr': 'experiences/experience-mozzarella', 'es-es': 'experiencias/experiencia-mozzarella', 'it-it': 'esperienze/mozzarella-experience' },
  'trekking-hub': { 'en-us': 'experiences/trekking', 'de-de': 'erlebnisse/trekking', 'fr-fr': 'experiences/trekking', 'es-es': 'experiencias/trekking', 'it-it': 'esperienze/trekking' },
  // Blog articles - recent discoveries
  'baia-recommone': { 'en-us': 'blog/baia-recommone', 'de-de': 'blog/baia-recommone', 'fr-fr': 'blog/baia-recommone', 'es-es': 'blog/baia-recommone', 'it-it': 'blog/baia-recommone' },
  'punta-campanella': { 'en-us': 'blog/punta-campanella', 'de-de': 'blog/punta-campanella', 'fr-fr': 'blog/punta-campanella', 'es-es': 'blog/punta-campanella', 'it-it': 'blog/punta-campanella' },
  'fiordo-di-crapolla': { 'en-us': 'blog/fiordo-di-crapolla', 'de-de': 'blog/fiordo-di-crapolla', 'fr-fr': 'blog/fiordo-di-crapolla', 'es-es': 'blog/fiordo-di-crapolla', 'it-it': 'blog/fiordo-di-crapolla' },
  'limoncello-recipe': { 'en-us': 'blog/limoncello-recipe', 'de-de': 'blog/limoncello-rezept', 'fr-fr': 'blog/recette-limoncello', 'es-es': 'blog/receta-limoncello', 'it-it': 'blog/ricetta-limoncello' },
  'scialatielli': { 'en-us': 'blog/scialatielli', 'de-de': 'blog/scialatielli', 'fr-fr': 'blog/scialatielli', 'es-es': 'blog/scialatielli', 'it-it': 'blog/scialatielli' },
  'cuoppo-fritto': { 'en-us': 'blog/cuoppo-fritto', 'de-de': 'blog/cuoppo-fritto', 'fr-fr': 'blog/cuoppo-frit', 'es-es': 'blog/cuoppo-fritto', 'it-it': 'blog/cuoppo-fritto' },
  // Blog posts: June 2026 batch
  'films-made-in-sorrento': { 'en-us': 'blog/films-made-in-sorrento', 'de-de': 'blog/filme-in-sorrent', 'fr-fr': 'blog/films-tournes-a-sorrente', 'es-es': 'blog/peliculas-rodadas-en-sorrento', 'it-it': 'blog/film-fatti-a-sorrento' },
  'study-abroad-sorrento': { 'en-us': 'blog/study-abroad-sorrento', 'de-de': 'blog/auslandsstudium-sorrent', 'fr-fr': 'blog/study-abroad-sorrente', 'es-es': 'blog/estudiar-en-sorrento', 'it-it': 'blog/study-abroad-sorrento' },
  'piazzetta-capri': { 'en-us': 'blog/piazzetta-capri', 'de-de': 'blog/piazzetta-capri', 'fr-fr': 'blog/piazzetta-capri', 'es-es': 'blog/piazzetta-capri', 'it-it': 'blog/piazzetta-capri' },
  'lemon-path': { 'en-us': 'blog/lemon-path', 'de-de': 'blog/zitronenweg', 'fr-fr': 'blog/sentier-des-citrons', 'es-es': 'blog/sendero-de-los-limones', 'it-it': 'blog/sentiero-dei-limoni' },
  'torre-dello-ziro': { 'en-us': 'blog/torre-dello-ziro', 'de-de': 'blog/torre-dello-ziro', 'fr-fr': 'blog/torre-dello-ziro', 'es-es': 'blog/torre-dello-ziro', 'it-it': 'blog/torre-dello-ziro' },
  'weather-july-august-2026': { 'en-us': 'blog/weather-july-august-2026', 'de-de': 'blog/wetter-juli-august-2026', 'fr-fr': 'blog/meteo-juillet-aout-2026', 'es-es': 'blog/clima-julio-agosto-2026', 'it-it': 'blog/meteo-luglio-agosto-2026' },
  'where-to-fly-amalfi-coast': { 'en-us': 'blog/where-to-fly-amalfi-coast', 'de-de': 'blog/flughafen-amalfikueste', 'fr-fr': 'blog/ou-atterrir-cote-amalfitaine', 'es-es': 'blog/donde-aterrizar-costa-amalfitana', 'it-it': 'blog/dove-atterrare-costiera-amalfitana' },
  'amalfi-coast-by-train': { 'en-us': 'blog/amalfi-coast-by-train', 'de-de': 'blog/amalfikueste-mit-dem-zug', 'fr-fr': 'blog/cote-amalfitaine-en-train', 'es-es': 'blog/costa-amalfitana-en-tren', 'it-it': 'blog/costiera-amalfitana-in-treno' },
  'spaghetti-alla-nerano': { 'en-us': 'blog/spaghetti-alla-nerano', 'de-de': 'blog/spaghetti-alla-nerano', 'fr-fr': 'blog/spaghetti-alla-nerano', 'es-es': 'blog/spaghetti-alla-nerano', 'it-it': 'blog/spaghetti-alla-nerano' },
  // Blog posts: autumn 2026 batch
  'positano-hotels-restaurants': { 'en-us': 'blog/positano-hotels-restaurants', 'de-de': 'blog/positano-hotels-restaurants', 'fr-fr': 'blog/hotels-restaurants-positano', 'es-es': 'blog/hoteles-restaurantes-positano', 'it-it': 'blog/hotel-ristoranti-positano' },
  'paris-to-amalfi-coast-train': { 'en-us': 'blog/paris-to-amalfi-coast-train', 'de-de': 'blog/paris-amalfikueste-zug', 'fr-fr': 'blog/paris-cote-amalfitaine-train', 'es-es': 'blog/paris-costa-amalfitana-tren', 'it-it': 'blog/parigi-costiera-amalfitana-treno' },
  'sorrento-primary-school': { 'en-us': 'blog/sorrento-primary-school', 'de-de': 'blog/grundschule-sorrent', 'fr-fr': 'blog/ecole-primaire-sorrente', 'es-es': 'blog/escuela-primaria-sorrento', 'it-it': 'blog/scuola-primaria-sorrento' },
  'christmas-lights-sorrento': { 'en-us': 'blog/christmas-lights-sorrento-millumino-inverno', 'de-de': 'blog/weihnachtsbeleuchtung-sorrent-millumino-inverno', 'fr-fr': 'blog/illuminations-noel-sorrente-millumino-inverno', 'es-es': 'blog/luces-navidad-sorrento-millumino-inverno', 'it-it': 'blog/luminarie-natalizie-sorrento-millumino-inverno' },
  'christmas-lights-salerno': { 'en-us': 'blog/christmas-lights-salerno-luci-artista', 'de-de': 'blog/weihnachtsbeleuchtung-salerno-luci-artista', 'fr-fr': 'blog/illuminations-noel-salerne-luci-artista', 'es-es': 'blog/luces-navidad-salerno-luci-artista', 'it-it': 'blog/luminarie-natalizie-salerno-luci-artista' },
  'ciuccio-di-fuoco': { 'en-us': 'blog/ciuccio-di-fuoco-sorrento-santagata', 'de-de': 'blog/ciuccio-di-fuoco-sorrent-santagata', 'fr-fr': 'blog/ciuccio-di-fuoco-sorrente-santagata', 'es-es': 'blog/ciuccio-di-fuoco-sorrento-santagata', 'it-it': 'blog/ciuccio-di-fuoco-sorrento-santagata' },
  'torrone-recipe': { 'en-us': 'blog/torrone-recipe', 'de-de': 'blog/torrone-rezept', 'fr-fr': 'blog/recette-torrone-nougat', 'es-es': 'blog/receta-turron-torrone', 'it-it': 'blog/ricetta-torrone-torroncini' },
  'nativity-scenes-naples-sorrento': { 'en-us': 'blog/nativity-scenes-naples-sorrento', 'de-de': 'blog/krippen-neapel-sorrent', 'fr-fr': 'blog/creches-naples-sorrente', 'es-es': 'blog/belenes-napoles-sorrento', 'it-it': 'blog/presepi-san-gregorio-armeno-sorrento' },
  'thermal-spas-ischia-sorrento': { 'en-us': 'blog/thermal-spas-ischia-sorrento', 'de-de': 'blog/thermen-spa-ischia-sorrent', 'fr-fr': 'blog/thermes-spa-ischia-sorrente', 'es-es': 'blog/termas-spa-ischia-sorrento', 'it-it': 'blog/terme-spa-ischia-sorrento' },
  'pompeii-herculaneum-from-sorrento': { 'en-us': 'blog/pompeii-herculaneum-from-sorrento-positano', 'de-de': 'blog/pompeji-herculaneum-ab-sorrent-positano', 'fr-fr': 'blog/pompei-herculanum-depuis-sorrente-positano', 'es-es': 'blog/pompeya-herculano-desde-sorrento-positano', 'it-it': 'blog/pompei-ercolano-da-sorrento-positano' },
  'neapolitan-christmas-sweets': { 'en-us': 'blog/neapolitan-christmas-sweets', 'de-de': 'blog/weihnachtsgebaeck-neapel', 'fr-fr': 'blog/patisseries-noel-napolitaines', 'es-es': 'blog/dulces-navidad-napolitanos', 'it-it': 'blog/dolci-natale-struffoli-roccoco-mustaccioli' },
  'electric-car-amalfi-coast': { 'en-us': 'blog/electric-car-amalfi-coast', 'de-de': 'blog/elektroauto-amalfikueste', 'fr-fr': 'blog/voiture-electrique-cote-amalfitaine', 'es-es': 'blog/coche-electrico-costa-amalfitana', 'it-it': 'blog/auto-elettrica-costiera-amalfitana' },
  'neapolitan-tombola-smorfia': { 'en-us': 'blog/neapolitan-tombola-smorfia', 'de-de': 'blog/neapolitanische-tombola-smorfia', 'fr-fr': 'blog/tombola-napolitaine-smorfia', 'es-es': 'blog/tombola-napolitana-smorfia', 'it-it': 'blog/tombola-napoletana-smorfia' },
  'positano-new-years-eve-fireworks': { 'en-us': 'blog/positano-new-years-eve-fireworks', 'de-de': 'blog/silvester-positano-feuerwerk', 'fr-fr': 'blog/nouvel-an-positano-feux-artifice', 'es-es': 'blog/nochevieja-positano-fuegos-artificiales', 'it-it': 'blog/capodanno-positano-fuochi-artificio' },
  'feast-of-the-dead-halloween': { 'en-us': 'blog/feast-of-the-dead-halloween', 'de-de': 'blog/allerseelen-halloween', 'fr-fr': 'blog/fete-des-morts-halloween', 'es-es': 'blog/fiesta-de-los-muertos-halloween', 'it-it': 'blog/festa-dei-morti-halloween' },
  // NOTE: Sorrento peninsula events only exist in non-English locales (de-de, fr-fr, es-es, it-it)
  // They are handled by pattern-matching in the hreflang generation script

  // NOTE: Some Italian Sorrento beach pages have unique URL structures
  // /penisola-sorrentina/massa-lubrense/spiaggia-di-ieranto/ (town nesting)
  // /spiagge/penisola-sorrentina/ieranto/ (beach page variant)
  // These are handled by pattern-matching in the hreflang generation script
};

export function getLocalePath(locale: Locale, pageKey: string): string {
  const prefix = `/${locale}`;
  if (pageKey === 'home') return `${prefix}/`;
  const slug = slugMap[pageKey]?.[locale] ?? pageKey;
  return `${prefix}/${slug}/`;
}

// Path-segment translation table for automatic hreflang computation on deep pages
// Updated 2026-04-30: Added experience hub and experience slug translations
export const pathSegments: Array<Record<Locale, string>> = [
  // Coast hub + sub-paths (beaches/events/…)
  { 'en-us': 'amalfi-coast',         'de-de': 'amalfikueste',       'fr-fr': 'cote-amalfitaine',     'es-es': 'costa-amalfitana',     'it-it': 'costiera-amalfitana'  },
  // Islands hub
  { 'en-us': 'islands',              'de-de': 'inseln',              'fr-fr': 'iles',                 'es-es': 'islas',                'it-it': 'isole'                },
  // Beaches hub
  { 'en-us': 'beaches',              'de-de': 'strande',             'fr-fr': 'plages',               'es-es': 'playas',               'it-it': 'spiagge'              },
  // Guide hub
  { 'en-us': 'guide',                'de-de': 'ratgeber',            'fr-fr': 'guide',                'es-es': 'guia',                 'it-it': 'guida'                },
  // Events hub
  { 'en-us': 'events',               'de-de': 'veranstaltungen',     'fr-fr': 'evenements',           'es-es': 'eventos',              'it-it': 'eventi'               },
  // Experiences hub (updated with correct translations)
  { 'en-us': 'experiences',          'de-de': 'erlebnisse',          'fr-fr': 'experiences',          'es-es': 'experiencias',         'it-it': 'esperienze'           },
  // Experience detail slugs
  { 'en-us': 'boat-tours',                       'de-de': 'bootstouren',                        'fr-fr': 'tours-en-bateau',                   'es-es': 'tours-en-barco',                    'it-it': 'tour-barca'                        },
  { 'en-us': 'cooking-class',                    'de-de': 'kochkurs',                           'fr-fr': 'cours-de-cuisine',                  'es-es': 'clase-cocina',                      'it-it': 'cooking-class'                     },
  { 'en-us': 'weddings',                         'de-de': 'hochzeiten',                         'fr-fr': 'mariages',                          'es-es': 'bodas',                             'it-it': 'matrimoni'                         },
  { 'en-us': 'starred-restaurants',              'de-de': 'sterne-restaurants',                  'fr-fr': 'restaurants-etoiles',               'es-es': 'restaurantes-estrella',             'it-it': 'ristoranti-stellati'               },
  { 'en-us': 'limoncello-tour',                  'de-de': 'limoncello-tour',                    'fr-fr': 'tour-limoncello',                   'es-es': 'tour-limoncello',                   'it-it': 'limoncello-tour'                   },
  { 'en-us': 'mozzarella-experience',            'de-de': 'mozzarella-erlebnis',                 'fr-fr': 'experience-mozzarella',             'es-es': 'experiencia-mozzarella',            'it-it': 'mozzarella-experience'             },
  { 'en-us': 'trekking',                         'de-de': 'trekking',                           'fr-fr': 'trekking',                          'es-es': 'trekking',                          'it-it': 'trekking'                          },
  // Itineraries hub
  { 'en-us': 'itineraries',          'de-de': 'reiserouten',         'fr-fr': 'itineraires',          'es-es': 'itinerarios',          'it-it': 'itinerari'            },
  // Itinerary planner (interactive tool)
  { 'en-us': 'itinerary-planner',    'de-de': 'reiserouten-planer',  'fr-fr': 'planificateur-itineraire', 'es-es': 'planificador-itinerario', 'it-it': 'configuratore-itinerario' },
  // Salerno town slug (FR uses salerne)
  { 'en-us': 'salerno',              'de-de': 'salerno',             'fr-fr': 'salerne',              'es-es': 'salerno',              'it-it': 'salerno'              },
  // Getting here
  { 'en-us': 'getting-here',         'de-de': 'anreise',             'fr-fr': 'comment-venir',        'es-es': 'como-llegar',          'it-it': 'come-arrivare'        },
  // When to visit
  { 'en-us': 'when-to-visit',        'de-de': 'reisezeit',           'fr-fr': 'quand-visiter',        'es-es': 'cuando-visitar',       'it-it': 'quando-visitare'      },
  // Destinations page
  { 'en-us': 'destinations',         'de-de': 'reiseziele',          'fr-fr': 'destinations',         'es-es': 'destinos',             'it-it': 'destinazioni'         },
  // Guide sub-pages
  { 'en-us': 'ferries',              'de-de': 'faehren',             'fr-fr': 'ferries',              'es-es': 'ferries',              'it-it': 'traghetti'            },
  { 'en-us': 'sita-bus',             'de-de': 'sita-bus',            'fr-fr': 'bus-sita',             'es-es': 'bus-sita',             'it-it': 'bus-sita'             },
  { 'en-us': 'parking-ztl',          'de-de': 'parken-ztl',          'fr-fr': 'parking-ztl',          'es-es': 'aparcamiento-ztl',     'it-it': 'parcheggi-ztl'        },
  { 'en-us': 'alternate-license-plates', 'de-de': 'wechselkennzeichen', 'fr-fr': 'circulation-alternee', 'es-es': 'matriculas-alternas', 'it-it': 'targhe-alterne'      },
  // Guide sub-page: map
  { 'en-us': 'map',                  'de-de': 'karte',               'fr-fr': 'carte',                'es-es': 'mapa',                 'it-it': 'mappa'                },
  // Itinerary duration folders
  { 'en-us': '1-day',                'de-de': '1-tag',               'fr-fr': '1-jour',               'es-es': '1-dia',                'it-it': '1-giorno'             },
  { 'en-us': '3-days',               'de-de': '3-tage',              'fr-fr': '3-jours',              'es-es': '3-dias',               'it-it': '3-giorni'             },
  { 'en-us': '4-days',               'de-de': '4-tage',              'fr-fr': '4-jours',              'es-es': '4-dias',               'it-it': '4-giorni'             },
  { 'en-us': '7-days',               'de-de': '7-tage',              'fr-fr': '7-jours',              'es-es': '7-dias',               'it-it': '7-giorni'             },
  // Beach region names (must come before Events sub-area slugs to match correctly in lookup)
  { 'en-us': 'sorrento-peninsula',   'de-de': 'sorrentinische-halbinsel', 'fr-fr': 'peninsule-sorrentine',  'es-es': 'peninsula-sorrentina',  'it-it': 'penisola-sorrentina'  },
  // Events sub-area slugs (amalfi-coast already defined above)
  { 'en-us': 'islands',              'de-de': 'inseln',              'fr-fr': 'iles',                 'es-es': 'islas',                'it-it': 'isole'                },
  // Itinerary detail slugs - 1 day
  { 'en-us': 'amalfi-coast-from-naples',          'de-de': 'amalfikueste-von-neapel',           'fr-fr': 'cote-amalfitaine-depuis-naples',    'es-es': 'costa-amalfitana-desde-napoles',    'it-it': 'costiera-amalfitana-da-napoli'     },
  { 'en-us': 'amalfi-coast-from-salerno',         'de-de': 'amalfikueste-von-salerno',           'fr-fr': 'cote-amalfitaine-depuis-salerne',   'es-es': 'costa-amalfitana-desde-salerno',    'it-it': 'costiera-amalfitana-da-salerno'    },
  { 'en-us': 'capri-from-sorrento',               'de-de': 'capri-von-sorrent',                  'fr-fr': 'capri-depuis-sorrente',             'es-es': 'capri-desde-sorrento',              'it-it': 'capri-da-sorrento'                 },
  { 'en-us': 'sorrentine-peninsula-from-naples',  'de-de': 'sorrentinische-halbinsel-von-neapel','fr-fr': 'peninsule-sorrentine-depuis-naples','es-es': 'peninsula-sorrentina-desde-napoles','it-it': 'penisola-sorrentina-da-napoli'     },
  { 'en-us': 'path-of-the-gods-trek',             'de-de': 'weg-der-goetter-trekking',           'fr-fr': 'sentier-des-dieux-trek',            'es-es': 'sendero-de-los-dioses-trek',        'it-it': 'trekking-sentiero-degli-dei'       },
  // Itinerary detail slugs - 3 days
  { 'en-us': 'classic-amalfi-coast',              'de-de': 'klassische-amalfikueste',            'fr-fr': 'cote-amalfitaine-classique',        'es-es': 'costa-amalfitana-clasica',          'it-it': 'classico-costiera-amalfitana'      },
  { 'en-us': 'islands-ischia-procida',            'de-de': 'inseln-ischia-procida',              'fr-fr': 'iles-ischia-procida',               'es-es': 'islas-ischia-procida',              'it-it': 'isole-ischia-procida'              },
  { 'en-us': 'sorrento-pompeii-history',          'de-de': 'sorrent-pompeji-geschichte',         'fr-fr': 'sorrente-pompei-histoire',          'es-es': 'sorrento-pompeya-historia',         'it-it': 'sorrento-pompei-storia'            },
  // Itinerary detail slugs - 7 days
  { 'en-us': 'grand-tour-coast-peninsula',        'de-de': 'grand-tour-kueste-halbinsel',        'fr-fr': 'grand-tour-cote-peninsule',         'es-es': 'gran-tour-costa-peninsula',         'it-it': 'grand-tour-costiera-penisola'      },
  { 'en-us': 'slow-travel-villages-food',         'de-de': 'slow-travel-doerfer-kulinarik',      'fr-fr': 'slow-travel-villages-gastronomie',  'es-es': 'slow-travel-pueblos-gastronomia',   'it-it': 'slow-travel-borghi-cibo'           },
  // Itinerary detail slugs - 4 days
  { 'en-us': 'complete-amalfi-coast',            'de-de': 'komplette-amalfikueste',             'fr-fr': 'cote-amalfitaine-complete',         'es-es': 'costa-amalfitana-completa',         'it-it': 'costiera-amalfitana-completa'      },
  // Blog post slugs
  { 'en-us': 'amalfi-coast-wines',                'de-de': 'amalfi-weine',                       'fr-fr': 'vins-cote-amalfi',                  'es-es': 'vinos-costa-amalfi',                'it-it': 'vini-costa-amalfi'                 },
  { 'en-us': 'cetara-anchovies',                  'de-de': 'cetara-sardellen',                   'fr-fr': 'anchois-cetara',                    'es-es': 'anchoas-cetara',                    'it-it': 'alici-di-cetara'                   },
  { 'en-us': 'comfortable-beaches',               'de-de': 'komfortable-ausgestattete-strande',  'fr-fr': 'plages-confortables-equipees',      'es-es': 'playas-comodas-equipadas',          'it-it': 'spiagge-comode-attrezzate'         },
  { 'en-us': 'emerald-grotto',                    'de-de': 'smaragd-grotte',                     'fr-fr': 'grotte-emeraude',                   'es-es': 'gruta-esmeralda',                   'it-it': 'grotta-dello-smeraldo'             },
  { 'en-us': 'ferriere-valley',                   'de-de': 'ferriere-tal',                       'fr-fr': 'vallee-des-ferriere',               'es-es': 'valle-ferriere',                    'it-it': 'valle-delle-ferriere'              },
  { 'en-us': 'sunset-beaches',                    'de-de': 'sonnenuntergang-strande',             'fr-fr': 'coucher-soleil-plages',             'es-es': 'puesta-de-sol-playas',              'it-it': 'tramonto-spiaggia-costiera'        },
  { 'en-us': 'wild-remote-beaches',               'de-de': 'wilde-abgelegene-strande',            'fr-fr': 'oasis-sauvages-plages',             'es-es': 'oasis-salvajes-playas',             'it-it': 'oasi-selvagge-spiagge-mare'        },
  { 'en-us': 'lemon-delight',                     'de-de': 'zitronen-koestlichkeit',              'fr-fr': 'delice-citron',                     'es-es': 'delizia-limon',                     'it-it': 'delizia-al-limone'                 },
  { 'en-us': 'atrani',                            'de-de': 'atrani',                             'fr-fr': 'atrani',                            'es-es': 'atrani',                            'it-it': 'atrani'                            },
  { 'en-us': 'sorrento-vs-praiano',                'de-de': 'sorrento-vs-praiano',                 'fr-fr': 'sorrento-vs-praiano',               'es-es': 'sorrento-vs-praiano',               'it-it': 'sorrento-vs-praiano'               },
  { 'en-us': 'sorrento-vs-positano',               'de-de': 'sorrento-vs-positano',                'fr-fr': 'sorrento-vs-positano',              'es-es': 'sorrento-vs-positano',              'it-it': 'sorrento-vs-positano'              },
  { 'en-us': 'positano-vs-amalfi',                 'de-de': 'positano-vs-amalfi',                  'fr-fr': 'positano-vs-amalfi',                'es-es': 'positano-vs-amalfi',                'it-it': 'positano-vs-amalfi'                },
  { 'en-us': 'sorrento-vs-amalfi',                 'de-de': 'sorrento-vs-amalfi',                  'fr-fr': 'sorrento-vs-amalfi',                'es-es': 'sorrento-vs-amalfi',                'it-it': 'sorrento-vs-amalfi'                },
  { 'en-us': 'capri-vs-ischia',                    'de-de': 'capri-vs-ischia',                     'fr-fr': 'capri-vs-ischia',                   'es-es': 'capri-vs-ischia',                   'it-it': 'capri-vs-ischia'                   },
  { 'en-us': 'praiano-vs-positano',                'de-de': 'praiano-vs-positano',                 'fr-fr': 'praiano-vs-positano',               'es-es': 'praiano-vs-positano',               'it-it': 'praiano-vs-positano'               },
  { 'en-us': 'maiori-vs-minori',                   'de-de': 'maiori-vs-minori',                    'fr-fr': 'maiori-vs-minori',                  'es-es': 'maiori-vs-minori',                  'it-it': 'maiori-vs-minori'                  },
  { 'en-us': 'procida-vs-ischia',                  'de-de': 'procida-vs-ischia',                   'fr-fr': 'procida-vs-ischia',                 'es-es': 'procida-vs-ischia',                 'it-it': 'procida-vs-ischia'                 },
  { 'en-us': 'limoncello-recipe',                 'de-de': 'limoncello-rezept',                   'fr-fr': 'recette-limoncello',                'es-es': 'receta-limoncello',                 'it-it': 'ricetta-limoncello'                },
  { 'en-us': 'scialatielli',                      'de-de': 'scialatielli',                        'fr-fr': 'scialatielli',                      'es-es': 'scialatielli',                      'it-it': 'scialatielli'                      },
  { 'en-us': 'cuoppo-fritto',                     'de-de': 'cuoppo-fritto',                       'fr-fr': 'cuoppo-frit',                       'es-es': 'cuoppo-fritto',                     'it-it': 'cuoppo-fritto'                     },
  { 'en-us': 'weather-july-august-2026',          'de-de': 'wetter-juli-august-2026',             'fr-fr': 'meteo-juillet-aout-2026',           'es-es': 'clima-julio-agosto-2026',           'it-it': 'meteo-luglio-agosto-2026'          },
  { 'en-us': 'where-to-fly-amalfi-coast',         'de-de': 'flughafen-amalfikueste',              'fr-fr': 'ou-atterrir-cote-amalfitaine',      'es-es': 'donde-aterrizar-costa-amalfitana',  'it-it': 'dove-atterrare-costiera-amalfitana' },
  { 'en-us': 'amalfi-coast-by-train',             'de-de': 'amalfikueste-mit-dem-zug',            'fr-fr': 'cote-amalfitaine-en-train',         'es-es': 'costa-amalfitana-en-tren',          'it-it': 'costiera-amalfitana-in-treno'      },
  { 'en-us': 'spaghetti-alla-nerano',             'de-de': 'spaghetti-alla-nerano',               'fr-fr': 'spaghetti-alla-nerano',             'es-es': 'spaghetti-alla-nerano',             'it-it': 'spaghetti-alla-nerano'             },
  { 'en-us': 'positano-hotels-restaurants',       'de-de': 'positano-hotels-restaurants',         'fr-fr': 'hotels-restaurants-positano',       'es-es': 'hoteles-restaurantes-positano',     'it-it': 'hotel-ristoranti-positano'         },
  { 'en-us': 'paris-to-amalfi-coast-train',       'de-de': 'paris-amalfikueste-zug',              'fr-fr': 'paris-cote-amalfitaine-train',      'es-es': 'paris-costa-amalfitana-tren',       'it-it': 'parigi-costiera-amalfitana-treno'  },
  { 'en-us': 'sorrento-primary-school',           'de-de': 'grundschule-sorrent',                 'fr-fr': 'ecole-primaire-sorrente',           'es-es': 'escuela-primaria-sorrento',         'it-it': 'scuola-primaria-sorrento'          },
  { 'en-us': 'christmas-lights-sorrento-millumino-inverno', 'de-de': 'weihnachtsbeleuchtung-sorrent-millumino-inverno', 'fr-fr': 'illuminations-noel-sorrente-millumino-inverno', 'es-es': 'luces-navidad-sorrento-millumino-inverno', 'it-it': 'luminarie-natalizie-sorrento-millumino-inverno' },
  { 'en-us': 'christmas-lights-salerno-luci-artista', 'de-de': 'weihnachtsbeleuchtung-salerno-luci-artista', 'fr-fr': 'illuminations-noel-salerne-luci-artista', 'es-es': 'luces-navidad-salerno-luci-artista', 'it-it': 'luminarie-natalizie-salerno-luci-artista' },
  { 'en-us': 'ciuccio-di-fuoco-sorrento-santagata', 'de-de': 'ciuccio-di-fuoco-sorrent-santagata', 'fr-fr': 'ciuccio-di-fuoco-sorrente-santagata', 'es-es': 'ciuccio-di-fuoco-sorrento-santagata', 'it-it': 'ciuccio-di-fuoco-sorrento-santagata' },
  { 'en-us': 'torrone-recipe', 'de-de': 'torrone-rezept', 'fr-fr': 'recette-torrone-nougat', 'es-es': 'receta-turron-torrone', 'it-it': 'ricetta-torrone-torroncini' },
  { 'en-us': 'nativity-scenes-naples-sorrento', 'de-de': 'krippen-neapel-sorrent', 'fr-fr': 'creches-naples-sorrente', 'es-es': 'belenes-napoles-sorrento', 'it-it': 'presepi-san-gregorio-armeno-sorrento' },
  { 'en-us': 'thermal-spas-ischia-sorrento', 'de-de': 'thermen-spa-ischia-sorrent', 'fr-fr': 'thermes-spa-ischia-sorrente', 'es-es': 'termas-spa-ischia-sorrento', 'it-it': 'terme-spa-ischia-sorrento' },
  { 'en-us': 'pompeii-herculaneum-from-sorrento-positano', 'de-de': 'pompeji-herculaneum-ab-sorrent-positano', 'fr-fr': 'pompei-herculanum-depuis-sorrente-positano', 'es-es': 'pompeya-herculano-desde-sorrento-positano', 'it-it': 'pompei-ercolano-da-sorrento-positano' },
  { 'en-us': 'neapolitan-christmas-sweets', 'de-de': 'weihnachtsgebaeck-neapel', 'fr-fr': 'patisseries-noel-napolitaines', 'es-es': 'dulces-navidad-napolitanos', 'it-it': 'dolci-natale-struffoli-roccoco-mustaccioli' },
  { 'en-us': 'electric-car-amalfi-coast', 'de-de': 'elektroauto-amalfikueste', 'fr-fr': 'voiture-electrique-cote-amalfitaine', 'es-es': 'coche-electrico-costa-amalfitana', 'it-it': 'auto-elettrica-costiera-amalfitana' },
  { 'en-us': 'neapolitan-tombola-smorfia', 'de-de': 'neapolitanische-tombola-smorfia', 'fr-fr': 'tombola-napolitaine-smorfia', 'es-es': 'tombola-napolitana-smorfia', 'it-it': 'tombola-napoletana-smorfia' },
  { 'en-us': 'positano-new-years-eve-fireworks',  'de-de': 'silvester-positano-feuerwerk',        'fr-fr': 'nouvel-an-positano-feux-artifice',  'es-es': 'nochevieja-positano-fuegos-artificiales', 'it-it': 'capodanno-positano-fuochi-artificio' },
  { 'en-us': 'feast-of-the-dead-halloween',       'de-de': 'allerseelen-halloween',               'fr-fr': 'fete-des-morts-halloween',          'es-es': 'fiesta-de-los-muertos-halloween',   'it-it': 'festa-dei-morti-halloween'         },
  // Destination town slugs (same in all languages)
  { 'en-us': 'positano',                          'de-de': 'positano',                           'fr-fr': 'positano',                          'es-es': 'positano',                          'it-it': 'positano'                          },
  { 'en-us': 'amalfi',                            'de-de': 'amalfi',                             'fr-fr': 'amalfi',                            'es-es': 'amalfi',                            'it-it': 'amalfi'                            },
  { 'en-us': 'ravello',                           'de-de': 'ravello',                            'fr-fr': 'ravello',                           'es-es': 'ravello',                           'it-it': 'ravello'                           },
  { 'en-us': 'praiano',                           'de-de': 'praiano',                            'fr-fr': 'praiano',                           'es-es': 'praiano',                           'it-it': 'praiano'                           },
  { 'en-us': 'marina-di-praia',                   'de-de': 'marina-di-praia',                    'fr-fr': 'marina-di-praia',                   'es-es': 'marina-di-praia',                   'it-it': 'marina-di-praia'                   },
  { 'en-us': 'maiori',                            'de-de': 'maiori',                             'fr-fr': 'maiori',                            'es-es': 'maiori',                            'it-it': 'maiori'                            },
  { 'en-us': 'minori',                            'de-de': 'minori',                             'fr-fr': 'minori',                            'es-es': 'minori',                            'it-it': 'minori'                            },
  { 'en-us': 'vietri-sul-mare',                   'de-de': 'vietri-sul-mare',                    'fr-fr': 'vietri-sul-mare',                   'es-es': 'vietri-sul-mare',                   'it-it': 'vietri-sul-mare'                   },
  // Peninsula town names (names that differ by language)
  { 'en-us': 'sorrento',                          'de-de': 'sorrent',                            'fr-fr': 'sorrente',                          'es-es': 'sorrento',                          'it-it': 'sorrento'                          },
  { 'en-us': 'vico-equense',                      'de-de': 'vico-equense',                       'fr-fr': 'vico-equense',                      'es-es': 'vico-equense',                      'it-it': 'vico-equense'                      },
  { 'en-us': 'massa-lubrense',                    'de-de': 'massa-lubrense',                     'fr-fr': 'massa-lubrense',                    'es-es': 'massa-lubrense',                    'it-it': 'massa-lubrense'                    },
  { 'en-us': 'sant-agnello',                      'de-de': 'sant-agnello',                       'fr-fr': 'sant-agnello',                      'es-es': 'sant-agnello',                      'it-it': 'sant-agnello'                      },
  // Event detail slugs (same in all languages)
  { 'en-us': 'capodanno-bizantino',               'de-de': 'capodanno-bizantino',                'fr-fr': 'capodanno-bizantino',               'es-es': 'capodanno-bizantino',               'it-it': 'capodanno-bizantino'              },
  { 'en-us': 'festa-castagna-scala', 'de-de': 'festa-castagna-scala', 'fr-fr': 'festa-castagna-scala', 'es-es': 'festa-castagna-scala', 'it-it': 'festa-castagna-scala' },
  { 'en-us': 'luci-artista-salerno', 'de-de': 'luci-artista-salerno', 'fr-fr': 'luci-artista-salerno', 'es-es': 'luci-artista-salerno', 'it-it': 'luci-artista-salerno' },
  { 'en-us': 'presepi-viventi-costiera', 'de-de': 'presepi-viventi-costiera', 'fr-fr': 'presepi-viventi-costiera', 'es-es': 'presepi-viventi-costiera', 'it-it': 'presepi-viventi-costiera' },
  { 'en-us': 'millumino-inverno-sorrento', 'de-de': 'millumino-inverno-sorrento', 'fr-fr': 'millumino-inverno-sorrento', 'es-es': 'millumino-inverno-sorrento', 'it-it': 'millumino-inverno-sorrento' },
  { 'en-us': 'capodanno-sorrento', 'de-de': 'capodanno-sorrento', 'fr-fr': 'capodanno-sorrento', 'es-es': 'capodanno-sorrento', 'it-it': 'capodanno-sorrento' },
  { 'en-us': 'mercatini-natale-sorrento', 'de-de': 'mercatini-natale-sorrento', 'fr-fr': 'mercatini-natale-sorrento', 'es-es': 'mercatini-natale-sorrento', 'it-it': 'mercatini-natale-sorrento' },
  { 'en-us': 'falo-santa-lucia-sorrento', 'de-de': 'falo-santa-lucia-sorrento', 'fr-fr': 'falo-santa-lucia-sorrento', 'es-es': 'falo-santa-lucia-sorrento', 'it-it': 'falo-santa-lucia-sorrento' },
  { 'en-us': 'presepi-penisola-sorrentina', 'de-de': 'presepi-penisola-sorrentina', 'fr-fr': 'presepi-penisola-sorrentina', 'es-es': 'presepi-penisola-sorrentina', 'it-it': 'presepi-penisola-sorrentina' },
  { 'en-us': 'presepe-vivente-sorrento', 'de-de': 'presepe-vivente-sorrento', 'fr-fr': 'presepe-vivente-sorrento', 'es-es': 'presepe-vivente-sorrento', 'it-it': 'presepe-vivente-sorrento' },
  { 'en-us': 'epifania-penisola-sorrentina', 'de-de': 'epifania-penisola-sorrentina', 'fr-fr': 'epifania-penisola-sorrentina', 'es-es': 'epifania-penisola-sorrentina', 'it-it': 'epifania-penisola-sorrentina' },
  { 'en-us': 'processioni-venerdi-santo-sorrento', 'de-de': 'processioni-venerdi-santo-sorrento', 'fr-fr': 'processioni-venerdi-santo-sorrento', 'es-es': 'processioni-venerdi-santo-sorrento', 'it-it': 'processioni-venerdi-santo-sorrento' },
  { 'en-us': 'misteri-procida', 'de-de': 'misteri-procida', 'fr-fr': 'misteri-procida', 'es-es': 'misteri-procida', 'it-it': 'misteri-procida' },
  { 'en-us': 'festa-san-gennaro-praiano',         'de-de': 'festa-san-gennaro-praiano',          'fr-fr': 'festa-san-gennaro-praiano',         'es-es': 'festa-san-gennaro-praiano',         'it-it': 'festa-san-gennaro-praiano'        },
  { 'en-us': 'festa-sant-andrea-amalfi',          'de-de': 'festa-sant-andrea-amalfi',           'fr-fr': 'festa-sant-andrea-amalfi',          'es-es': 'festa-sant-andrea-amalfi',          'it-it': 'festa-sant-andrea-amalfi'         },
  { 'en-us': 'festival-limone-minori',            'de-de': 'festival-limone-minori',             'fr-fr': 'festival-limone-minori',            'es-es': 'festival-limone-minori',            'it-it': 'festival-limone-minori'           },
  { 'en-us': 'fuochi-ferragosto-positano-maiori', 'de-de': 'fuochi-ferragosto-positano-maiori',  'fr-fr': 'fuochi-ferragosto-positano-maiori', 'es-es': 'fuochi-ferragosto-positano-maiori', 'it-it': 'fuochi-ferragosto-positano-maiori' },
  { 'en-us': 'luminaria-san-domenico-praiano',    'de-de': 'luminaria-san-domenico-praiano',     'fr-fr': 'luminaria-san-domenico-praiano',    'es-es': 'luminaria-san-domenico-praiano',    'it-it': 'luminaria-san-domenico-praiano'   },
  { 'en-us': 'notte-blu-vietri',                  'de-de': 'notte-blu-vietri',                   'fr-fr': 'notte-blu-vietri',                  'es-es': 'notte-blu-vietri',                  'it-it': 'notte-blu-vietri'                 },
  { 'en-us': 'positano-mare-sole-cultura',        'de-de': 'positano-mare-sole-cultura',         'fr-fr': 'positano-mare-sole-cultura',        'es-es': 'positano-mare-sole-cultura',        'it-it': 'positano-mare-sole-cultura'       },
  { 'en-us': 'ravello-festival',                  'de-de': 'ravello-festival',                   'fr-fr': 'ravello-festival',                  'es-es': 'ravello-festival',                  'it-it': 'ravello-festival'                 },
  { 'en-us': 'regata-storica-amalfi',             'de-de': 'regata-storica-amalfi',              'fr-fr': 'regata-storica-amalfi',             'es-es': 'regata-storica-amalfi',             'it-it': 'regata-storica-amalfi'            },
  { 'en-us': 'sagra-del-pesce-positano',          'de-de': 'sagra-del-pesce-positano',           'fr-fr': 'sagra-del-pesce-positano',          'es-es': 'sagra-del-pesce-positano',          'it-it': 'sagra-del-pesce-positano'         },
  { 'en-us': 'anacapri-settembre-borgo',          'de-de': 'anacapri-settembre-borgo',           'fr-fr': 'anacapri-settembre-borgo',          'es-es': 'anacapri-settembre-borgo',          'it-it': 'anacapri-settembre-borgo'         },
  { 'en-us': 'ischia-global-film-festival',       'de-de': 'ischia-global-film-festival',        'fr-fr': 'ischia-global-film-festival',       'es-es': 'ischia-global-film-festival',       'it-it': 'ischia-global-film-festival'      },
  { 'en-us': 'sagra-del-mare-graziella-procida',  'de-de': 'sagra-del-mare-graziella-procida',   'fr-fr': 'sagra-del-mare-graziella-procida',  'es-es': 'sagra-del-mare-graziella-procida',  'it-it': 'sagra-del-mare-graziella-procida' },
  { 'en-us': 'festa-sant-antonino',               'de-de': 'festa-sant-antonino',                'fr-fr': 'festa-sant-antonino',               'es-es': 'festa-sant-antonino',               'it-it': 'festa-sant-antonino'              },
  { 'en-us': 'gustamincanto-vico-equense',        'de-de': 'gustamincanto-vico-equense',         'fr-fr': 'gustamincanto-vico-equense',        'es-es': 'gustamincanto-vico-equense',        'it-it': 'gustamincanto-vico-equense'       },
  { 'en-us': 'madonna-della-libera',              'de-de': 'madonna-della-libera',               'fr-fr': 'madonna-della-libera',              'es-es': 'madonna-della-libera',              'it-it': 'madonna-della-libera'             },
  { 'en-us': 'sagra-limone-massa-lubrense',       'de-de': 'sagra-limone-massa-lubrense',        'fr-fr': 'sagra-limone-massa-lubrense',       'es-es': 'sagra-limone-massa-lubrense',       'it-it': 'sagra-limone-massa-lubrense'      },
  { 'en-us': 'sagra-melanzana-preazzano',         'de-de': 'sagra-melanzana-preazzano',          'fr-fr': 'sagra-melanzana-preazzano',         'es-es': 'sagra-melanzana-preazzano',         'it-it': 'sagra-melanzana-preazzano'        },
  { 'en-us': 'sorrento-meeting-cultura',          'de-de': 'sorrento-meeting-cultura',           'fr-fr': 'sorrento-meeting-cultura',          'es-es': 'sorrento-meeting-cultura',          'it-it': 'sorrento-meeting-cultura'         },
  // Blog post: Tiberius Gardens & Via Krupp
  { 'en-us': 'tiberius-gardens-via-krupp',         'de-de': 'tiberius-gaerten-via-krupp',          'fr-fr': 'jardins-tibere-via-krupp',            'es-es': 'jardines-tiberio-via-krupp',          'it-it': 'giardini-tiberio-via-krupp'        },
  // Blog posts: June 2026 batch
  { 'en-us': 'films-made-in-sorrento',             'de-de': 'filme-in-sorrent',                    'fr-fr': 'films-tournes-a-sorrente',            'es-es': 'peliculas-rodadas-en-sorrento',       'it-it': 'film-fatti-a-sorrento'             },
  { 'en-us': 'study-abroad-sorrento',              'de-de': 'auslandsstudium-sorrent',             'fr-fr': 'study-abroad-sorrente',               'es-es': 'estudiar-en-sorrento',                'it-it': 'study-abroad-sorrento'             },
  { 'en-us': 'piazzetta-capri',                    'de-de': 'piazzetta-capri',                     'fr-fr': 'piazzetta-capri',                     'es-es': 'piazzetta-capri',                     'it-it': 'piazzetta-capri'                   },
  { 'en-us': 'lemon-path',                         'de-de': 'zitronenweg',                         'fr-fr': 'sentier-des-citrons',                 'es-es': 'sendero-de-los-limones',              'it-it': 'sentiero-dei-limoni'               },
  { 'en-us': 'torre-dello-ziro',                   'de-de': 'torre-dello-ziro',                    'fr-fr': 'torre-dello-ziro',                    'es-es': 'torre-dello-ziro',                    'it-it': 'torre-dello-ziro'                  },
  // Beach name translations
  { 'en-us': 'spiaggia-di-ieranto',               'de-de': 'spiaggia-di-ieranto',                'fr-fr': 'spiaggia-di-ieranto',               'es-es': 'spiaggia-di-ieranto',               'it-it': 'ieranto'                          },
  { 'en-us': 'cala-mitigliano',                   'de-de': 'cala-mitigliano',                    'fr-fr': 'cala-mitigliano',                  'es-es': 'cala-mitigliano',                  'it-it': 'cala-mitigliano'                 },
  { 'en-us': 'marina-del-cantone',                'de-de': 'marina-del-cantone',                 'fr-fr': 'marina-del-cantone',               'es-es': 'marina-del-cantone',               'it-it': 'marina-del-cantone'              },
  { 'en-us': 'regina-giovanna',                   'de-de': 'regina-giovanna',                    'fr-fr': 'regina-giovanna',                  'es-es': 'regina-giovanna',                  'it-it': 'regina-giovanna'                 },
  { 'en-us': 'marina-di-praia',                   'de-de': 'marina-di-praia',                    'fr-fr': 'marina-di-praia',                  'es-es': 'marina-di-praia',                  'it-it': 'marina-di-praia'                 },
  { 'en-us': 'fornillo-positano',                 'de-de': 'fornillo-positano',                  'fr-fr': 'fornillo-positano',                'es-es': 'fornillo-positano',                'it-it': 'fornillo-positano'               },
  { 'en-us': 'marina-di-conca',                   'de-de': 'marina-di-conca',                    'fr-fr': 'marina-di-conca',                  'es-es': 'marina-di-conca',                  'it-it': 'marina-di-conca'                 },
  { 'en-us': 'gavitella-praiano',                 'de-de': 'gavitella-praiano',                  'fr-fr': 'gavitella-praiano',                'es-es': 'gavitella-praiano',                'it-it': 'gavitella-praiano'               },
];

/**
 * Translates a URL pathname from one locale to another by mapping
 * locale-specific path segments using pathSegments table.
 * Segments not found in the table (e.g. town slugs) are kept as-is.
 *
 * Includes translations for: experiences, boat-tours, cooking-class, weddings,
 * starred-restaurants, limoncello-tour, mozzarella-experience, trekking, and blog posts.
 */
export function translatePath(pathname: string, source: Locale, target: Locale): string {
  if (source === target) return pathname;

  // Build lookup: source-locale segment value → row (first match wins)
  const lookup = new Map<string, Record<Locale, string>>();
  for (const row of pathSegments) {
    const val = row[source];
    if (val && !lookup.has(val)) lookup.set(val, row);
  }

  const hasTrailingSlash = pathname.endsWith('/');
  const parts = pathname.split('/').filter(Boolean);
  if (parts.length === 0) return `/${target}/`;

  const out = parts.map((part, i) => {
    if (i === 0) return target; // replace locale prefix
    const row = lookup.get(part);
    return row ? (row[target] ?? part) : part;
  });

  const joined = '/' + out.join('/');
  return hasTrailingSlash ? joined + '/' : joined;
}

/**
 * Intelligently extract pageKey from pathname by checking slugMap
 * For example: /it-it/spiagge/penisola-sorrentina/cala-mitigliano/ → 'cala-mitigliano'
 * Returns the pageKey if found in slugMap, otherwise null
 */
export function extractPageKeyFromPath(pathname: string): string | null {
  const parts = pathname.split('/').filter(Boolean);
  if (parts.length < 2) return null; // Must have at least locale + one more segment

  // Try last segment first (most specific)
  const lastSegment = parts[parts.length - 1];
  if (slugMap[lastSegment]) return lastSegment;

  // Try combinations of last 2 segments for nested pages
  if (parts.length >= 3) {
    const lastTwo = parts[parts.length - 2] + '-' + lastSegment;
    if (slugMap[lastTwo]) return lastTwo;
  }

  return null;
}

/**
 * Build-time generated redirect map from public/_redirects
 * Automatically constructed by parseRedirectsFile()
 * Maps source URLs (301 source) → destination URLs (200)
 *
 * This ensures hreflang tags always point to canonical URLs (200)
 * not redirect sources (301)
 */
export const redirectMap: Record<string, string> = buildRedirectMap();

/**
 * Parse the _redirects file and build a complete source → destination map
 * Handles the Netlify _redirects format: "source destination 301"
 */
function buildRedirectMap(): Record<string, string> {
  const map: Record<string, string> = {};

  // Comprehensive redirect rules parsed from public/_redirects
  // Format: [source, destination, statusCode]
  const redirectRules = [
    // PLANNING
    ['/en-us/planification/', '/en-us/planning/'],
    ['/en-us/pianificazione/', '/en-us/planning/'],
    ['/it-it/planning/', '/it-it/pianificazione/'],
    ['/it-it/planification/', '/it-it/pianificazione/'],
    ['/de-de/planning/', '/de-de/planung/'],
    ['/de-de/planification/', '/de-de/planung/'],
    ['/de-de/pianificazione/', '/de-de/planung/'],
    ['/es-es/planning/', '/es-es/planificacion/'],
    ['/es-es/pianificazione/', '/es-es/planificacion/'],
    ['/fr-fr/planning/', '/fr-fr/planification/'],
    ['/fr-fr/pianificazione/', '/fr-fr/planification/'],

    // ISLANDS & DESTINATIONS
    ['/en-us/isole/', '/en-us/islands/'],
    ['/en-us/islands/procida/', '/en-us/islands/procida/'],
    ['/en-us/islands/capri/', '/en-us/islands/capri/'],
    ['/en-us/procida/', '/en-us/islands/procida/'],
    ['/en-us/capri/', '/en-us/islands/capri/'],
    ['/en-us/ischia/', '/en-us/islands/ischia/'],
    ['/de-de/inseln/capri/', '/de-de/inseln/capri/'],
    ['/de-de/ischia/', '/de-de/inseln/ischia/'],
    ['/de-de/procida/', '/de-de/inseln/procida/'],
    ['/de-de/inseln/capri/', '/de-de/inseln/anacapri/'],
    ['/de-de/islands/capri/', '/de-de/inseln/capri/'],
    ['/de-de/islands/ischia/', '/de-de/inseln/ischia/'],
    ['/de-de/islands/procida/', '/de-de/inseln/procida/'],
    ['/de-de/islands/anacapri/', '/de-de/inseln/anacapri/'],
    ['/es-es/islas/', '/es-es/islas/'],
    ['/es-es/islas/capri/', '/es-es/islas/capri/'],
    ['/es-es/ischia/', '/es-es/islas/ischia/'],
    ['/es-es/procida/', '/es-es/islas/procida/'],
    ['/fr-fr/iles/capri/', '/fr-fr/iles/capri/'],
    ['/fr-fr/ischia/', '/fr-fr/iles/ischia/'],
    ['/fr-fr/', '/fr-fr/iles/capri/'],
    ['/fr-fr/iles/capri/', '/fr-fr/iles/anacapri/'],
    ['/fr-fr/isles/capri/', '/fr-fr/iles/capri/'],
    ['/fr-fr/isles/ischia/', '/fr-fr/iles/ischia/'],
    ['/fr-fr/isles/anacapri/', '/fr-fr/iles/anacapri/'],
    ['/fr-fr/isles/procida/', '/fr-fr/iles/procida/'],
    ['/it-it/ischia/', '/it-it/isole/ischia/'],
    ['/it-it/capri/', '/it-it/isole/capri/'],

    // AMALFI COAST & BEACHES
    ['/de-de/amalfiküste/', '/de-de/amalfikueste/'],
    ['/de-de/amalfiküste/amalfi/', '/de-de/amalfikueste/amalfi/'],
    ['/de-de/amalfiküste/positano/', '/de-de/amalfikueste/positano/'],
    ['/de-de/amalfiküste/maiori/', '/de-de/amalfikueste/maiori/'],
    ['/de-de/amalfiküste/ravello/', '/de-de/amalfikueste/ravello/'],
    ['/de-de/amalfiküste/vietri-sul-mare/', '/de-de/amalfikueste/vietri-sul-mare/'],
    ['/de-de/amalfiküste/minori/', '/de-de/amalfikueste/minori/'],
    ['/de-de/amalfikueste/amalfi/', '/de-de/amalfikueste/amalfi/'],
    ['/de-de/amalfikueste/positano/', '/de-de/amalfikueste/positano/'],
    ['/de-de/strände/amalfiküste/spiaggia-grande-positano/', '/de-de/strande/amalfikueste/spiaggia-grande-positano/'],
    ['/de-de/strände/amalfiküste/fiordo-di-furore/', '/de-de/straende/amalfikueste/fiordo-di-furore/'],
    ['/de-de/strände/inseln/marina-piccola-capri/', '/de-de/straende/islands/marina-piccola-capri/'],
    ['/de-de/spiagge/', '/de-de/straende/'],
    ['/es-es/costiera-amalfitana/', '/es-es/costa-amalfitana/'],
    ['/es-es/costiera-amalfitana/positano/', '/es-es/costa-amalfitana/positano/'],
    ['/es-es/costiera-amalfitana/amalfi/', '/es-es/costa-amalfitana/amalfi/'],
    ['/es-es/costiera-amalfitana/maiori/', '/es-es/costa-amalfitana/maiori/'],
    ['/es-es/costiera-amalfitana/ravello/', '/es-es/costa-amalfitana/ravello/'],
    ['/es-es/costiera-amalfitana/vietri-sul-mare/', '/es-es/costa-amalfitana/vietri-sul-mare/'],
    ['/es-es/costiera-amalfitana/minori/', '/es-es/costa-amalfitana/minori/'],
    ['/es-es/amalfi-coast/positano/', '/es-es/costa-amalfitana/positano/'],
    ['/es-es/amalfi-coast/amalfi/', '/es-es/costa-amalfitana/amalfi/'],
    ['/es-es/spiagge/', '/es-es/playas/'],
    ['/fr-fr/spiagge/', '/fr-fr/plages/'],

    // PENISOLA SORRENTINA
    ['/en-us/sorrento-peninsula/sorrento/', '/en-us/sorrento-peninsula/sorrento/'],
    ['/en-us/', '/en-us/sorrento-peninsula/massa-lubrense/'],
    ['/en-us/', '/en-us/sorrento-peninsula/sant-agnello/'],
    ['/en-us/', '/en-us/sorrento-peninsula/vico-equense/'],
    ['/fr-fr/peninsule-sorrentine/sorrente/', '/fr-fr/peninsule-sorrentine/sorrente/'],
    ['/fr-fr/peninsule-sorrentine/sorrent/', '/fr-fr/peninsule-sorrentine/sorrente/'],
    ['/de-de/sorrentinische-halbinsel/sorrento/', '/de-de/sorrento-peninsula/sorrento/'],
    ['/de-de/sorrentinische-halbinsel/sorrente/', '/de-de/sorrento-peninsula/sorrento/'],
    ['/es-es/peninsula-sorrentina/sorrente/', '/es-es/peninsula-sorrentina/sorrento/'],
    ['/es-es/peninsula-sorrentina/sorrent/', '/es-es/peninsula-sorrentina/sorrento/'],

    // DE-DE: sorrentiner-halbinsel → sorrentinische-halbinsel (beaches & events)
    ['/de-de/strande/sorrentinische-halbinsel/cala-mitigliano/', '/de-de/strande/sorrentinische-halbinsel/cala-mitigliano/'],
    ['/de-de/strande/sorrentinische-halbinsel/marina-del-cantone/', '/de-de/strande/sorrentinische-halbinsel/marina-del-cantone/'],
    ['/de-de/strande/sorrentinische-halbinsel/regina-giovanna/', '/de-de/strande/sorrentinische-halbinsel/regina-giovanna/'],
    ['/de-de/strande/sorrentinische-halbinsel/spiaggia-di-ieranto/', '/de-de/strande/sorrentinische-halbinsel/spiaggia-di-ieranto/'],
    ['/de-de/veranstaltungen/sorrentiner-halbinsel/festa-sant-antonino/', '/de-de/veranstaltungen/sorrentinische-halbinsel/festa-sant-antonino/'],
    ['/de-de/veranstaltungen/sorrentiner-halbinsel/gustamincanto-vico-equense/', '/de-de/veranstaltungen/sorrentinische-halbinsel/gustamincanto-vico-equense/'],
    ['/de-de/veranstaltungen/sorrentiner-halbinsel/madonna-della-libera/', '/de-de/veranstaltungen/sorrentinische-halbinsel/madonna-della-libera/'],
    ['/de-de/veranstaltungen/sorrentiner-halbinsel/sagra-limone-massa-lubrense/', '/de-de/veranstaltungen/sorrentinische-halbinsel/sagra-limone-massa-lubrense/'],
    ['/de-de/veranstaltungen/sorrentiner-halbinsel/sagra-melanzana-preazzano/', '/de-de/veranstaltungen/sorrentinische-halbinsel/sagra-melanzana-preazzano/'],
    ['/de-de/veranstaltungen/sorrentiner-halbinsel/sorrento-meeting-cultura/', '/de-de/veranstaltungen/sorrentinische-halbinsel/sorrento-meeting-cultura/'],

    // GUIDE & TRAGHETTI
    ['/en-us/guide/how-to-get-there/', '/en-us/guide/getting-here/'],
    ['/de-de/guida/anreise/', '/de-de/reisefuehrer/anreise/'],
    ['/de-de/guida/beste-reisezeit/', '/de-de/reisefuehrer/beste-reisezeit/'],
    ['/de-de/ratgeber/wie-man-anreist/', '/de-de/reisefuehrer/anreise/'],
    ['/de-de/reiseführer/faehren/', '/de-de/reisefuehrer/faehren/'],
    ['/de-de/quando-visitare/', '/de-de/reisefuehrer/beste-reisezeit/'],
    ['/fr-fr/guide/comment-arriver/', '/fr-fr/guide/comment-se-rendre/'],
    ['/fr-fr/guide/comment-sy-rendre/', '/fr-fr/guide/comment-se-rendre/'],
    ['/fr-fr/quando-visitare/', '/fr-fr/guide/quand-partir/'],
    ['/fr-fr/guide/quand-partir/', '/fr-fr/guide/quand-visiter/'],
    ['/es-es/guia/ferrys/', '/es-es/guia/ferries/'],
    ['/es-es/guia/traghetti/', '/es-es/guia/ferries/'],
    ['/es-es/quando-visitare/', '/es-es/guia/mejor-epoca-para-viajar/'],
    ['/en-us/beaches/sorrentine-peninsula/spiaggia-di-ieranto/', '/en-us/beaches/sorrentine-peninsula/spiaggia-di-ieranto/'],
    ['/en-us/beaches/sorrentine-peninsula/ieranto-bay/', '/en-us/beaches/sorrentine-peninsula/spiaggia-di-ieranto/'],
    ['/de-de/ratgeber/anreise/', '/de-de/ratgeber/anreise/'],
    ['/de-de/ratgeber/reisezeit/', '/de-de/ratgeber/reisezeit/'],
  ];

  // Build map from redirect rules
  for (const [source, destination] of redirectRules) {
    map[source] = destination;
  }

  return map;
}

/**
 * Risolvi una URL seguendo i redirect fino alla versione canonaca (200)
 * Se l'URL è source di un redirect, retorna la destinazione
 * Se no, retorna l'URL originale
 *
 * Questo assicura che gli hreflang puntino sempre a URL 200, mai a 301
 */
export function resolveCanonicalUrl(urlPath: string): string {
  // Segui i redirect fino a trovare la versione finale
  let current = urlPath;
  const visited = new Set<string>();
  const maxIterations = 5; // Evita loop infiniti
  let iterations = 0;

  while (iterations < maxIterations) {
    const target = redirectMap[current];
    if (!target) {
      // No redirect found, questo è il canonical URL
      return current;
    }

    if (visited.has(target)) {
      // Redirect loop detected, return current to avoid infinite loop
      return current;
    }

    visited.add(current);
    current = target;
    iterations++;
  }

  return current;
}
