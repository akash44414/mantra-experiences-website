/**
 * Universal browser-side text extractor for dropped itinerary documents:
 * Supports PDF (.pdf), Word (.docx, .rtf, fallback .doc), Excel (.xlsx, .xls, .csv),
 * HTML (.html, .htm), Markdown/Text (.txt, .md), and JSON (.json).
 * Heavy parsers are dynamically imported only when a matching file is dropped.
 */

function stripHtmlToLines(html) {
  return String(html || '')
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<\/(p|div|li|tr|h\d|br)\s*>/gi, '\n')
    .replace(/<t[dh][^>]*>/gi, ' | ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

function stripRtfToText(rtf) {
  return String(rtf || '')
    .replace(/\{\\[^{}]+\}/g, ' ')
    .replace(/\\par[d]?/gi, '\n')
    .replace(/\\tab/gi, '\t')
    .replace(/\\'[0-9a-f]{2}/gi, ' ')
    .replace(/\\[a-z]+-?\d* ?/gi, '')
    .replace(/[{}]/g, '')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

function extractReadableBinaryStrings(buffer) {
  const bytes = new Uint8Array(buffer);
  let out = '';
  let run = '';
  for (let i = 0; i < bytes.length; i++) {
    const c = bytes[i];
    if ((c >= 32 && c <= 126) || c === 9 || c === 10 || c === 13) {
      run += String.fromCharCode(c);
    } else {
      if (run.length >= 6) out += `${run}\n`;
      run = '';
    }
  }
  if (run.length >= 6) out += run;
  return out.trim();
}

async function extractPdfText(arrayBuffer) {
  const pdfjs = await import('pdfjs-dist');
  const workerUrl = (await import('pdfjs-dist/build/pdf.worker.min.mjs?url')).default;
  pdfjs.GlobalWorkerOptions.workerSrc = workerUrl;

  const pdf = await pdfjs.getDocument({ data: new Uint8Array(arrayBuffer) }).promise;
  const pagesText = [];

  for (let p = 1; p <= pdf.numPages; p++) {
    const page = await pdf.getPage(p);
    const content = await page.getTextContent();
    // Group items by Y coordinate so table rows and lines preserve horizontal alignment
    const rows = new Map();
    for (const item of content.items || []) {
      if (!item.str) continue;
      const y = Math.round((item.transform?.[5] || 0) / 4) * 4;
      const x = item.transform?.[4] || 0;
      if (!rows.has(y)) rows.set(y, []);
      rows.get(y).push({ x, str: item.str });
    }
    const sortedYs = [...rows.keys()].sort((a, b) => b - a);
    const lines = sortedYs.map((y) => {
      const cells = rows.get(y).sort((a, b) => a.x - b.x);
      return cells.map((c) => c.str).join('  ').trim();
    });
    pagesText.push(lines.filter(Boolean).join('\n'));
  }

  return pagesText.join('\n\n');
}

async function extractDocxText(arrayBuffer) {
  const mammothModule = await import('mammoth');
  const mammoth = mammothModule.default || mammothModule;
  // Convert to HTML first so tables become <tr><td> and stay parseable by table parser
  const result = await mammoth.convertToHtml({ arrayBuffer });
  const textFromHtml = stripHtmlToLines(result?.value || '');
  if (textFromHtml) return textFromHtml;
  const raw = await mammoth.extractRawText({ arrayBuffer });
  return raw?.value || '';
}

async function extractSpreadsheetText(arrayBuffer) {
  const XLSX = await import('xlsx');
  const workbook = XLSX.read(arrayBuffer, { type: 'array' });
  const sections = [];

  for (const sheetName of workbook.SheetNames || []) {
    const sheet = workbook.Sheets[sheetName];
    const rows = XLSX.utils.sheet_to_json(sheet, { header: 1, raw: false });
    const formatted = rows
      .filter((r) => Array.isArray(r) && r.some((cell) => String(cell || '').trim() !== ''))
      .map((r) => {
        const cleaned = r.map((c) => String(c || '').replace(/\s+/g, ' ').trim());
        const nonEmpty = cleaned.filter(Boolean);
        if (nonEmpty.length === 2 && /^day\s*\d+/i.test(nonEmpty[0])) {
          return `${nonEmpty[0]}\n${nonEmpty[1]}`;
        }
        return cleaned.length > 2 ? `| ${cleaned.join(' | ')} |` : nonEmpty.join(': ');
      });
    if (formatted.length) {
      sections.push(formatted.join('\n'));
    }
  }
  return sections.join('\n\n');
}

export async function extractItineraryFromFile(file) {
  const name = file.name || 'document';
  const ext = (name.split('.').pop() || '').toLowerCase();

  if (ext === 'json') {
    const text = await file.text();
    try {
      const jsonObj = JSON.parse(text);
      if (jsonObj && typeof jsonObj === 'object') {
        return { kind: 'json', data: jsonObj, rawText: JSON.stringify(jsonObj, null, 2) };
      }
    } catch {
      return { kind: 'text', text };
    }
  }

  if (ext === 'pdf' || file.type === 'application/pdf') {
    const buf = await file.arrayBuffer();
    const text = await extractPdfText(buf);
    if (!text.trim()) {
      throw new Error(`"${name}" appears to be a scanned/image PDF with no selectable text.`);
    }
    return { kind: 'text', text };
  }

  if (ext === 'docx') {
    const buf = await file.arrayBuffer();
    const text = await extractDocxText(buf);
    return { kind: 'text', text };
  }

  if (ext === 'xlsx' || ext === 'xls') {
    const buf = await file.arrayBuffer();
    const text = await extractSpreadsheetText(buf);
    return { kind: 'text', text };
  }

  if (ext === 'rtf') {
    const raw = await file.text();
    return { kind: 'text', text: stripRtfToText(raw) };
  }

  if (ext === 'html' || ext === 'htm') {
    const raw = await file.text();
    return { kind: 'text', text: stripHtmlToLines(raw) };
  }

  if (ext === 'doc') {
    const buf = await file.arrayBuffer();
    const rawText = extractReadableBinaryStrings(buf);
    if (!rawText) {
      throw new Error(`Legacy binary "${name}" could not be read cleanly — save as .docx or .txt, or copy-paste text.`);
    }
    return { kind: 'text', text: rawText };
  }

  // Fallback for .txt, .md, .csv, .eml, or any plain-text/unknown text file
  const fallbackText = await file.text();
  if (/[\x00-\x08\x0E-\x1F]/.test(fallbackText.slice(0, 500))) {
    throw new Error(`"${name}" is a binary file format not directly containing readable text.`);
  }
  return { kind: 'text', text: fallbackText };
}
