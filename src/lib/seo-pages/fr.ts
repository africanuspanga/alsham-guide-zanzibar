import type { SeoPage } from "./types";

// French guides for the France market. Keywords and demand come from Google
// Autocomplete (google.fr) and Google Ads Keyword Planner (France, Dec 2025 – Nov 2026).
// Prices quoted here must match src/lib/tours.ts, src/lib/safaris.ts and the
// taxi-transfer page.

export const frSeoPages: SeoPage[] = [
  {
    slug: "que-faire-a-zanzibar",
    locale: "fr",
    alternate: { locale: "en", slug: "things-to-do-in-zanzibar" },
    keyword: "que faire à zanzibar",
    metaTitle: "Que faire à Zanzibar ? 15 activités incontournables (avec prix)",
    metaDescription:
      "Que faire à Zanzibar en 2026 : Stone Town, Prison Island, dauphins à Mnemba, Safari Blue, Jozani, plages… 15 idées d'activités avec prix, durée et conseils d'un guide francophone local.",
    h1: "Que faire à Zanzibar ?",
    subtitle:
      "15 activités incontournables, avec les prix et les conseils de votre guide francophone sur place.",
    heroImage: "/images/nakupenda-beach-1.jpeg",
    heroAlt: "Banc de sable de Nakupenda à Zanzibar",
    linkLabel: "Que faire à Zanzibar : 15 activités",
    intro: [
      "Zanzibar ne se résume pas à ses plages de sable blanc. En une semaine, vous pouvez flâner dans les ruelles de Stone Town, nager au milieu des tortues, observer les dauphins au large de Mnemba, pique-niquer sur un banc de sable au milieu de l'océan et même partir en safari sur le continent.",
      "Voici notre sélection des activités qui valent vraiment le déplacement, classées par thème, avec le prix par personne que nous pratiquons (base 1 à 2 personnes, dégressif en groupe). Tous les prix sont en euros et incluent un guide local francophone.",
    ],
    sections: [
      {
        heading: "1. Visiter Stone Town, la vieille ville classée à l'UNESCO",
        paragraphs: [
          "Stone Town est le cœur historique de Zanzibar : portes sculptées, marchés aux épices, ancienne maison des Merveilles, cathédrale anglicane bâtie sur l'ancien marché aux esclaves… Une visite guidée de 3 heures permet de comprendre l'histoire swahilie, omanaise et indienne de l'île sans se perdre dans le labyrinthe des ruelles.",
          "Le soir, terminez aux jardins de Forodhani, où un marché de nuit propose brochettes, fruits de mer et la fameuse « pizza zanzibarite ».",
        ],
        bullets: [
          "Visite de Stone Town : 30 € par personne (3 heures)",
          "Jardins de Forodhani et marché de nuit : 25 € par personne (2 heures)",
        ],
        link: { href: "/excursion/stone-town", label: "Voir l'excursion Stone Town" },
      },
      {
        heading: "2. Rencontrer les tortues géantes de Prison Island",
        paragraphs: [
          "À 30 minutes de bateau de Stone Town, l'île de Changuu abrite des tortues géantes des Seychelles, dont certaines ont plus de 100 ans. On y visite aussi les ruines de l'ancienne station de quarantaine, puis on se baigne et on fait du snorkeling dans une eau turquoise.",
        ],
        bullets: ["Prison Island : à partir de 60 € par personne (bateau privé, entrée et masque inclus)"],
        link: { href: "/excursion/prison-island", label: "Voir l'excursion Prison Island" },
      },
      {
        heading: "3. Nager avec les dauphins et faire du snorkeling à Mnemba",
        paragraphs: [
          "L'atoll de Mnemba, au nord-est de l'île, est le meilleur spot de snorkeling de Zanzibar : coraux, poissons tropicaux, tortues et, avec un peu de chance, des groupes de dauphins. Nous partons tôt le matin, quand la mer est calme et les dauphins actifs, et nous respectons les animaux : on observe, on ne les poursuit pas.",
        ],
        bullets: ["Mnemba, dauphins et snorkeling : à partir de 50 € par personne (demi-journée)"],
        link: { href: "/excursion/mnemba-island", label: "Voir l'excursion Mnemba" },
      },
      {
        heading: "4. Passer une journée en mer avec le Safari Blue",
        paragraphs: [
          "Le Safari Blue est l'excursion la plus complète de Zanzibar : boutre traditionnel, snorkeling, banc de sable, lagon de mangroves de Kwale et grand déjeuner de fruits de mer sur une île. Comptez 8 à 9 heures, idéal pour une journée « vacances » sans rien organiser.",
        ],
        bullets: ["Safari Blue : à partir de 60 € par personne (journée complète, déjeuner inclus)"],
        link: { href: "/excursion/safari-blue", label: "Voir l'excursion Safari Blue" },
      },
      {
        heading: "5. Pique-niquer sur un banc de sable à Nakupenda",
        paragraphs: [
          "« Nakupenda » signifie « je t'aime » en swahili. Ce banc de sable immaculé apparaît à marée basse au large de Stone Town : on s'y baigne, on y déjeune de poisson grillé et de fruits frais, entouré d'eau turquoise. Pour plus de calme, la version Nakupenda Bis vous emmène sur un banc de sable privé.",
        ],
        bullets: [
          "Nakupenda : à partir de 55 € par personne (demi-journée)",
          "Nakupenda Bis, banc de sable privé : à partir de 75 € par personne (journée complète)",
        ],
        link: { href: "/excursion/nakupenda-beach", label: "Voir l'excursion Nakupenda" },
      },
      {
        heading: "6. Voir les singes colobes rouges de la forêt de Jozani",
        paragraphs: [
          "La forêt de Jozani est le seul parc national de Zanzibar. On y observe de près le colobe rouge, un singe que l'on ne trouve qu'ici, puis on marche sur une passerelle au cœur de la mangrove. Une sortie facile de 2 h 30, parfaite avec des enfants.",
        ],
        bullets: ["Forêt de Jozani : à partir de 35 € par personne (2 h 30)"],
        link: { href: "/excursion/jozani-forest", label: "Voir l'excursion Jozani" },
      },
      {
        heading: "7. Sentir, goûter et comprendre les épices",
        paragraphs: [
          "Zanzibar est surnommée « l'île aux épices ». Dans une ferme, vous découvrez la cannelle, la vanille, le clou de girofle ou la muscade directement sur la plante, avec dégustation de fruits tropicaux.",
        ],
        bullets: ["Ferme aux épices : à partir de 30 € par personne (demi-journée)"],
        link: { href: "/excursion/spice-farm", label: "Voir l'excursion Ferme aux épices" },
      },
      {
        heading: "8. Se baigner dans les grottes et les lagons du sud",
        paragraphs: [
          "Le sud-est de l'île cache des piscines naturelles étonnantes : la grotte de Maalum à Jambiani, la grotte de Salaam où l'on nage avec des tortues, le Blue Lagoon de Michamvi pour le snorkeling, et la plage de Mtende, une petite crique entourée de rochers.",
        ],
        bullets: [
          "Grotte de Maalum : 28 € par personne",
          "Grotte de Salaam : 25 € par personne",
          "Blue Lagoon : à partir de 40 € par personne",
          "Plage de Mtende : à partir de 25 € par personne",
        ],
        link: { href: "/excursion/maalum-cave", label: "Voir l'excursion Grotte de Maalum" },
      },
      {
        heading: "9. Explorer l'île en quad ou s'offrir une île déserte",
        paragraphs: [
          "Pour les plus aventureux, le tour en quad traverse villages et pistes de brousse pendant 3 heures (90 € par personne). Pour une journée hors du temps, l'île de Pungume, au sud, offre plages vides et snorkeling (à partir de 75 € par personne).",
        ],
        link: { href: "/excursion/quad-tour", label: "Voir le tour en quad" },
      },
      {
        heading: "10. Partir en safari depuis Zanzibar",
        paragraphs: [
          "Zanzibar est la porte d'entrée idéale pour voir les « Big Five » en Tanzanie. Le safari d'une journée à Mikumi part le matin en avion et vous ramène à votre hôtel le soir. Pour plus de temps sur place, nous organisons aussi des circuits de 2 à 3 jours à Tarangire, au Ngorongoro et dans le Serengeti.",
        ],
        link: { href: "/safari-depuis-zanzibar", label: "Lire notre guide du safari depuis Zanzibar" },
      },
      {
        heading: "Combien de jours faut-il à Zanzibar ?",
        paragraphs: [
          "En une semaine, vous pouvez combiner une journée à Stone Town et Prison Island, une sortie en mer (Mnemba ou Safari Blue), une demi-journée dans le sud (Jozani et une grotte) et plusieurs journées de plage. Avec 10 à 15 jours, ajoutez un safari et une journée sur une île plus isolée.",
          "Notre conseil : ne prévoyez pas plus d'une excursion par jour, et gardez les sorties en bateau pour le début du séjour, au cas où la météo obligerait à décaler.",
        ],
      },
    ],
    relatedTours: ["stone-town", "prison-island", "mnemba-island", "safari-blue", "nakupenda-beach", "jozani-forest", "spice-farm", "salaam-cave"],
    faqs: [
      {
        q: "Que faire à Zanzibar en une semaine ?",
        a: "Une semaine permet de voir l'essentiel : Stone Town et Prison Island le premier jour, une sortie en mer (Mnemba ou Safari Blue), la forêt de Jozani et une grotte du sud, puis plusieurs jours de plage. Ajoutez le safari d'une journée à Mikumi si vous voulez voir des animaux.",
      },
      {
        q: "Que faire à Zanzibar avec des enfants ?",
        a: "Les enfants adorent les tortues géantes de Prison Island, les singes de Jozani, le banc de sable de Nakupenda et la grotte de Salaam où l'on nage avec des tortues. Ces sorties sont courtes et se font en demi-journée.",
      },
      {
        q: "Quelle est l'excursion la plus populaire à Zanzibar ?",
        a: "Prison Island et le Safari Blue sont les plus demandées, suivies de Mnemba pour les dauphins et de la visite de Stone Town.",
      },
      {
        q: "Faut-il réserver ses excursions à l'avance ?",
        a: "Ce n'est pas obligatoire, mais réserver quelques jours avant garantit votre place, surtout en haute saison (juillet-août et fin décembre). Vous pouvez nous écrire sur WhatsApp pour fixer les dates.",
      },
    ],
  },

  {
    slug: "quand-partir-a-zanzibar",
    locale: "fr",
    alternate: { locale: "en", slug: "best-time-to-visit-zanzibar" },
    keyword: "quand partir à zanzibar",
    metaTitle: "Quand partir à Zanzibar ? Meilleure période mois par mois",
    metaDescription:
      "Quand partir à Zanzibar : saisons sèches, saison des pluies, température de l'eau, dauphins et baleines. Notre calendrier mois par mois pour choisir la meilleure période selon votre voyage.",
    h1: "Quand partir à Zanzibar ?",
    subtitle: "La meilleure période pour la plage, les excursions et le safari, mois par mois.",
    heroImage: "/images/mtende-beach-hero.jpeg",
    heroAlt: "Plage de Mtende à Zanzibar sous le soleil",
    linkLabel: "Quand partir à Zanzibar",
    intro: [
      "Zanzibar se trouve juste au sud de l'équateur : il y fait chaud toute l'année, entre 26 et 32 °C, et la mer reste à environ 25-29 °C. La vraie différence entre les saisons, ce sont les pluies.",
      "En résumé : la meilleure période pour partir à Zanzibar va de juin à octobre (saison sèche et un peu plus fraîche) et de décembre à février (saison sèche et chaude). Avril et mai sont les mois les plus pluvieux.",
    ],
    sections: [
      {
        heading: "Juin à octobre : la meilleure période",
        paragraphs: [
          "C'est la grande saison sèche. Le ciel est dégagé, l'air moins humide et les températures agréables (autour de 26-29 °C). C'est aussi la meilleure saison pour combiner Zanzibar avec un safari en Tanzanie, car les animaux se regroupent autour des points d'eau.",
          "Juillet et août correspondent aux vacances scolaires européennes : réservez hôtel et excursions à l'avance. Le vent de mousson du sud (kusi) peut rendre la mer plus agitée sur la côte est, ce qui ravit les kitesurfeurs de Paje.",
        ],
      },
      {
        heading: "Décembre à février : chaleur et mer d'huile",
        paragraphs: [
          "Deuxième saison sèche, plus chaude (jusqu'à 32 °C) et plus humide. La mer est souvent calme et très claire : excellent pour le snorkeling à Mnemba, le Safari Blue et les bancs de sable. Les fêtes de fin d'année sont la période la plus demandée de l'année.",
        ],
      },
      {
        heading: "Mars à mai : la saison des longues pluies",
        paragraphs: [
          "Les « masika » arrivent généralement fin mars et culminent en avril-mai. Il pleut souvent en grosses averses, parfois plusieurs jours de suite. Certains hôtels ferment, les prix baissent et l'île est très calme.",
          "On peut tout à fait voyager à cette période si l'on accepte une météo variable : gardez de la flexibilité pour les sorties en bateau.",
        ],
      },
      {
        heading: "Novembre : les petites pluies",
        paragraphs: [
          "Les « vuli » sont des averses courtes, souvent en fin de journée, avec beaucoup de soleil entre deux. Novembre est un bon compromis : peu de monde, des prix intéressants et une mer généralement agréable.",
        ],
      },
      {
        heading: "Le calendrier de Zanzibar mois par mois",
        bullets: [
          "Janvier, février : chaud et sec, mer calme — très bonne période",
          "Mars : de plus en plus chaud et humide, premières pluies en fin de mois",
          "Avril, mai : longues pluies — période la moins favorable, prix bas",
          "Juin : retour du sec, nature verdoyante — très bonne période",
          "Juillet, août : sec et agréable, haute saison — réservez tôt",
          "Septembre, octobre : sec, ensoleillé, moins de monde — excellente période",
          "Novembre : petites pluies, beaucoup de soleil — bon compromis",
          "Décembre : chaud, fêtes de fin d'année très demandées",
        ],
      },
      {
        heading: "Quand voir les dauphins et les baleines ?",
        paragraphs: [
          "Les dauphins sont présents toute l'année autour de Mnemba et au sud de l'île ; on les observe surtout tôt le matin, par mer calme. Les baleines à bosse passent au large de Zanzibar pendant leur migration, généralement entre juillet et octobre.",
        ],
        link: { href: "/excursion/mnemba-island", label: "Voir l'excursion dauphins à Mnemba" },
      },
      {
        heading: "Et le Ramadan ?",
        paragraphs: [
          "Zanzibar est une île très majoritairement musulmane. Pendant le Ramadan (dates différentes chaque année), certains restaurants de Stone Town ferment en journée et il est apprécié de ne pas manger ni boire dans la rue. Les hôtels et les excursions fonctionnent normalement, et les soirées de rupture du jeûne sont très animées.",
        ],
      },
    ],
    relatedTours: ["mnemba-island", "safari-blue", "nakupenda-bis", "stone-town"],
    faqs: [
      {
        q: "Quel est le meilleur mois pour aller à Zanzibar ?",
        a: "Septembre et octobre sont nos mois préférés : temps sec et ensoleillé, mer agréable et moins de monde qu'en juillet-août. Janvier et février sont aussi excellents si vous aimez la chaleur.",
      },
      {
        q: "Quelle est la meilleure période pour un safari et Zanzibar ?",
        a: "De juin à octobre : c'est la saison sèche, les animaux sont faciles à observer sur le continent et la météo est idéale pour finir à la plage.",
      },
      {
        q: "Peut-on partir à Zanzibar en avril ?",
        a: "Oui, mais c'est le mois le plus pluvieux. Les prix sont bas et l'île calme ; prévoyez des journées flexibles pour les excursions en bateau.",
      },
      {
        q: "Quelle est la température de l'eau à Zanzibar ?",
        a: "Elle varie environ de 25 °C en juillet-août à 29 °C entre décembre et mars : on se baigne avec plaisir toute l'année.",
      },
    ],
  },

  {
    slug: "safari-depuis-zanzibar",
    locale: "fr",
    alternate: { locale: "en", slug: "safari-from-zanzibar" },
    keyword: "safari depuis zanzibar",
    metaTitle: "Safari depuis Zanzibar : 1 jour, 2 jours ou 3 jours ? Prix et conseils",
    metaDescription:
      "Faire un safari depuis Zanzibar : safari d'une journée à Mikumi en avion (390 €), 3 jours à Mikumi, Tarangire & Ngorongoro, Serengeti. Durées, prix et conseils d'un guide francophone.",
    h1: "Safari depuis Zanzibar",
    subtitle: "Voir les animaux de Tanzanie en 1, 2 ou 3 jours, et rentrer dormir à la plage.",
    heroImage: "/images/Day trip Safari.jpeg",
    heroAlt: "Safari en jeep dans le parc national de Mikumi",
    linkLabel: "Safari depuis Zanzibar : 1 à 3 jours",
    intro: [
      "Il n'y a pas de grands animaux sauvages sur l'île de Zanzibar (en dehors des singes de Jozani) : pour voir lions, éléphants, girafes et zèbres, il faut traverser jusqu'au continent tanzanien. Bonne nouvelle, c'est facile, même pour une seule journée.",
      "Voici les formules que nous organisons au départ de votre hôtel à Zanzibar, avec un guide francophone, pour choisir selon votre temps et votre budget.",
    ],
    sections: [
      {
        heading: "Safari d'une journée à Mikumi en avion (390 €)",
        paragraphs: [
          "C'est la formule la plus populaire quand on a peu de temps. Le chauffeur vient vous chercher vers 5 h, un petit avion vous dépose directement dans le parc national de Mikumi, et vous partez en jeep 4x4 toute la journée, avec déjeuner dans le parc. Retour en avion en fin d'après-midi et transfert jusqu'à votre hôtel.",
          "Mikumi est réputé pour ses éléphants, girafes, zèbres, buffles, gnous et hippopotames ; les lions y sont régulièrement observés.",
        ],
        bullets: [
          "Prix : 390 € par personne",
          "Inclus : transferts hôtel-aéroport, vol aller-retour, entrée du parc, jeep 4x4, déjeuner et boissons",
        ],
        link: { href: "/safari", label: "Voir tous nos safaris" },
      },
      {
        heading: "Safari de 3 jours à Mikumi (350 € à 450 €)",
        paragraphs: [
          "Pour plus de temps avec les animaux à petit budget, cette formule passe par Dar es Salaam et Morogoro par la route, avec deux nuits près du parc. Vous profitez des safaris tôt le matin et en fin de journée, les meilleurs moments pour observer la faune.",
        ],
        bullets: ["Prix : 350 € à 450 € par personne selon le nombre de voyageurs et l'hébergement"],
      },
      {
        heading: "Tarangire et Ngorongoro en 2 jours / 1 nuit",
        paragraphs: [
          "Vol vers Arusha, safari dans le parc de Tarangire (célèbre pour ses troupeaux d'éléphants et ses baobabs), nuit à Karatu, puis descente dans le cratère du Ngorongoro, l'un des meilleurs endroits d'Afrique pour voir les Big Five. Retour à Zanzibar le soir du deuxième jour. Prix sur demande.",
        ],
      },
      {
        heading: "Serengeti et Ngorongoro en 3 jours / 2 nuits",
        paragraphs: [
          "Le grand classique de la Tanzanie : les plaines infinies du Serengeti, ses grands félins et, selon la saison, la grande migration des gnous, puis le cratère du Ngorongoro. C'est la formule la plus spectaculaire depuis Zanzibar. Prix sur demande selon la saison et le niveau de lodge.",
        ],
      },
      {
        heading: "Quelle formule choisir ?",
        bullets: [
          "Vous avez une seule journée : Mikumi en avion",
          "Petit budget et plus de temps : Mikumi 3 jours par la route",
          "Vous voulez les Big Five et le cratère : Tarangire & Ngorongoro",
          "Le safari de vos rêves : Serengeti & Ngorongoro",
        ],
      },
      {
        heading: "Nos conseils pour un safari depuis Zanzibar",
        bullets: [
          "Meilleure saison : de juin à octobre (saison sèche)",
          "Prévoyez des vêtements de couleur neutre, une veste pour le petit matin, chapeau et crème solaire",
          "Les vols intérieurs limitent souvent les bagages à 15 kg en sac souple",
          "Placez le safari au début du séjour et terminez par la plage",
        ],
        link: { href: "/quand-partir-a-zanzibar", label: "Quand partir à Zanzibar" },
      },
    ],
    relatedTours: ["jozani-forest", "spice-farm", "stone-town"],
    faqs: [
      {
        q: "Peut-on faire un safari d'une journée depuis Zanzibar ?",
        a: "Oui. Le safari d'une journée à Mikumi part en avion le matin et vous ramène à votre hôtel le soir. Il coûte 390 € par personne, vol, entrée du parc, jeep et déjeuner compris.",
      },
      {
        q: "Combien coûte un safari depuis Zanzibar ?",
        a: "Comptez 390 € pour la journée à Mikumi en avion, 350 à 450 € pour 3 jours à Mikumi par la route. Les safaris au Ngorongoro et au Serengeti sont sur devis selon la saison et l'hébergement.",
      },
      {
        q: "Y a-t-il des animaux sauvages sur l'île de Zanzibar ?",
        a: "Pas de grands mammifères de safari. On y voit les singes colobes rouges de la forêt de Jozani, des tortues et des dauphins en mer. Pour les lions et éléphants, il faut aller sur le continent.",
      },
      {
        q: "Peut-on organiser le safari en français ?",
        a: "Oui : toute l'organisation se fait en français avec nous, de la réservation au retour à votre hôtel. Si vous souhaitez un guide de safari francophone dans le parc, précisez-le à la réservation et nous vérifions la disponibilité.",
      },
    ],
  },

  {
    slug: "guide-francophone-zanzibar",
    locale: "fr",
    keyword: "guide francophone zanzibar",
    metaTitle: "Guide francophone à Zanzibar : excursions privées et prix",
    metaDescription:
      "Votre guide francophone à Zanzibar : excursions privées, safaris, transferts et location de voiture. Prix clairs (Prison Island 60 €, Mnemba 50 €, Stone Town 30 €), réservation sur WhatsApp.",
    h1: "Votre guide francophone à Zanzibar",
    subtitle: "Excursions, safaris et transferts organisés en français, avec des prix clairs.",
    heroImage: "/images/prison-island-1.jpeg",
    heroAlt: "Excursion avec un guide francophone à Prison Island, Zanzibar",
    linkLabel: "Guide francophone à Zanzibar",
    intro: [
      "AlSham Guide Zanzibar est une équipe locale de Zanzibar qui accompagne les voyageurs francophones. Nous parlons français et nous organisons tout votre séjour : excursions, safaris, transferts depuis l'aéroport et location de voiture.",
      "Avoir un guide qui parle votre langue change tout : vous comprenez l'histoire de Stone Town, vous posez vos questions librement et vous évitez les mauvaises surprises sur les prix.",
    ],
    sections: [
      {
        heading: "Pourquoi choisir un guide francophone local ?",
        bullets: [
          "Des explications complètes en français sur l'histoire, la culture swahilie et la nature",
          "Un seul interlocuteur sur WhatsApp, avant et pendant votre séjour",
          "Des prix clairs, annoncés à l'avance",
          "Des excursions privées ou en petit groupe, à votre rythme",
          "Des conseils honnêtes sur la météo, les marées et les meilleurs horaires",
        ],
      },
      {
        heading: "Nos tarifs d'excursions",
        paragraphs: [
          "Prix par personne pour 1 à 2 voyageurs. Les tarifs baissent à partir de 3 personnes.",
        ],
        bullets: [
          "Stone Town (3 h) : 30 €",
          "Ferme aux épices : 30 €",
          "Forêt de Jozani (2 h 30) : 35 €",
          "Mnemba, dauphins et snorkeling : 50 €",
          "Nakupenda, banc de sable : 55 €",
          "Prison Island : 60 €",
          "Safari Blue (journée, déjeuner inclus) : 60 €",
          "Nakupenda Bis, banc de sable privé : 75 €",
          "Pungume, île déserte : 75 €",
          "Tour en quad (3 h) : 90 €",
        ],
        link: { href: "/excursion", label: "Voir toutes les excursions" },
      },
      {
        heading: "Safaris, transferts et location de voiture",
        paragraphs: [
          "Au-delà des excursions, nous organisons le safari d'une journée à Mikumi en avion (390 €), des safaris de 2 à 3 jours au Ngorongoro et au Serengeti, les transferts depuis l'aéroport (Stone Town 15 €, Nungwi, Kendwa, Paje ou Jambiani 35 €) et la location de voiture.",
        ],
        link: { href: "/taxi-transfer", label: "Voir les tarifs des transferts" },
      },
      {
        heading: "Comment réserver votre guide ?",
        bullets: [
          "Écrivez-nous sur WhatsApp avec vos dates, votre hôtel et le nombre de voyageurs",
          "Nous vous proposons un programme et un prix total",
          "Vous confirmez, et nous venons vous chercher à votre hôtel le jour J",
        ],
      },
    ],
    relatedTours: ["prison-island", "mnemba-island", "stone-town", "safari-blue"],
    faqs: [
      {
        q: "Combien coûte un guide francophone à Zanzibar ?",
        a: "Le guide francophone est inclus dans le prix de nos excursions : par exemple 30 € pour la visite de Stone Town, 50 € pour Mnemba et 60 € pour Prison Island, par personne.",
      },
      {
        q: "Les excursions sont-elles privées ?",
        a: "Oui, nos excursions se font en privé ou en petit groupe. Vous choisissez l'heure de départ et le rythme de la journée.",
      },
      {
        q: "Venez-vous nous chercher à l'hôtel ?",
        a: "Oui, nous venons vous chercher à votre hôtel partout sur l'île. Le transfert depuis l'aéroport coûte 15 € vers Stone Town et 35 € vers Nungwi, Kendwa, Paje ou Jambiani.",
      },
      {
        q: "Peut-on réserver plusieurs excursions en même temps ?",
        a: "Oui, et c'est souvent le plus simple : envoyez-nous vos dates et vos envies sur WhatsApp, nous vous proposons un programme jour par jour avec le prix total.",
      },
    ],
  },
  {
    slug: "transfert-aeroport-zanzibar",
    locale: "fr",
    alternate: { locale: "en", slug: "zanzibar-airport-transfer" },
    keyword: "transfert aéroport zanzibar",
    metaTitle: "Transfert aéroport Zanzibar et taxi vers votre hôtel | Chauffeur privé",
    metaDescription:
      "Transfert privé depuis l'aéroport ou le port de ferry de Zanzibar jusqu'à votre hôtel à Stone Town, Nungwi, Kendwa, Paje ou Jambiani. Chauffeur local, panneau nominatif, prix fixe annoncé à l'avance. Contactez-nous 24h/24 sur WhatsApp.",
    h1: "Transfert aéroport et taxi à Zanzibar",
    subtitle: "De l'aéroport ou du port de ferry jusqu'à votre hôtel, avec un chauffeur local qui vous attend.",
    heroImage: "/images/taxi-new-1.jpeg",
    heroAlt: "Voiture de transfert privé qui attend les voyageurs à Zanzibar",
    linkLabel: "Transferts aéroport et ferry à Zanzibar",
    intro: [
      "Après un long vol ou une traversée en ferry, pas besoin de négocier avec les taxis. Avec AlSham, votre chauffeur vous attend avec un panneau à votre nom à l'aéroport international Abeid Amani Karume (ZNZ) ou au terminal des ferries de Stone Town, et vous conduit directement à votre hôtel, partout sur l'île.",
      "Les prix sont fixes et annoncés à l'avance, par véhicule (et non par personne). La réservation se fait en quelques messages sur WhatsApp, et nous sommes disponibles 24h/24 et 7j/7, y compris pour les vols tard le soir ou tôt le matin.",
    ],
    sections: [
      {
        heading: "Transferts depuis l'aéroport vers toute l'île",
        paragraphs: ["Nous vous conduisons de l'aéroport à n'importe quel hôtel de Zanzibar. Les prix sont par véhicule et fixés avant le départ : contactez-nous sur WhatsApp avec le nom de votre hôtel et nous vous envoyons le prix de votre trajet."],
        bullets: [
          "Aéroport → Stone Town",
          "Aéroport → Nungwi",
          "Aéroport → Kendwa",
          "Aéroport → Paje",
          "Aéroport → Jambiani",
        ],
        link: { href: "/taxi-transfer", label: "Réserver votre transfert" },
      },
      {
        heading: "Transfert depuis le port de ferry (arrivée de Dar es Salaam)",
        paragraphs: [
          "Beaucoup de voyageurs arrivent à Zanzibar en ferry rapide depuis Dar es Salaam, au port de Stone Town. Nous vous accueillons à la sortie du terminal, vous aidons avec vos bagages et vous conduisons à votre hôtel à Stone Town ou sur les plages du nord, de l'est et du sud.",
          "Envoyez-nous l'heure de votre ferry et le nom de votre hôtel sur WhatsApp : nous vous confirmons le prix de votre trajet tout de suite.",
        ],
      },
      {
        heading: "Transferts d'hôtel à hôtel sur toute l'île",
        paragraphs: [
          "Vous partagez votre séjour entre Stone Town et la plage, ou entre le nord et le sud ? Nous vous conduisons aussi d'un hôtel à l'autre, avec un arrêt en route si vous le souhaitez.",
        ],
        bullets: [
          "Stone Town → Nungwi",
          "Stone Town → Paje",
          "Stone Town → Kiwengwa",
          "Nungwi → Paje / Jambiani",
          "Nungwi → Kizimkazi",
          "Nungwi → Michamvi",
          "Nungwi → Makunduchi",
        ],
      },
      {
        heading: "Combien de temps dure le trajet ?",
        paragraphs: [
          "L'aéroport n'est qu'à quelques minutes de Stone Town. Les plages sont plus loin : comptez environ une heure pour Paje et Jambiani sur la côte sud-est, et un peu plus d'une heure pour Nungwi et Kendwa au nord, selon la circulation.",
        ],
      },
      {
        heading: "Ce qui est inclus",
        bullets: [
          "Accueil avec panneau nominatif à l'aéroport ou au terminal des ferries",
          "Un véhicule privé et climatisé, rien que pour vous",
          "Un chauffeur local expérimenté qui connaît tous les hôtels de l'île",
          "Un prix fixe convenu avant le départ, sans surprise",
          "Aide pour vos bagages",
          "Réservation et assistance sur WhatsApp, 24h/24",
        ],
      },
      {
        heading: "Comment réserver votre transfert ?",
        bullets: [
          "Écrivez-nous sur WhatsApp avec l'heure de votre vol ou de votre ferry, votre hôtel et le nombre de voyageurs",
          "Nous confirmons l'heure de prise en charge, le véhicule et le prix",
          "Votre chauffeur vous attend à votre arrivée",
        ],
      },
    ],
    relatedTours: ["stone-town", "prison-island", "mnemba-island", "safari-blue"],
    faqs: [
      {
        q: "Combien coûte un taxi de l'aéroport de Zanzibar à Stone Town ?",
        a: "Les prix sont fixés par véhicule et annoncés avant le départ. Contactez-nous sur WhatsApp et nous vous envoyons le prix actuel de votre trajet.",
      },
      {
        q: "Pouvez-vous nous conduire de l'aéroport à Nungwi ou à Paje ?",
        a: "Oui, nous vous conduisons de l'aéroport à Nungwi, Kendwa, Paje, Jambiani ou toute autre plage. Envoyez-nous le nom de votre hôtel sur WhatsApp pour connaître le prix.",
      },
      {
        q: "Le prix est-il par personne ou par voiture ?",
        a: "Par véhicule. Le prix est le même que vous voyagiez seul, en couple ou en famille dans la même voiture.",
      },
      {
        q: "Venez-vous nous chercher au port de ferry de Stone Town ?",
        a: "Oui. Nous vous accueillons au terminal des ferries à votre arrivée de Dar es Salaam et vous conduisons à votre hôtel partout sur l'île. Envoyez-nous l'heure de votre ferry sur WhatsApp pour connaître le prix.",
      },
      {
        q: "Mon vol arrive de nuit, pouvez-vous quand même venir ?",
        a: "Oui, nous sommes disponibles 24h/24 et 7j/7, y compris pour les arrivées et départs tard le soir ou tôt le matin.",
      },
      {
        q: "Faites-vous aussi les transferts retour vers l'aéroport ?",
        a: "Oui, nous vous conduisons de votre hôtel à l'aéroport ou au port de ferry aux mêmes tarifs.",
      },
    ],
  },
  {
    slug: "location-voiture-zanzibar",
    locale: "fr",
    alternate: { locale: "en", slug: "zanzibar-car-rental" },
    keyword: "location voiture zanzibar",
    metaTitle: "Location de voiture à Zanzibar | Berline, 4x4 SUV et minibus",
    metaDescription:
      "Louez une voiture à Zanzibar auprès d'une agence locale : berline, 4x4 SUV ou minibus jusqu'à 6 personnes. Livraison à l'aéroport ou à l'hôtel, permis local organisé. Contactez-nous sur WhatsApp pour les prix.",
    h1: "Location de voiture à Zanzibar",
    subtitle: "Explorez toute l'île à votre rythme, avec une voiture livrée là où vous êtes.",
    heroImage: "/images/taxi-transfer-1.jpeg",
    heroAlt: "Voiture de location prête pour explorer Zanzibar",
    linkLabel: "Location de voiture à Zanzibar",
    intro: [
      "Louer une voiture est le moyen le plus simple de découvrir Zanzibar à votre rythme : une baignade matinale à Mtende, un déjeuner à Paje, le coucher de soleil à Nungwi. Notre service de location local propose des Toyota et Nissan climatisées, de la petite berline au minibus pour toute la famille.",
      "Nous pouvons vous remettre la voiture à l'aéroport ou à votre hôtel, vous aider à obtenir le permis de conduire local et répondre à vos questions sur WhatsApp pendant tout votre séjour.",
    ],
    sections: [
      {
        heading: "Nos voitures de location",
        paragraphs: ["Tous nos véhicules sont climatisés. Contactez-nous sur WhatsApp avec vos dates pour connaître le prix par jour."],
        bullets: [
          "Comfort 4x4 SUV (jusqu'à 2 passagers, idéal pour les pistes)",
          "Berline (jusqu'à 2 passagers, idéale pour les couples)",
          "Minibus (jusqu'à 6 passagers, idéal pour les familles et groupes)",
        ],
        link: { href: "/car-rental", label: "Voir les véhicules et réserver" },
      },
      {
        heading: "Les documents nécessaires",
        bullets: [
          "Un permis de conduire valide",
          "Une pièce d'identité et votre passeport",
          "Le permis de conduire local de Zanzibar, que nous vous aidons à obtenir",
          "Un contrat de location signé avant le départ",
          "Une vérification du véhicule ensemble avant de partir (vous pouvez filmer)",
        ],
      },
      {
        heading: "Livraison à l'aéroport et à l'hôtel",
        paragraphs: [
          "Récupérez votre voiture dès votre arrivée à l'aéroport Abeid Amani Karume, ou faites-la livrer à votre hôtel à Stone Town, Nungwi, Kendwa, Paje, Jambiani ou ailleurs sur l'île. Nous sommes disponibles 24h/24.",
        ],
      },
      {
        heading: "Conseils pour conduire à Zanzibar",
        bullets: [
          "On roule à gauche, comme au Royaume-Uni",
          "Gardez dans la voiture votre permis local, votre permis et le contrat : les contrôles de police sont fréquents",
          "Respectez les limitations de vitesse, surtout dans les villages",
          "Certaines routes de plage ne sont pas goudronnées : le 4x4 SUV est alors le plus confortable",
          "Faites le plein en ville avant de partir vers les zones plus isolées",
          "Évitez autant que possible de rouler de nuit sur les routes non éclairées",
        ],
      },
      {
        heading: "Vous préférez ne pas conduire ? Prenez un transfert",
        paragraphs: [
          "Si vous voulez seulement aller de l'aéroport à votre hôtel, un transfert privé avec un chauffeur local est souvent plus simple, vers Stone Town ou n'importe quelle plage de l'île.",
        ],
        link: { href: "/transfert-aeroport-zanzibar", label: "Lire notre guide des transferts aéroport" },
      },
      {
        heading: "Où aller avec votre voiture de location ?",
        paragraphs: [
          "En voiture, vous pouvez combiner plusieurs visites dans la même journée : la forêt de Jozani et ses colobes roux, une ferme aux épices, les grottes de Maalum et de Salaam au sud-est, la petite crique de Mtende et les longues plages de Paje et Jambiani.",
        ],
      },
    ],
    relatedTours: ["jozani-forest", "spice-farm", "salaam-cave", "mtende-beach"],
    faqs: [
      {
        q: "Combien coûte la location d'une voiture à Zanzibar ?",
        a: "Cela dépend du véhicule (berline, Comfort 4x4 SUV ou minibus jusqu'à 6 personnes) et de la durée de location. Contactez-nous sur WhatsApp avec vos dates pour obtenir un prix.",
      },
      {
        q: "Faut-il un permis international pour conduire à Zanzibar ?",
        a: "Il vous faut votre permis de conduire valide et un permis de conduire local de Zanzibar. Nous vous aidons à l'obtenir au moment de la location.",
      },
      {
        q: "Peut-on récupérer la voiture à l'aéroport de Zanzibar ?",
        a: "Oui, nous pouvons vous remettre la voiture à l'aéroport à votre arrivée ou la livrer à votre hôtel.",
      },
      {
        q: "De quel côté roule-t-on à Zanzibar ?",
        a: "À gauche, comme au Royaume-Uni et dans le reste de la Tanzanie.",
      },
      {
        q: "Est-il facile de conduire à Zanzibar ?",
        a: "Oui, les routes principales entre Stone Town, le nord et le sud-est sont goudronnées et faciles à suivre. Roulez prudemment dans les villages, gardez vos papiers pour les contrôles de police et choisissez un 4x4 pour les pistes de plage.",
      },
    ],
  },
];
