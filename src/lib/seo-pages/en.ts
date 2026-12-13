import type { SeoPage } from "./types";

// English guides for international markets (UK, US, Germany, Italy, Denmark,
// India and the Gulf). Keywords and demand come from Google Autocomplete
// (GB/US/IN/AE) and Google Ads Keyword Planner (those 10 countries,
// Dec 2025 – Nov 2026). Prices must match src/lib/tours.ts, src/lib/safaris.ts
// and the taxi-transfer page.

export const enSeoPages: SeoPage[] = [
  {
    slug: "things-to-do-in-zanzibar",
    locale: "en",
    alternate: { locale: "fr", slug: "que-faire-a-zanzibar" },
    keyword: "things to do in zanzibar",
    metaTitle: "15 Best Things to Do in Zanzibar (With Prices) | 2026 Guide",
    metaDescription:
      "The best things to do in Zanzibar: Stone Town, Prison Island tortoises, Mnemba dolphins, Safari Blue, sandbanks, Jozani Forest and a day safari. Prices, durations and local tips.",
    h1: "Things to Do in Zanzibar",
    subtitle: "15 experiences worth your time, with real prices from a local guide.",
    heroImage: "/images/nakupenda-beach-2.jpeg",
    heroAlt: "Nakupenda sandbank surrounded by turquoise water in Zanzibar",
    linkLabel: "15 best things to do in Zanzibar",
    intro: [
      "Zanzibar is far more than a beach. In a single week you can wander the alleys of a UNESCO-listed old town, meet 100-year-old giant tortoises, snorkel with turtles, watch dolphins at sunrise, eat grilled fish on a sandbank in the middle of the ocean and fly out for a day of safari.",
      "Below is our local shortlist of the things to do in Zanzibar that are genuinely worth it, with the per-person prices we charge (for 1–2 people; cheaper per person in groups). Every tour includes a local guide and hotel pick-up.",
    ],
    sections: [
      {
        heading: "1. Explore Stone Town, the historic heart of Zanzibar",
        paragraphs: [
          "Carved wooden doors, spice markets, the old slave market site and the Sultan's palaces: Stone Town mixes Swahili, Omani, Indian and European history in a maze of narrow streets. A three-hour guided walk gives you the stories behind the buildings without getting lost.",
          "In the evening, head to Forodhani Gardens for the seafront night food market: grilled seafood skewers, sugar-cane juice and the famous Zanzibar pizza.",
        ],
        bullets: [
          "Stone Town walking tour: €30 per person (3 hours)",
          "Forodhani Gardens night market: €25 per person (2 hours)",
        ],
        link: { href: "/excursion/stone-town", label: "See the Stone Town tour" },
      },
      {
        heading: "2. Meet the giant tortoises of Prison Island",
        paragraphs: [
          "A short boat ride from Stone Town, Changuu (Prison) Island is home to giant Aldabra tortoises, some well over a century old. You also visit the ruins of the old quarantine station, then swim and snorkel in clear water.",
        ],
        bullets: ["Prison Island: from €60 per person (private boat, entry and snorkel gear included)"],
        link: { href: "/excursion/prison-island", label: "See the Prison Island tour" },
      },
      {
        heading: "3. Snorkel and see dolphins at Mnemba Atoll",
        paragraphs: [
          "Mnemba Atoll off the north-east coast has the best snorkelling in Zanzibar: coral gardens, reef fish, turtles and, with luck, pods of dolphins. We go early, when the sea is calm, and we watch dolphins respectfully rather than chasing them.",
        ],
        bullets: ["Mnemba dolphins & snorkelling: from €50 per person (half day)"],
        link: { href: "/excursion/mnemba-island", label: "See the Mnemba tour" },
      },
      {
        heading: "4. Spend a day at sea on the Safari Blue",
        paragraphs: [
          "Zanzibar's classic full-day boat trip: a traditional dhow, snorkelling, a sandbank stop, the Kwale mangrove lagoon and a big seafood lunch on an island. Around eight to nine hours of easy, organised fun.",
        ],
        bullets: ["Safari Blue: from €60 per person (full day, lunch included)"],
        link: { href: "/excursion/safari-blue", label: "See the Safari Blue tour" },
      },
      {
        heading: "5. Picnic on Nakupenda sandbank",
        paragraphs: [
          "Nakupenda means \"I love you\" in Swahili. This pure white sandbank appears at low tide off Stone Town; you swim, snorkel and eat grilled fish and tropical fruit surrounded by turquoise water. Nakupenda Bis takes you to a quieter private sandbank for the full day.",
        ],
        bullets: [
          "Nakupenda sandbank: from €55 per person (half day)",
          "Nakupenda Bis private sandbank: from €75 per person (full day)",
        ],
        link: { href: "/excursion/nakupenda-beach", label: "See the Nakupenda tour" },
      },
      {
        heading: "6. See red colobus monkeys in Jozani Forest",
        paragraphs: [
          "Jozani-Chwaka Bay is Zanzibar's only national park and the home of the Zanzibar red colobus, a monkey found nowhere else. Walk the forest trails and the mangrove boardwalk in about two and a half hours; ideal with children.",
        ],
        bullets: ["Jozani Forest: from €35 per person (2.5 hours)"],
        link: { href: "/excursion/jozani-forest", label: "See the Jozani Forest tour" },
      },
      {
        heading: "7. Take a spice farm tour",
        paragraphs: [
          "Zanzibar is the \"Spice Island\". On a farm tour you see, smell and taste cloves, cinnamon, vanilla, nutmeg and pepper on the plant, followed by a tropical fruit tasting.",
        ],
        bullets: ["Spice farm tour: from €30 per person (half day)"],
        link: { href: "/excursion/spice-farm", label: "See the spice farm tour" },
      },
      {
        heading: "8. Swim in caves and lagoons in the south",
        paragraphs: [
          "The south-east hides some of Zanzibar's most beautiful swims: Maalum Cave's crystal-clear natural pool in Jambiani, Salaam Cave where you swim with turtles, the Blue Lagoon near Michamvi for snorkelling, and the small rocky cove of Mtende Beach.",
        ],
        bullets: [
          "Maalum Cave: €28 per person",
          "Salaam Cave: €25 per person",
          "Blue Lagoon: from €40 per person",
          "Mtende Beach: from €25 per person",
        ],
        link: { href: "/excursion/salaam-cave", label: "See the Salaam Cave tour" },
      },
      {
        heading: "9. Ride a quad bike or escape to a deserted island",
        paragraphs: [
          "Adventurous travellers love the three-hour quad tour through villages and bush tracks (€90 per person). For a slow day away from everything, Pungume Island in the south offers empty beaches and snorkelling (from €75 per person).",
        ],
        link: { href: "/excursion/quad-tour", label: "See the quad tour" },
      },
      {
        heading: "10. Go on safari from Zanzibar",
        paragraphs: [
          "There are no lions or elephants on Zanzibar itself, but mainland Tanzania is a short flight away. Our day trip to Mikumi National Park leaves in the morning and has you back at your hotel by evening.",
        ],
        link: { href: "/safari-from-zanzibar", label: "Read our safari from Zanzibar guide" },
      },
      {
        heading: "How many days do you need in Zanzibar?",
        paragraphs: [
          "Five to seven days covers the highlights: Stone Town and Prison Island, one sea trip (Mnemba or Safari Blue), Jozani plus a cave in the south, and several beach days. With ten days or more, add a safari and a quieter island day.",
          "Local tip: plan one excursion per day at most and schedule boat trips early in your stay, so there is room to move them if the weather turns.",
        ],
      },
    ],
    relatedTours: ["stone-town", "prison-island", "mnemba-island", "safari-blue", "nakupenda-beach", "jozani-forest", "spice-farm", "salaam-cave"],
    faqs: [
      {
        q: "What is Zanzibar best known for?",
        a: "White-sand beaches and turquoise water, the UNESCO-listed old town of Stone Town, its spice farms, and marine life such as dolphins and turtles.",
      },
      {
        q: "What are the best things to do in Zanzibar with kids?",
        a: "The giant tortoises on Prison Island, the monkeys of Jozani Forest, Nakupenda sandbank and swimming with turtles at Salaam Cave are all short, easy trips that children love.",
      },
      {
        q: "How much do tours in Zanzibar cost?",
        a: "Our tours range from €25 (Salaam Cave, Mtende Beach) to €90 (quad tour) per person. Popular choices are Stone Town at €30, Mnemba at €50 and Prison Island or Safari Blue at €60.",
      },
      {
        q: "Should I book Zanzibar tours in advance?",
        a: "It is not essential, but booking a few days ahead secures your date, especially in July–August and over Christmas. Message us on WhatsApp with your dates and hotel.",
      },
    ],
  },

  {
    slug: "best-time-to-visit-zanzibar",
    locale: "en",
    alternate: { locale: "fr", slug: "quand-partir-a-zanzibar" },
    keyword: "best time to visit zanzibar",
    metaTitle: "Best Time to Visit Zanzibar: Month-by-Month Weather Guide",
    metaDescription:
      "When is the best time to visit Zanzibar? Dry seasons, rainy months, sea temperature, dolphins and whales, Ramadan and safari timing explained month by month by a local guide.",
    h1: "Best Time to Visit Zanzibar",
    subtitle: "Beach, tours and safari: when to go, month by month.",
    heroImage: "/images/mtende-beach-1.jpeg",
    heroAlt: "Sunny day at Mtende Beach in Zanzibar",
    linkLabel: "Best time to visit Zanzibar",
    intro: [
      "Zanzibar sits just south of the equator, so it is warm all year (roughly 26–32°C) and the sea stays around 25–29°C. What really changes between seasons is the rain.",
      "The short answer: the best time to visit Zanzibar is June to October (dry and slightly cooler) and December to February (dry and hot). April and May are the wettest months.",
    ],
    sections: [
      {
        heading: "June to October: the best overall",
        paragraphs: [
          "The long dry season brings clear skies, lower humidity and pleasant temperatures. It is also the best time to combine Zanzibar with a Tanzanian safari, because animals gather around water sources on the mainland.",
          "July and August coincide with European school holidays, so book early. The southern trade wind (kusi) can make the east coast choppier, which kitesurfers in Paje love.",
        ],
      },
      {
        heading: "December to February: hot and calm",
        paragraphs: [
          "The second dry season is hotter (up to around 32°C) and more humid, with calm, clear water that is perfect for snorkelling at Mnemba, the Safari Blue and sandbank trips. Christmas and New Year are the busiest weeks of the year.",
        ],
      },
      {
        heading: "March to May: the long rains",
        paragraphs: [
          "The masika rains usually start in late March and peak in April and May, often as heavy downpours that can last several days. Some hotels close, prices drop and the island is very quiet. Travel is possible if you stay flexible with boat trips.",
        ],
      },
      {
        heading: "November: the short rains",
        paragraphs: [
          "The vuli rains come as short showers, often late in the day, with plenty of sunshine in between. November is a good-value month with few crowds.",
        ],
      },
      {
        heading: "Zanzibar weather month by month",
        bullets: [
          "January–February: hot, dry, calm sea — very good",
          "March: hot and humid, rains begin late in the month",
          "April–May: long rains — least favourable, lowest prices",
          "June: dry season returns, green landscapes — very good",
          "July–August: dry and pleasant, peak season — book early",
          "September–October: dry, sunny, fewer crowds — excellent",
          "November: short showers, lots of sun — good value",
          "December: hot, very popular over the holidays",
        ],
      },
      {
        heading: "When to see dolphins and whales",
        paragraphs: [
          "Dolphins live around Mnemba and the south of the island all year and are easiest to spot early in the morning on calm days. Humpback whales pass Zanzibar on their migration, usually between July and October.",
        ],
        link: { href: "/excursion/mnemba-island", label: "See the Mnemba dolphin tour" },
      },
      {
        heading: "Travelling during Ramadan",
        paragraphs: [
          "Zanzibar is predominantly Muslim. During Ramadan (dates change every year) some Stone Town restaurants close during the day, and it is respectful not to eat or drink in the street. Hotels and tours run as normal, and evenings after iftar are lively. Many visitors from the Gulf and India enjoy Eid holidays here.",
        ],
      },
    ],
    relatedTours: ["mnemba-island", "safari-blue", "nakupenda-bis", "stone-town"],
    faqs: [
      {
        q: "What is the best month to visit Zanzibar?",
        a: "September and October are our favourites: dry, sunny, a pleasant sea and fewer crowds than July and August. January and February are excellent too if you like it hot.",
      },
      {
        q: "When is the rainy season in Zanzibar?",
        a: "The long rains run from about late March to May, with April usually the wettest month. Short rains fall in November.",
      },
      {
        q: "When is the best time for a safari and Zanzibar?",
        a: "June to October, the dry season, when wildlife is easiest to see on the mainland and the island weather is ideal for finishing at the beach.",
      },
      {
        q: "Is Zanzibar hot all year?",
        a: "Yes. Daytime temperatures are usually between 26°C and 32°C, with the hottest months from December to March.",
      },
    ],
  },

  {
    slug: "safari-from-zanzibar",
    locale: "en",
    alternate: { locale: "fr", slug: "safari-depuis-zanzibar" },
    keyword: "safari from zanzibar",
    metaTitle: "Safari From Zanzibar: Day Trip & 2–3 Day Options With Prices",
    metaDescription:
      "How to do a safari from Zanzibar: Mikumi day trip by plane (€390), 3 days in Mikumi, Tarangire & Ngorongoro, Serengeti. Durations, prices, what's included and the best season.",
    h1: "Safari From Zanzibar",
    subtitle: "See Tanzania's wildlife in one, two or three days, then fly back to the beach.",
    heroImage: "/images/Day trip Safari 2.jpeg",
    heroAlt: "Game drive in Mikumi National Park on a safari from Zanzibar",
    linkLabel: "Safari from Zanzibar: day trip to 3 days",
    intro: [
      "Zanzibar has no big safari animals of its own, apart from the monkeys of Jozani Forest. To see lions, elephants, giraffes and zebras you head to mainland Tanzania, and from Zanzibar that is surprisingly easy, even in a single day.",
      "These are the safari options we organise with pick-up from your Zanzibar hotel, so you can choose by time and budget.",
    ],
    sections: [
      {
        heading: "Mikumi day trip safari by plane (€390)",
        paragraphs: [
          "The most popular choice when time is short. Your driver collects you around 5am, a light aircraft flies you straight into Mikumi National Park, and you spend the day on a 4x4 game drive with lunch in the park. You fly back in the late afternoon and are driven to your hotel.",
          "Mikumi is known for elephants, giraffes, zebras, buffaloes, wildebeest and hippos, and lions are seen regularly.",
        ],
        bullets: [
          "Price: €390 per person",
          "Included: hotel–airport transfers, return flight, park fees, 4x4 jeep, lunch and drinks",
        ],
        link: { href: "/safari", label: "See all our safaris" },
      },
      {
        heading: "3-day Mikumi safari (€350–€450)",
        paragraphs: [
          "For more time with the animals on a smaller budget, this trip travels by road via Dar es Salaam and Morogoro, with two nights near the park and game drives at dawn and dusk, the best hours for wildlife.",
        ],
        bullets: ["Price: €350–€450 per person depending on group size and accommodation"],
      },
      {
        heading: "Tarangire & Ngorongoro, 2 days / 1 night",
        paragraphs: [
          "Fly to Arusha for a game drive in Tarangire, famous for its elephant herds and baobab trees, stay overnight in Karatu, then descend into the Ngorongoro Crater, one of Africa's best places to see the Big Five. Back in Zanzibar on the evening of day two. Price on request.",
        ],
      },
      {
        heading: "Serengeti & Ngorongoro, 3 days / 2 nights",
        paragraphs: [
          "Tanzania's headline safari: the endless Serengeti plains with their big cats and, depending on the season, the Great Migration, followed by the Ngorongoro Crater. The most spectacular option from Zanzibar. Price on request depending on season and lodge level.",
        ],
      },
      {
        heading: "Which safari should you choose?",
        bullets: [
          "Only one day free: Mikumi by plane",
          "More time, smaller budget: 3-day Mikumi by road",
          "Big Five and the crater: Tarangire & Ngorongoro",
          "Once-in-a-lifetime: Serengeti & Ngorongoro",
        ],
      },
      {
        heading: "Tips for a safari from Zanzibar",
        bullets: [
          "Best season: June to October (dry season)",
          "Pack neutral colours, a light jacket for early mornings, a hat and sunscreen",
          "Light aircraft often limit luggage to about 15 kg in a soft bag",
          "Do the safari early in your trip and finish relaxing on the beach",
        ],
        link: { href: "/best-time-to-visit-zanzibar", label: "Best time to visit Zanzibar" },
      },
    ],
    relatedTours: ["jozani-forest", "spice-farm", "stone-town"],
    faqs: [
      {
        q: "Can you do a day safari from Zanzibar?",
        a: "Yes. The Mikumi day trip flies out in the morning and returns you to your hotel in the evening. It costs €390 per person including flights, park fees, the jeep and lunch.",
      },
      {
        q: "How much is a safari from Zanzibar?",
        a: "€390 for the Mikumi day trip by plane and €350–€450 for three days in Mikumi by road. Ngorongoro and Serengeti safaris are quoted on request depending on season and accommodation.",
      },
      {
        q: "Are there wild animals on Zanzibar island?",
        a: "Not the big safari animals. You can see red colobus monkeys in Jozani Forest, and turtles and dolphins at sea. For lions and elephants you need to go to the mainland.",
      },
      {
        q: "How long is the flight from Zanzibar to the safari parks?",
        a: "Light-aircraft flights to Mikumi and to Arusha (for Tarangire and Ngorongoro) are short, typically around an hour to an hour and a half, which is what makes a day safari possible.",
      },
    ],
  },

  {
    slug: "zanzibar-from-dubai",
    locale: "en",
    keyword: "zanzibar from dubai",
    metaTitle: "Zanzibar From Dubai: Flights, Visa, Halal Food & Tours (2026)",
    metaDescription:
      "Planning a Zanzibar trip from Dubai or the Gulf? Direct flights, travel time, visa and insurance basics, halal food, modest dress, the best season and tours with prices.",
    h1: "Zanzibar From Dubai and the Gulf",
    subtitle: "A short flight to a Muslim-majority island of beaches, history and halal food.",
    heroImage: "/images/forodhani-gardens-1.jpeg",
    heroAlt: "Forodhani Gardens on the Stone Town seafront in Zanzibar",
    linkLabel: "Zanzibar from Dubai & the Gulf",
    intro: [
      "Zanzibar has become a favourite short-haul escape for travellers from the UAE, Qatar, Oman and Saudi Arabia, and it is easy to see why: a direct flight of a few hours, a culture shaped by centuries of Omani rule, a population that is almost entirely Muslim, halal food everywhere and Indian Ocean beaches that rival the Maldives.",
      "Here is what Gulf travellers usually ask us before their first trip.",
    ],
    sections: [
      {
        heading: "Flights from Dubai, Doha and Muscat",
        paragraphs: [
          "flydubai flies direct from Dubai to Zanzibar, Qatar Airways flies direct from Doha, and Oman Air connects Muscat with Zanzibar. Direct flights from Dubai take roughly five and a half hours (check current airline schedules, as routes change). From Saudi Arabia, Kuwait and Bahrain, most travellers connect through Dubai, Doha or Muscat.",
          "Zanzibar is on East Africa Time (UTC+3): the same time as Doha and Riyadh, and one hour behind Dubai and Muscat.",
        ],
      },
      {
        heading: "Visa and travel insurance",
        paragraphs: [
          "Zanzibar is part of Tanzania, so Tanzanian visa rules apply. Many nationalities can apply for an e-visa online in advance or get a visa on arrival; requirements depend on your passport, so always check the official Tanzania Immigration e-visa website before you travel. Zanzibar also requires visitors to hold Zanzibar inbound travel insurance, which can be bought online before arrival.",
        ],
      },
      {
        heading: "Is Zanzibar halal-friendly?",
        paragraphs: [
          "Very. The vast majority of Zanzibaris are Muslim, so halal meat is the norm in local restaurants and street food, mosques are everywhere and you will hear the call to prayer across Stone Town.",
          "In Stone Town and villages, modest dress (shoulders and knees covered) is appreciated; swimwear is fine at hotels and on the beach.",
        ],
      },
      {
        heading: "Omani heritage in Stone Town",
        paragraphs: [
          "From the 19th century Zanzibar was ruled by Omani sultans, and the capital was even moved here from Muscat. In Stone Town you can see the House of Wonders, the Sultan's palace, Arab-style carved doors and the old fort. Our three-hour Stone Town walk covers this history, and the Forodhani night market is the perfect place to end the day.",
        ],
        link: { href: "/excursion/stone-town", label: "See the Stone Town tour" },
      },
      {
        heading: "A 4–5 day Zanzibar plan for Gulf travellers",
        bullets: [
          "Day 1: arrival, airport transfer to your hotel (Stone Town €15; Nungwi, Kendwa or Paje €35), sunset at Forodhani",
          "Day 2: Stone Town walking tour (€30) and Prison Island giant tortoises (€60)",
          "Day 3: dolphins and snorkelling at Mnemba (€50), afternoon on the beach",
          "Day 4: Safari Blue full day with seafood lunch (€60), or the Nakupenda sandbank (€55)",
          "Day 5: Jozani Forest monkeys (€35) or the spice farm (€30), then airport transfer",
        ],
        link: { href: "/taxi-transfer", label: "See airport transfer prices" },
      },
      {
        heading: "Best time to go from the Gulf",
        paragraphs: [
          "Zanzibar is an ideal summer escape: from June to October, when the Gulf is at its hottest, Zanzibar is dry with temperatures around 26–29°C. December to February is also dry. Eid holidays are popular, so book hotels and tours early.",
        ],
        link: { href: "/best-time-to-visit-zanzibar", label: "Best time to visit Zanzibar" },
      },
    ],
    relatedTours: ["stone-town", "prison-island", "mnemba-island", "safari-blue"],
    faqs: [
      {
        q: "How far is Zanzibar from Dubai?",
        a: "A direct flight from Dubai to Zanzibar takes roughly five and a half hours. flydubai operates direct flights.",
      },
      {
        q: "Is Zanzibar a Muslim country?",
        a: "Zanzibar is a semi-autonomous part of Tanzania, and the vast majority of its people are Muslim. Halal food, mosques and Islamic traditions are part of daily life.",
      },
      {
        q: "Do I need a visa for Zanzibar from the UAE?",
        a: "Visa requirements depend on your nationality, not your country of residence. Many travellers can apply for a Tanzanian e-visa online; check the official Tanzania Immigration website before booking.",
      },
      {
        q: "Is Zanzibar good for a family holiday from the Gulf?",
        a: "Yes. Short flights, halal food, calm beaches and easy half-day trips such as Prison Island's tortoises and Jozani's monkeys make it very family-friendly.",
      },
    ],
  },

  {
    slug: "zanzibar-tour-packages",
    locale: "en",
    keyword: "zanzibar tour packages",
    metaTitle: "Zanzibar Tour Packages: 3, 5 & 7-Day Itineraries With Prices",
    metaDescription:
      "Build your Zanzibar tour package: sample 3, 5 and 7-day itineraries with Stone Town, Prison Island, Mnemba, Safari Blue and a day safari. Transparent per-person prices, also for travellers from India.",
    h1: "Zanzibar Tour Packages",
    subtitle: "Sample 3, 5 and 7-day itineraries with transparent per-person prices.",
    heroImage: "/images/mnemba-island-3.jpeg",
    heroAlt: "Boat trip to Mnemba Atoll, part of a Zanzibar tour package",
    linkLabel: "Zanzibar tour packages (3–7 days)",
    intro: [
      "Instead of a fixed package with activities you do not want, we build your Zanzibar tour package from individual tours with clear prices. You stay at the hotel of your choice; we handle airport transfers, excursions and safaris with hotel pick-up every day.",
      "The itineraries below show typical combinations. Prices are per person for 1–2 travellers and become cheaper per person for groups and families.",
    ],
    sections: [
      {
        heading: "3-day Zanzibar package: the essentials (from €170 per person)",
        bullets: [
          "Day 1: airport transfer to Stone Town (€15), Stone Town walking tour (€30)",
          "Day 2: Prison Island giant tortoises and snorkelling (€60)",
          "Day 3: Mnemba Atoll dolphins and snorkelling (€50), transfer back to the airport (€15)",
        ],
        paragraphs: ["Total for tours and transfers: from €170 per person (1–2 people)."],
      },
      {
        heading: "5-day Zanzibar package: sea, history and nature (from €270 per person)",
        bullets: [
          "Day 1: airport transfer to Stone Town (€15), evening at the Forodhani night market (€25)",
          "Day 2: Stone Town walking tour (€30) and Prison Island (€60)",
          "Day 3: Safari Blue full day with seafood lunch (€60)",
          "Day 4: Jozani Forest red colobus monkeys (€35), afternoon at the beach",
          "Day 5: spice farm tour (€30), transfer to the airport (€15)",
        ],
        paragraphs: ["Total for tours and transfers: from €270 per person (1–2 people)."],
      },
      {
        heading: "7-day Zanzibar package with a day safari (from €710 per person)",
        bullets: [
          "Day 1: airport transfer to the north coast (€35)",
          "Day 2: Mnemba dolphins and snorkelling (€50)",
          "Day 3: day safari to Mikumi National Park by plane (€390)",
          "Day 4: rest day on the beach",
          "Day 5: Stone Town walking tour (€30) and Prison Island (€60)",
          "Day 6: Nakupenda Bis private sandbank (€75)",
          "Day 7: Jozani Forest (€35) on the way to the airport (€35)",
        ],
        paragraphs: ["Total for tours, safari and transfers: from €710 per person (1–2 people)."],
        link: { href: "/safari-from-zanzibar", label: "Read our safari from Zanzibar guide" },
      },
      {
        heading: "Zanzibar packages for travellers from India",
        paragraphs: [
          "Zanzibar is increasingly popular with Indian families and honeymooners, and Stone Town has a long Indian heritage you can still see in its merchant houses, brass-studded doors and temples. There are no direct flights from India; most travellers connect through Dubai, Doha, Muscat, Nairobi or Addis Ababa, or via Dar es Salaam followed by a short flight or ferry.",
          "Vegetarian and Jain meals can usually be arranged at hotels; tell us your dietary needs when you book and we will arrange them for trips that include lunch wherever possible. Indian passport holders should check the official Tanzania Immigration e-visa website for current visa rules before travelling.",
        ],
      },
      {
        heading: "What our packages include",
        bullets: [
          "Hotel pick-up and drop-off for every tour",
          "A local guide",
          "Boats, entry fees and snorkelling gear where listed on each tour",
          "Lunch on full-day sea trips and on the Mikumi safari",
          "One WhatsApp contact before and during your stay",
        ],
        paragraphs: ["Accommodation and international flights are not included, so you are free to choose them yourself."],
      },
    ],
    relatedTours: ["stone-town", "prison-island", "mnemba-island", "safari-blue", "jozani-forest", "nakupenda-bis"],
    faqs: [
      {
        q: "How much does a Zanzibar tour package cost?",
        a: "Tours and transfers start from about €170 per person for three days and €270 for five days. A seven-day package including the Mikumi day safari by plane starts from about €710 per person. Hotels and flights are booked separately.",
      },
      {
        q: "Can you customise a Zanzibar package?",
        a: "Yes, every package is built from individual tours, so you can swap, add or remove days. Tell us your dates, hotel and interests on WhatsApp.",
      },
      {
        q: "Are there Zanzibar packages from India?",
        a: "We do not sell flights, but we organise the entire ground programme for Indian travellers: transfers, tours, sandbank trips and safaris, with your dietary needs passed on to hotels and boat crews.",
      },
      {
        q: "How many days are enough for Zanzibar?",
        a: "Five days covers the highlights; seven days lets you add a safari and beach rest days.",
      },
    ],
  },

  {
    slug: "zanzibar-honeymoon",
    locale: "en",
    keyword: "zanzibar honeymoon",
    metaTitle: "Zanzibar Honeymoon Guide: Romantic Things to Do & Itinerary",
    metaDescription:
      "Plan a Zanzibar honeymoon: private sandbank picnics, sunset in Stone Town, dolphins at Mnemba, a day safari and the best time to go. Romantic itinerary with real prices.",
    h1: "Zanzibar Honeymoon Guide",
    subtitle: "Private sandbanks, sunsets and safaris: a romantic itinerary with real prices.",
    heroImage: "/images/nakupenda-beach-3.jpeg",
    heroAlt: "Private sandbank on a Zanzibar honeymoon",
    linkLabel: "Zanzibar honeymoon guide",
    intro: [
      "Turquoise water, white sand, spice-scented old streets and the option of a safari: Zanzibar is one of the world's great honeymoon destinations, and it suits couples from Europe, the US, India and the Gulf alike.",
      "Here are the romantic experiences our honeymoon couples love most, plus a simple seven-day plan.",
    ],
    sections: [
      {
        heading: "A private sandbank picnic",
        paragraphs: [
          "Nothing says honeymoon like a strip of white sand in the middle of the ocean, just for the two of you. On the Nakupenda Bis trip we take you to a quiet private sandbank for swimming, snorkelling and a seafood lunch. Fittingly, \"nakupenda\" means \"I love you\" in Swahili.",
        ],
        bullets: ["Nakupenda Bis private sandbank: from €75 per person (full day)"],
        link: { href: "/excursion/nakupenda-bis", label: "See the private sandbank trip" },
      },
      {
        heading: "Sunrise with dolphins at Mnemba",
        paragraphs: [
          "Set off early for Mnemba Atoll, snorkel over coral gardens and watch dolphins in the calm morning sea. It is the kind of memory you will talk about for years.",
        ],
        bullets: ["Mnemba dolphins & snorkelling: from €50 per person"],
        link: { href: "/excursion/mnemba-island", label: "See the Mnemba tour" },
      },
      {
        heading: "Sunset and street food in Stone Town",
        paragraphs: [
          "Wander the lanes of Stone Town with a guide in the late afternoon, then watch the sun set over the harbour and share grilled seafood at the Forodhani Gardens night market.",
        ],
        bullets: ["Stone Town walk: €30 per person; Forodhani night market: €25 per person"],
        link: { href: "/excursion/stone-town", label: "See the Stone Town tour" },
      },
      {
        heading: "A swim in a hidden cave",
        paragraphs: [
          "Maalum Cave in Jambiani is a limestone cave with a crystal-clear natural pool, limited visitor numbers and a garden restaurant: a peaceful, romantic half day.",
        ],
        bullets: ["Maalum Cave: €28 per person"],
        link: { href: "/excursion/maalum-cave", label: "See the Maalum Cave tour" },
      },
      {
        heading: "Add a safari to your honeymoon",
        paragraphs: [
          "Many couples combine bush and beach. Fly to Mikumi National Park for a day of game drives (€390 per person) or choose two to three days in Tarangire, Ngorongoro or the Serengeti before relaxing in Zanzibar.",
        ],
        link: { href: "/safari-from-zanzibar", label: "Read our safari from Zanzibar guide" },
      },
      {
        heading: "A 7-day Zanzibar honeymoon itinerary",
        bullets: [
          "Day 1: arrival and private transfer to your hotel; sunset drink",
          "Day 2: rest and spa day at your hotel",
          "Day 3: dolphins and snorkelling at Mnemba",
          "Day 4: Stone Town walk, sunset and the Forodhani night market",
          "Day 5: Nakupenda Bis private sandbank picnic",
          "Day 6: Maalum Cave swim and an afternoon on the south-east beaches",
          "Day 7: lazy morning, then transfer to the airport",
        ],
      },
      {
        heading: "Best time for a Zanzibar honeymoon",
        paragraphs: [
          "June to October and December to February are the dry seasons and the most reliable for beach weather. September and October combine sunshine with fewer crowds. If you add a safari, June to October is ideal for wildlife.",
        ],
        link: { href: "/best-time-to-visit-zanzibar", label: "Best time to visit Zanzibar" },
      },
    ],
    relatedTours: ["nakupenda-bis", "mnemba-island", "maalum-cave", "stone-town"],
    faqs: [
      {
        q: "Is Zanzibar good for a honeymoon?",
        a: "Yes. It combines beautiful beaches, warm sea, romantic sandbank and sunset trips, rich culture in Stone Town and easy access to a safari on the mainland.",
      },
      {
        q: "How many days do you need for a Zanzibar honeymoon?",
        a: "Seven days is ideal: enough for two or three special excursions and plenty of time to relax. Ten days or more lets you add a two to three-day safari.",
      },
      {
        q: "What is the most romantic thing to do in Zanzibar?",
        a: "A private sandbank picnic is our couples' favourite, followed by sunrise with dolphins at Mnemba and sunset in Stone Town.",
      },
      {
        q: "Is Zanzibar safe for honeymooners?",
        a: "Zanzibar is generally welcoming and relaxed for visitors. Use normal travel precautions, dress modestly in Stone Town and villages, and book tours and transfers with a known local operator.",
      },
    ],
  },
  {
    slug: "zanzibar-airport-transfer",
    locale: "en",
    alternate: { locale: "fr", slug: "transfert-aeroport-zanzibar" },
    keyword: "zanzibar airport transfer",
    metaTitle: "Zanzibar Airport Transfer & Taxi to Your Hotel | Private Driver",
    metaDescription:
      "Private Zanzibar airport and ferry port transfers to your hotel in Stone Town, Nungwi, Kendwa, Paje or Jambiani. Local drivers, name sign, air-conditioned cars, fixed price agreed in advance. Contact us 24/7 on WhatsApp.",
    h1: "Zanzibar Airport Transfer & Taxi Service",
    subtitle: "From the airport or the ferry port to your hotel, with a local driver waiting for you.",
    heroImage: "/images/taxi-new-1.jpeg",
    heroAlt: "Private taxi transfer car waiting for travellers in Zanzibar",
    linkLabel: "Zanzibar airport & ferry transfers",
    intro: [
      "After a long flight or a ferry crossing, the last thing you want is to haggle with taxi drivers. With AlSham, your driver is waiting for you with a name sign at Abeid Amani Karume International Airport (ZNZ) or at the Stone Town ferry terminal, and takes you straight to your hotel, wherever it is on the island.",
      "Prices are fixed and agreed in advance, per vehicle (not per person). You book in a few messages on WhatsApp, and we are available 24 hours a day, 7 days a week, including for late-night and early-morning flights.",
    ],
    sections: [
      {
        heading: "Airport transfers to every part of the island",
        paragraphs: [
          "We drive you from the airport to any hotel in Zanzibar. Prices are per vehicle and fixed before you travel: contact us on WhatsApp with your hotel and we will send you the price for your route.",
        ],
        bullets: [
          "Airport → Stone Town",
          "Airport → Nungwi",
          "Airport → Kendwa",
          "Airport → Paje",
          "Airport → Jambiani",
        ],
        link: { href: "/taxi-transfer", label: "Book your transfer" },
      },
      {
        heading: "Ferry port transfers (from Dar es Salaam)",
        paragraphs: [
          "Many travellers reach Zanzibar by fast ferry from Dar es Salaam, which arrives at the port in Stone Town. We meet you as you come out of the terminal, help with your luggage and drive you to your hotel in Stone Town or on the beaches of the north, east and south.",
          "Send us your ferry time and hotel name on WhatsApp and we will confirm the price for your route straight away.",
        ],
      },
      {
        heading: "Hotel-to-hotel transfers across the island",
        paragraphs: [
          "Splitting your stay between Stone Town and the beach, or between the north and the south? We also drive you from one hotel to the next, with a stop on the way if you like.",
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
        heading: "How long does the drive take?",
        paragraphs: [
          "The airport is only a few minutes from Stone Town. The beaches are further: count roughly one hour to Paje and Jambiani on the south-east coast, and a little over an hour to Nungwi and Kendwa in the north, depending on traffic.",
        ],
      },
      {
        heading: "What is included",
        bullets: [
          "Meet and greet with a name sign at arrivals or at the ferry terminal",
          "A private, air-conditioned vehicle just for your group",
          "An experienced local driver who knows every hotel on the island",
          "A fixed price agreed before you travel, with no surprises",
          "Help with your luggage",
          "Booking and support on WhatsApp, 24/7",
        ],
      },
      {
        heading: "How to book your transfer",
        bullets: [
          "Message us on WhatsApp with your flight or ferry time, hotel name and number of travellers",
          "We confirm the pick-up time, the vehicle and the price",
          "Your driver is waiting for you when you arrive",
        ],
      },
    ],
    relatedTours: ["stone-town", "prison-island", "mnemba-island", "safari-blue"],
    faqs: [
      {
        q: "How much is a taxi from Zanzibar airport to Stone Town?",
        a: "Prices are fixed per vehicle and agreed before you travel. Contact us on WhatsApp and we will send you the current price for your route.",
      },
      {
        q: "Can you take me from Zanzibar airport to Nungwi or Paje?",
        a: "Yes, we drive you from the airport to Nungwi, Kendwa, Paje, Jambiani or any other beach. Send us your hotel name on WhatsApp for the price.",
      },
      {
        q: "Is the price per person or per car?",
        a: "Per vehicle. The price is the same whether you travel alone or as a couple or family in the same car.",
      },
      {
        q: "Do you pick up from the ferry port in Stone Town?",
        a: "Yes. We meet you at the ferry terminal when you arrive from Dar es Salaam and drive you to your hotel anywhere on the island. Send us your ferry time on WhatsApp for a price.",
      },
      {
        q: "My flight lands at night. Can you still pick me up?",
        a: "Yes, we are available 24 hours a day, 7 days a week, including late-night and early-morning arrivals and departures.",
      },
      {
        q: "Do you also do departure transfers to the airport?",
        a: "Yes, we take you from your hotel to the airport or the ferry port at the same prices.",
      },
    ],
  },
  {
    slug: "zanzibar-car-rental",
    locale: "en",
    alternate: { locale: "fr", slug: "location-voiture-zanzibar" },
    keyword: "zanzibar car rental",
    metaTitle: "Zanzibar Car Rental | Sedan, 4x4 SUV & Minibus Hire",
    metaDescription:
      "Rent a car in Zanzibar from a local agency: sedan, 4x4 SUV or minibus for up to 6 people. Airport and hotel delivery, local driving permit arranged. Contact us on WhatsApp for prices.",
    h1: "Zanzibar Car Rental",
    subtitle: "Explore the whole island at your own pace, with a car delivered to you.",
    heroImage: "/images/taxi-transfer-1.jpeg",
    heroAlt: "Rental car ready to explore Zanzibar",
    linkLabel: "Zanzibar car rental",
    intro: [
      "Renting a car is the easiest way to explore Zanzibar on your own schedule: an early swim at Mtende, lunch in Paje, sunset in Nungwi. Our local rental service offers air-conditioned Toyota and Nissan vehicles, from a small sedan to a minibus for the whole family.",
      "We can hand over your car at the airport or your hotel, help you get the local driving permit, and answer your questions on WhatsApp throughout your stay.",
    ],
    sections: [
      {
        heading: "Our rental cars",
        paragraphs: ["All our vehicles are air-conditioned. Contact us on WhatsApp with your dates for the daily price."],
        bullets: [
          "Comfort 4x4 SUV (up to 2 passengers, ideal for dirt roads)",
          "Sedan (up to 2 passengers, ideal for couples)",
          "Minibus (up to 6 passengers, ideal for families and groups)",
        ],
        link: { href: "/car-rental", label: "See the cars and book" },
      },
      {
        heading: "What you need to rent a car",
        bullets: [
          "A valid driver's licence",
          "An ID document and your passport",
          "A local Zanzibar driving permit, which we help you get",
          "A signed rental contract before you leave",
          "A check of the vehicle together before departure (you are welcome to film it)",
        ],
      },
      {
        heading: "Airport and hotel delivery",
        paragraphs: [
          "Pick up your car as soon as you land at Abeid Amani Karume Airport, or have it brought to your hotel in Stone Town, Nungwi, Kendwa, Paje, Jambiani or anywhere else on the island. We are available 24/7.",
        ],
      },
      {
        heading: "Tips for driving in Zanzibar",
        bullets: [
          "Traffic drives on the left, as in the UK",
          "Keep your local permit, licence and rental contract in the car: police checkpoints are common",
          "Respect speed limits, especially through villages",
          "Some beach roads are unpaved: the 4x4 SUV is the most comfortable choice for them",
          "Fill up the tank in town before heading to quieter areas",
          "Avoid driving at night on unlit roads when you can",
        ],
      },
      {
        heading: "Rather not drive? Take a transfer",
        paragraphs: [
          "If you only need to get from the airport to your hotel, a private transfer with a local driver is often simpler, to Stone Town or any beach on the island.",
        ],
        link: { href: "/zanzibar-airport-transfer", label: "Read our airport transfer guide" },
      },
      {
        heading: "Where to go with your rental car",
        paragraphs: [
          "With a car you can combine several sights in one day: Jozani Forest and its red colobus monkeys, a spice farm, the caves of Maalum and Salaam in the south-east, the small cove of Mtende Beach and the long beaches of Paje and Jambiani.",
        ],
      },
    ],
    relatedTours: ["jozani-forest", "spice-farm", "salaam-cave", "mtende-beach"],
    faqs: [
      {
        q: "How much does it cost to rent a car in Zanzibar?",
        a: "It depends on the vehicle (sedan, Comfort 4x4 SUV or minibus for up to 6 people) and the length of your rental. Contact us on WhatsApp with your dates for a price.",
      },
      {
        q: "Do I need an international driving permit in Zanzibar?",
        a: "You need your valid driver's licence and a local Zanzibar driving permit. We help you get it when you rent the car.",
      },
      {
        q: "Can I pick up the rental car at Zanzibar airport?",
        a: "Yes, we can hand over the car at the airport when you land or deliver it to your hotel.",
      },
      {
        q: "Which side of the road do they drive on in Zanzibar?",
        a: "On the left, as in the UK and the rest of Tanzania.",
      },
      {
        q: "Is it easy to drive in Zanzibar?",
        a: "Yes, the main roads between Stone Town, the north and the south-east are paved and easy to follow. Drive carefully through villages, carry your documents for police checkpoints and choose a 4x4 for unpaved beach roads.",
      },
    ],
  },
];
