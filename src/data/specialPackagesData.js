export const SPECIAL_PACKAGE_GROUPS = [
  { id: 'all', label: 'All Collections' },
  { id: 'people', label: 'People & Age' },
  { id: 'milestone', label: 'Milestones & Relationships' },
  { id: 'purpose', label: 'Purpose & Passion' },
  { id: 'style', label: 'Style & Pace' },
];

export const SPECIAL_PACKAGES = [
  {
    id: 'senior-citizen',
    slug: 'senior-citizen-packages',
    title: 'Senior Citizen Packages',
    group: 'people',
    badge: 'Unhurried Comfort · Golden Age',
    tagline: 'Thoughtfully paced journeys with lift-accessible hotels, gentle sightseeing & medical-ready care.',
    description:
      'Designed specifically for retired couples, parents, and senior travellers who want to explore India and abroad without early-morning rushes or exhausting transit days.',
    idealDuration: '5 – 9 Days',
    bestMonths: 'Oct – Mar · Apr – Jun (Hills)',
    pace: 'Relaxed & Easy',
    destinations: ['Kerala Backwaters', 'Varanasi & Prayagraj', 'Bhutan', 'Singapore Cruise', 'Switzerland Leisure'],
    highlights: [
      'Handpicked hotels with elevator/ground-floor room priority near attractions',
      'Relaxed morning departures (after breakfast) and shorter daily driving stretches',
      'Satvik, Jain, or low-spice comforting meal options coordinated in advance',
      '24×7 responsive ground desk & wheel-chair / airport meet-and-assist support',
    ],
    image: '/images/domestic-kerala.webp',
    alt: 'Serene backwater palms in Kerala ideal for relaxed senior citizen holidays',
    themeKeywords: ['senior', 'golden age', 'retired', 'parents', 'elder'],
  },
  {
    id: 'ladies-special',
    slug: 'ladies-special-tours',
    title: 'Ladies Special Tours',
    group: 'people',
    badge: 'All-Women Departures · Safe & Vibrant',
    tagline: 'Empowering, secure & joyful holidays crafted exclusively for women travellers, friends & mothers-daughters.',
    description:
      'Safe, warm, and high-bonding group escapes or boutique private holidays — featuring centrally located vetted hotels, shopping trails, cultural workshops, and lively evening gatherings.',
    idealDuration: '4 – 8 Days',
    bestMonths: 'Year-Round Departures',
    pace: 'Balanced & Social',
    destinations: ['Jaipur & Udaipur', 'Dubai Shopping & Desert', 'Bali Wellness', 'Goa', 'Kashmir Spring'],
    highlights: [
      'Female-first vetted luxury & boutique hotels in safe, central neighbourhoods',
      'Private escorted airport transfers & trusted local chauffeur verification',
      'Bazaar walks, heritage craft workshops, spa afternoons & gala celebrations',
      'Hassle-free twin-sharing matching available for solo women joining groups',
    ],
    image: '/images/domestic-rajasthan.webp',
    alt: 'Royal Rajasthan palace courtyard crafted for ladies special cultural tours',
    themeKeywords: ['ladies', 'women', 'girl', 'all-women', 'kitty'],
  },
  {
    id: 'honeymoon',
    slug: 'honeymoon-packages',
    title: 'Honeymoon Packages',
    group: 'milestone',
    badge: 'Privacy-First Romance',
    tagline: 'Intimate villas, scenic alpine rail journeys, sunset cruises & candlelight dining tailored for newlyweds.',
    description:
      'Unrushed, private itineraries where transfers are door-to-door, mornings begin late, and romantic touches — from floral suite turn-downs to couple spas — are pre-arranged seamlessly.',
    idealDuration: '5 – 10 Days',
    bestMonths: 'Nov – Apr · May – Sep (Europe/Bali)',
    pace: 'Unhurried & Intimate',
    destinations: ['Maldives', 'Switzerland', 'Bali', 'Mauritius', 'Kashmir', 'Greece (Santorini)'],
    highlights: [
      'Overwater villas, plunge-pool suites & lakeside heritage rooms',
      'Complimentary honeymoon cake, floral bed décor & sunset candlelight setups',
      'Slow-paced private sightseeing with dedicated driver or speedboat transfers',
      'Seamless visa documentation & flight seat-selection together for the couple',
    ],
    image: '/images/outbound-maldives.webp',
    alt: 'Turquoise Maldives overwater villas curated for honeymooners',
    themeKeywords: ['honeymoon', 'couple', 'romantic', 'newlywed'],
  },
  {
    id: 'family-holiday',
    slug: 'family-holiday-packages',
    title: 'Family Holiday Packages',
    group: 'people',
    badge: 'Multi-Generational Comfort',
    tagline: 'Balanced itineraries combining kids theme parks, gentle heritage walks & spacious connecting suites.',
    description:
      'Built so grandparents, parents, and children enjoy every mile together — pairing iconic wildlife or theme-park thrills with generous rest breaks and Indian dining familiarity.',
    idealDuration: '6 – 10 Days',
    bestMonths: 'Summer & Winter Vacations',
    pace: 'Steady & Kid-Friendly',
    destinations: ['Singapore', 'Dubai', 'Bali', 'Himachal & Kashmir', 'Australia', 'Thailand'],
    highlights: [
      'Connecting suites, twin-bedroom villas & family rooms with verified extra-bed comfort',
      'Priority-ticketed Universal Studios, safari parks, aquariums & interactive attractions',
      'Spacious AC Tempo Travellers, Urbanias, or private SUVs with ample luggage space',
      'Balanced mix of kid-favourite activities and scenic relaxation for elders',
    ],
    image: '/images/outbound-singapore.webp',
    alt: 'Singapore skyline gardens ideal for multi-generational family holidays',
    themeKeywords: ['family', 'kids', 'children', 'multi-gen'],
  },
  {
    id: 'friends-group',
    slug: 'friends-group-tours',
    title: 'Friends & Group Tours',
    group: 'milestone',
    badge: 'Sliding PAX Pricing · Convoy Ready',
    tagline: 'High-energy road trips, beach reunions, nightlife trails & group villa buyouts with tiered PAX savings.',
    description:
      'Perfect for college reunions, milestone birthdays, and group getaways — offering flexible group sizes (10 to 40+ guests), private party cruises, and transparent group-slab pricing.',
    idealDuration: '4 – 8 Days',
    bestMonths: 'Year-Round',
    pace: 'Active & Lively',
    destinations: ['Ladakh', 'Spiti Valley', 'Goa', 'Pattaya & Bangkok', 'Vietnam', 'South Korea'],
    highlights: [
      'Group-size PAX pricing slabs (10 / 20 / 30+ guests) to bring per-person costs down',
      'Private AC coaches, 4×4 convoys, yacht charters & hosted celebration dinners',
      'Beachfront villas, bonfire nights & local street-food/nightlife trail curation',
      '100% customisable schedules where everyone arrives smoothly on one plan',
    ],
    image: '/images/domestic-ladakh.webp',
    alt: 'High-altitude Ladakh mountain pass ready for friends group road trips',
    themeKeywords: ['friends', 'group', 'reunion', 'bachelor', 'bachelorette'],
  },
  {
    id: 'solo-travel',
    slug: 'solo-travel',
    title: 'Solo Travel',
    group: 'people',
    badge: 'Safe Boutique · Zero Awkwardness',
    tagline: 'Independent discovery with vetted single-occupancy boutique stays, metro rail passes & curated day walks.',
    description:
      'Whether recharging on your first international trip alone or checking dream countries off your list, our solo framework gives you total freedom backed by 24×7 human WhatsApp support.',
    idealDuration: '5 – 9 Days',
    bestMonths: 'Spring & Autumn',
    pace: 'Flexible & Self-Paced',
    destinations: ['Japan', 'South Korea', 'Vietnam', 'Himachal', 'Sikkim', 'France & Italy'],
    highlights: [
      'Centrally located, high-safety 4★ boutique properties & private rooms',
      'Point-to-point airport pickup + preloaded rail passes (JR Pass, Eurail, KTX)',
      'Join-in small-group cultural tours so you meet fellow travellers naturally',
      'Single-occupancy transparent costing with live local concierge backing',
    ],
    image: '/images/outbound-japan.webp',
    alt: 'Mount Fuji and scenic serene path crafted for confident solo travel in Japan',
    themeKeywords: ['solo', 'single occupancy', 'independent'],
  },
  {
    id: 'spiritual-tours',
    slug: 'spiritual-tours',
    title: 'Spiritual Tours',
    group: 'purpose',
    badge: 'Sacred Yatras · Darshan Assisted',
    tagline: '12 Jyotirlingas, Char Dham helicopters, Kashi–Ayodhya ghats & Himalayan monasteries handled seamlessly.',
    description:
      'Spiritual journeys require deep respect for timing, purity of meals, and physical comfort — from pre-dawn aarti boats and VIP darshan guidance to clean stays minutes from each shrine.',
    idealDuration: '4 – 22 Days',
    bestMonths: 'Sep – Apr · May – Oct (Chardham)',
    pace: 'Devotional & Supportive',
    destinations: ['12 Jyotirlingas & 04 Dhams', 'Kashi & Ayodhya', 'Kedarnath & Badrinath', 'Ujjain & Omkareshwar', 'Bhutan'],
    highlights: [
      'Hotels selected within close walking/shuttle radius of temples and ghats',
      'Helicopter shuttle integration (Kedarnath / Badrinath / Vaishno Devi)',
      'Pure vegetarian / Satvik / Jain meal coordination across highway & hill sectors',
      'Clear darshan timings, local priest / assistant coordination & buffer planning',
    ],
    image: '/images/domestic-uttarakhand.webp',
    alt: 'Sacred Himalayan valley temple circuit in Uttarakhand for spiritual journeys',
    themeKeywords: ['spiritual', 'pilgrimage', 'jyotirlinga', 'dham', 'yatra', 'temple', 'kedarnath', 'badrinath'],
  },
  {
    id: 'adventure-holidays',
    slug: 'adventure-holidays',
    title: 'Adventure Holidays',
    group: 'purpose',
    badge: '4×4 Expeditions · Treks & Marine',
    tagline: 'Winter Spiti snow circuits, Ladakh passes, glacier hikes, scuba reefs & northern lights chasing.',
    description:
      'High-adrenaline itineraries engineered with altitude acclimatisation, vetted mountain drivers, licensed dive masters, and realistic weather buffer days.',
    idealDuration: '5 – 12 Days',
    bestMonths: 'May – Sep · Dec – Feb (Winter)',
    pace: 'High Energy',
    destinations: ['Spiti Valley (4×4 Winter)', 'Ladakh', 'Iceland', 'New Zealand', 'Andaman & Maldives', 'Arctic / Norway'],
    highlights: [
      'Private 4×4 snow-ready SUVs with experienced native Himalayan drivers',
      'Acclimatisation-first routing with emergency buffer days built in',
      'Glacier walks, lagoon scuba/snorkelling, river rafting & quad-bike dunes',
      'Detailed thermal packing checklists & road/weather advisory updates',
    ],
    image: '/images/domestic-himachal-pradesh.webp',
    alt: 'Snow-dusted Himachal mountains and winding road for 4x4 adventure trips',
    themeKeywords: ['adventure', 'expedition', 'winter', 'trek', '4x4', 'spiti', 'safari'],
  },
  {
    id: 'luxury-holidays',
    slug: 'luxury-holidays',
    title: 'Luxury Holidays',
    group: 'style',
    badge: 'Palaces · Private Villas · First Class',
    tagline: 'Heritage Taj & Oberoi palaces, ultra-luxury pool suites, private yachts & white-glove concierge.',
    description:
      'Created for travellers who refuse compromises — delivering suite upgrades, private chauffeur-driven sedans, bespoke after-hours museum entries, and global five-star sanctuaries.',
    idealDuration: '5 – 12 Days',
    bestMonths: 'Year-Round Editorial',
    pace: 'Exclusive & Bespoke',
    destinations: ['Udaipur Palaces', 'Amalfi & Rome', 'Switzerland Alps', 'Maldives Private Island', 'Kenya Luxury Camps'],
    highlights: [
      'Iconic palace stays, Aman / Six Senses / Four Seasons & pool villa selections',
      'Business-class flight routing, airport lounge access & tarmac/VIP meet-and-greet',
      'Private yacht cruises, chartered helicopters & Michelin / sommelier table holds',
      'Single point-of-contact Senior Travel Designer throughout your journey',
    ],
    image: '/images/wedding-palace.webp',
    alt: 'Illuminated luxury lakeside palace suite glow for ultra-luxury holidays',
    themeKeywords: ['luxury', 'palace', 'vip', 'boutique', 'suite', 'villa'],
  },
  {
    id: 'weekend-getaways',
    slug: 'weekend-getaways',
    title: 'Weekend Getaways',
    group: 'style',
    badge: '2 – 4 Days · Quick Recharges',
    tagline: 'Short luxury drives & 1-hour flight escapes from Delhi NCR, Mumbai & Bengaluru with zero wasted hours.',
    description:
      'Maximum relaxation inside a long weekend — vetted drive times, seamless resort check-ins, nature trails, and curated dining without long airport layovers.',
    idealDuration: '2 – 4 Days',
    bestMonths: 'All Long Weekends',
    pace: 'Crisp & Refreshing',
    destinations: ['Jim Corbett', 'Rishikesh', 'Jaipur', 'Udaipur', 'Goa', 'Assam & Kaziranga'],
    highlights: [
      'Drivable sanctuaries within 4–6 hrs from Delhi NCR & quick 1-hr metro flights',
      'Boutique forest lodges, riverside spa resorts & beachfront cottages',
      'Friday evening / early Saturday departures engineered for maximum resort time',
      'Ready in 24 hours for sudden family or team long-weekend plans',
    ],
    image: '/images/domestic-goa.webp',
    alt: 'Golden twilight beach escape in Goa ideal for effortless weekend getaways',
    themeKeywords: ['weekend', 'short', 'getaway', '3 nights', '2 nights'],
  },
  {
    id: 'student-tours',
    slug: 'student-tours',
    title: 'Student Tours',
    group: 'people',
    badge: 'Campus · Educational · Budget Smart',
    tagline: 'Faculty-supervised heritage, science museum, university & outdoor leadership tours for schools & colleges.',
    description:
      'Safe, educational, and tightly coordinated large-group student programmes with strict teacher escort ratios, clean group hotels, buffet dining, and transparent per-student budgeting.',
    idealDuration: '3 – 8 Days',
    bestMonths: 'Sep – Mar · Academic Breaks',
    pace: 'Structured & Educational',
    destinations: ['Golden Triangle (Delhi–Agra–Jaipur)', 'Singapore Science & Edu', 'Himachal Camp', 'Gujarat Science City', 'USA Space Tour'],
    highlights: [
      'Safe centrally-monitored hotels with twin/triple/quad sharing for student batches',
      'Verified 44-seater luxury AC coaches with GPS tracking & dedicated tour coordinator',
      'Museum, heritage fort, planetarium, science-centre & campus-visit scheduling',
      'Hygienic buffet meals & complimentary ratios for accompanying faculty/wardens',
    ],
    image: '/images/inbound-india.webp',
    alt: 'Indian architectural monument heritage site visited on educational student tours',
    themeKeywords: ['student', 'college', 'school', 'educational', 'university', 'campus'],
  },
  {
    id: 'wellness-retreats',
    slug: 'wellness-retreats',
    title: 'Wellness Retreats',
    group: 'purpose',
    badge: 'Ayurveda · Yoga · Detox',
    tagline: 'Certified Panchakarma retreats, Himalayan yoga sanctuaries, spa villas & mindful digital detox stays.',
    description:
      'Step away from noise and restore rhythm through physician-guided Ayurveda, sunrise pranayama, sattvic organic cuisine, and tranquil spa architecture.',
    idealDuration: '5 – 14 Days',
    bestMonths: 'Oct – Apr · Monsoon Ayurveda (Jun–Sep)',
    pace: 'Mindful & Restorative',
    destinations: ['Rishikesh Himalayas', 'Kerala Ayurveda Resorts', 'Ubud Bali', 'Sri Lanka Tea Hills'],
    highlights: [
      'NABH / certified Ayurveda physicians & personalized Dosha consultation plans',
      'Daily yoga, sound healing, forest bathing & Ganga/backwater meditation settings',
      'Customised herbal teas, Ayurvedic dining & calm digital-free villa wings',
      'Pre-arranged retreat admissions + private airport transfers',
    ],
    image: '/images/outbound-bali.webp',
    alt: 'Lush green terrace sanctuary in Ubud Bali curated for yoga and wellness retreats',
    themeKeywords: ['wellness', 'ayurveda', 'yoga', 'retreat', 'spa', 'detox'],
  },
  {
    id: 'wildlife-safari',
    slug: 'wildlife-safari-specials',
    title: 'Wildlife & Safari Specials',
    group: 'purpose',
    badge: 'Naturalist-Led · Zone Permit Priority',
    tagline: 'Pre-booked core-zone tiger safaris in India & luxury Masai Mara / Kruger lodges tracked with veterans.',
    description:
      'Wildlife holidays live or die by safari permit zones — we handle early permit booking windows, open Gypsy/Land Cruiser scheduling, and conservation lodges in the finest parks.',
    idealDuration: '4 – 9 Days',
    bestMonths: 'Nov – Jun (India) · Jul – Oct (Africa)',
    pace: 'Dawn & Dusk Tracking',
    destinations: ['Ranthambore', 'Jim Corbett', 'Kaziranga (Assam)', 'Kenya (Masai Mara)', 'South Africa (Kruger)'],
    highlights: [
      'Advance Core Zone safari permit locking as soon as forest windows open',
      'Trusted naturalist guides & photographers-friendly open 4×4 jeeps',
      'Jungle tented camps, riverside machans & boutique bush lodges',
      'Seamless flight/rail-to-forest gate private vehicle transfers',
    ],
    image: '/images/outbound-kenya.webp',
    alt: 'Golden savannah horizon for naturalist-led Kenya wildlife safari packages',
    themeKeywords: ['wildlife', 'safari', 'national park', 'tiger', 'corbett', 'ranthambore', 'kenya'],
  },
  {
    id: 'photography-festival',
    slug: 'photography-festival-tours',
    title: 'Photography & Festival Tours',
    group: 'purpose',
    badge: 'Golden-Hour Timing · Cultural Icons',
    tagline: 'Sakura cherry blossoms, Iceland Northern Lights, Dev Deepavali ghats & Pushkar fair with unhurried framing.',
    description:
      'Timed precisely to celestial events, bloom forecasts, and iconic festivals — giving photographers and culture lovers front-row access during dawn & blue-hour light.',
    idealDuration: '5 – 10 Days',
    bestMonths: 'Festival & Bloom Calendars',
    pace: 'Light-Timed & Immersive',
    destinations: ['Japan & Korea Cherry Blossom', 'Iceland Northern Lights', 'Varanasi Dev Deepavali', 'Rajasthan Pushkar', 'Meghalaya'],
    highlights: [
      'Itineraries timed explicitly around sunrise, golden hour & aurora/bloom windows',
      'Festival VIP boat/terrace viewpoints & heritage village access',
      'Small agile transport groups so stopping for landscape shots is effortless',
      'Flexible meal timings around early-morning & late-night shoots',
    ],
    image: '/images/outbound-iceland.webp',
    alt: 'Dramatic Icelandic waterfall and misty cliffs for photography and aurora tours',
    themeKeywords: ['photography', 'festival', 'blossom', 'aurora', 'northern lights', 'cultural'],
  },
  {
    id: 'cruise-polar',
    slug: 'cruise-polar-voyages',
    title: 'Cruise & Polar Voyages',
    group: 'style',
    badge: 'Unpack Once · Ocean & Polar',
    tagline: 'Singapore mega-liners, Norwegian fjords, Mediterranean cruises & Antarctic expedition icebreakers.',
    description:
      'Wake up to a new harbour every morning without packing bags twice — spanning family-friendly Asian ocean cruises to ultra-rare Zodiac landings in Antarctica.',
    idealDuration: '4 – 14 Days',
    bestMonths: 'Nov – Mar (Antarctica/Asia) · May – Sep (Europe)',
    pace: 'Effortless & Scenic',
    destinations: ['Singapore Cruises', 'Norway Fjords', 'Greek Isles & Italy', 'Antarctica', 'Arctic Svalbard'],
    highlights: [
      'Balcony cabins, ocean-view staterooms & private butler suite reservations',
      'Pre-cruise & post-cruise hotel extensions plus port terminal transfers',
      'Zodiac shore landings, polar parkas & expedition naturalist briefings',
      'Complete multi-port visa guidance (Schengen multiple-entry, Singapore, etc.)',
    ],
    image: '/images/outbound-antarctica.webp',
    alt: 'Expedition vessel gliding past icy peaks for cruise and polar voyages',
    themeKeywords: ['cruise ship', 'ocean cruise', 'river cruise', 'cordelia', 'royal caribbean', 'polar', 'antarctica', 'arctic', 'fjord', 'voyage'],
  },
  {
    id: 'culinary-wine',
    slug: 'culinary-wine-trails',
    title: 'Culinary & Wine Trails',
    group: 'purpose',
    badge: 'Gastronomy · Vineyards · Heritage Kitchens',
    tagline: 'Tuscany olive estates, Paris patisserie walks, Rajasthani royal kitchens & Old Delhi food trails.',
    description:
      'Built for travellers who experience a destination through its kitchens, spice markets, and cellars — blending street classics with private chef dinners.',
    idealDuration: '4 – 9 Days',
    bestMonths: 'Harvest & Cool Seasons',
    pace: 'Savouring & Cultural',
    destinations: ['Italy (Florence & Naples)', 'France Vineyards', 'Delhi & Rajasthan Kitchens', 'Vietnam & Thailand'],
    highlights: [
      'Guided vineyard tastings, cheese cellars & farm-to-table estate lunches',
      'Hands-on cooking sessions with local home chefs & heritage spice masters',
      'Vetted hygienic heritage street-food walks & iconic skyline dining holds',
      'Easy dietary customisation (vegetarian / Jain-adapted regional tastings)',
    ],
    image: '/images/outbound-italy.webp',
    alt: 'Charming European terrace alley curated for culinary and wine journeys in Italy',
    themeKeywords: ['culinary', 'food trail', 'wine', 'gastronomy', 'vineyard'],
  },
];

