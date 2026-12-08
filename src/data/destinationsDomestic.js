export const DOMESTIC_CATEGORIES = [
  'All Destinations',
  'North India',
  'South India',
  'East India',
  'West India',
  'Northeast India',
  'Himalayan Destinations',
  'Beaches',
  'Heritage Destinations',
  'Wildlife & Nature',
];

export const DOMESTIC_DESTINATIONS = [
  {
    slug: 'kashmir',
    category: 'domestic',
    journeyType: 'Domestic',
    name: 'Kashmir',
    region: 'North India',
    tags: ['North India', 'Himalayan Destinations', 'Wildlife & Nature'],
    tagline: 'Saffron valleys, quiet shikara mornings on Dal Lake, and cedar-fringed alpine meadows.',
    bestTime: 'March – October & Dec – Feb (Snow)',
    idealDuration: '5 – 8 Days',
    heroImage:
      '/images/domestic-kashmir.webp',
    cardImage: '/images/domestic-kashmir-card.webp',
    heroAlt: 'Traditional wooden shikara resting on calm Dal Lake waters in Srinagar, Kashmir',
    editorialIntro:
      'Kashmir unfolds at an unhurried pace — from morning mist rising off Dal Lake past Mughal Chinar gardens to high alpine trails above Gulmarg and Pahalgam. We arrange private houseboat stays, boutique valley retreats, and experienced local hosts who reveal the region beyond standard tourist circuits.',
    highlights: [
      'Private sunrise shikara glide across Dal and Nigeen Lakes',
      'Heritage Mughal gardens of Nishat Bagh and Shalimar Bagh',
      'High-altitude Gondola ascent and pine meadow walks in Gulmarg',
      'Riverside retreats and Betaab Valley excursions in Pahalgam',
    ],
    experiences: [
      {
        title: 'Nigeen Lake Houseboat Residence',
        detail: 'Stay in hand-carved cedarwood houseboats moored on the quieter waters of Nigeen Lake with private dining on the deck.',
      },
      {
        title: 'Srinagar Old City Craft Trail',
        detail: 'Guided walks through heritage ateliers showcasing Pashmina weaving, papier-mâché, and walnut woodcarving.',
      },
      {
        title: 'Pahalgam & Aru Valley Drives',
        detail: 'Scenic mountain drives beside the Lidder River with curated alpine picnics and gentle valley trails.',
      },
    ],
    gallery: [
      {
        src: '/images/domestic-kashmir-gallery-1.webp',
        alt: 'Golden sunset reflection over Dal Lake from a shikara in Srinagar',
      },
      {
        src: '/images/domestic-kashmir-gallery-2.webp',
        alt: 'Floating flower boat market on Dal Lake in morning light',
      },
      {
        src: '/images/domestic-kashmir-gallery-3.webp',
        alt: 'Row of moored shikaras framed by the Zabarwan mountain range',
      },
    ],
    relatedSlugs: ['ladakh', 'himachal-pradesh', 'uttarakhand'],
    bestTimeDetail: {
      spring:
        'March to May: Pleasant daytime weather (12°C–22°C) with blooming almond orchards and tulips in Srinagar.',
      summer:
        'June to August: Cool highland temperatures ideal for Gulmarg, Pahalgam, and Sonamarg excursions.',
      autumn:
        "September to November: Crisp skies and golden Chinar foliage across Srinagar's Mughal gardens.",
      winter:
        'December to February: Snow-covered landscapes in Gulmarg and Pahalgam with sub-zero nights.',
    },
    howToReach: [
      {
        mode: 'By Air',
        detail:
          'Sheikh ul-Alam International Airport (SXR) in Srinagar connects via regular domestic flights from Delhi, Mumbai, Chandigarh, and other major Indian cities.',
      },
      {
        mode: 'By Rail',
        detail:
          "Jammu Tawi (JAT) and Shri Mata Vaishno Devi Katra (SVDK) are major railheads connected to India's rail network, followed by scenic road transit via NH44; Srinagar also connects along the Kashmir rail line via Banihal.",
      },
      {
        mode: 'By Road',
        detail:
          'Accessible from Jammu via the Banihal–Qazigund tunnel on National Highway 44, and seasonally from Leh via the Zoji La pass (typically May to November).',
      },
    ],
    sampleItinerary: [
      {
        day: 1,
        title: 'Arrival in Srinagar & Dal Lake',
        summary:
          'Arrive at Srinagar Airport, transfer to your accommodation, and take an evening shikara ride across Dal Lake as the Zabarwan hills turn amber.',
      },
      {
        day: 2,
        title: 'Srinagar Mughal Gardens & Old City',
        summary:
          'Explore Nishat Bagh, Shalimar Bagh, and Chashme Shahi along the eastern shore of Dal Lake, followed by heritage craft workshops in downtown Srinagar.',
      },
      {
        day: 3,
        title: 'Day Excursion to Gulmarg',
        summary:
          "Drive through pine-lined Tangmarg up to Gulmarg's alpine meadow. Ride the Gulmarg Gondola (Phase 1 to Kongdoori; Phase 2 to Apharwat Peak weather permitting) before returning to Srinagar.",
      },
      {
        day: 4,
        title: 'Srinagar to Pahalgam via Pampore',
        summary:
          'Travel southeast past Pampore saffron fields and Avantipora ruins to Pahalgam along the Lidder River.',
      },
      {
        day: 5,
        title: 'Aru, Betaab Valley & Baisaran',
        summary:
          'Visit the glacial valleys of Aru and Betaab by local union cab, with free time by the river or optional pony trails to Baisaran meadows.',
      },
      {
        day: 6,
        title: 'Departure from Srinagar',
        summary: 'Drive back to Srinagar Airport for your onward flight.',
      },
    ],
    faqs: [
      {
        question: 'How many days are ideal for a first trip to Kashmir?',
        answer:
          'Five to seven days allows a comfortable pace across Srinagar, Gulmarg, and Pahalgam without rushed mountain drives, with an optional extra day for Sonamarg during warmer months.',
      },
      {
        question: 'What mobile network works in Jammu & Kashmir?',
        answer:
          'Only postpaid Indian SIM cards (such as Airtel, Jio, and BSNL) remain active across Jammu & Kashmir; prepaid SIM cards issued outside the region do not connect to local networks.',
      },
      {
        question: 'Are local union cabs required in Gulmarg, Pahalgam, or Sonamarg?',
        answer:
          'Yes. Under local transport regulations, sightseeing inside Pahalgam valleys (Aru, Betaab, Chandanwari) and snow-zone or local circuits in Gulmarg and Sonamarg use locally registered union vehicles or pony services.',
      },
      {
        question: 'When do the tulip gardens in Srinagar open?',
        answer:
          'The Indira Gandhi Memorial Tulip Garden typically opens for about three to four weeks between late March and mid-April, depending on spring temperatures.',
      },
      {
        question: 'What clothing should travellers pack?',
        answer:
          'Even in summer, evenings in Pahalgam and Gulmarg can be cool, so light woollens and a windproof jacket are advisable. From November through March, heavy thermal layers, insulated coats, gloves, and non-slip footwear are essential.',
      },
    ],
  },
  {
    slug: 'ladakh',
    category: 'domestic',
    journeyType: 'Domestic',
    name: 'Ladakh',
    region: 'North India',
    tags: ['North India', 'Himalayan Destinations', 'Wildlife & Nature'],
    tagline: 'High-altitude desert plateaus, cobalt glacial lakes, and ancient cliffside monasteries.',
    bestTime: 'May – September',
    idealDuration: '6 – 9 Days',
    heroImage:
      '/images/domestic-ladakh.webp',
    cardImage: '/images/domestic-ladakh-card.webp',
    heroAlt: 'Panoramic view of deep blue Pangong Tso lake framed by arid Ladakh peaks',
    editorialIntro:
      'Crossing high Himalayan passes into Ladakh feels like entering another continent altogether. Our itineraries are thoughtfully paced for proper acclimatisation, pairing comfortable boutique camps and heritage Leh stays with monastery mornings, Nubra sand dunes, and the shifting blues of Pangong Tso.',
    highlights: [
      'Gradual acclimatisation in Leh with Shanti Stupa and Leh Palace views',
      'Sunrise prayer rituals at Thiksey, Hemis, and Diskit Monasteries',
      'Crossing Khardung La into the orchards and dunes of Nubra Valley',
      'Overnight glamping beside the turquoise shores of Pangong Tso',
    ],
    experiences: [
      {
        title: 'Monastery Heritage & Scholars',
        detail: 'Early-morning visits to centuries-old gompas with insight into Ladakhi Buddhist art and murals.',
      },
      {
        title: 'Nubra Valley Luxury Camps',
        detail: 'Private heated tents amidst apricot orchards in Hunder with views of the Karakoram range.',
      },
      {
        title: 'Trans-Himalayan Scenic Drives',
        detail: 'Experienced mountain drivers in well-appointed SUVs across Chang La and Shyok Valley routes.',
      },
    ],
    gallery: [
      {
        src: '/images/home-hero.webp',
        alt: 'Winding mountain road opening onto Pangong Tso lake in Ladakh',
      },
      {
        src: '/images/domestic-ladakh-gallery-2.webp',
        alt: 'Highland scenery near Pangong Lake under clear Ladakh skies',
      },
      {
        src: '/images/domestic-ladakh-gallery-3.webp',
        alt: 'Layered Ladakh mountain ridges bathed in afternoon shadow',
      },
    ],
    relatedSlugs: ['kashmir', 'himachal-pradesh', 'sikkim'],
  },
  {
    slug: 'rajasthan',
    category: 'domestic',
    journeyType: 'Domestic',
    name: 'Rajasthan',
    region: 'West India',
    tags: ['West India', 'North India', 'Heritage Destinations', 'Wildlife & Nature'],
    tagline: 'Living palaces, hilltop citadels, desert dunes, and storied royal hospitality.',
    bestTime: 'October – March',
    idealDuration: '6 – 10 Days',
    heroImage:
      '/images/domestic-rajasthan.webp',
    cardImage: '/images/domestic-rajasthan-card.webp',
    heroAlt: 'Sandstone ramparts and courtyards of Amber Fort overlooking Maota Lake in Jaipur, Rajasthan',
    editorialIntro:
      'From the rose-tinted facades of Jaipur and the marble lakes of Udaipur to Jodhpur’s blue lanes and Jaisalmer’s golden dunes, Rajasthan rewards travellers who seek heritage with soul. We curate private palace stays, craft walks, desert camps, and Ranthambore wildlife extensions.',
    highlights: [
      'Private sunrise access and heritage walks in Jaipur and Udaipur',
      'Lake Pichola sunset boat charters past City Palace and Jag Mandir',
      'Mehrangarh Fort battlements and indigo-washed old quarters in Jodhpur',
      'Luxury desert tented camps across the Sam and Khuri dunes of Jaisalmer',
    ],
    experiences: [
      {
        title: 'Palace & Haveli Residences',
        detail: 'Stay in restored royal palaces and intimate heritage havelis with private courtyard dining.',
      },
      {
        title: 'Artisans of the Pink City',
        detail: 'Behind-the-scenes studio visits for block printing, hand-knotted carpets, and traditional miniature painting.',
      },
      {
        title: 'Thar Desert & Wildlife Trails',
        detail: 'Combine desert stargazing in Jaisalmer with morning leopard and tiger safaris in Jawai or Ranthambore.',
      },
    ],
    gallery: [
      {
        src: '/images/intro-editorial.webp',
        alt: 'View across Lake Pichola from City Palace in Udaipur, Rajasthan',
      },
      {
        src: '/images/domestic-rajasthan-gallery-2.webp',
        alt: 'White marble Lake Palace floating on calm Lake Pichola waters',
      },
      {
        src: '/images/domestic-rajasthan-gallery-3.webp',
        alt: 'Panoramic battlements of Amber Fort in the Aravalli hills',
      },
    ],
    relatedSlugs: ['gujarat', 'kerala', 'uttarakhand'],
  },
  {
    slug: 'kerala',
    category: 'domestic',
    journeyType: 'Domestic',
    name: 'Kerala',
    region: 'South India',
    tags: ['South India', 'Beaches', 'Wildlife & Nature', 'Heritage Destinations'],
    tagline: 'Emerald tea estates, spice-scented hills, serene backwaters, and sunlit Arabian Sea shores.',
    bestTime: 'September – March & Monsoon Ayurveda (Jun – Aug)',
    idealDuration: '5 – 9 Days',
    heroImage:
      '/images/domestic-kerala.webp',
    cardImage: '/images/domestic-kerala-card.webp',
    heroAlt: 'Golden sunset reflection across palm-lined Kerala backwaters in Alleppey',
    editorialIntro:
      'Kerala balances coastal calm with highland mist. Begin among the colonial spice warehouses and waterfront galleries of Fort Kochi, ascend to Munnar’s rolling tea gardens and Periyar’s forested reserves, then drift along Vembanad Lake aboard a private luxury kettuvallam.',
    highlights: [
      'Heritage waterfront boutiques and cultural evenings in Fort Kochi',
      'Private tea-tasting walks across the high ranges of Munnar',
      'Overnight luxury houseboat charters through Alleppey and Kumarakom',
      'Authentic Ayurvedic wellness retreats and cliffside beaches in Varkala and Kovalam',
    ],
    experiences: [
      {
        title: 'Private Kettuvallam Cruising',
        detail: 'Explore quiet narrow canals and village waterways aboard a dedicated, chef-staffed luxury houseboat.',
      },
      {
        title: 'Highland Plantation Stays',
        detail: 'Restored planters’ bungalows surrounded by mist-draped cardamom and tea estates in Munnar and Thekkady.',
      },
      {
        title: 'Coastal Ayurveda & Gastronomy',
        detail: 'Curated Malabar seafood experiences, Sadhya feasts, and personalised wellness programmes.',
      },
    ],
    gallery: [
      {
        src: '/images/domestic-kerala-gallery-1.webp',
        alt: 'Traditional wooden houseboat gliding along the Kerala backwaters',
      },
      {
        src: '/images/domestic-kerala-gallery-2.webp',
        alt: 'Kerala backwater boats anchored along palm-shaded banks in Alleppey',
      },
      {
        src: '/images/domestic-kerala-gallery-3.webp',
        alt: 'Classic kettuvallam cruising calm waterways of Alleppey',
      },
    ],
    relatedSlugs: ['goa', 'rajasthan', 'meghalaya'],
  },
  {
    slug: 'goa',
    category: 'domestic',
    journeyType: 'Domestic',
    name: 'Goa',
    region: 'West India',
    tags: ['West India', 'Beaches', 'Heritage Destinations'],
    tagline: 'Indo-Portuguese heritage mansions, palm-fringed coves, and unhurried coastal living.',
    bestTime: 'November – March',
    idealDuration: '4 – 6 Days',
    heroImage:
      '/images/domestic-goa.webp',
    cardImage: '/images/domestic-goa-card.webp',
    heroAlt: 'Secluded palm-lined lagoon and sandy shoreline at Cola Beach, South Goa',
    editorialIntro:
      'Beyond its lively beaches lies a quieter, deeply atmospheric Goa of lime-washed Fontainhas lanes, centuries-old churches, riverine islands, and secluded South Goa resorts. Whether planning a coastal family retreat or an intimate beachfront celebration, we match the setting to your rhythm.',
    highlights: [
      'Boutique luxury resorts along the tranquil shores of South Goa',
      'Guided architectural walks through Fontainhas and Old Goa heritage sites',
      'Backwater mangrove kayaking and private sunset sailing',
      'Curated Goan-Portuguese culinary trails and spice plantation lunches',
    ],
    experiences: [
      {
        title: 'South Goa Beachfront Sanctuaries',
        detail: 'Low-density coastal resorts with private beach access, ocean-facing suites, and spa pavilions.',
      },
      {
        title: 'Fontainhas & Island Heritage',
        detail: 'Explore Chorao and Divar islands by ferry alongside curated heritage walks in Panjim.',
      },
    ],
    gallery: [
      {
        src: '/images/domestic-goa-gallery-1.webp',
        alt: 'Warm Arabian Sea sunset along the golden coastline of Goa',
      },
      {
        src: '/images/domestic-goa-gallery-2.webp',
        alt: 'Silhouetted palms at dusk overlooking a serene Goan beach',
      },
    ],
    relatedSlugs: ['kerala', 'rajasthan', 'gujarat'],
  },
  {
    slug: 'himachal-pradesh',
    category: 'domestic',
    journeyType: 'Domestic',
    name: 'Himachal Pradesh',
    region: 'North India',
    tags: ['North India', 'Himalayan Destinations', 'Wildlife & Nature'],
    tagline: 'Deodar forests, orchard valleys, colonial hill estates, and dramatic trans-Himalayan passes.',
    bestTime: 'March – June & September – December',
    idealDuration: '5 – 8 Days',
    heroImage:
      '/images/domestic-himachal-pradesh.webp',
    cardImage: '/images/domestic-himachal-pradesh-card.webp',
    heroAlt: 'Sweeping mountain valley and winding river in Pin Valley, Spiti, Himachal Pradesh',
    editorialIntro:
      'Himachal shifts seamlessly from the quiet cedar ridges of Mashobra and Shimla to the orchard valleys of Manali, Dharamshala’s Tibetan sanctuaries, and the stark grandeur of Spiti. We craft both refined hill-estate escapes and high-mountain overland journeys.',
    highlights: [
      'Heritage forest retreats in Mashobra, Chail, and Palampur tea valleys',
      'Tibetan culture and Himalayan monastery trails in Dharamshala & McLeod Ganj',
      'Scenic apple orchards, pine trails, and river lodges in Manali & Tirthan Valley',
      'High-altitude monasteries and dramatic mountain passes of Kinnaur and Spiti',
    ],
    experiences: [
      {
        title: 'Cedar Estate Retreats',
        detail: 'Quiet luxury properties set amidst private deodar forests with panoramic Dhauladhar views.',
      },
      {
        title: 'Spiti & Kinnaur Overland',
        detail: 'Carefully paced expeditions linking Tabo, Key Monastery, and Chandratal with experienced mountain drivers.',
      },
    ],
    gallery: [
      {
        src: '/images/domestic-himachal-pradesh-gallery-1.webp',
        alt: 'High mountain road winding from Kaza toward Losar in Spiti Valley',
      },
      {
        src: '/images/domestic-himachal-pradesh-gallery-2.webp',
        alt: 'Snow-dusted Himalayan ridges above the Spiti valley floor',
      },
      {
        src: '/images/domestic-himachal-pradesh-gallery-3.webp',
        alt: 'Dramatic cliffside valley landscape along the Kinnaur-Spiti route',
      },
    ],
    relatedSlugs: ['uttarakhand', 'kashmir', 'ladakh'],
  },
  {
    slug: 'uttarakhand',
    category: 'domestic',
    journeyType: 'Domestic',
    name: 'Uttarakhand',
    region: 'North India',
    tags: ['North India', 'Himalayan Destinations', 'Wildlife & Nature'],
    tagline: 'Sacred Himalayan rivers, luxury wellness sanctuaries, and tiger-inhabited Sal forests.',
    bestTime: 'September – June',
    idealDuration: '4 – 7 Days',
    heroImage:
      '/images/domestic-uttarakhand.webp',
    cardImage: '/images/domestic-uttarakhand-card.webp',
    heroAlt: 'Emerald waters of the Ganga winding past Himalayan foothills in Rishikesh, Uttarakhand',
    editorialIntro:
      'Uttarakhand brings together serene spiritual heritage, Garhwal peaks, and classic wildlife sanctuaries. Spend mornings overlooking the Ganga above Rishikesh, track wildlife in Jim Corbett’s Sal forests, or retreat to quiet Kumaon estates around Nainital and Binsar.',
    highlights: [
      'Riverside wellness sanctuaries and private evening Ganga Aarti experiences in Rishikesh',
      'Wildlife safaris across the Dhikala and Bijrani zones of Jim Corbett National Park',
      'Panoramic snowline vistas from Mussoorie, Landour, Binsar, and Mukteshwar',
      'Alpine meadows of Auli and Valley of Flowers seasonal itineraries',
    ],
    experiences: [
      {
        title: 'Himalayan Wellness & Yoga Retreats',
        detail: 'Restorative stays in the foothills above Rishikesh pairing holistic therapies with mountain serenity.',
      },
      {
        title: 'Kumaon Forest Lodges & Corbett',
        detail: 'Intimate stone cottages and wildlife lodges guided by seasoned naturalists.',
      },
    ],
    gallery: [
      {
        src: '/images/domestic-uttarakhand-gallery-1.webp',
        alt: 'Forested Shivalik hills meeting the Ganga near Rishikesh',
      },
      {
        src: '/images/wedding-mountain.webp',
        alt: 'Calm river valley panorama in Uttarakhand foothills',
      },
    ],
    relatedSlugs: ['himachal-pradesh', 'kashmir', 'rajasthan'],
  },
  {
    slug: 'sikkim',
    category: 'domestic',
    journeyType: 'Domestic',
    name: 'Sikkim',
    region: 'Northeast India',
    tags: ['Northeast India', 'East India', 'Himalayan Destinations', 'Wildlife & Nature'],
    tagline: 'Kanchenjunga sunrises, rhododendron valleys, and serene Buddhist monasteries.',
    bestTime: 'March – May & October – December',
    idealDuration: '5 – 8 Days',
    heroImage:
      '/images/domestic-sikkim.webp',
    cardImage: '/images/domestic-sikkim-card.webp',
    heroAlt: 'Alpine river and rhododendron valley framed by snowy peaks in Yumthang Valley, North Sikkim',
    editorialIntro:
      'Tucked beneath the towering massif of Kanchenjunga, Sikkim is one of India’s cleanest, most restorative mountain states. From Gangtok’s monastic heritage and Pelling’s clear mountain mornings to Lachung and Yumthang Valley, our journeys balance comfort with deep regional character.',
    highlights: [
      'Sunrise views over the Kanchenjunga range from Pelling and Gangtok',
      'Historic Rumtek, Pemayangtse, and Lachung Buddhist monasteries',
      'Glacial Tsomgo Lake and high-altitude flower meadows of Yumthang Valley',
      'Boutique organic estates and tea-garden extensions toward Darjeeling',
    ],
    experiences: [
      {
        title: 'North Sikkim Valley Discovery',
        detail: 'Guided private drives through Lachen, Lachung, and Yumthang with handpicked mountain lodges.',
      },
      {
        title: 'Monastery & Heritage Trails',
        detail: 'Unrushed cultural visits paired with regional Sikkimese cuisine and Himalayan walking paths.',
      },
    ],
    gallery: [
      {
        src: '/images/domestic-sikkim-gallery-1.webp',
        alt: 'Traditional Buddhist prayer flags and Lachung Monastery against misty Sikkim peaks',
      },
      {
        src: '/images/domestic-sikkim-gallery-2.webp',
        alt: 'High-altitude monastery and glacial waters at Gurudongmar Lake, North Sikkim',
      },
    ],
    relatedSlugs: ['meghalaya', 'assam', 'ladakh'],
  },
  {
    slug: 'meghalaya',
    category: 'domestic',
    journeyType: 'Domestic',
    name: 'Meghalaya',
    region: 'Northeast India',
    tags: ['Northeast India', 'Wildlife & Nature'],
    tagline: 'Living root bridges, emerald canyons, mist-shrouded plateaus, and plunging waterfalls.',
    bestTime: 'October – May',
    idealDuration: '5 – 7 Days',
    heroImage:
      '/images/domestic-meghalaya.webp',
    cardImage: '/images/domestic-meghalaya-card.webp',
    heroAlt: 'Nohkalikai Falls plunging down emerald forested cliffs near Cherrapunji, Meghalaya',
    editorialIntro:
      'Meaning "the abode of clouds", Meghalaya unveils rainforest canyons, crystal rivers at Dawki, and generations-old living root bridges woven by Khasi communities. We combine charming Shillong boutique stays with private guided excursions across Sohra and Mawlynnong.',
    highlights: [
      'Guided hikes to the Double Decker living root bridges of Nongriat',
      'Dramatic canyon overlooks at Nohkalikai Falls and Laitlum',
      'Crystal-clear boat rides on the Umngot River in Dawki',
      'Clean village trails in Mawlynnong and sacred groves of Mawphlang',
    ],
    experiences: [
      {
        title: 'Khasi Highlands & Canyons',
        detail: 'Private SUV exploration across Shillong, Sohra (Cherrapunji), and Jaintia Hills.',
      },
    ],
    gallery: [
      {
        src: '/images/domestic-meghalaya-gallery-1.webp',
        alt: 'Emerald plunge pool beneath Nohkalikai Falls in Cherrapunji',
      },
      {
        src: '/images/domestic-meghalaya-gallery-2.webp',
        alt: 'Misty cliffside panorama in the Khasi Hills of Meghalaya',
      },
    ],
    relatedSlugs: ['assam', 'sikkim', 'kerala'],
  },
  {
    slug: 'assam',
    category: 'domestic',
    journeyType: 'Domestic',
    name: 'Assam',
    region: 'Northeast India',
    tags: ['Northeast India', 'East India', 'Wildlife & Nature', 'Heritage Destinations'],
    tagline: 'Brahmaputra river islands, heritage tea bungalows, and Kaziranga’s wild grasslands.',
    bestTime: 'November – April',
    idealDuration: '4 – 7 Days',
    heroImage:
      '/images/domestic-assam.webp',
    cardImage: '/images/domestic-assam-card.webp',
    heroAlt: 'Wild bird amidst sunlit woodland in Kaziranga National Park, Assam',
    editorialIntro:
      'Assam anchors Northeast India with wildlife-rich floodplains, centuries-old riverine culture on Majuli Island, and heritage Upper Assam tea estates. Pair early-morning jeep safaris in Kaziranga with serene Brahmaputra vistas and boutique tea-bungalow hospitality.',
    highlights: [
      'Kaziranga National Park safaris across Central and Western ranges',
      'Heritage tea estate stays and tasting experiences in Jorhat and Dibrugarh',
      'Monastic Satra culture on Majuli, the world’s largest river island',
      'Kamakhya and riverfront heritage in Guwahati',
    ],
    experiences: [
      {
        title: 'Kaziranga & Tea Estate Circuit',
        detail: 'Seamless wildlife and plantation itinerary connecting Guwahati, Kaziranga, and Jorhat.',
      },
    ],
    gallery: [
      {
        src: '/images/domestic-assam-gallery-1.webp',
        alt: 'Freshwater wildlife in the wetlands of Kaziranga National Park, Assam',
      },
    ],
    relatedSlugs: ['meghalaya', 'sikkim', 'odisha'],
  },
  {
    slug: 'gujarat',
    category: 'domestic',
    journeyType: 'Domestic',
    name: 'Gujarat',
    region: 'West India',
    tags: ['West India', 'Heritage Destinations', 'Wildlife & Nature'],
    tagline: 'Luminous salt flats of Kutch, stepwells of Patan, and Asiatic lions of Gir.',
    bestTime: 'October – March',
    idealDuration: '5 – 8 Days',
    heroImage:
      '/images/domestic-gujarat.webp',
    cardImage: '/images/domestic-gujarat-card.webp',
    heroAlt: 'Golden sunset glow stretching across the white salt flats of the Rann of Kutch, Gujarat',
    editorialIntro:
      'Gujarat offers remarkable visual contrast — from the shimmering white horizon of the Great Rann of Kutch and master embroidery villages of Bhuj to the UNESCO-listed Rani ki Vav stepwell, Modhera Sun Temple, and private wildlife safaris in Sasan Gir.',
    highlights: [
      'Full-moon and sunset experiences on the Great Rann of Kutch',
      'Artisan village trails in Bhujodi, Hodka, and Ajrakhpur',
      'Asiatic lion safaris in Gir National Park',
      'Architectural heritage of Ahmedabad, Patan, and Modhera',
    ],
    experiences: [
      {
        title: 'Kutch Craft & Salt Desert Journey',
        detail: 'Curated cultural immersions with master weavers and block-printers paired with desert tented stays.',
      },
    ],
    gallery: [
      {
        src: '/images/domestic-gujarat-gallery-1.webp',
        alt: 'Dusk across the wetlands bordering the Greater Rann of Kutch',
      },
    ],
    relatedSlugs: ['rajasthan', 'goa', 'odisha'],
  },
  {
    slug: 'odisha',
    category: 'domestic',
    journeyType: 'Domestic',
    name: 'Odisha',
    region: 'East India',
    tags: ['East India', 'Heritage Destinations', 'Beaches', 'Wildlife & Nature'],
    tagline: '13th-century stone architecture, golden Bay of Bengal shores, and Chilika lagoons.',
    bestTime: 'October – March',
    idealDuration: '4 – 7 Days',
    heroImage:
      '/images/domestic-odisha.webp',
    cardImage: '/images/domestic-odisha-card.webp',
    heroAlt: 'Intricately carved sandstone sanctum of the Konark Sun Temple in Odisha',
    editorialIntro:
      'Odisha blends monumental Kalinga temple artistry with handloom heritage and tranquil coastal lagoons. Explore Bhubaneswar’s ancient stone shrines, witness the sculptural mastery of the Konark Sun Temple, and cruise Chilika Lake’s bird sanctuaries.',
    highlights: [
      'UNESCO-listed Konark Sun Temple at golden hour',
      'Bhubaneswar’s classical Lingaraj, Mukteswara, and Rajarani temples',
      'Chilika Lake lagoon cruises and coastal retreats near Puri',
      'Ikat weaving villages and Raghurajpur Pattachitra artist studios',
    ],
    experiences: [
      {
        title: 'Golden Triangle of Odisha',
        detail: 'Private heritage trail linking Bhubaneswar, Konark, and Puri with artisan studio visits.',
      },
    ],
    gallery: [
      {
        src: '/images/domestic-odisha-gallery-1.webp',
        alt: 'Carved 13th-century stone chariot wheel at Konark Sun Temple, Odisha',
      },
    ],
    relatedSlugs: ['assam', 'rajasthan', 'gujarat'],
  },
];
