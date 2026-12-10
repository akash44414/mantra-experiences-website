import { parseRawItineraryText } from '../utils/itineraryParser';
import { resolveDayImagesForItinerary } from '../utils/dayImageMatcher';

export const RAW_SAMPLE_TEMPLATES = {
  kerala: `Destination:\t\tKerala
Number of Guests:\t06 Paying adults + 06 Children (8,7,9,6,3,1.5 yrs)
Number of rooms:\t03 Double rooms + 03 extra beds
Dates:\t\t\t17th May’26 till 23rd May’26 
Meal plan:\t\tBreakfast
No of nights:\t\t06 nights at destination
Theme:\t\tFriends Travel
Day 01:\t17th May’26\tSun\tDelhi - Cochin (By Flight 05h55 / 09h05)
On arrival at Kochi (Cochin), you will be received and transferred to Munnar, a scenic hill station known for tea plantations. En route, enjoy beautiful waterfalls like Cheeyappara Waterfalls and Valara Waterfalls. On arrival, check-into the hotel and relax amidst lush greenery. Overnight stay at Munnar.
Day 02:\t18th May’26\tMon\tMunnar 
After breakfast, explore the charming hill station. Visit Eravikulam National Park (home to Nilgiri Tahr – subject to availability and to be booked in advance), Mattupetty Dam for boating, and Echo Point. Continue to Tea Museum to understand tea processing (closed on Mondays). You can also visit Kundala Lake. Return to hotel for overnight stay.
Day 03:\t19th May’26\tTue\tMunnar – Kumarakom (Approx. 5–6 hrs drive)
Post breakfast, proceed to Kumarakom, a tranquil backwater destination. On arrival, check into your hotel/resort near the serene Vembanad Lake. Spend the day relaxing by the lake or exploring nearby village life. Overnight stay at Kumarakom.
Day 04:\t20th May’26\tWed\tKumarakom – Kovalam (Approx. 4–5 hrs drive)
After breakfast, drive to Kovalam, Kerala’s famous beach destination. Check into your beach resort and unwind at Lighthouse Beach for sunset views. Overnight stay at Kovalam.
Day 05:\t21st May’26\tThu\tKovalam – Trivandrum Sightseeing
Visit Padmanabhaswamy Temple, Napier Museum and Zoo, followed by Shangumugham Beach. Return to Kovalam for overnight stay.
Day 06:\t22nd May’26\tFri\tKovalam – Kanyakumari Day Trip
Full-day excursion to Kanyakumari — Vivekananda Rock Memorial, Thiruvalluvar Statue, and ocean sunset before returning to Kovalam.
Day 07:\t23rd May’26\tSat\tKovalam – Trivandrum (By Road) · Trivandrum – Delhi (Flight 19h35 / 23h10)
Breakfast at hotel. Check-out at 11h00. Day at leisure until airport transfer for return flight to Delhi.
Tour Cost:\tINR 2,27,000 for 06 adults & 06 children
Hotels Status (03 Double rooms with 03 Extra beds):
| City   | No of Nights   | Hotel 4*   |
| Munnar   | 02 (17 – 19 May’26)   | Era Resort / Gardenia Room / Confirmed   |
| Kumarakom   | 01 (19 – 20 May’26)   | Lakesong / Punnamada / Confirmed   |
| Kovalam   | 03 (20 – 23 May’26)   | Travancore Heritage / Beach Grove / Confirmed   |
TOUR INCLUDES:
Accommodation for 06 nights in a Standard Double room (base category) in above mentioned Hotels or Similar.
01 extra bed in all 03 rooms during the entire stay.
Breakfast at the respective hotels.
All transfers and sightseeing by AC Urbania (15-seater) between 08:00 AM and 07:00 PM.
Pick up from Cochin and drop at Trivandrum airport.
All toll, parking fee, driver bata & fuel cost plus 5% GST.
TOUR EXCLUDES:
Any airfare and airport tax.
Travel insurance & monument/museum entry fees.
Joy rides such as boat ride, canoe, shikara, or sunset cruise.
Any personal expenses (laundry, beverages, porterage, tips).
PAYMENT TERMS: 100% immediate
CANCELLATION POLICY: 100% non-refundable`,

  southKorea: `05 Days 04 Nights
South Korea
March ~ April 2026 (High Season)

Period\t\t\tPAX\t\t\t\tTOUR FEE *5
Mar ~ Apr 2026\t\t20 Guests\t\t\tINR 1,08,000 per person
\t\t\t25 Guests\t\t\tINR 1,02,000 per person
\t\t\t30 Guests\t\t\tINR 1,00,500 per person
\t\t\tSingle Supp for 4 Nights\tINR 58,000 per single
Supplements:
01 time Gala Dinner Hotel Ballroom* (LED, Sound, Lighting): INR 17,00,000 / 5 hr (17:00–22:00)
Gala Dinner Indian Buffet: INR 14,000 per person per meal
Cost will Include:
Transport by deluxe AC Large Bus (44-seater) with a Korean driver (10 hrs/day).
English-speaking local guide.
Meals based on itinerary (Indian Food for Lunch and Dinner).
Admission tickets based on itinerary (except Namsan Seoul Tower Observatory).
Hotel:
Seoul (*5): Mondrian Seoul Itaewon or similar (twin/double sharing)
One bottle of mineral water per person per day, guide/driver tips, and 5% GST.
Cost will not include:
Airfare, Travel Insurance, and Korea visa fees.
Personal expenses (laundry, mini-bar, telephone, extra meals).
Mandatory TCS (5% up to INR 7,00,000 per PAN/FY, 20% above INR 7,00,000).
Notes:
Applies to Spring / Cherry Blossom High Season (15 March – 15 April).
No services are currently held; pricing depends on final travel dates.
TOUR Schedule
| D1   | 10:30~12:00  12:30~13:30  15:00~17:00  17:30~19:00  19:45~22:00   | Incheon Airport – Seoul City Tour  Incheon Airport Arrival  Lunch  Eunpyeong Hanok Village  Cafe Pokpo  Gala Welcoming Dinner   | L/D   |
| D2   | 07:00~08:30  10:30~12:00  13:30~14:30  15:30~17:30  19:30~22:00   | Gangwon-do Excursion  Hotel Breakfast  Petite France & Italian Village  Lunch  Alpaca World  Dinner & Itaewon Street   | B/L/D   |
| D3   | 07:00~08:30  09:30~11:30  12:00~13:00  13:30~15:00  15:30~18:00  19:30~21:30   | Seoul Heritage & Skyscrapers  Hotel Breakfast  Gyeongbokgung Palace & Folk Museum  Lunch  Insadong Cultural Street  Namsan Cable Car & Seoul Tower  Myeongdong Market   | B/L/D   |
| D4   | 07:00~08:30  10:30~14:00  14:30~15:30  16:00~18:00  19:00~22:00   | Modern Seoul & Theme Park  Breakfast  Lotte World  Lunch  COEX Mall & Starfield Library  Gala Farewell Dinner   | B/L/D   |
| D5   | 07:00~08:00  ~09:05   | Seoul – Incheon Departure  Breakfast  Airport Transfer for Flight   | B   |`,

  pattaya: `Destination:\t\tPattaya, Thailand
Number of Guests:\t09 Guests
Number of rooms:\t09 rooms
Dates:\t\t\t15th Mar’27 till 18th Mar’27
Hotel Category:\t5*
No of nights:\t\t03 Nights at destination
Theme:\t\tIncentive Travel
Day 01:\t15th Mar’27\tMon\tNew Delhi / Bangkok · Transfer to Pattaya
Arrive Bangkok at 12h05, complete immigration, and transfer by private vehicle to Pattaya with en-route Indian buffet lunch. Check-in from 15h00. Evening leisure and Indian dinner in the city. Overnight at Pattaya resort.
Day 02:\t16th Mar’27\tTue\tCoral Island & Evening Show
Breakfast at hotel. Morning Coral Island tour with lunch on sharing basis (water sports extra). Evening Alcazar Cabaret show with private transfers, followed by Indian dinner.
Day 03:\t17th Mar’27\tWed\tPattaya Leisure & Private Group Celebration
Breakfast at hotel, relaxed morning, Indian lunch, and hosted evening group dinner & celebration with private van transfers.
Day 04:\t18th Mar’27\tThu\tPattaya – Bangkok Shopping – Departure
Check-out at 11h00 and drive to Bangkok. Indian buffet lunch followed by 4 hours shopping time at Pratunam before airport drop for flight 6E 1305 (20h50).
Tour Cost Option 01: INR 56,500 per person on single occupancy basis
Hotel:\t\tSiam Bayshore Resort Pattaya / Tropical Superior Room / 5*
Supplement cost for shared Yacht party (snacks, drinks & 2–3 hrs cruise): INR 4,300 per person
Cost Includes:
03 nights’ single occupancy stay at Siam Bayshore Resort Pattaya (5*) or similar.
Daily breakfast, 04 Indian lunches (incl. Coral Island & Bangkok), and 03 dinners.
Alcazar show with private transfers and Coral Island tour (seat-in-coach).
Private airport transfers (Bangkok–Pattaya–Pratunam–Bangkok).
Travel insurance, international remittance charges & Thailand Digital Arrival Card (TDAC) assistance.
EXCLUSIONS:
Return airfare (quoted separately at approx. INR 32,500 pp on IndiGo 6E 1347 / 6E 1305).
Water sports, tips, porterage, and personal expenses.
18% GST on land arrangements & 2% TCS/TDS as applicable.
Airfare Supplement:\tINR 32,500 Per Person (Approx, Indigo Economy 20 kg + 7 kg cabin)
Cancellation fees:
Land package and flights follow airline/resort tiered cancellation slabs (3 days to 365 days / 96-hour amendment rule).
Notes:
Check-in 15h00 / Check-out 11h00. Rooms held subject to availability.`,
};

