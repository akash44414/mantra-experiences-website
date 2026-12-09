import { getAllDestinations } from '../data/destinationsIndex';
import { SPECIAL_PACKAGES, detectSpecialCategoriesFromFields } from '../data/specialPackagesData';
import { resolveDayImagesForItinerary } from './dayImageMatcher';

const EMOJI_RE = /[\u{1F100}-\u{1FAFF}\u{2600}-\u{27BF}\uFE0F\u200D]/gu;
const CURRENCY_RE = /(?:₹|INR|Rs\.?|\$|€)\s*[\d,]+(?:\s*[–-]\s*(?:₹|INR|Rs\.?|\$|€)?\s*[\d,]+)?/i;

function cleanLine(str) {
  return String(str || '')
    .replace(/\u00a0/g, ' ')
    .replace(/[ \t]+/g, ' ')
    .trim();
}

function stripDecorations(str) {
  return cleanLine(
    String(str || '')
      .replace(EMOJI_RE, ' ')
      .replace(/^[*•\-–—·]+\s*/, '')
  );
}

function isDividerLine(line) {
  const compact = cleanLine(line).replace(EMOJI_RE, '').trim();
  return !compact || /^[━─═\-_*•·\s]+$/.test(compact);
}

export function slugifyText(str) {
  return String(str || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 120);
}

function matchCatalogDestination(destinationName, rawText) {
  const all = getAllDestinations();
  const hay = `${destinationName || ''} ${stripDecorations(rawText || '').slice(0, 1000)}`.toLowerCase();

  const prioritized = [
    ...all.filter((d) => !d.parentSlug),
    ...all.filter((d) => Boolean(d.parentSlug)),
  ];

  const aliasMap = [
    { match: /spiti|kaza|tabo|kalpa|narkanda|shimla|kinnaur|manali|rohtang|dharamshala|dalhousie/, slug: 'himachal-pradesh' },
    { match: /pattaya|bangkok|phuket|krabi/, slug: 'thailand' },
    { match: /munnar|kumarakom|kovalam|kochi|trivandrum/, slug: 'kerala' },
    { match: /seoul|incheon|busan|gangwondo/, slug: 'south-korea' },
    { match: /srinagar|gulmarg|pahalgam/, slug: 'kashmir' },
    { match: /leh|pangong|nubra/, slug: 'ladakh' },
    { match: /jaipur|udaipur|jodhpur|jaisalmer/, slug: 'rajasthan' },
    { match: /ubud|seminyak|nusa dua|kuta|gili/, slug: 'bali' },
    { match: /tokyo|kyoto|osaka/, slug: 'japan' },
    { match: /zurich|interlaken|lucerne|zermatt|geneva/, slug: 'switzerland' },
    { match: /rome|milan|venice|florence|amalfi|naples|italy/, slug: 'italy' },
    { match: /paris|nice|lyon|france/, slug: 'france' },
    { match: /santorini|athens|mykonos|greece/, slug: 'greece' },
    { match: /madrid|barcelona|seville|spain/, slug: 'spain' },
    { match: /dubai|abu dhabi/, slug: 'dubai' },
    { match: /hanoi|halong|ho chi minh|da nang|vietnam/, slug: 'vietnam' },
    { match: /kedarnath|badrinath|rishikesh|haridwar|char dham/, slug: 'uttarakhand' },
    { match: /somnath|dwarka/, slug: 'gujarat' },
    { match: /jyotirlinga|varanasi|rameshwaram|madurai/, slug: 'varanasi' },
  ];

  for (const dest of prioritized) {
    if (destinationName && destinationName.toLowerCase().includes(dest.name.toLowerCase())) {
      return dest;
    }
  }
  for (const alias of aliasMap) {
    if (alias.match.test(hay)) {
      const found = prioritized.find((d) => d.slug === alias.slug);
      if (found) return found;
    }
  }
  for (const dest of prioritized) {
    if (hay.includes(dest.name.toLowerCase())) {
      return dest;
    }
  }
  return null;
}

/**
 * Expands dense single-line WhatsApp metadata rows (multiple emojis + Key: Value pairs)
 * and packed bullet paragraphs (`• A. • B.`) into individual parseable lines,
 * while preserving `•` inside `Day X:` rows as activity separators.
 */
function preprocessRawLines(rawText) {
  const inputLines = String(rawText || '').split(/\r?\n/);
  const output = [];

  for (const raw of inputLines) {
    if (isDividerLine(raw)) continue;
    const trimmed = cleanLine(raw);
    if (!trimmed) continue;

    // 1) Split inline multi-key emoji lines like:
    //    "📍 Starting Point: Delhi 👥 Travellers: 2 People 🗓️ Duration: 10 Days / 9 Nights 🚙 Transport: Private 4×4"
    const keyColonMatches = trimmed.match(/[A-Za-z][A-Za-z &/]{2,22}:\s*/g) || [];
    if (keyColonMatches.length >= 2 && !/^day\s*\d+/i.test(stripDecorations(trimmed)) && !trimmed.startsWith('|')) {
      const expanded = trimmed
        .replace(
          /\s+(?=[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]\s*[A-Za-z][A-Za-z &/]{1,22}:)/gu,
          '\n'
        )
        .replace(
          /\s+(?=(?:Starting Point|Travellers|Travelers|Duration|Transport|Vehicle|Dates|Meal plan|Hotel Category|No of nights|Per Person)\s*:)/gi,
          '\n'
        );
      for (const piece of expanded.split('\n')) {
        const cleanPiece = cleanLine(piece);
        if (cleanPiece) output.push(cleanPiece);
      }
      continue;
    }

    // 2) Split packed `• item 1 • item 2` paragraphs when NOT a `Day X:` line or table line
    if (trimmed.includes('•') && !/^day\s*\d+/i.test(stripDecorations(trimmed)) && !trimmed.startsWith('|')) {
      const parts = trimmed
        .split(/\s*•\s*/)
        .map(cleanLine)
        .filter(Boolean);
      if (parts.length >= 2) {
        output.push(...parts);
        continue;
      }
    }

    output.push(raw);
  }

  return output;
}

/**
 * Normalizes pipe-delimited or multi-tab spreadsheet/Word table lines into cell arrays.
 */
