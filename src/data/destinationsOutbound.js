export const OUTBOUND_REGIONS = [
  'All Regions',
  'Europe',
  'Southeast Asia',
  'East Asia',
  'Middle East',
  'Indian Ocean',
  'Africa',
  'North America',
  'South America',
  'Australia & Oceania',
  'Arctic',
  'Antarctica',
];

export const OUTBOUND_DESTINATIONS = [
  {
    slug: 'switzerland',
    category: 'outbound',
    journeyType: 'Outbound',
    name: 'Switzerland',
    region: 'Europe',
    tagline: 'Glacier-fed lakes, cogwheel mountain railways, and storybook alpine villages.',
    bestTime: 'April – October & December – March (Winter)',
    idealDuration: '6 – 10 Days',
    heroImage:
      'https://upload.wikimedia.org/wikipedia/commons/e/eb/Lauterbrunnen-valley.jpg',
    heroAlt: 'Steep alpine cliffs, waterfalls, and timber chalets in Lauterbrunnen Valley, Switzerland',
    editorialIntro:
      'Switzerland turns scenic transit into an art form. Ride panoramic rail routes across snow-dusted passes, wake to Lake Lucerne and Interlaken reflections, and ascend Jungfraujoch, Titlis, or Matterhorn Glacier Paradise with meticulously timed connections.',
    highlights: [
      'Swiss Travel Pass and Glacier Express / GoldenPass panoramic rail itineraries',
      'Interlaken, Grindelwald, and Lauterbrunnen valley alpine excursions',
      'Lake Lucerne paddle steamers and Mount Pilatus / Mount Titlis',
      'Zermatt car-free alpine village and Gornergrat Matterhorn views',
    ],
    experiences: [
      {
        title: 'Panoramic Rail & Alpine Hotels',
        detail: 'First-class scenic trains paired with lakefront and mountain-view boutique properties.',
      },
      {
        title: 'Geneva, Montreux & Lavaux Vineyards',
        detail: 'UNESCO terraced vineyards above Lake Geneva and Chillon Castle excursions.',
      },
    ],
    gallery: [
      {
        src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b7/View_to_Lauterbrunnen_valley_at_M%C3%BCrren%2C_Bern%2C_Switzerland%2C_2012_August.jpg/1920px-View_to_Lauterbrunnen_valley_at_M%C3%BCrren%2C_Bern%2C_Switzerland%2C_2012_August.jpg',
        alt: 'Highland view toward the Bernese Alps from Mürren, Switzerland',
      },
      {
        src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3f/Resting_point_with_view_to_Bernese_Alps_at_M%C3%BCrren%2C_Bern%2C_Switzerland%2C_2012_August.jpg/1920px-Resting_point_with_view_to_Bernese_Alps_at_M%C3%BCrren%2C_Bern%2C_Switzerland%2C_2012_August.jpg',
        alt: 'Quiet mountain trail overlooking snowy peaks in the Bernese Oberland',
      },
    ],
    relatedSlugs: ['france', 'italy', 'norway'],
  },
  {
    slug: 'france',
    category: 'outbound',
    journeyType: 'Outbound',
    name: 'France',
    region: 'Europe',
    tagline: 'Haussmann boulevards, Riviera coves, Loire châteaux, and timeless Provençal countryside.',
    bestTime: 'April – October',
    idealDuration: '6 – 10 Days',
    heroImage:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/de/Eiffel_Tower_and_Pont_Alexandre_III_at_night.jpg/1920px-Eiffel_Tower_and_Pont_Alexandre_III_at_night.jpg',
    heroAlt: 'Illuminated Eiffel Tower and ornate Pont Alexandre III spanning the River Seine in Paris',
    editorialIntro:
      'France invites layered discovery — from private Seine river dining and timed-entry Louvre and Versailles curation in Paris to Nice’s Promenade des Anglais, Provence’s lavender hills, and Bordeaux wine estates.',
    highlights: [
      'Private guided art walks, Montmartre heritage, and Seine twilight cruises in Paris',
      'French Riviera escapes across Nice, Cannes, Antibes, and Monaco',
      'Loire Valley château stays and Provence countryside drives',
      'Seamless TGV high-speed rail connections across regions',
    ],
    experiences: [
      {
        title: 'Paris & Riviera Pairing',
        detail: 'Combine three cultural nights in central Paris with sunlit Mediterranean days in Nice or Cap Ferrat.',
      },
    ],
    gallery: [
      {
        src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/ba/Eiffel_st-jacques_horz_jms.jpg/1920px-Eiffel_st-jacques_horz_jms.jpg',
        alt: 'Classical Parisian rooftops stretching toward the Eiffel Tower',
      },
      {
        src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/60/Vedettes_de_Paris_from_the_Eiffel_Tower%2C_April_2011.jpg/1920px-Vedettes_de_Paris_from_the_Eiffel_Tower%2C_April_2011.jpg',
        alt: 'Riverboats cruising along the tree-lined Seine in Paris',
      },
    ],
    relatedSlugs: ['italy', 'switzerland', 'spain'],
  },
  {
    slug: 'italy',
    category: 'outbound',
    journeyType: 'Outbound',
    name: 'Italy',
    region: 'Europe',
    tagline: 'Renaissance squares, Amalfi cliffside villages, Tuscan estates, and Venetian canals.',
    bestTime: 'April – June & September – October',
    idealDuration: '7 – 12 Days',
    heroImage:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/56/Positano%2C_Amalfi_Coast%2C_Italy_%2821691058963%29.jpg/1920px-Positano%2C_Amalfi_Coast%2C_Italy_%2821691058963%29.jpg',
    heroAlt: 'Pastel cliffside houses of Positano descending toward the Tyrrhenian Sea on Italy’s Amalfi Coast',
    editorialIntro:
      'Every corner of Italy tells a story in stone, cuisine, and landscape. We pair skip-the-line Roman and Florentine museum curation with private Tuscan countryside villas, Venice lagoon transfers, and coastal drives along Positano and Capri.',
    highlights: [
      'Private guided tours of Rome, Vatican Museums, and Florence’s Uffizi',
      'Amalfi Coast cliffside stays in Positano, Ravello, and private Capri boats',
      'Venice Grand Canal arrivals and Lake Como villa excursions',
      'Tuscany wine-country tastings in Siena and Val d’Orcia',
    ],
    experiences: [
      {
        title: 'Classic Italy by High-Speed Rail & Chauffeur',
        detail: 'Effortless city-to-coast logistics from Rome and Florence to Venice and Sorrento.',
      },
    ],
    gallery: [
      {
        src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ef/Positano%2C_Amalfi_Coast%2C_Italy_%2821689385354%29.jpg/1920px-Positano%2C_Amalfi_Coast%2C_Italy_%2821689385354%29.jpg',
        alt: 'Mediterranean coast and terraced villas in Positano, Italy',
      },
      {
        src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/69/Positano%2C_Amalfi_Coast%2C_Italy_%2822124416798%29.jpg/1920px-Positano%2C_Amalfi_Coast%2C_Italy_%2822124416798%29.jpg',
        alt: 'Sunlit boats anchored offshore along the Amalfi Coast',
      },
    ],
    relatedSlugs: ['greece', 'france', 'switzerland'],
  },
  {
    slug: 'greece',
    category: 'outbound',
    journeyType: 'Outbound',
    name: 'Greece',
    region: 'Europe',
    tagline: 'Sun-bleached Aegean islands, ancient Acropolis citadels, and caldera horizons.',
    bestTime: 'May – October',
    idealDuration: '6 – 9 Days',
    heroImage:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/79/Oia_-_Santorini_-_Greece_-_16.jpg/1920px-Oia_-_Santorini_-_Greece_-_16.jpg',
    heroAlt: 'Whitewashed cliffside architecture and Aegean blue dome overlooking Santorini caldera in Oia, Greece',
    editorialIntro:
      'Greece balances classical antiquity with effortless island living. Begin beneath the Parthenon in Athens before sailing across the Cyclades to Santorini’s dramatic volcanic caldera, Mykonos coves, or Crete’s historic coastlines.',
    highlights: [
      'Private Acropolis and Acropolis Museum archaeological walks in Athens',
      'Caldera-view cave suites and sunset catamaran sailing in Santorini',
      'Cycladic charm and Aegean beach clubs in Mykonos, Paros, or Milos',
      'Seamless ferry and domestic flight island-hopping logistics',
    ],
    experiences: [
      {
        title: 'Athens, Mykonos & Santorini Circuit',
        detail: 'Curated boutique hotels, private port transfers, and caldera sunset sailing.',
      },
    ],
    gallery: [
      {
        src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c9/Oia_-_Santorini_-_Greece_-_11.jpg/1920px-Oia_-_Santorini_-_Greece_-_11.jpg',
        alt: 'Panoramic caldera overlook from Oia village in Santorini',
      },
      {
        src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d2/Oia_-_Santorini_-_Greece_-_13.jpg/1920px-Oia_-_Santorini_-_Greece_-_13.jpg',
        alt: 'Sunlit Cycladic domes and sea horizon in Greece',
      },
    ],
    relatedSlugs: ['italy', 'spain', 'dubai'],
  },
  {
    slug: 'spain',
    category: 'outbound',
    journeyType: 'Outbound',
    name: 'Spain',
    region: 'Europe',
    tagline: 'Gaudí architecture, Moorish Andalusian palaces, and sunlit Mediterranean plazas.',
    bestTime: 'March – June & September – November',
    idealDuration: '7 – 10 Days',
    heroImage:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b6/Plaza_de_Espa%C3%B1a_%28Sevilla%29_-_01.jpg/1920px-Plaza_de_Espa%C3%B1a_%28Sevilla%29_-_01.jpg',
    heroAlt: 'Grand semicircular colonnade and tiled bridges of Plaza de España in Seville, Spain',
    editorialIntro:
      'From Madrid’s royal boulevards and art museums to Barcelona’s modernist architecture and Andalusia’s Moorish courtyards in Seville and Granada, Spain brims with warmth, rhythm, and visual richness.',
    highlights: [
      'Sagrada Família and Park Güell guided architecture in Barcelona',
      'Alhambra Palaces in Granada and Real Alcázar in Seville',
      'Prado Museum and historic tapas quarters in Madrid',
      'Costa del Sol and Balearic island extensions',
    ],
    experiences: [
      {
        title: 'Madrid, Andalusia & Barcelona',
        detail: 'Connected effortlessly via AVE high-speed trains and private heritage walks.',
      },
    ],
    gallery: [
      {
        src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7f/Pergola_-_Plaza_de_Espa%C3%B1a_-_Tazacorte_03.jpg/1920px-Pergola_-_Plaza_de_Espa%C3%B1a_-_Tazacorte_03.jpg',
        alt: 'Sun-dappled Spanish tiled colonnade and coastal terrace',
      },
    ],
    relatedSlugs: ['france', 'italy', 'greece'],
  },
  {
    slug: 'iceland',
    category: 'outbound',
    journeyType: 'Outbound',
    name: 'Iceland',
    region: 'Europe',
    tagline: 'Thundering waterfalls, black basalt shores, geothermal lagoons, and Aurora skies.',
    bestTime: 'June – August (Midnight Sun) | Sept – March (Northern Lights)',
    idealDuration: '6 – 9 Days',
    heroImage:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/df/Kirkjufell_in_Iceland.jpg/1920px-Kirkjufell_in_Iceland.jpg',
    heroAlt: 'Iconic Kirkjufell mountain and cascading Kirkjufellsfoss waterfall in Snæfellsnes, Iceland',
    editorialIntro:
      'Iceland’s volcanic terrain feels elemental and untouched. We design guided private 4x4 journeys and boutique Ring Road circuits linking the Golden Circle, South Coast glaciers, Jökulsárlón ice lagoon, and geothermal retreats.',
    highlights: [
      'Golden Circle geysers, Gullfoss waterfall, and Þingvellir rift valley',
      'South Coast black sand beaches, Skógafoss, and Jökulsárlón Glacier Lagoon',
      'Snæfellsnes Peninsula’s Kirkjufell peak and lava fields',
      'Blue Lagoon or Sky Lagoon geothermal spa retreats and Northern Lights chases',
    ],
    experiences: [
      {
        title: 'Private Super-Jeep & Glacier Expeditions',
        detail: 'Explore ice caves, basalt sea stacks, and hidden highland valleys with seasoned Icelandic guides.',
      },
    ],
    gallery: [
      {
        src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e0/Kirkjufell%2C_Iceland%2C_20240714_1631_0710.jpg/1920px-Kirkjufell%2C_Iceland%2C_20240714_1631_0710.jpg',
        alt: 'Kirkjufell peak reflected beside clear Icelandic streams in summer',
      },
    ],
    relatedSlugs: ['norway', 'arctic', 'switzerland'],
  },
  {
    slug: 'norway',
    category: 'outbound',
    journeyType: 'Outbound',
    name: 'Norway',
    region: 'Europe',
    tagline: 'Deep emerald fjords, Arctic Lofoten peaks, scenic railways, and midnight-sun coasts.',
    bestTime: 'May – September & Nov – Feb (Arctic Aurora)',
    idealDuration: '7 – 10 Days',
    heroImage:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2b/Geirangerfjord_from_%C3%98rnesvingen%2C_2013_June.jpg/1920px-Geirangerfjord_from_%C3%98rnesvingen%2C_2013_June.jpg',
    heroAlt: 'Sweeping aerial view of Geirangerfjord’s deep blue waters and steep waterfalls in Norway',
    editorialIntro:
      'Norway pairs architectural minimalism in Oslo and historic wooden wharves in Bergen with some of Earth’s grandest fjord scenery. Cruise Geirangerfjord and Nærøyfjord, ride the Flåm Railway, or fly north to Tromsø and the Lofoten Islands.',
    highlights: [
      'UNESCO-listed Geirangerfjord and Nærøyfjord cruises',
      'Oslo–Bergen scenic railway and Flåmsbana mountain descent',
      'Bergen’s colourful Bryggen waterfront and coastal fjord lodges',
      'Tromsø and Lofoten Arctic aurora and fjord expeditions',
    ],
    experiences: [
      {
        title: 'Norway in a Nutshell & Beyond',
        detail: 'Seamless rail, ferry, and boutique fjord hotel itineraries tailored to season.',
      },
    ],
    gallery: [
      {
        src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/46/Geirangerfjord_.jpg/1920px-Geirangerfjord_.jpg',
        alt: 'Calm Geirangerfjord flanked by sheer emerald cliffs',
      },
    ],
    relatedSlugs: ['iceland', 'arctic', 'switzerland'],
  },
  {
    slug: 'dubai',
    category: 'outbound',
    journeyType: 'Outbound',
    name: 'Dubai',
    region: 'Middle East',
    tagline: 'Iconic desert-meets-sea skyline, private yacht charters, and golden conservation dunes.',
    bestTime: 'October – April',
    idealDuration: '4 – 6 Days',
    heroImage:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/90/Burj_Khalifa_%28worlds_tallest_building%29_and_the_Dubai_skyline_%2825781049892%29.jpg/1920px-Burj_Khalifa_%28worlds_tallest_building%29_and_the_Dubai_skyline_%2825781049892%29.jpg',
    heroAlt: 'Burj Khalifa rising above the illuminated Dubai skyline at twilight',
    editorialIntro:
      'Dubai excels at precision hospitality — equally effortless for luxury family escapes, executive incentive groups, and architectural city breaks. Pair Palm Jumeirah beachfront resorts with private desert conservation safaris and Abu Dhabi cultural extensions.',
    highlights: [
      'Burj Khalifa At The Top sky lounge and Downtown Dubai dining',
      'Private sunset yacht charters through Dubai Marina and around Palm Jumeirah',
      'Luxury heritage desert safaris in the Dubai Desert Conservation Reserve',
      'Optional day excursion to Louvre Abu Dhabi and Sheikh Zayed Grand Mosque',
    ],
    experiences: [
      {
        title: 'City Skyline & Desert Sanctuary',
        detail: 'Split your stay between a waterfront Dubai resort and an architectural desert retreat.',
      },
    ],
    gallery: [
      {
        src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ee/Dubai_Sunset_%285614220391%29.jpg/1920px-Dubai_Sunset_%285614220391%29.jpg',
        alt: 'Warm golden sunset casting reflections across Dubai skyline towers',
      },
    ],
    relatedSlugs: ['singapore', 'maldives', 'mauritius'],
  },
  {
    slug: 'singapore',
    category: 'outbound',
    journeyType: 'Outbound',
    name: 'Singapore',
    region: 'Southeast Asia',
    tagline: 'Biophilic urban architecture, Michelin-starred hawker culture, and Sentosa island calm.',
    bestTime: 'Year-round (February – August driest)',
    idealDuration: '4 – 6 Days',
    heroImage:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/06/Singapore_Skyline_Marina_Bay_Sands.jpg/1920px-Singapore_Skyline_Marina_Bay_Sands.jpg',
    heroAlt: 'Marina Bay Sands and waterfront skyline reflected across Marina Bay in Singapore',
    editorialIntro:
      'Crisp, green, and effortlessly navigable, Singapore blends world-class architecture with Peranakan heritage neighbourhoods, Gardens by the Bay, and private island dining on Sentosa. Ideal for families, luxury city breaks, and corporate reward programmes.',
    highlights: [
      'Marina Bay waterfront, Cloud Forest, and Flower Dome at Gardens by the Bay',
      'Heritage walks through Joo Chiat, Tiong Bahru, and Kampong Glam',
      'Private Night Safari and Mandai Wildlife Reserve experiences',
      'Sentosa Island beachfront resorts and luxury cruise departures',
    ],
    experiences: [
      {
        title: 'Curated City & Sentosa Escape',
        detail: 'Private airport VIP transfers, heritage stays, and curated culinary discoveries.',
      },
    ],
    gallery: [
      {
        src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f3/ArtScience_Museum%2C_Marina_Bay_Sands%2C_Singapore.jpg/1920px-ArtScience_Museum%2C_Marina_Bay_Sands%2C_Singapore.jpg',
        alt: 'Lotus-inspired ArtScience Museum and Marina Bay waterfront in Singapore',
      },
    ],
    relatedSlugs: ['thailand', 'bali', 'dubai'],
  },
  {
    slug: 'thailand',
    category: 'outbound',
    journeyType: 'Outbound',
    name: 'Thailand',
    region: 'Southeast Asia',
    tagline: 'Limestone Andaman bays, gilded Bangkok temples, and northern Chiang Mai hill retreats.',
    bestTime: 'November – April',
    idealDuration: '5 – 9 Days',
    heroImage:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/40/Railay_Beach_5.jpg/1920px-Railay_Beach_5.jpg',
    heroAlt: 'Dramatic limestone karsts and turquoise bay at Railay Beach in Krabi, Thailand',
    editorialIntro:
      'Thailand rewards travellers who look beyond the obvious. Pair Bangkok’s riverside sanctuaries and culinary culture with private longtail boat charters across Krabi and Phang Nga Bay, Koh Samui wellness villas, or Chiang Mai’s misty highlands.',
    highlights: [
      'Chao Phraya riverside luxury hotels and private klong canal tours in Bangkok',
      'Krabi, Phi Phi, and Phang Nga Bay private yacht & longtail excursions',
      'Elephant ethical sanctuaries and temple trails in Chiang Mai & Chiang Rai',
      'Secluded pool villas on Koh Samui and Phuket’s quieter coves',
    ],
    experiences: [
      {
        title: 'Bangkok & Andaman Islands',
        detail: 'Tailored flights, private boat days, and handpicked coastal resorts.',
      },
    ],
    gallery: [
      {
        src: 'https://upload.wikimedia.org/wikipedia/commons/4/42/Sunset_at_Railay_beach%2C_Krabi%2C_Thailand_%2837893931256%29.jpg',
        alt: 'Sunset colours reflected on low-tide sands at Railay Beach, Thailand',
      },
    ],
    relatedSlugs: ['vietnam', 'bali', 'singapore'],
  },
  {
    slug: 'vietnam',
    category: 'outbound',
    journeyType: 'Outbound',
    name: 'Vietnam',
    region: 'Southeast Asia',
    tagline: 'Emerald limestone bays, lantern-lit Hoi An alleys, and vibrant river-delta heritage.',
    bestTime: 'October – April',
    idealDuration: '6 – 10 Days',
    heroImage:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/20/Ha_Long_Bay%2C_Vietnam%2C_Rock_formations.jpg/1920px-Ha_Long_Bay%2C_Vietnam%2C_Rock_formations.jpg',
    heroAlt: 'Towering emerald limestone karst islands rising from Ha Long Bay, Vietnam',
    editorialIntro:
      'Stretching from Hanoi’s French-colonial boulevards and Ha Long Bay’s tranquil overnight cruises down to UNESCO-listed Hoi An, imperial Huế, and dynamic Ho Chi Minh City, Vietnam offers extraordinary cultural texture and warm hospitality.',
    highlights: [
      'Overnight luxury junk-boat cruise across Ha Long or Lan Ha Bay',
      'Lantern-lit heritage streets, tailoring, and riverside resorts in Hoi An',
      'Hanoi Old Quarter culinary walks and Nihn Binh limestone valleys',
      'Mekong Delta private sampan cruises from Ho Chi Minh City',
    ],
    experiences: [
      {
        title: 'North to South Vietnam Journey',
        detail: 'Domestic flights, boutique river cruises, and private local cultural guides.',
      },
    ],
    gallery: [
      {
        src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d8/Ha_Long_Bay%2C_Vietnam%2C_Islands.jpg/1920px-Ha_Long_Bay%2C_Vietnam%2C_Islands.jpg',
        alt: 'Misty seascape across forested karst peaks in Ha Long Bay',
      },
    ],
    relatedSlugs: ['thailand', 'bali', 'singapore'],
  },
  {
    slug: 'bali',
    category: 'outbound',
    journeyType: 'Outbound',
    name: 'Bali',
    region: 'Southeast Asia',
    tagline: 'Lush terraced valleys of Ubud, clifftop ocean temples, and serene private pool villas.',
    bestTime: 'April – October',
    idealDuration: '5 – 8 Days',
    heroImage:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/aa/Tegallalang_Rice_Terraces.jpg/1920px-Tegallalang_Rice_Terraces.jpg',
    heroAlt: 'Cascading emerald green rice terraces framed by palms in Tegallalang, Ubud, Bali',
    editorialIntro:
      'Bali blends spiritual calm with restorative tropical design. Spend your first mornings amidst Ubud’s jungle ravines and terraced hills before heading south to Uluwatu’s dramatic limestone cliffs or Nusa Dua’s calm shores.',
    highlights: [
      'Rainforest valley sanctuaries and rice-terrace walks in Ubud',
      'Sacred water temples of Tirta Empul and sunset cliffs at Uluwatu',
      'Private island day trips to Nusa Penida or coastal Gili retreats',
      'Curated Balinese spa rituals, wellness retreats, and cliffside dining',
    ],
    experiences: [
      {
        title: 'Ubud Jungle & Uluwatu Cliffside',
        detail: 'Two distinct atmospheres in one seamless luxury villa itinerary.',
      },
    ],
    gallery: [
      {
        src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cf/Tegallalang_Rice_Terrace.jpg/1920px-Tegallalang_Rice_Terrace.jpg',
        alt: 'Morning sunbeams filtering over tropical palms in Bali rice terraces',
      },
    ],
    relatedSlugs: ['thailand', 'maldives', 'singapore'],
  },
  {
    slug: 'maldives',
    category: 'outbound',
    journeyType: 'Outbound',
    name: 'Maldives',
    region: 'Indian Ocean',
    tagline: 'Luminous coral lagoons, private overwater villas, and unhurried Indian Ocean seclusion.',
    bestTime: 'November – April',
    idealDuration: '4 – 6 Days',
    heroImage:
      'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=1600&q=80',
    heroAlt: 'Thatched overwater pool villas linked by timber walkways above a turquoise Maldives lagoon',
    editorialIntro:
      'Few places deliver immediate stillness like the Maldives. We match every traveller — whether honeymooners, multi-generational families, or wellness seekers — to the right atoll, house reef, dining plan, and seaplane or speedboat connection.',
    highlights: [
      'Overwater sunset villas and private-pool beach residences',
      'Direct seaplane or luxury speedboat resort transfers from Malé',
      'House-reef snorkelling with manta rays, turtles, and resident marine guides',
      'Private sandbank dinners and overwater spa sanctuaries',
    ],
    experiences: [
      {
        title: 'Resort Matching by Atoll & Vibe',
        detail: 'Curated selection across barefoot luxury islands, family-friendly lagoons, and boutique retreats.',
      },
    ],
    gallery: [],
    relatedSlugs: ['mauritius', 'bali', 'dubai'],
  },
  {
    slug: 'japan',
    category: 'outbound',
    journeyType: 'Outbound',
    name: 'Japan',
    region: 'East Asia',
    tagline: 'Centuries-old Kyoto sanctuaries, Shinkansen precision, ryokan inns, and Tokyo vibrancy.',
    bestTime: 'March – May (Cherry Blossom) & Oct – Nov (Autumn Foliage)',
    idealDuration: '8 – 12 Days',
    heroImage:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0e/Kinkaku-ji_the_Golden_Temple_in_Kyoto_overlooking_the_lake_-_high_rez.JPG/1920px-Kinkaku-ji_the_Golden_Temple_in_Kyoto_overlooking_the_lake_-_high_rez.JPG',
    heroAlt: 'Golden Pavilion of Kinkaku-ji temple mirrored in tranquil Kyoto pond gardens, Japan',
    editorialIntro:
      'Japan marries deep reverence for craft and nature with effortless modern comfort. Ride the Shinkansen from Tokyo’s design districts to Mount Fuji views in Hakone, serene bamboo groves and tea houses in Kyoto, and historic Nara or Hiroshima.',
    highlights: [
      'Private Kyoto temple walks, Gion geisha districts, and Arashiyama bamboo trails',
      'Traditional onsen ryokan stay in Hakone with kaiseki dining',
      'Tokyo architectural neighbourhoods, Ginza, Shibuya, and Tsukiji gastronomy',
      'First-class Shinkansen bullet train passes and curated baggage forwarding',
    ],
    experiences: [
      {
        title: 'Golden Route & Alpine Takayama',
        detail: 'Seamless rail and private guide logistics tailored to cherry blossom or autumn seasons.',
      },
    ],
    gallery: [
      {
        src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4d/Shariden%2C_Kinkaku-ji%2C_Kyoto%2C_East_View_20190416_1.jpg/1920px-Shariden%2C_Kinkaku-ji%2C_Kyoto%2C_East_View_20190416_1.jpg',
        alt: 'Traditional manicured pine garden and golden temple pavilion in Kyoto',
      },
    ],
    relatedSlugs: ['south-korea', 'singapore', 'australia'],
  },
  {
    slug: 'south-korea',
    category: 'outbound',
    journeyType: 'Outbound',
    name: 'South Korea',
    region: 'East Asia',
    tagline: 'Joseon royal palaces, dynamic Seoul design quarters, and volcanic Jeju coastlines.',
    bestTime: 'April – June & September – November',
    idealDuration: '6 – 9 Days',
    heroImage:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5d/Gyeonghoeru_%28Royal_Banquet_Hall%29_at_Gyeongbokgung_Palace%2C_Seoul.jpg/1920px-Gyeonghoeru_%28Royal_Banquet_Hall%29_at_Gyeongbokgung_Palace%2C_Seoul.jpg',
    heroAlt: 'Historic wooden pavilion of Gyeonghoeru reflected in Gyeongbokgung Palace pond, Seoul',
    editorialIntro:
      'South Korea blends ancient palace courtyards and hanok villages with cutting-edge culinary, beauty, and architectural culture in Seoul, coastal Busan, and volcanic Jeju Island.',
    highlights: [
      'Gyeongbokgung Palace, Bukchon Hanok Village, and Gangnam in Seoul',
      'KTX bullet train to Busan’s coastal temples and Gamcheon village',
      'UNESCO volcanic trails and waterfalls of Jeju Island',
    ],
    experiences: [
      {
        title: 'Seoul, Busan & Jeju Discovery',
        detail: 'Private city guides, boutique hanok experiences, and high-speed rail connections.',
      },
    ],
    gallery: [
      {
        src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b7/Hyangwonjeong_Pavilion_and_Chwihyanggyo_Bridge_at_Gyeongbokgung_Palace_with_blue_sky_in_Seoul.jpg/1920px-Hyangwonjeong_Pavilion_and_Chwihyanggyo_Bridge_at_Gyeongbokgung_Palace_with_blue_sky_in_Seoul.jpg',
        alt: 'Wooden bridge leading to Hyangwonjeong Pavilion in Seoul',
      },
    ],
    relatedSlugs: ['japan', 'singapore', 'vietnam'],
  },
  {
    slug: 'mauritius',
    category: 'outbound',
    journeyType: 'Outbound',
    name: 'Mauritius',
    region: 'Indian Ocean',
    tagline: 'Emerald volcanic peaks rising above coral-ringed Indian Ocean lagoons.',
    bestTime: 'May – December',
    idealDuration: '5 – 7 Days',
    heroImage:
      'https://upload.wikimedia.org/wikipedia/commons/2/21/Le_Morne_Mauritius_tunliweb_02.jpg',
    heroAlt: 'Dramatic basalt silhouette of Le Morne Brabant overlooking turquoise lagoons in Mauritius',
    editorialIntro:
      'Mauritius pairs reef-protected lagoons and heritage sugar-estate architecture with lush Black River Gorges waterfalls and championship golf resorts — making it effortless for couples and families alike.',
    highlights: [
      'UNESCO-listed Le Morne Brabant peninsula and southwest coast resorts',
      'Catamaran cruises to Île aux Cerfs and dolphin-spotting mornings',
      'Chamarel Seven Coloured Earths and Black River Gorges scenery',
    ],
    experiences: [
      {
        title: 'Coastal Resorts & Island Discovery',
        detail: 'Curated beachfront sanctuaries with private island excursions.',
      },
    ],
    gallery: [],
    relatedSlugs: ['maldives', 'south-africa', 'dubai'],
  },
  {
    slug: 'south-africa',
    category: 'outbound',
    journeyType: 'Outbound',
    name: 'South Africa',
    region: 'Africa',
    tagline: 'Table Mountain horizons, dramatic Garden Route cliffs, and Big Five private game reserves.',
    bestTime: 'May – October (Safari) & Nov – Mar (Cape Summer)',
    idealDuration: '8 – 12 Days',
    heroImage:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1d/Cape_Town_%28ZA%29%2C_Table_Mountain_--_2024_--_2821.jpg/1920px-Cape_Town_%28ZA%29%2C_Table_Mountain_--_2024_--_2821.jpg',
    heroAlt: 'Table Mountain plateau rising above Cape Town’s coastal skyline in South Africa',
    editorialIntro:
      'Few destinations combine urban elegance, dramatic coastal drives, and world-class wildlife quite like South Africa. Pair Cape Town’s Clifton coast and Cape Winelands with the scenic Garden Route and private luxury safari lodges in Greater Kruger.',
    highlights: [
      'Table Mountain cableway, Cape Peninsula, and Boulders Beach penguins',
      'Stellenbosch and Franschhoek wine estate lunches',
      'Private open-vehicle Big Five game drives in Sabi Sands / Kruger',
      'Scenic Garden Route stops in Knysna, Hermanus, and Oudtshoorn',
    ],
    experiences: [
      {
        title: 'Cape Town, Winelands & Private Safari',
        detail: 'Fly-in luxury lodge connections paired with chauffeur-guided Cape exploration.',
      },
    ],
    gallery: [
      {
        src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a7/Cape_Town_%28ZA%29%2C_Table_Mountain_--_2024_--_2822.jpg/1920px-Cape_Town_%28ZA%29%2C_Table_Mountain_--_2024_--_2822.jpg',
        alt: 'Coastal hills and Atlantic horizon from Table Mountain, South Africa',
      },
    ],
    relatedSlugs: ['kenya', 'mauritius', 'australia'],
  },
  {
    slug: 'kenya',
    category: 'outbound',
    journeyType: 'Outbound',
    name: 'Kenya',
    region: 'Africa',
    tagline: 'Endless acacia-dotted savannahs, the Great Migration, and luxury tented safari camps.',
    bestTime: 'June – October & January – February',
    idealDuration: '6 – 9 Days',
    heroImage:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bb/Savannah_%2813993080595%29.jpg/1920px-Savannah_%2813993080595%29.jpg',
    heroAlt: 'Acacia trees dotted across golden East African savannah plains in Kenya',
    editorialIntro:
      'Experience East Africa’s iconic wilderness with seasoned safari trackers and thoughtfully located tented camps. Connect Amboseli’s Mount Kilimanjaro backdrops and Lake Nakuru’s birdlife with the Maasai Mara’s sweeping plains.',
    highlights: [
      'Private 4x4 game drives across the Maasai Mara National Reserve',
      'Optional sunrise hot-air balloon safari over savannah plains',
      'Elephant herds beneath Mount Kilimanjaro in Amboseli',
      'Bush flights connecting Nairobi directly to conservation airstrips',
    ],
    experiences: [
      {
        title: 'Fly-In Tented Safari Circuit',
        detail: 'Minimise long road transfers with charter bush flights and intimate luxury camps.',
      },
    ],
    gallery: [
      {
        src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/40/Male_Cheetahs%2C_Maasai_Mara_%2843941746162%29.jpg/1920px-Male_Cheetahs%2C_Maasai_Mara_%2843941746162%29.jpg',
        alt: 'Cheetahs resting on open grasslands in Maasai Mara, Kenya',
      },
    ],
    relatedSlugs: ['south-africa', 'mauritius', 'dubai'],
  },
  {
    slug: 'australia',
    category: 'outbound',
    journeyType: 'Outbound',
    name: 'Australia',
    region: 'Australia & Oceania',
    tagline: 'Harbourfront icons, Great Barrier Reef islands, Great Ocean Road cliffs, and coastal vineyards.',
    bestTime: 'September – May',
    idealDuration: '9 – 14 Days',
    heroImage:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7c/Sydney_Opera_House_-_Dec_2008.jpg/1920px-Sydney_Opera_House_-_Dec_2008.jpg',
    heroAlt: 'Iconic white sails of Sydney Opera House beside deep blue harbour waters in Australia',
    editorialIntro:
      'Australia’s vast scale rewards smart routing. We combine Sydney’s harbourfront elegance and Blue Mountains with Melbourne’s laneways, Great Ocean Road coastal drives, and tropical reef sanctuaries on the Whitsundays or Port Douglas.',
    highlights: [
      'Private Sydney Harbour cruises, Opera House tours, and Bondi coastal walks',
      'Great Ocean Road limestone stacks and Yarra Valley wineries from Melbourne',
      'Great Barrier Reef coral sanctuaries in Cairns, Port Douglas, or Hamilton Island',
      'Gold Coast hinterland and optional Uluru Red Centre experiences',
    ],
    experiences: [
      {
        title: 'East Coast & Reef Highlights',
        detail: 'Domestic flight choreography linking Sydney, Cairns, and Melbourne effortlessly.',
      },
    ],
    gallery: [
      {
        src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9c/Sydney_Opera_House_01.jpg/1920px-Sydney_Opera_House_01.jpg',
        alt: 'Sydney Opera House architecture framed by sunlit harbour skies',
      },
    ],
    relatedSlugs: ['new-zealand', 'singapore', 'japan'],
  },
  {
    slug: 'new-zealand',
    category: 'outbound',
    journeyType: 'Outbound',
    name: 'New Zealand',
    region: 'Australia & Oceania',
    tagline: 'Glacial fjords, alpine Queenstown lakes, geothermal valleys, and coastal rainforests.',
    bestTime: 'October – April',
    idealDuration: '10 – 14 Days',
    heroImage:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/da/Milford_Sound_in_Fiordland_National_Park_01.jpg/1920px-Milford_Sound_in_Fiordland_National_Park_01.jpg',
    heroAlt: 'Mitre Peak rising above mirror-calm Milford Sound in Fiordland National Park, New Zealand',
    editorialIntro:
      'Designed for travellers who revere landscape above all, New Zealand links geothermal Rotorua and North Island coastal bays with the dramatic Southern Alps, Lake Tekapo’s dark-sky reserves, Queenstown, and Milford Sound.',
    highlights: [
      'Overnight or scenic cruises through Milford Sound and Doubtful Sound',
      'Queenstown alpine lodges, Wanaka drives, and Mount Cook scenic flights',
      'Rotorua geothermal parks and Māori cultural hosting',
      'Self-drive or private chauffeur touring across North & South Islands',
    ],
    experiences: [
      {
        title: 'North & South Island Grand Tour',
        detail: 'Curated alpine lodges, helicopter glacier landings, and unhurried scenic drives.',
      },
    ],
    gallery: [
      {
        src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/29/Milford_Sound_in_Fiordland_National_Park_03.jpg/1920px-Milford_Sound_in_Fiordland_National_Park_03.jpg',
        alt: 'Steep waterfalls cascading down sheer Fiordland cliffs in New Zealand',
      },
    ],
    relatedSlugs: ['australia', 'iceland', 'switzerland'],
  },
  {
    slug: 'usa',
    category: 'outbound',
    journeyType: 'Outbound',
    name: 'United States',
    region: 'North America',
    tagline: 'Iconic skylines, dramatic Western canyonlands, Pacific coastal highways, and cultural capitals.',
    bestTime: 'April – October',
    idealDuration: '10 – 15 Days',
    heroImage:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ae/Grand_Canyon_Horse_Shoe_Bend_MC.jpg/1920px-Grand_Canyon_Horse_Shoe_Bend_MC.jpg',
    heroAlt: 'Sweeping emerald bend of the Colorado River carved through crimson canyon walls in Arizona, USA',
    editorialIntro:
      'From Manhattan’s skyline and Washington’s monuments on the East Coast to California’s Pacific Coast Highway, Yosemite, and the red-rock grandeur of the Grand Canyon and Antelope Canyon, we craft tailored American itineraries around your pace.',
    highlights: [
      'New York City boutique stays, Broadway, and cultural districts',
      'California coast linking San Francisco, Big Sur, and Los Angeles',
      'Southwest National Parks: Grand Canyon, Bryce, Zion, and Sedona',
      'Private guided experiences and seamless domestic flight links',
    ],
    experiences: [
      {
        title: 'Coasts & National Parks',
        detail: 'Tailored urban-and-wilderness routes with vetted central hotels and park lodges.',
      },
    ],
    gallery: [
      {
        src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7b/Grand_Canyon_Hopi_Point_with_rainbow_2013.jpg/1920px-Grand_Canyon_Hopi_Point_with_rainbow_2013.jpg',
        alt: 'Layered crimson sandstone formations of the Grand Canyon from Hopi Point',
      },
    ],
    relatedSlugs: ['canada', 'brazil', 'australia'],
  },
  {
    slug: 'canada',
    category: 'outbound',
    journeyType: 'Outbound',
    name: 'Canada',
    region: 'North America',
    tagline: 'Turquoise Rocky Mountain glacial lakes, coastal Vancouver, and historic Quebec.',
    bestTime: 'June – September & Dec – March (Winter)',
    idealDuration: '8 – 12 Days',
    heroImage:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/09/Lake_Louise_03.jpg/1920px-Lake_Louise_03.jpg',
    heroAlt: 'Turquoise glacial waters of Lake Louise framed by snowy peaks in Banff National Park, Canada',
    editorialIntro:
      'Canada showcases immense natural beauty paired with warm civic grace. Travel the Icefields Parkway through Banff and Jasper, ride the Rocky Mountaineer to Vancouver, or explore Niagara, Toronto, and cobblestone Old Québec.',
    highlights: [
      'Banff, Lake Louise, Moraine Lake, and Icefields Parkway drives',
      'Rocky Mountaineer luxury rail journeys into British Columbia',
      'Vancouver Island coastal wildlife and Whistler mountain villages',
      'Eastern heritage circuit: Toronto, Niagara Falls, Montreal & Old Québec',
    ],
    experiences: [
      {
        title: 'Canadian Rockies & Vancouver',
        detail: 'Fairmont mountain properties paired with scenic rail and private wildlife spotting.',
      },
    ],
    gallery: [
      {
        src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f4/Banff_National_Park_%28AB%2C_Canada%29%2C_Lake_Louise_--_2022_--_2197.jpg/1920px-Banff_National_Park_%28AB%2C_Canada%29%2C_Lake_Louise_--_2022_--_2197.jpg',
        alt: 'Mirror reflections of pine slopes on Lake Louise in Alberta, Canada',
      },
    ],
    relatedSlugs: ['usa', 'norway', 'switzerland'],
  },
  {
    slug: 'brazil',
    category: 'outbound',
    journeyType: 'Outbound',
    name: 'Brazil',
    region: 'South America',
    tagline: 'Dramatic coastal bays of Rio, thundering Iguazu waterfalls, and Amazon biodiversity.',
    bestTime: 'April – October',
    idealDuration: '8 – 12 Days',
    heroImage:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/87/Botafogo_Bay_and_Corcovado_viewed_from_Sugarloaf_Mountain%2C_Rio_de_Janeiro%2C_Brazil.jpg/1920px-Botafogo_Bay_and_Corcovado_viewed_from_Sugarloaf_Mountain%2C_Rio_de_Janeiro%2C_Brazil.jpg',
    heroAlt: 'Panoramic view across Botafogo Bay and granite peaks toward Corcovado in Rio de Janeiro, Brazil',
    editorialIntro:
      'South America unfolds with extraordinary energy in Brazil — pairing Rio de Janeiro’s granite bays and Ipanema shores with the vast cascades of Iguazu Falls, historic colonial Paraty, and guided eco-lodges in the Pantanal or Amazon.',
    highlights: [
      'Private visits to Christ the Redeemer, Sugarloaf Mountain, and Santa Teresa in Rio',
      'Both Brazilian and Argentine perspectives of Iguazu Falls',
      'Boutique rainforest or Pantanal wildlife lodges',
      'Seamless South America multi-country extensions to Peru or Argentina',
    ],
    experiences: [
      {
        title: 'Rio, Iguazu & Rainforest Eco-Lodges',
        detail: 'Experienced bilingual local hosts and vetted luxury urban & nature stays.',
      },
    ],
    gallery: [
      {
        src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d5/Rio_de_Janeiro_coastal_skyline_at_sunset%2C_Brazil.jpg/1920px-Rio_de_Janeiro_coastal_skyline_at_sunset%2C_Brazil.jpg',
        alt: 'Golden twilight across Rio de Janeiro’s coastal bay and mountains',
      },
    ],
    relatedSlugs: ['usa', 'south-africa', 'australia'],
  },
  {
    slug: 'arctic',
    category: 'outbound',
    journeyType: 'Outbound',
    name: 'Arctic Expeditions',
    region: 'Arctic',
    tagline: 'High-latitude Svalbard glaciers, drifting sea ice, and polar expedition voyages.',
    bestTime: 'May – September',
    idealDuration: '8 – 14 Days',
    heroImage:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/df/Burgerbukta_Glacier%2C_Svalbard%2C_Arctic_%2819659822474%29.jpg/1920px-Burgerbukta_Glacier%2C_Svalbard%2C_Arctic_%2819659822474%29.jpg',
    heroAlt: 'Blue-tinted tidewater glacier walls and calm Arctic bay in Svalbard',
    editorialIntro:
      'Venture into the High Arctic aboard intimate ice-class expedition vessels sailing Svalbard, Greenland, and Arctic Norway. Guided by polar historians, glaciologists, and wildlife naturalists, Zodiac landings bring you face to face with untouched polar wilderness.',
    highlights: [
      'Ice-strengthened expedition cruises exploring Svalbard’s fjords and glaciers',
      'Zodiac coastal landings with polar naturalists and photographers',
      'Midnight Sun cruising along Greenland’s icebergs and Disko Bay',
      'Pre- and post-voyage Oslo and Longyearbyen flight coordination',
    ],
    experiences: [
      {
        title: 'Svalbard & Greenland Small-Ship Voyages',
        detail: 'Curated cabins aboard world-class polar expedition ships with complete air/hotel links.',
      },
    ],
    gallery: [
      {
        src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/77/Burgerbukta_Glacier%2C_Svalbard%2C_Arctic_%2820288394741%29.jpg/1920px-Burgerbukta_Glacier%2C_Svalbard%2C_Arctic_%2820288394741%29.jpg',
        alt: 'Snow-covered Arctic ridge and tidewater glacier face in Svalbard',
      },
    ],
    relatedSlugs: ['antarctica', 'norway', 'iceland'],
  },
  {
    slug: 'antarctica',
    category: 'outbound',
    journeyType: 'Outbound',
    name: 'Antarctica Expeditions',
    region: 'Antarctica',
    tagline: 'Cathedral icebergs, Drake Passage voyages, and pristine White Continent landings.',
    bestTime: 'November – March',
    idealDuration: '10 – 16 Days',
    heroImage:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4f/M_S_Expedition_in_Pl%C3%A9neau_Bay%2C_Antarctica_%286059331464%29.jpg/1920px-M_S_Expedition_in_Pl%C3%A9neau_Bay%2C_Antarctica_%286059331464%29.jpg',
    heroAlt: 'Expedition vessel navigating sculpted icebergs in calm Pléneau Bay, Antarctica',
    editorialIntro:
      'Travelling to Antarctica is a milestone journey. From Ushuaia sailings across the Drake Passage — or fly-cruise options over Cape Horn — we partner with trusted IAATO-compliant polar operators to deliver comfort, safety, and unforgettable shore landings.',
    highlights: [
      'Antarctic Peninsula voyages via Ushuaia or Fly-the-Drake air-cruise options',
      'Daily Zodiac excursions among sculpted icebergs and penguin colonies',
      'Onboard polar scientists, kayaking programmes, and panoramic observation lounges',
      'End-to-end Buenos Aires, Patagonia, and Ushuaia pre-voyage logistics',
    ],
    experiences: [
      {
        title: 'Antarctic Peninsula Expedition Planning',
        detail: 'Vessel selection, cabin advisory, polar gear guidance, and South America flight extensions.',
      },
    ],
    gallery: [
      {
        src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/19/Very_large_iceberg_south_side_Elephant_Island_Antarctica.jpg/1920px-Very_large_iceberg_south_side_Elephant_Island_Antarctica.jpg',
        alt: 'Towering tabular iceberg drifting off Elephant Island, Antarctica',
      },
    ],
    relatedSlugs: ['arctic', 'brazil', 'new-zealand'],
  },
];