function withDayImages(item) {
  const images = resolveDayImagesForItinerary(item.days, item);
  return {
    ...item,
    days: (item.days || []).map((d, idx) => ({
      ...d,
      image: d.image || images[idx] || item.coverImage,
    })),
  };
}

export function getInitialLocalItineraries() {
  const udaipurBuyout = withDayImages({
    id: 1,
    slug: 'udaipur-2-night-palace-buyout-120-guests',
    title: 'Udaipur 2-Night Palace Buyout — 120 Guests',
    destinationName: 'Udaipur, Rajasthan',
    destinationSlug: 'rajasthan',
    category: 'weddings',
    theme: 'Royal Palace Wedding Buyout',
    specialCategories: ['luxury-holidays'],
    nights: 2,
    daysCount: 3,
    travelDates: 'November – February Peak Wedding Window',
    guestsSummary: '120 Wedding Guests (Approx. 54 Heritage Rooms & Suites)',
    roomsSummary: '48 Deluxe Heritage Rooms + 6 Presidential/Family Suites',
    mealPlan: 'Breakfast, Hi-Tea & Celebration Banquet Dining',
    hotelCategory: '5* Heritage Palace Resort',
    coverImage: '/images/wedding-palace.webp',
    visibility: 'public',
    priceMode: 'tiers',
    priceDisplay: 'INR 36,00,000',
    summary:
      'Complete 2-night heritage palace buyout in Udaipur curated for 120 guests — combining airport hospitality desks, poolside Mehendi, courtyard Haldi, Sangeet gala, and lakeside Baraat & Pheras.',
    pricingTiers: [
      { period: '2 Nights Palace Buyout', label: '100 Guests (45 Rooms)', price: 'INR 32,50,000' },
      { period: '2 Nights Palace Buyout', label: '120 Guests (54 Rooms)', price: 'INR 36,00,000' },
      { period: '2 Nights + Overflow Wing', label: '150 Guests (68 Rooms)', price: 'INR 43,80,000' },
    ],
    supplements: [
      'Private Udaipur (UDR) charter flight handling & VIP tarmac meet: Price on Request',
      '2-Night Post-Wedding Udaipur / Maldives Couple Extension: INR 95,000 per couple onwards',
    ],
    hotels: [
      {
        city: 'Udaipur (Primary Palace)',
        nights: '02 Nights',
        hotelName: 'Heritage Lakefront Palace Resort & Suites',
        roomCategory: '48 Heritage Rooms + 6 Family Suites',
        category: '5* Heritage',
        status: 'Buyout Option',
      },
    ],
    days: [
      {
        dayNumber: 1,
        title: 'Udaipur Airport Welcome Desk & Lakeside Mehendi Afternoon',
        meals: 'L/D',
        summary:
          'Tracked flight arrivals at Udaipur (UDR) with placard hospitality coordinators, private sedan/Innova fleet transfers, express palace check-in, and sunset poolside Mehendi with Rajasthani hi-tea.',
        slots: [
          { time: '10:30 – 14:30', activity: 'Airport welcome desk arrivals & fleet shuttle waves to the palace' },
          { time: '15:30 – 18:30', activity: 'Lakeside poolside Mehendi cabanas & high-tea hospitality lounge' },
          { time: '20:00 – 22:30', activity: 'Welcome courtyard dinner & family acoustic folk evening' },
        ],
      },
      {
        dayNumber: 2,
        title: 'Morning Courtyard Haldi & Grand Evening Sangeet Gala',
        meals: 'B/L/D',
        summary:
          'Sunlit marigold courtyard Haldi celebration in the morning followed by afternoon rest window, dedicated shuttle loops, and an illuminated twilight Sangeet Gala & cocktail banquet.',
        slots: [
          { time: '10:00 – 13:00', activity: 'Palace courtyard Haldi celebration & festive brunch' },
          { time: '19:30 – 23:30', activity: 'Twilight courtyard Sangeet Gala, floral stage & cocktail dinner' },
        ],
      },
      {
        dayNumber: 3,
        title: 'Sunset Baraat, Lakeside Pheras & Departure Waves',
        meals: 'B/L/D',
        summary:
          'Bridal & groom family dressing suites, late-afternoon lakeside Baraat procession, sacred sunset Pheras mandap, formal wedding banquet, and coordinated morning airport checkout drops.',
        slots: [
          { time: '16:30 – 18:00', activity: 'Royal Baraat procession across courtyard bridge & Milni welcome' },
          { time: '18:30 – 20:30', activity: 'Sunset lakeside floral mandap Pheras & formal gala reception' },
          { time: 'Day 4 Checkout', activity: 'Luggage concierge tagging & staggered airport departure shuttles' },
        ],
      },
    ],
    inclusions: [
      '2 nights full inventory palace buyout for 120 guests with Bride & Groom wing allocation.',
      'Daily buffet breakfast, poolside Mehendi hi-tea, Haldi brunch, Sangeet dinner & Wedding gala dining.',
      '24x7 Airport Welcome Desk at Udaipur (UDR) with dedicated Innova fleet & 2 Urbania shuttles.',
      '3 dedicated Mantra on-site guest logistics & hospitality desk coordinators throughout.',
    ],
    exclusions: [
      'Event decor production, stage lighting, artists & sound (coordinated alongside your event planner).',
      'Domestic/international guest airfares, liquor licensing & applicable 18% GST.',
    ],
    cancellationPolicy: [
      'Advance buyout retainer is non-refundable once palace dates are locked.',
      '90+ days prior: 50% balance adjusted toward alternate off-peak dates subject to hotel terms.',
      'Within 45 days of event: 100% retention applies on blocked room inventory.',
    ],
    paymentTerms: '30% venue lock deposit · 40% at 90 days · 30% at 30 days prior to arrival.',
    termsNotes: ['Sample demonstration wedding buyout package for client preview.'],
    isPublished: true,
    createdAt: '2026-12-08T09:00:00Z',
    updatedAt: '2026-12-08T09:00:00Z',
  });

  const goaWedding = withDayImages({
    id: 2,
    slug: 'goa-beach-resort-3-night-celebration',
    title: 'Goa Beach Resort 3-Night Celebration',
    destinationName: 'Goa',
    destinationSlug: 'goa',
    category: 'weddings',
    theme: 'Coastal Beachfront Wedding Buyout',
    specialCategories: ['luxury-holidays', 'beach-honeymoon'],
    nights: 3,
    daysCount: 4,
    travelDates: 'October – March Coastal Season',
    guestsSummary: '100 Guests (45 Sea-Facing & Garden Rooms)',
    roomsSummary: '40 Coastal Deluxe Rooms + 5 Pool Villa Suites',
    mealPlan: 'Breakfast, Coastal Lunches & Evening Gala Buffets',
    hotelCategory: '5* South Goa Beachfront Resort',
    coverImage: '/images/wedding-beach.webp',
    visibility: 'public',
    priceMode: 'tiers',
    priceDisplay: 'INR 28,50,000',
    summary:
      'Sun-drenched 3-night South Goa beachfront celebration designed for relaxed sundowners, lawn Mehendi, coastal sunset vows, and seamless GOI/GOX airport coach transfers.',
    pricingTiers: [
      { period: '3 Nights Coastal Celebration', label: '80 Guests (36 Rooms)', price: 'INR 24,00,000' },
      { period: '3 Nights Coastal Celebration', label: '100 Guests (45 Rooms)', price: 'INR 28,50,000' },
    ],
    hotels: [
      {
        city: 'South Goa',
        nights: '03 Nights',
        hotelName: 'Beachfront Coastal Sanctuary Resort',
        roomCategory: 'Ocean Wing & Tropical Garden Wing',
        category: '5* Resort',
        status: 'Available on Request',
      },
    ],
    days: [
      {
        dayNumber: 1,
        title: 'Goa Airport Shuttles & Sunset Beach Sundowner',
        meals: 'D',
        image: '/images/domestic-goa-gallery-1.webp',
        summary:
          'Coordinated coach & Innova pickups from Dabolim (GOI) & Mopa (GOX), chilled coconut resort check-in, and barefoot welcome sundowner on the beachfront lawn.',
      },
      {
        dayNumber: 2,
        title: 'Poolside Carnivale Mehendi & Coastal Sangeet Night',
        meals: 'B/L/D',
        image: '/images/wedding-mehendi.jpg',
        summary:
          'Breezy resort-pool Mehendi brunch followed by sunset leisure hours and vibrant evening Sangeet & cocktail celebration in the ocean-view ballroom.',
      },
      {
        dayNumber: 3,
        title: 'Morning Lawn Haldi & Golden-Hour Beach Pheras',
        meals: 'B/L/D',
        image: '/images/wedding-beach.webp',
        summary:
          'Morning Haldi rituals under tropical palms, afternoon family rest, golden-hour Arabian Sea Pheras ceremony, and starlit gala dinner.',
      },
      {
        dayNumber: 4,
        title: 'Relaxed Breakfast & Airport Departure Drops',
        meals: 'B',
        image: '/images/domestic-goa-gallery-2.webp',
        summary:
          'Post-wedding breakfast buffet overlooking the coast followed by scheduled luggage handling and flight-wise drops to GOI and GOX.',
      },
    ],
    inclusions: [
      '03 nights accommodation across 45 sea-facing & garden wing rooms for 100 guests.',
      'Dual airport transfer coverage from Dabolim (GOI) and Mopa (GOX).',
      'All celebration meals (breakfasts, poolside brunch, coastal dinners) and 2 on-site coordinators.',
    ],
    exclusions: [
      'Guest flight tickets, floral/beach mandap production, DJ & applicable taxes.',
    ],
    cancellationPolicy: [
      'Peak coastal season (Nov–Feb) room blocks follow resort 60-day full retention terms.',
    ],
    isPublished: true,
    createdAt: '2026-12-08T09:05:00Z',
    updatedAt: '2026-12-08T09:05:00Z',
  });

  const kashmirPublic = withDayImages({
    id: 3,
    slug: 'kashmir-6-nights-7-days',
    title: 'Kashmir 6 Nights 7 Days',
    destinationName: 'Kashmir',
    destinationSlug: 'kashmir',
    category: 'domestic',
    theme: 'Family Holiday & Himalayan Discovery',
    specialCategories: ['family-holiday-packages', 'nature-eco-tours', 'senior-citizen-packages'],
    nights: 6,
    daysCount: 7,
    travelDates: 'March – October Scenic Season',
    guestsSummary: 'Ideal for 4–12 Travellers (Family & Senior-Friendly Pace)',
    mealPlan: 'Breakfast & Dinner (MAP)',
    hotelCategory: '4* Boutique Resorts & Deluxe Houseboat',
    coverImage: '/images/domestic-kashmir.webp',
    visibility: 'public',
    priceMode: 'tiers',
    priceDisplay: 'INR 42,500 per person',
    summary:
      'Classic 6-night Kashmir discovery combining serene Dal Lake shikara stays, Sonmarg alpine meadows, Gulmarg Gondola rides, and riverside leisure in Pahalgam.',
    pricingTiers: [
      { period: 'All Season', label: '02–03 Travellers (Etios/Dzire)', price: 'INR 49,500 pp' },
      { period: 'All Season', label: '04–06 Travellers (Innova Crysta)', price: 'INR 42,500 pp' },
      { period: 'All Season', label: '08+ Guests (Tempo Traveller)', price: 'INR 38,900 pp' },
    ],
    hotels: [
      { city: 'Srinagar (Houseboat)', nights: '01 Night', hotelName: 'Boutique Dal Lake Deluxe Houseboat', status: 'Confirmed Pattern' },
      { city: 'Pahalgam', nights: '02 Nights', hotelName: 'Riverside Valley Pine Resort', status: 'Confirmed Pattern' },
      { city: 'Gulmarg', nights: '01 Night', hotelName: 'Highland Meadow Chalet Stay', status: 'Confirmed Pattern' },
      { city: 'Srinagar (City)', nights: '02 Nights', hotelName: 'Radisson / Vivanta Category Stay', status: 'Confirmed Pattern' },
    ],
    days: [
      {
        dayNumber: 1,
        title: 'Srinagar Arrival, Mughal Gardens & Sunset Shikara Ride',
        meals: 'D',
        image: '/images/domestic-kashmir-gallery-1.webp',
        summary: 'Airport welcome at SXR, check-in to your Dal Lake houseboat, visit Nishat & Shalimar Bagh, and enjoy an hour-long sunset shikara ride.',
      },
      {
        dayNumber: 2,
        title: 'Srinagar to Pahalgam via Pampore Saffron Fields',
        meals: 'B/D',
        image: '/images/domestic-kashmir-gallery-2.webp',
        summary: 'Scenic valley drive past saffron meadows and Awantipora ruins to Pahalgam riverside resort.',
      },
      {
        dayNumber: 3,
        title: 'Pahalgam — Betaab Valley, Aru & Chandanwari',
        meals: 'B/D',
        image: '/images/domestic-kashmir-gallery-3.webp',
        summary: 'Explore emerald pine valleys and Lidder river trails with unhurried afternoon leisure.',
      },
      {
        dayNumber: 4,
        title: 'Pahalgam to Gulmarg Meadow Highlands',
        meals: 'B/D',
        image: '/images/domestic-kashmir.webp',
        summary: 'Morning departure toward Gulmarg, stroll the alpine golf plateau, and savour fireside Kashmiri dinner.',
      },
      {
        dayNumber: 5,
        title: 'Gulmarg Gondola (Phase 1 & 2) & Return to Srinagar',
        meals: 'B/D',
        image: '/images/domestic-kashmir-gallery-2.webp',
        summary: 'Pre-booked Gondola cable car ascent over Kongdoori slopes before evening transfer back to Srinagar.',
      },
      {
        dayNumber: 6,
        title: 'Sonmarg Golden Meadow Day Excursion',
        meals: 'B/D',
        image: '/images/domestic-kashmir-gallery-1.webp',
        summary: 'Full-day drive along the Sindh River to Sonmarg glacier views and local handicrafts browsing.',
      },
      {
        dayNumber: 7,
        title: 'Breakfast & Srinagar Airport Departure Drop',
        meals: 'B',
        image: '/images/domestic-kashmir-gallery-3.webp',
        summary: 'Unhurried breakfast and timely private transfer to Srinagar Airport for onward flight.',
      },
    ],
    inclusions: [
      '06 nights twin-sharing accommodation with daily breakfast & dinner (MAP).',
      'Complimentary 01-hour Dal Lake Shikara cruise and private Innova/Tempo sightseeing throughout.',
      'Driver allowance, tolls, parking fees, and local Pahalgam/Sonmarg guidance.',
    ],
    exclusions: [
      'Airfare, Gulmarg Gondola Phase 1/2 tickets (booked on actuals), pony rides & ABC valley union cabs.',
    ],
    cancellationPolicy: [
      '30+ days prior: 20% retention · 15–29 days prior: 50% retention · <15 days: non-refundable.',
    ],
    isPublished: true,
    createdAt: '2026-12-08T09:10:00Z',
    updatedAt: '2026-12-08T09:10:00Z',
  });

  const korea = {
    ...parseRawItineraryText(RAW_SAMPLE_TEMPLATES.southKorea),
    id: 4,
    slug: 'south-korea-cherry-blossom-group-tour',
    visibility: 'public',
    title: 'South Korea — 5 Days Spring & Cultural Group Tour',
    createdAt: '2026-12-07T10:00:00Z',
    updatedAt: '2026-12-07T10:00:00Z',
  };

  const pattaya = {
    ...parseRawItineraryText(RAW_SAMPLE_TEMPLATES.pattaya),
    id: 5,
    slug: 'pattaya-thailand-3-nights-incentive',
    visibility: 'public',
    title: 'Pattaya & Bangkok — 3 Nights Corporate Incentive',
    createdAt: '2026-12-07T10:00:00Z',
    updatedAt: '2026-12-07T10:00:00Z',
  };

  const keralaPrivate = {
    ...parseRawItineraryText(RAW_SAMPLE_TEMPLATES.kerala),
    id: 6,
    slug: 'kerala-6-nights-friends-travel',
    visibility: 'private',
    title: 'Kerala — 6 Nights Private Group Quotation',
    createdAt: '2026-12-07T10:00:00Z',
    updatedAt: '2026-12-07T10:00:00Z',
  };

  const sharmaProposal = withDayImages({
    id: 7,
    slug: 'sharma-udaipur-proposal-demo',
    title: 'Sharma Family — Udaipur Royal Wedding Proposal',
    destinationName: 'Udaipur, Rajasthan',
    destinationSlug: 'rajasthan',
    category: 'weddings',
    theme: 'Private Wedding Room-Block & Fleet Proposal',
    specialCategories: ['luxury-holidays'],
    specialCategoriesManual: true,
    nights: 2,
    daysCount: 3,
    travelDates: '14 – 16 November 2026 (Demo Proposal)',
    guestsSummary: 'Sharma Family · 120 Guests (60 Bride Side + 60 Groom Side)',
    roomsSummary: '27 Bride Side Wing Rooms + 27 Groom Side Wing Rooms (54 Total)',
    mealPlan: 'All Meals, Ceremony High-Teas & Gala Reception Buffets',
    hotelCategory: '5* Heritage Palace & Partner Wing',
    coverImage: '/images/wedding-palace.webp',
    visibility: 'private',
    priceMode: 'tiers',
    priceDisplay: 'INR 38,40,000 (Combined Buyout & Fleet)',
    summary:
      'Prepared private room-block, Bride/Groom wing allocation, airport fleet & hospitality proposal for the Sharma wedding celebration in Udaipur (Fictional Demo Data).',
    pricingTiers: [
      { period: 'Bride Side Wing Block', label: '27 Rooms (60 Guests · 2 Nights)', price: 'INR 16,80,000' },
      { period: 'Groom Side Wing Block', label: '27 Rooms (60 Guests · 2 Nights)', price: 'INR 16,80,000' },
      { period: 'Dedicated Airport & Shuttle Fleet', label: '6 Innova Hycross + 2 17-Seater Urbanias', price: 'INR 4,80,000' },
    ],
    supplements: [
      'Early Check-in Suite Buffer (10 Rooms from 09:00 hrs): INR 1,45,000 flat',
      'Private Hospitality Concierge Lounge + Welcome Garlands Kit: Included for 120 Guests',
    ],
    hotels: [
      {
        city: 'Udaipur · Bride Side Wing',
        nights: '02 Nights (14–16 Nov)',
        hotelName: 'Lakefront Heritage Palace — East Wing + 3 Lake Suites',
        roomCategory: '27 Rooms (60 Bride Family Guests)',
        category: '5* Heritage',
        status: 'Rate Hold Demo',
      },
      {
        city: 'Udaipur · Groom Side Wing',
        nights: '02 Nights (14–16 Nov)',
        hotelName: 'Lakefront Heritage Palace — Courtyard Wing + Baraat Suite Wing',
        roomCategory: '27 Rooms (60 Groom Family Guests)',
        category: '5* Heritage',
        status: 'Rate Hold Demo',
      },
    ],
    days: [
      {
        dayNumber: 1,
        title: 'Airport Arrival Waves & Separate Bride / Groom Wing Check-In',
        meals: 'L/D',
        image: '/images/wedding-airport-welcome.jpg',
        summary:
          'Coordinated Maharana Pratap Airport (UDR) welcome placards with separate luggage tagging for Bride Wing and Groom Wing rooms, followed by poolside Mehendi afternoon.',
      },
      {
        dayNumber: 2,
        title: 'Courtyard Haldi, Cross-Wing Shuttles & Twilight Sangeet Gala',
        meals: 'B/L/D',
        image: '/images/wedding-haldi.jpg',
        summary:
          'Dedicated 30-minute shuttle rotation for VIP & elderly guests, morning Haldi courtyard brunch, and evening grand Sangeet Gala.',
      },
      {
        dayNumber: 3,
        title: 'Groom Baraat Staging, Sacred Pheras & Departure Fleet',
        meals: 'B/L/D',
        image: '/images/wedding-baraat-pheras.jpg',
        summary:
          'Groom Wing Baraat staging, lakeside sunset Pheras, formal reception dinner, and next-morning airport drop waves.',
      },
    ],
    inclusions: [
      '54 rooms separated cleanly into 27 Bride Side + 27 Groom Side wings with senior-care ground floor requests.',
      '6 dedicated Innova Hycross family vehicles + 2 AC Force Urbania coaches across all 3 days.',
      '24x7 airport manifest tracking and 4 Mantra hospitality coordinators on-site.',
    ],
    exclusions: [
      'Guest flight bookings (can be issued separately via corporate fare desk), decor/DJ & 18% GST.',
    ],
    cancellationPolicy: [
      'Demo quotation valid for 14 days; live dates locked upon signed hotel room-block addendum.',
    ],
    paymentTerms: 'Fictional client quote template for live wedding sales demonstrations.',
    isPublished: true,
    createdAt: '2026-12-08T09:15:00Z',
    updatedAt: '2026-12-08T09:15:00Z',
  });

  const sharmaGuestGuide = withDayImages({
    id: 8,
    slug: 'sharma-weds-guest-guide-demo',
    title: 'Sharma Weds — Guest Arrival & Celebration Schedule',
    destinationName: 'Udaipur, Rajasthan',
    destinationSlug: 'rajasthan',
    category: 'weddings',
    theme: 'Private Guest Hospitality & Shuttle Guide',
    specialCategories: [],
    specialCategoriesManual: true,
    nights: 2,
    daysCount: 4,
    travelDates: '14 – 16 November 2026 (Guest Logistics Guide)',
    guestsSummary: 'All Wedding Guests · Welcome Desk Open 07:00 AM – 11:00 PM',
    roomsSummary: 'Standard Check-In: 14:00 Hrs · Express Check-Out: 11:00 Hrs',
    mealPlan: 'Hospitality Dining Across All Venues',
    hotelCategory: 'Partner Wedding Resorts, Udaipur',
    coverImage: '/images/wedding-airport-welcome.jpg',
    visibility: 'private',
    priceMode: 'request',
    priceDisplay: 'Guest Hospitality Guide',
    summary:
      'Shareable digital guest logistics guide covering Udaipur airport pickup waves, hotel check-in rules, Mehendi & Sangeet shuttle timings, and Baraat / Vidayi departure schedule (Demo).',
    hotels: [
      {
        city: 'Check-In Desk',
        nights: 'Express Lobby Lane',
        hotelName: 'Carry Govt Photo ID (Aadhaar/Passport) — Digital Pre-Check-In Available',
        roomCategory: 'Early arrivals enjoy Hospitality Lounge + Refreshment Suite access',
        status: 'Hotel Policy',
      },
    ],
    days: [
      {
        dayNumber: 1,
        title: 'Day 1 — Airport Pickups, Check-In Rules & Lakeside Mehendi',
        meals: 'L/D',
        image: '/images/wedding-airport-welcome.jpg',
        summary:
          'Look for "Sharma Family Hospitality" placards at Udaipur (UDR) Arrivals Gate. Shuttles depart every 30 minutes (08:30–18:00). Standard hotel room check-in starts at 14:00 hrs; guests arriving early can freshen up in our Hospitality Lounge while bags are tagged directly to rooms.',
        slots: [
          { time: 'Airport Pickups', activity: 'Dedicated placard team outside UDR Arrivals Gate (30-min shuttle intervals)' },
          { time: 'Check-In Rules', activity: 'Original Aadhaar/Passport required for all adults; keys distributed by wing coordinators' },
          { time: '15:30 Onwards', activity: 'Lakeside Mehendi Afternoon & High Tea (Lawn Pavilion)' },
        ],
      },
      {
        dayNumber: 2,
        title: 'Day 2 — Morning Haldi & Evening Sangeet Shuttles',
        meals: 'B/L/D',
        image: '/images/wedding-sangeet.jpg',
        summary:
          'Courtyard Haldi starts at 10:30 AM. Continuous shuttle coaches loop between Partner Overflow Wing and Main Palace Lobby starting 18:15 hrs for the Grand Sangeet Gala, with return shuttles until 00:30 hrs.',
        slots: [
          { time: '10:30 – 13:00', activity: 'Yellow Courtyard Haldi Celebration & Festive Brunch' },
          { time: '18:15 Onwards', activity: 'Continuous Mehendi/Sangeet Shuttle Coaches (Every 15 mins from Overflow Lobby)' },
          { time: '19:30 – 23:30', activity: 'Grand Sangeet Gala & Cocktails at Heritage Courtyard' },
        ],
      },
      {
        dayNumber: 3,
        title: 'Day 3 — Royal Baraat Assembly, Sunset Pheras & Vidayi',
        meals: 'B/L/D',
        image: '/images/wedding-baraat-pheras.jpg',
        summary:
          'Relaxed afternoon window before 16:30 Baraat assembly at East Courtyard Gate. Sunset lakeside Pheras followed by Gala Reception Dinner and next-morning Vidayi & airport departure drops.',
        slots: [
          { time: '16:30 Sharp', activity: 'Baraat Assembly & Traditional Safa Tying at Courtyard Gate' },
          { time: '18:00 – 20:00', activity: 'Sunset Lakeside Pheras Ceremony & Formal Wedding Banquet' },
          { time: 'Next Morning', activity: 'Vidayi Blessing & Tagged Luggage Airport Drops (Departing 2.5 hrs pre-flight)' },
        ],
      },
    ],
    inclusions: [
      'Scheduled Udaipur (UDR) airport pickup & drop transfers synced to guest PNR flights.',
      'Dedicated inter-property shuttles between partner overflow resorts and main ceremony venues.',
      'On-ground Lobby Hospitality Desk assistance for senior citizens, baby-care, and room queries.',
    ],
    exclusions: [
      'Spa treatments, room service minibar, and personal city cabs outside ceremony shuttles.',
    ],
    termsNotes: [
      'Luggage Tags: Attach your pre-shared colour luggage tag before boarding airport coaches.',
      'Fictional demonstration guest schedule created for client demo preview.',
    ],
    isPublished: true,
    createdAt: '2026-12-08T09:20:00Z',
    updatedAt: '2026-12-08T09:20:00Z',
  });

  return [
    udaipurBuyout,
    goaWedding,
    kashmirPublic,
    korea,
    pattaya,
    keralaPrivate,
    sharmaProposal,
    sharmaGuestGuide,
  ];
}