/**
 * Auto-detects matching Special Package collection IDs from an itinerary's text & fields.
 */
export function detectSpecialCategoriesFromFields(source = {}) {
  // 1) If explicit Theme directly names a Special Category, respect it cleanly
  const explicitTheme = String(source.theme || '').trim().toLowerCase();
  if (explicitTheme && !/^(bespoke leisure|group tour|incentive travel)$/i.test(explicitTheme)) {
    const directMatches = SPECIAL_PACKAGES.filter(
      (col) =>
        explicitTheme.includes(col.title.toLowerCase()) ||
        col.themeKeywords.some((kw) => new RegExp(`\\b${kw.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}`, 'i').test(explicitTheme))
    ).map((col) => col.id);
    if (directMatches.length > 0) {
      return [...new Set(directMatches)];
    }
  }

  const daysText = Array.isArray(source.days)
    ? source.days
        .slice(0, 5)
        .map((d) => `${d.title || ''} ${d.summary || ''}`)
        .join(' ')
    : '';
  const hay = `${source.title || ''} ${explicitTheme} ${source.destinationName || ''} ${source.summary || ''} ${daysText} ${(source.rawText || '').slice(0, 1200)}`.toLowerCase();

  const matched = [];
  for (const col of SPECIAL_PACKAGES) {
    if (col.themeKeywords.some((kw) => new RegExp(`\\b${kw.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}`, 'i').test(hay))) {
      matched.push(col.id);
    }
  }

  if (matched.length === 0 && Number(source.nights) > 0 && Number(source.nights) <= 3) {
    matched.push('weekend-getaways');
  }
  if (matched.length === 0 && /group/i.test(hay)) {
    matched.push('friends-group');
  }

  return [...new Set(matched)];
}

/**
 * Checks if an itinerary belongs to a given Special Collection.
 * Explicit Admin selections (`specialCategories`) take precedence when present;
 * otherwise falls back to keyword detection on title/theme/summary.
 */
export function doesItineraryBelongToCollection(itinerary, collection) {
  if (!itinerary || !collection) return false;
  if (Array.isArray(itinerary.specialCategories)) {
    if (itinerary.specialCategoriesManual || itinerary.specialCategories.length > 0) {
      return itinerary.specialCategories.includes(collection.id);
    }
  }
  return detectSpecialCategoriesFromFields(itinerary).includes(collection.id);
}

