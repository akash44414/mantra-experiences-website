import { COMPANY } from '../data/company';

/**
 * Formats the multi-step enquiry payload into a structured WhatsApp message.
 * Note: Opens WhatsApp via wa.me so the visitor can review and send directly.
 */
export function buildWhatsAppMessage(form) {
  const lines = [
    'Hello Mantra Experiences,',
    '',
    'I would like to enquire about a travel experience.',
    '',
    `Name: ${form.fullName || '-'}`,
    `Travel Category: ${form.journeyType || '-'}`,
    `Destination: ${form.destination || 'Open to recommendations'}`,
    `Travel Date: ${
      form.journeyType === 'Destination Wedding'
        ? form.weddingDate || (form.flexibleDates ? 'Flexible' : '-')
        : form.travelDate || (form.flexibleDates ? 'Flexible' : '-')
    }${form.flexibleDates ? ' (Flexible dates)' : ''}`,
  ];

  if (form.journeyType === 'Destination Wedding') {
    lines.push(`Estimated Guest Count: ${form.guestCount || '-'}`);
    lines.push(`Rooms / Venue Preference: ${form.rooms || '-'}`);
  } else if (form.journeyType === 'Meetings & Incentive') {
    lines.push(`Organisation: ${form.organisationName || '-'}`);
    lines.push(`Programme Type: ${form.corporateEventType || '-'}`);
    lines.push(`Participants: ${form.participants || '-'}`);
  } else {
    lines.push(`Adults: ${form.adults || '1'}`);
    lines.push(`Children: ${form.children || '0'}`);
    lines.push(`Rooms: ${form.rooms || '-'}`);
  }

  lines.push(`Duration: ${form.duration || '-'}`);
  if (form.budget) {
    lines.push(`Budget Range: ${form.budget}`);
  }
  lines.push(`Phone: ${form.phone || '-'}`);
  if (form.whatsapp && form.whatsapp !== form.phone) {
    lines.push(`WhatsApp: ${form.whatsapp}`);
  }
  lines.push(`Email: ${form.email || '-'}`);

  const notes = [form.requirements, form.message].filter(Boolean).join(' | ');
  lines.push(`Additional Requirements: ${notes || 'None'}`);
  lines.push('');
  lines.push('Please contact me regarding this enquiry.');

  return lines.join('\n');
}

export function buildWhatsAppUrl(form) {
  const text = buildWhatsAppMessage(form);
  return `${COMPANY.whatsapp.url}?text=${encodeURIComponent(text)}`;
}

/**
 * Generates a prefilled email draft URL (mailto:) with destination and service in the subject.
 */
export function buildMailtoUrl(form, recipient = COMPANY.emails.primary) {
  const destinationPart = form.destination ? ` — ${form.destination}` : '';
  const servicePart = form.journeyType || 'Travel Enquiry';
  const subject = `${servicePart}${destinationPart} | Travel Enquiry (${form.fullName || 'Guest'})`;
  const body = buildWhatsAppMessage(form);

  return `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