function splitTableCells(rawLine, preserveInnerSpacing = false) {
  const trimmed = String(rawLine || '').trim();
  if (!trimmed) return null;

  const strippedIcon = stripDecorations(trimmed);
  if (/^day\s*\d+/i.test(strippedIcon)) return null;

  const pipeCount = (trimmed.match(/\|/g) || []).length;
  if (trimmed.startsWith('|') || pipeCount >= 2) {
    const stripped = trimmed.replace(/^\|/, '').replace(/\|$/, '');
    return stripped.split('|').map((c) => (preserveInnerSpacing ? c.trim() : cleanLine(c)));
  }

  const tabCount = (trimmed.match(/\t/g) || []).length;
  if (
    (tabCount >= 2 || (tabCount === 1 && /^(\d{1,2}(?:st|nd|rd|th)?\s*[-–]|date\b)/i.test(trimmed))) &&
    !/^(day\s*\d+|hotel|check\s*[–-]|room|dates?|destination|tour cost|flight|baggage|no of nights|number of|per person)/i.test(
      strippedIcon
    )
  ) {
    return trimmed.split('\t').map((c) => (preserveInnerSpacing ? c.trim() : cleanLine(c)));
  }

  return null;
}

function isMarkdownSeparatorRow(cells) {
  return cells.every((c) => !c || /^:?-{2,}:?$/.test(c));
}

function summarizeDayTitle(rawProgram, dayNumber) {
  const cleaned = cleanLine(rawProgram);
  if (!cleaned) return `Day ${dayNumber} Schedule`;

  const withoutOvernight = cleaned.replace(/\.?\s*Overnight[^.]*\.?$/i, '').trim();
  const base = withoutOvernight || cleaned;
  const shortened = base.replace(/\([^)]{18,}\)/g, '').replace(/\s{2,}/g, ' ').trim();
  const firstClause = (shortened || base).split(/\.(?:\s|$)/)[0].trim();
  return firstClause.length > 78 ? `${firstClause.slice(0, 75).trim()}...` : firstClause;
}

function parseDaySlotTableLine(cells) {
  const dayToken = cleanLine(cells[0] || '');
  const mDay = dayToken.match(/^D(?:ay)?\s*0*(\d+)$/i);
  if (!mDay) return null;

  const dayNumber = Number(mDay[1]);
  const timeText = cleanLine(cells[1] || '');
  const descRaw = String(cells[2] || '').trim();
  const meals = cleanLine(cells[3] || '');

  const times = timeText.match(/(?:~?\d{1,2}:\d{2}(?:~\d{1,2}:\d{2})?)/g) || [];
  const rawSteps = descRaw
    .split(/\s{2,}/)
    .map((s) => cleanLine(s))
    .filter(Boolean);

  let title = '';
  const slots = [];
  if (rawSteps.length > 1) {
    title = rawSteps[0];
    rawSteps.slice(1).forEach((step, idx) => {
      slots.push({ time: times[idx] || '', activity: step });
    });
  } else {
    title = cleanLine(descRaw).split(/[.,;]/)[0].slice(0, 72);
    if (times.length > 0) {
      slots.push({ time: times.join(' · '), activity: cleanLine(descRaw) });
    }
  }

  return {
    dayNumber,
    dateLabel: '',
    weekday: '',
    title: title || `Day ${dayNumber} Schedule`,
    summary: slots.length
      ? slots.map((s) => (s.time ? `${s.time}: ${s.activity}` : s.activity)).join(' • ')
      : cleanLine(descRaw),
    meals,
    slots,
  };
}

function parseProgramTableRow(cells, headerMap) {
  const numCell = cleanLine(cells[headerMap.dayCol] || '');
  const mNum = numCell.match(/^(?:D(?:ay)?\s*)?0*(\d+)\.?$/i);
  if (!mNum) return null;

  const dayNumber = Number(mNum[1]);
  const dateLabel = headerMap.dateCol >= 0 ? cleanLine(cells[headerMap.dateCol] || '') : '';
  const program = headerMap.programCol >= 0 ? cleanLine(cells[headerMap.programCol] || '') : '';
  const meals = headerMap.mealsCol >= 0 ? cleanLine(cells[headerMap.mealsCol] || '') : '';
  if (!program) return null;

  return {
    dayNumber,
    dateLabel,
    weekday: '',
    title: summarizeDayTitle(program, dayNumber),
    summary: program,
    meals,
    slots: [],
  };
}

/**
 * Semantic section header classifier — maps any agency/WhatsApp heading variant
 * into a canonical bucket name without relying on exact spelling.
 */
