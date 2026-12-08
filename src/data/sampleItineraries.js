import { parseRawItineraryText } from '../utils/itineraryParser';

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

export function getInitialLocalItineraries() {
  const kerala = {
    ...parseRawItineraryText(RAW_SAMPLE_TEMPLATES.kerala),
    id: 1,
    slug: 'kerala-6-nights-friends-travel',
    visibility: 'private',
    title: 'Kerala — 6 Nights Private Group Quotation',
    createdAt: '2026-12-07T10:00:00Z',
    updatedAt: '2026-12-07T10:00:00Z',
  };

  const korea = {
    ...parseRawItineraryText(RAW_SAMPLE_TEMPLATES.southKorea),
    id: 2,
    slug: 'south-korea-cherry-blossom-group-tour',
    visibility: 'public',
    title: 'South Korea — 5 Days Spring & Cultural Group Tour',
    createdAt: '2026-12-07T10:00:00Z',
    updatedAt: '2026-12-07T10:00:00Z',
  };

  const pattaya = {
    ...parseRawItineraryText(RAW_SAMPLE_TEMPLATES.pattaya),
    id: 3,
    slug: 'pattaya-thailand-3-nights-incentive',
    visibility: 'public',
    title: 'Pattaya & Bangkok — 3 Nights Corporate Incentive',
    createdAt: '2026-12-07T10:00:00Z',
    updatedAt: '2026-12-07T10:00:00Z',
  };

  return [korea, pattaya, kerala];
}