function classifySectionHeading(rawLine) {
  const s = stripDecorations(rawLine).replace(/[:]+$/, '').trim().toLowerCase();
  if (!s || s.length > 78) return null;

  if (/^(hotels?\s*(status|envisaged|details|options?)|hotel\s*\/\s*homestay\s*options?|homestay\s*options?|accommodation(\s*details)?|stays?)$/i.test(s) || /^hotels?\s*status\b/i.test(s)) {
    return 'hotels';
  }
  if (/^(trip itinerary|tour schedule|tour program|day[- ]?by[- ]?day itinerary|itinerary)$/i.test(s)) {
    return 'schedule';
  }
  if (/^period\s+pax\s+tour fee/i.test(s)) {
    return 'pricing';
  }
  if (/^(total estimated budget|estimated budget|budget breakdown|cost breakdown)/i.test(s)) {
    return 'budget';
  }
  if (/^(total trip cost|total cost|total package cost)/i.test(s)) {
    return 'total_cost';
  }
  if (/^(tour (cost\s*)?(will\s*)?includes?|cost (includes|will include)|package includes|inclusions)$/i.test(s)) {
    return 'inclusions';
  }
  if (/^(tour (cost\s*)?(does\s*not\s*include|does\s*not\s*includes|excludes?)|cost (does\s*not\s*include|will\s*not\s*include)|exclusions|what'?s not included)$/i.test(s)) {
    return 'exclusions';
  }
  if (/^(supplements?|supplement cost|add-ons?|optional add-ons?)\b/i.test(s)) {
    return 'supplements';
  }
  if (/^(flight details|flight information|flights|baggage information)\b/i.test(s)) {
    return 'flights';
  }
  if (/^cancellation\s*(policy|fees?)\b/i.test(s)) {
    return 'cancellation';
  }
  if (/^payment terms\b/i.test(s)) {
    return 'payment';
  }
  if (
    /^(terms\s*&?\s*conditions|important.*(?:information|info|notes?|tips)|travel tips|winter information|things to carry|notes?|note)$/i.test(
      s
    )
  ) {
    return 'terms';
  }
  return null;
}

function parseParagraphDays(lines) {
  const days = [];
  let current = null;

  for (const raw of lines) {
    if (splitTableCells(raw)) continue;

    const line = cleanLine(raw);
    const plain = stripDecorations(raw);
    if (!line || !plain) continue;

    // Stop capturing a day block once any post-itinerary section header appears
    const sec = classifySectionHeading(raw);
    if (
      (sec && sec !== 'schedule') ||
      /^(tour cost|hotels?\s*(status|envisaged|details|options?)|hotel:|tour (cost\s*)?(will\s*)?(include|does\s*not)|cost (includes|does not|will)|airfare supplement|estimated hotel budget)/i.test(
        plain
      )
    ) {
      if (current) {
        days.push(current);
        current = null;
      }
      if (days.length > 0) break;
      continue;
    }

    const dayHeader = plain.match(
      /^Day\s*0*(\d+)\s*[:\-–.]\s*(?:(\d{1,2}(?:st|nd|rd|th)?\s+[A-Za-z]{3,9}[’'\-]?\d{2,4})\s+)?(?:(Mon|Tue|Wed|Thu|Fri|Sat|Sun)\s+)?(.*)$/i
    );

    if (dayHeader) {
      if (current) days.push(current);
      const dayNumber = Number(dayHeader[1]);
      const dateLabel = cleanLine(dayHeader[2] || '');
      const weekday = cleanLine(dayHeader[3] || '');
      let rest = cleanLine(dayHeader[4] || '').replace(EMOJI_RE, '').trim();
      let title = rest || `Day ${dayNumber}`;
      const summaryLines = [];

      // Split inline bullet-chains on the Day line ("Delhi → Narkanda • Overnight stay in Narkanda")
      if (rest.includes('•')) {
        const bulletParts = rest
          .split(/\s*•\s*/)
          .map(cleanLine)
          .filter(Boolean);
        if (bulletParts.length >= 2) {
          title = bulletParts[0];
          summaryLines.push(...bulletParts.slice(1));
        }
      } else if (title.includes(': ')) {
        const idx = title.indexOf(': ');
        const left = title.slice(0, idx).trim();
        const right = title.slice(idx + 2).trim();
        if (left && right.length > left.length) {
          title = left;
          summaryLines.push(right);
        }
      }

      current = {
        dayNumber,
        dateLabel,
        weekday,
        title,
        summaryLines,
        meals: '',
        slots: [],
      };
    } else if (current) {
      const cleanedBody = plain;
      if (
        current.summaryLines.length === 0 &&
        cleanedBody.length < 75 &&
        /(\/|—|–|\(By\s)/i.test(cleanedBody) &&
        !cleanedBody.endsWith('.')
      ) {
        current.title = `${current.title} · ${cleanedBody}`;
      } else {
        current.summaryLines.push(cleanedBody);
      }
    }
  }

  if (current) days.push(current);

  return days.map((d) => ({
    dayNumber: d.dayNumber,
    dateLabel: d.dateLabel,
    weekday: d.weekday,
    title: d.title,
    summary: d.summaryLines.join(' · ').trim() || d.title,
    meals: d.meals,
    slots: d.slots,
  }));
}

function splitSlashOutsideParens(text) {
  const parts = [];
  let current = '';
  let depth = 0;
  for (const ch of String(text || '')) {
    if (ch === '(') depth += 1;
    else if (ch === ')' && depth > 0) depth -= 1;
    if (ch === '/' && depth === 0) {
      parts.push(cleanLine(current));
      current = '';
    } else {
      current += ch;
    }
  }
  if (current) parts.push(cleanLine(current));
  return parts.filter(Boolean);
}

function extractRoomFromTrailingParens(text) {
  const m = cleanLine(text).match(/^(.+?)\s*\(([^()]+)\)$/);
  if (!m) return { name: cleanLine(text), room: '' };
  const inside = cleanLine(m[2]);
  if (/\b(?:kms?|mtrs?|mins?|enroute)\b/i.test(inside)) {
    return { name: cleanLine(text), room: '' };
  }
  return { name: cleanLine(m[1]), room: inside };
}

function extractInlineTableMeta(cells, buckets) {
  const nonEmpty = cells.map(cleanLine).filter(Boolean);
  if (nonEmpty.length !== 1) return false;
  const val = nonEmpty[0];

  if (/^\d+\s*(?:paying\s*)?(?:adults?|guests?|pax|people)\b/i.test(val)) {
    if (!buckets.inlineGuests) buckets.inlineGuests = val;
    return true;
  }
  const costMatch = val.match(/^(?:net\s*cost|total\s*cost|package\s*cost|tour\s*cost|price)\s*[:@]\s*(.+)$/i);
  if (costMatch) {
    buckets.inlineCost = cleanLine(costMatch[1]);
    return true;
  }
  const incMatch = val.match(/^includes?\s*:\s*(.+)$/i);
  if (incMatch) {
    buckets.inclusions.push(cleanLine(incMatch[1]));
    return true;
  }
  const excMatch = val.match(/^excludes?\s*:\s*(.+)$/i);
  if (excMatch) {
    buckets.exclusions.push(cleanLine(excMatch[1]));
    return true;
  }
  return false;
}

function parseHotelTableRow(cells, headerMap, fallbackCity) {
  if (!cells.length) return null;

  if (headerMap) {
    let city = headerMap.cityCol >= 0 ? cleanLine(cells[headerMap.cityCol] || '') : '';
    const hotelRaw = headerMap.hotelCol >= 0 ? cleanLine(cells[headerMap.hotelCol] || '') : '';
    const nightsOrDate = headerMap.dateCol >= 0 ? cleanLine(cells[headerMap.dateCol] || '') : '';
    const category = headerMap.categoryCol >= 0 ? cleanLine(cells[headerMap.categoryCol] || '') : '';
    let roomCategory = headerMap.roomCol >= 0 ? cleanLine(cells[headerMap.roomCol] || '') : '';
    let status = headerMap.statusCol >= 0 ? cleanLine(cells[headerMap.statusCol] || '') : '';

    if (!hotelRaw || /^at home$/i.test(hotelRaw)) {
      return null;
    }

    let hotelName = hotelRaw;
    if (!city) {
      const citySplit = hotelRaw.match(/^([A-Za-z][A-Za-z\s]{1,28}?)\s*[-–]\s*(.+)$/);
      if (citySplit) {
        city = cleanLine(citySplit[1]);
        hotelName = cleanLine(citySplit[2]);
      }
    }

    if (headerMap.roomCol < 0 && hotelName.includes('/')) {
      const parts = splitSlashOutsideParens(hotelName);
      if (parts.length >= 2) {
        hotelName = parts[0] || hotelName;
        if (!roomCategory && parts[1] && !/confirmed|tentative|similar/i.test(parts[1])) {
          roomCategory = parts[1];
        }
        if (!status) {
          status = parts.find((p) => /confirmed|tentative|similar/i.test(p)) || parts[2] || '';
        }
      }
    }

    if (!roomCategory) {
      const extracted = extractRoomFromTrailingParens(hotelName);
      hotelName = extracted.name;
      roomCategory = extracted.room;
    }

    if (!status) {
      if (/^booked on own$/i.test(hotelName)) status = 'Booked on Own';
      else if (/^na$/i.test(hotelName)) {
        hotelName = 'No Stay / Transit (NA)';
        status = 'Not Included';
      }
    }

    return {
      city: city || fallbackCity || '',
      nights: nightsOrDate,
      hotelName,
      roomCategory,
      category: category && !/^na$/i.test(category) ? category : '',
      status: status || 'Envisaged',
    };
  }

  if (cells.length >= 2) {
    const nameParts = splitSlashOutsideParens(cells[2] || cells[1] || '');
    return {
      city: cells[0] || fallbackCity || '',
      nights: cells[1] || '',
      hotelName: nameParts[0] || cells[2] || '',
      roomCategory: nameParts[1] && !/confirmed/i.test(nameParts[1]) ? nameParts[1] : '',
      status: nameParts.find((p) => /confirmed|tentative|similar/i.test(p)) || nameParts[2] || '',
      category: '',
    };
  }

  return null;
}

function buildHotelHeaderMap(headerCells) {
  const lower = headerCells.map((c) => cleanLine(c).toLowerCase());
  const cityCol = lower.findIndex((c) => /^(city|destination|place|location)$/i.test(c));
  const hotelCol = lower.findIndex((c) => /^(hotels?|accomm?o?dations?|stays?)\b/i.test(c));
  const dateCol = lower.findIndex((c) => /^(no of nights|nights?|dates?|check.?in)$/i.test(c));
  const categoryCol = lower.findIndex((c) => /^(category|star|grade)$/i.test(c));
  const roomCol = lower.findIndex((c) => /^room/i.test(c));
  const statusCol = lower.findIndex((c) => /^status$/i.test(c));

  if (hotelCol >= 0 || (cityCol >= 0 && (dateCol >= 0 || categoryCol >= 0 || roomCol >= 0))) {
    const hasBreakfastHint = lower.some((c) => /with\s*b\/?f|\bb\/?f\b|\bb&b\b|breakfast/i.test(c));
    return { cityCol, hotelCol, dateCol, categoryCol, roomCol, statusCol, hasBreakfastHint };
  }
  return null;
}

function buildScheduleHeaderMap(headerCells) {
  const lower = headerCells.map((c) => cleanLine(c).toLowerCase());
  const dayCol = lower.findIndex((c) => /^(s\.?\s*no\.?|day|d\d+|sr\.?\s*no\.?)$/i.test(c));
  const dateCol = lower.findIndex((c) => /^dates?$/i.test(c));
  const programCol = lower.findIndex((c) =>
    /^(tour program|program|itinerary|tour schedule|schedule|description|activities)$/i.test(c)
  );
  const mealsCol = lower.findIndex((c) => /^meals?$/i.test(c));

  if (dayCol >= 0 && programCol >= 0) {
    return { dayCol, dateCol, programCol, mealsCol };
  }
  return null;
}

function parseHotelLineOrBlock(hotelLines, fallbackHotelCategory, fallbackNights, fallbackCity = '') {
  const hotels = [];
  let headerMap = null;
  let pendingHotelBlock = null;

  const flushBlock = () => {
    if (!pendingHotelBlock || !pendingHotelBlock.hotelName) return;
    const stayDates = [pendingHotelBlock.checkIn, pendingHotelBlock.checkOut].filter(Boolean).join(' – ');
    hotels.push({
      city: pendingHotelBlock.city || fallbackCity || '',
      nights: stayDates || (fallbackNights ? `${fallbackNights} Nights` : ''),
      hotelName: pendingHotelBlock.hotelName,
      roomCategory: pendingHotelBlock.roomCategory || '',
      category: pendingHotelBlock.category || fallbackHotelCategory || '',
      status: pendingHotelBlock.status || 'Envisaged',
    });
    pendingHotelBlock = null;
  };

  for (const raw of hotelLines) {
    const cells = splitTableCells(raw);
    if (cells) {
      flushBlock();
      if (isMarkdownSeparatorRow(cells)) continue;
      const detectedHeader = buildHotelHeaderMap(cells);
      if (detectedHeader) {
        headerMap = detectedHeader;
        continue;
      }
      if (/^(city|s\.?\s*no\.?)$/i.test(cleanLine(cells[0] || ''))) continue;

      const parsedRow = parseHotelTableRow(cells, headerMap, fallbackCity);
      if (parsedRow) {
        if (!parsedRow.category && fallbackHotelCategory) parsedRow.category = fallbackHotelCategory;
        hotels.push(parsedRow);
      }
      continue;
    }

    const line = stripDecorations(raw);
    if (!line) continue;

    // Multi-line repeating Hotel block: Hotel: X / Check-in: Y / Check-out: Z / Room(s): R
    const checkInMatch = line.match(/^check\s*[–-]?\s*in\s*:\s*(.+)$/i);
    if (checkInMatch && pendingHotelBlock) {
      pendingHotelBlock.checkIn = cleanLine(checkInMatch[1]);
      continue;
    }
    const checkOutMatch = line.match(/^check\s*[–-]?\s*out\s*:\s*(.+)$/i);
    if (checkOutMatch && pendingHotelBlock) {
      pendingHotelBlock.checkOut = cleanLine(checkOutMatch[1]);
      continue;
    }
    const roomMatch = line.match(/^rooms?(?:\(s\))?\s*:\s*(.+)$/i);
    if (roomMatch && pendingHotelBlock) {
      pendingHotelBlock.roomCategory = cleanLine(roomMatch[1]);
      continue;
    }

    if (/^hotel\s*:/i.test(line)) {
      flushBlock();
      const rawVal = cleanLine(line.replace(/^hotel\s*:/i, ''));
      if (!rawVal) continue;
      const starMatch = rawVal.match(/\((\d+\s*\*[^)]*)\)/);
      const strippedStar = starMatch ? cleanLine(rawVal.replace(starMatch[0], '')) : rawVal;
      const slashParts = splitSlashOutsideParens(strippedStar);
      pendingHotelBlock = {
        hotelName: slashParts[0] || strippedStar,
        category: starMatch ? cleanLine(starMatch[1]) : slashParts[2] || fallbackHotelCategory || '',
        city: fallbackCity || '',
        checkIn: '',
        checkOut: '',
        roomCategory: slashParts[1] || '',
        status: 'Envisaged',
      };
      continue;
    }

    flushBlock();

    // Colon or Dash-separated option line ("Kalpa – Hotel Rollingrang / Akshit Homestay", "Seoul (*5): Mondrian...")
    if (/:/.test(line)) {
      const [label, ...rest] = line.split(':');
      const val = cleanLine(rest.join(':'));
      if (!val || /budget|cost|price/i.test(label)) continue;
      const parts = splitSlashOutsideParens(val);
      const parsedCity = cleanLine(label.replace(/\(\*\d+\)/g, '').replace(/^hotel$/i, ''));
      hotels.push({
        city: parsedCity || fallbackCity || '',
        nights: fallbackNights ? `${fallbackNights} Nights` : '',
        hotelName: parts[0] || val,
        roomCategory: parts[1] || '',
        category: parts[2] || fallbackHotelCategory || '',
        status: 'Or Similar',
      });
    } else {
      const dashMatch = line.match(/^([A-Za-z][A-Za-z\s]{1,28}?)\s+[–-]\s+(.+)$/);
      if (dashMatch) {
        hotels.push({
          city: cleanLine(dashMatch[1]),
          nights: '',
          hotelName: cleanLine(dashMatch[2]),
          roomCategory: '',
          category: fallbackHotelCategory || '',
          status: 'Envisaged',
        });
      }
    }
  }

  flushBlock();
  return hotels;
}

function parseSectionsAndTables(lines) {
  const buckets = {
    tableDays: [],
    hotels: [],
    pricingLines: [],
    budgetLines: [],
    totalCostLines: [],
    supplements: [],
    inclusions: [],
    exclusions: [],
    flights: [],
    cancellation: [],
    paymentTerms: [],
    termsNotes: [],
    inlineGuests: '',
    inlineCost: '',
    inferredMealPlan: '',
  };

  let mode = '';
  let activeTotalHeading = '';
  let activeScheduleHeaders = null;

  for (const raw of lines) {
    const cells = splitTableCells(raw, true);
    if (cells) {
      if (isMarkdownSeparatorRow(cells)) continue;
      if (extractInlineTableMeta(cells, buckets)) continue;

      const hotelHdr = buildHotelHeaderMap(cells);
      if (hotelHdr) {
        mode = 'hotels';
        if (hotelHdr.hasBreakfastHint && !buckets.inferredMealPlan) {
          buckets.inferredMealPlan = 'Breakfast';
        }
        buckets.hotels.push(raw);
        continue;
      }

      const schedHdr = buildScheduleHeaderMap(cells);
      if (schedHdr) {
        activeScheduleHeaders = schedHdr;
        if (mode !== 'flights') mode = 'schedule';
        continue;
      }

      if (mode === 'hotels') {
        buckets.hotels.push(raw);
        continue;
      }

      if (mode === 'flights') {
        const cleaned = cells.map(cleanLine).filter(Boolean);
        if (cleaned.length >= 2) {
          const text = cleaned.length === 3 ? `${cleaned[1]}: ${cleaned[2]}` : cleaned.join(' — ');
          buckets.flights.push(text);
        }
        continue;
      }

      if (activeScheduleHeaders) {
        const progDay = parseProgramTableRow(cells, activeScheduleHeaders);
        if (progDay) {
          buckets.tableDays.push(progDay);
          continue;
        }
      }

      const slotDay = parseDaySlotTableLine(cells);
      if (slotDay) {
        buckets.tableDays.push(slotDay);
        continue;
      }
    }

    const line = cleanLine(raw);
    const plain = stripDecorations(raw);
    if (!line || !plain) continue;

    if (!cells && /^(hotels?|tour |cost |airfare)/i.test(plain)) {
      activeScheduleHeaders = null;
    }

    if (line.startsWith('*') && (mode === 'schedule' || mode === '')) {
      buckets.termsNotes.push(line);
      continue;
    }

    // Inline budget line inside Hotels block (e.g. "Estimated hotel budget: ₹20,000–28,000")
    if (/^estimated\b.*\b(budget|cost)\b/i.test(plain)) {
      buckets.budgetLines.push(plain);
      continue;
    }

    // Semantic heading switches
    const secHeading = classifySectionHeading(raw);
    if (secHeading) {
      mode = secHeading;
      if (secHeading === 'total_cost') {
        activeTotalHeading = plain;
      } else if (secHeading === 'supplements' && /^supplement cost/i.test(plain)) {
        buckets.supplements.push(plain.replace(/^supplement cost\s*(for\s*)?/i, ''));
      } else if (secHeading === 'flights') {
        const rest = plain.replace(/^(flight details|flight information|flights)\s*:?/i, '').trim();
        if (rest && !/^baggage information/i.test(plain)) buckets.flights.push(rest);
        if (/^baggage information/i.test(plain)) buckets.flights.push(plain);
      } else if (secHeading === 'cancellation') {
        buckets.cancellation.push(plain);
      } else if (secHeading === 'payment') {
        const rest = plain.replace(/^payment terms\s*:?/i, '').trim();
        if (rest) buckets.paymentTerms.push(rest);
      }
      continue;
    }

    if (/^airfare supplement\b/i.test(plain)) {
      buckets.supplements.push(plain);
      mode = 'flights';
      continue;
    }
    if (/^please note\s*:\s*(.*)$/i.test(plain)) {
      const noteRest = cleanLine(plain.replace(/^please note\s*:/i, ''));
      if (mode === 'flights' && !noteRest) continue;
      mode = 'terms';
      if (noteRest) buckets.termsNotes.push(noteRest);
      continue;
    }
    if (/^(?:\d+%?\s*GST\b|ROE\s*[-–])/i.test(plain) && mode !== 'inclusions' && mode !== 'exclusions') {
      mode = 'terms';
      buckets.termsNotes.push(plain);
      continue;
    }
    if (/^tour cost(?:\s*\(option\s*\d+\)|\s+option\s+\d+)?\s*:/i.test(plain)) {
      mode = '';
      continue;
    }
    if (/^(hotel|check\s*[–-]?\s*(?:in|out)|rooms?(?:\(s\))?|seoul)\s*(\(\*\d+\))?\s*:/i.test(plain)) {
      if (/^tour includes|^cost includes/i.test(plain)) {
        mode = 'inclusions';
        continue;
      }
      buckets.hotels.push(plain);
      mode = 'hotels';
      continue;
    }
    if (/^(inr|rs\.?|₹|\$|€)\s*[\d,]+|^\d+\s*guests\b|single supp/i.test(plain) && mode === 'pricing') {
      buckets.pricingLines.push(plain);
      continue;
    }

    switch (mode) {
      case 'hotels':
        if (/:/.test(plain) || /\s+[–-]\s+/.test(plain)) {
          buckets.hotels.push(plain);
        } else {
          mode = '';
        }
        break;
      case 'budget':
        if (CURRENCY_RE.test(plain) || /:/.test(plain)) {
          buckets.budgetLines.push(plain);
        }
        break;
      case 'total_cost':
        if (CURRENCY_RE.test(plain)) {
          buckets.totalCostLines.push({ heading: activeTotalHeading, text: plain });
        }
        break;
      case 'supplements':
        buckets.supplements.push(plain);
        break;
      case 'inclusions':
        buckets.inclusions.push(plain);
        break;
      case 'exclusions':
        buckets.exclusions.push(plain);
        break;
      case 'flights':
        buckets.flights.push(plain);
        break;
      case 'cancellation':
        if (/^(notes?:|note:|destination:|terms)/i.test(plain)) {
          mode = /^terms/i.test(plain) ? 'terms' : '';
        } else {
          buckets.cancellation.push(plain);
        }
        break;
      case 'payment':
        if (/^cancellation/i.test(plain)) {
          mode = 'cancellation';
          buckets.cancellation.push(plain);
        } else {
          buckets.paymentTerms.push(plain);
        }
        break;
      case 'terms':
        buckets.termsNotes.push(plain);
        break;
      default:
        break;
    }
  }

  return buckets;
}

function parsePricingTiers(rawText, buckets) {
  const tiers = [];
  const lines = String(rawText || '').split(/\r?\n/);
  let currentPeriod = '';

  for (const raw of lines) {
    const line = cleanLine(raw);
    if (!line) continue;

    // Multi-option "Tour Cost: @ INR 3,77,000 Per Person (on twin sharing)"
    const costOptionMatch = line.match(
      /^tour cost(?:\s*\(([^)]+)\)|\s+option\s+\d+)?\s*:\s*@?\s*((?:INR|Rs\.?|₹|\$|€)\s*[\d,]+(?:\s*(?:per\s+person|for\s+[^()]+))?)(?:\s*\(([^)]+)\))?/i
    );
    if (costOptionMatch) {
      const parenLabel = cleanLine(costOptionMatch[3] || costOptionMatch[1] || '');
      const cleanPrice = cleanLine(costOptionMatch[2]);
      tiers.push({
        period: 'Package Option',
        label: parenLabel
          ? parenLabel.replace(/^on\s+/i, '').replace(/^(.)/, (m) => m.toUpperCase())
          : `Option ${tiers.length + 1}`,
        price: cleanPrice,
      });
      continue;
    }

    const periodMatch = line.match(
      /^((?:jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\s*[~–-]\s*(?:jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\s*\d{2,4})\s+(.+)$/i
    );
    if (periodMatch && /guests|pax|inr/i.test(periodMatch[2])) {
      currentPeriod = periodMatch[1];
      const tierMatch = periodMatch[2].match(/(\d+\s*Guests?|Single\s+Supp[^I]*)\s+((?:INR|Rs\.?|₹|\$|€)\s*[\d,]+.*)$/i);
      if (tierMatch) {
        tiers.push({
          period: currentPeriod,
          label: cleanLine(tierMatch[1]),
          price: cleanLine(tierMatch[2]),
        });
      }
      continue;
    }

    const soloTier = line.match(/^(\d+\s*Guests?|Single\s+Supp[^I]*?)\s+((?:INR|Rs\.?|₹|\$|€)\s*[\d,]+.*)$/i);
    if (soloTier) {
      tiers.push({
        period: currentPeriod,
        label: cleanLine(soloTier[1]),
        price: cleanLine(soloTier[2]),
      });
    } else if (/single\s+supp/i.test(line)) {
      const mSingle = line.match(/^(Single\s+Supp[^:\t]*?)(?::|\t|\s{2,})\s*((?:INR|Rs\.?|₹|\$|€)\s*[\d,]+.*)$/i);
      if (mSingle) {
        tiers.push({
          period: currentPeriod,
          label: cleanLine(mSingle[1]),
          price: cleanLine(mSingle[2]),
        });
      }
    }
  }

  // Add WhatsApp Total Cost + Per Person estimates cleanly when detected
  if (buckets?.totalCostLines?.length > 0 && tiers.length === 0) {
    for (const tc of buckets.totalCostLines) {
      const colonSplit = tc.text.match(/^([^:]+):\s*(.+)$/);
      if (colonSplit) {
        tiers.push({
          period: 'Estimated Package Cost',
          label: cleanLine(colonSplit[1]),
          price: cleanLine(colonSplit[2]),
        });
      } else {
        const labelFromHeading =
          tc.heading.match(/(?:for\s+)?(\d+\s*(?:people|persons|adults|pax|guests))/i)?.[1] || 'Total Group Cost';
        tiers.push({
          period: 'Estimated Package Cost',
          label: labelFromHeading,
          price: tc.text,
        });
      }
    }
  }

  return tiers;
}

function inferStayMetricsFromHotels(hotels) {
  let nightsSum = 0;
  let firstStart = '';
  let lastEnd = '';
  const cities = [];

  for (const h of hotels) {
    if (h.city && !cities.includes(h.city)) {
      cities.push(h.city);
    }
    const spanMatch = String(h.nights || '').match(
      /^(\d{1,2}(?:st|nd|rd|th)?(?:\s+[A-Za-z]{3,9})?)\s*[-–to]+\s*(\d{1,2}(?:st|nd|rd|th)?(?:\s+[A-Za-z]{3,9}[’'\d\s]*)?)$/i
    );
    if (spanMatch) {
      if (!firstStart) firstStart = cleanLine(spanMatch[1]);
      lastEnd = cleanLine(spanMatch[2]);
      const d1 = parseInt(spanMatch[1], 10);
      const d2 = parseInt(spanMatch[2], 10);
      if (d2 > d1 && d2 - d1 <= 28) {
        nightsSum += d2 - d1;
      }
    }
  }

  return {
    nightsSum,
    spanDates: firstStart && lastEnd ? `${firstStart} – ${lastEnd}` : '',
    cities,
  };
}

function parseTopMetadataAndTitle(lines) {
  const kv = {};
  for (const raw of lines) {
    const plain = stripDecorations(raw);
    const m = plain.match(
      /^(Destination|Number of Guests|Travellers|Travelers|Pax|Number of rooms|Dates|Meal plan|Hotel Category|No of nights|Duration|Starting Point|Transport|Vehicle|Theme|Tour Cost(?:\s*(?:\([^)]+\)|Option\s+\d+))?|Per Person|Location)\s*:\s*(.+)$/i
    );
    if (m) {
      const key = m[1].toLowerCase().replace(/\s+/g, ' ');
      if (!kv[key]) kv[key] = cleanLine(m[2]);
    }
  }

  const topLines = lines
    .slice(0, 8)
    .filter((l) => !splitTableCells(l))
    .map(stripDecorations)
    .filter(Boolean);

  let headerDuration = '';
  let headerDestination = '';
  let headerSeason = '';

  for (const l of topLines) {
    if (/^(please note|note|terms)/i.test(l) || classifySectionHeading(l)) break;
    if (!headerDuration && /\b\d+\s*Days?\b.*\b\d+\s*Nights?\b/i.test(l) && !/:/.test(l)) {
      headerDuration = l;
    } else if (!headerSeason && !/:/.test(l) && /\b(202\d|season|high season)\b/i.test(l) && l.length < 48 && !/trip|tour|package|itinerary/i.test(l)) {
      headerSeason = l;
    } else if (!headerDestination && !/:/.test(l) && l.length < 75) {
      // Split inline "SPITI VALLEY WINTER TRIP – DECEMBER 2026"
      const dashSeason = l.match(/^(.+?)\s+[–-]\s+((?:jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\s*202\d)$/i);
      if (dashSeason) {
        headerDestination = cleanLine(dashSeason[1]);
        if (!headerSeason) headerSeason = cleanLine(dashSeason[2]);
      } else {
        headerDestination = l;
      }
    }
  }

  return { kv, headerDuration, headerDestination, headerSeason };
}

/**
 * Universal multi-format itinerary parser supporting Word, PDF, Excel, CSV,
 * pipe/tab tables, hotel-only quotations, and emoji/Hinglish WhatsApp itineraries.
 */
export function parseRawItineraryText(rawText) {
  const cleanedRawText = String(rawText || '').trim();
  const lines = preprocessRawLines(cleanedRawText);

  const { kv, headerDuration, headerDestination, headerSeason } = parseTopMetadataAndTitle(lines);

  let destinationName = kv['destination'] || kv['location'] || headerDestination || 'Custom Destination';
  const catalogMatch = matchCatalogDestination(destinationName, cleanedRawText);

  // Clean up uppercase WhatsApp title like "SPITI VALLEY WINTER TRIP" -> "Spiti Valley Winter Trip"
  if (destinationName === destinationName.toUpperCase() && /[A-Z]{4,}/.test(destinationName)) {
    destinationName = destinationName
      .toLowerCase()
      .replace(/\b\w/g, (ch) => ch.toUpperCase());
  }

  let nights = 0;
  let daysCount = 0;
  const durationSrc = kv['no of nights'] || kv['duration'] || headerDuration || '';
  const nightsMatch = durationSrc.match(/(\d+)\s*nights?/i);
  if (nightsMatch) nights = Number(nightsMatch[1]);
  const daysHeaderMatch = durationSrc.match(/(\d+)\s*days?/i);
  if (daysHeaderMatch) daysCount = Number(daysHeaderMatch[1]);

  const buckets = parseSectionsAndTables(lines);

  let days = parseParagraphDays(lines);
  if (days.length === 0 && buckets.tableDays.length > 0) {
    days = buckets.tableDays;
  }

  const hotels = parseHotelLineOrBlock(
    buckets.hotels,
    kv['hotel category'] || '',
    nights,
    destinationName === 'Custom Destination' ? '' : destinationName.split(',')[0].trim()
  );

  const stayStats = inferStayMetricsFromHotels(hotels);
  if (nights === 0 && stayStats.nightsSum > 0) {
    nights = stayStats.nightsSum;
  }
  if (daysCount === 0) {
    daysCount = days.length > 0 ? days.length : nights > 0 ? nights + 1 : 0;
  }
  if (nights === 0 && daysCount > 1) {
    nights = daysCount - 1;
  }

  if (destinationName === 'Custom Destination' && stayStats.cities.length > 0) {
    if (catalogMatch && stayStats.cities.length > 3) {
      const firstCity = stayStats.cities[0];
      destinationName =
        firstCity.toLowerCase() !== catalogMatch.name.toLowerCase() &&
        !/rome|milan|venice|florence|naples|amalfi/i.test(firstCity)
          ? `${firstCity} & ${catalogMatch.name}`
          : catalogMatch.name;
    } else {
      destinationName = stayStats.cities.slice(0, 3).join(' · ');
    }
  }

  const firstDayDate = days.find((d) => d.dateLabel)?.dateLabel;
  const lastDayDate = [...days].reverse().find((d) => d.dateLabel)?.dateLabel;
  const inferredDates =
    (firstDayDate && lastDayDate && firstDayDate !== lastDayDate
      ? `${firstDayDate} – ${lastDayDate}`
      : firstDayDate) || stayStats.spanDates;

  const pricingTiers = parsePricingTiers(lines.join('\n'), buckets);

  const singleCostKey = Object.keys(kv).find((k) => k.startsWith('tour cost'));
  const singleCost = (singleCostKey ? kv[singleCostKey] : '') || buckets.inlineCost;
  let priceMode = 'request';
  let priceDisplay = '';

  if (pricingTiers.length >= 2) {
    priceMode = 'tiers';
    const perPersonTier = pricingTiers.find((t) => /per\s+person/i.test(t.label));
    const numericCosts = pricingTiers.filter((t) => !/single/i.test(t.label));
    priceDisplay = perPersonTier?.price || numericCosts[numericCosts.length - 1]?.price || pricingTiers[0].price;
  } else if (singleCost) {
    priceMode = 'exact';
    priceDisplay = singleCost;
  } else if (pricingTiers.length === 1) {
    priceMode = 'exact';
    priceDisplay = pricingTiers[0].price;
  }

  const cleanExclusions = [];
  for (const item of buckets.exclusions) {
    if (item.startsWith('*')) {
      buckets.termsNotes.unshift(item);
    } else {
      cleanExclusions.push(item);
    }
  }

  // Merge estimated budget items + Starting Point/Transport if useful context exists
  const inclusions = [...buckets.inclusions];
  if (inclusions.length === 0) {
    if (kv['starting point']) inclusions.push(`Starting / Return Point: ${kv['starting point']}`);
    if (kv['transport'] || kv['vehicle']) inclusions.push(`Transport: ${kv['transport'] || kv['vehicle']}`);
  }
  const supplements = [...buckets.supplements, ...buckets.budgetLines];

  const guestsSummary = kv['number of guests'] || kv['travellers'] || kv['travelers'] || kv['pax'] || buckets.inlineGuests || '';
  const travelDates = kv['dates'] || headerSeason || inferredDates || '';

  const detectedSpecialCategories = detectSpecialCategoriesFromFields({
    title: destinationName,
    destinationName,
    theme: kv['theme'] || '',
    days,
    rawText: cleanedRawText,
    nights,
  });

  const primarySpecialTitle =
    SPECIAL_PACKAGES.find((sp) => sp.id === detectedSpecialCategories[0])?.title || '';

  const theme =
    kv['theme'] ||
    (cleanedRawText.toLowerCase().includes('winter')
      ? 'Winter Expedition'
      : pricingTiers.length >= 2 && pricingTiers[0]?.period !== 'Estimated Package Cost'
        ? 'Group Tour'
        : cleanedRawText.toLowerCase().includes('incentive')
          ? 'Incentive Travel'
          : primarySpecialTitle || 'Bespoke Leisure');

  const durationBadge =
    nights > 0 ? `${nights} Nights / ${daysCount || nights + 1} Days` : `${daysCount || 1} Days`;

  const suggestedTitle = `${destinationName} — ${durationBadge}${theme ? ` · ${theme}` : ''}`;

  const dayHighlights = days
    .map((d) => d.title.replace(/\b\d{1,2}[:.]\d{2}\b/g, '').trim())
    .filter(Boolean)
    .slice(0, 4);

  const defaultSummary = dayHighlights.length
    ? `${durationBadge} curated ${destinationName} itinerary covering ${dayHighlights.join(', ')}.`
    : hotels.length > 0
      ? `${durationBadge} curated ${destinationName} stay proposal covering ${stayStats.cities.slice(0, 6).join(', ')}.`
      : `${durationBadge} curated ${destinationName} itinerary featuring handpicked stays, transfers, and sightseeing.`;

  const isWeddingPackage =
    /\b(destination wedding|sangeet|mehendi|haldi|pheras|baraat|wedding buyout|palace buyout)\b/i.test(
      cleanedRawText
    ) || /wedding/i.test(theme);

  const resolvedCategory = isWeddingPackage
    ? 'weddings'
    : catalogMatch?.category || (theme.toLowerCase().includes('incentive') ? 'mice' : 'domestic');
  const resolvedCover = catalogMatch?.heroImage || '/images/domestic-kashmir.webp';
  const dayImages = resolveDayImagesForItinerary(days, {
    destinationName,
    destinationSlug: catalogMatch?.slug || slugifyText(destinationName),
    category: resolvedCategory,
    theme,
    coverImage: resolvedCover,
  });
  const enrichedDays = days.map((d, idx) => ({
    ...d,
    image: d.image || dayImages[idx] || resolvedCover,
  }));

  return {
    title: suggestedTitle,
    slug: slugifyText(`${destinationName}-${nights || daysCount}-nights-${theme}`),
    destinationName,
    destinationSlug: catalogMatch?.slug || slugifyText(destinationName),
    category: resolvedCategory,
    theme,
    specialCategories: detectedSpecialCategories,
    nights,
    daysCount: Math.max(1, daysCount || enrichedDays.length || 1),
    travelDates,
    guestsSummary,
    roomsSummary: kv['number of rooms'] || '',
    mealPlan: kv['meal plan'] || buckets.inferredMealPlan || '',
    hotelCategory: kv['hotel category'] || hotels.find((h) => h.category)?.category || '',
    coverImage: resolvedCover,
    visibility: guestsSummary && (travelDates || singleCost || pricingTiers.length > 0) ? 'private' : 'public',
    priceMode,
    priceDisplay,
    summary: defaultSummary.slice(0, 260),
    pricingTiers,
    supplements,
    hotels,
    days: enrichedDays,
    inclusions,
    exclusions: cleanExclusions,
    flights: buckets.flights,
    cancellationPolicy: buckets.cancellation,
    paymentTerms: buckets.paymentTerms.join(' · '),
    termsNotes: buckets.termsNotes,
    rawText: cleanedRawText,
    isPublished: true,
  };
}
