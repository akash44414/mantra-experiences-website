import React, { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
  Compass,
  Globe2,
  MapPin,
  HeartHandshake,
  Briefcase,
  ArrowRight,
  ArrowLeft,
  Check,
  Edit3,
  MessageCircle,
  Mail,
  Copy,
  AlertCircle,
  Sparkles,
} from 'lucide-react';
import { JOURNEY_TYPES } from '../../context/EnquiryContext';
import { buildMailtoUrl, buildWhatsAppMessage, buildWhatsAppUrl } from '../../utils/enquiryChannels';
import { COMPANY } from '../../data/company';
import './MultiStepEnquiry.css';

const JOURNEY_OPTIONS = [
  {
    id: 'Domestic',
    label: 'Domestic Travel',
    subtitle: 'Curated journeys across Kashmir, Rajasthan, Kerala, Ladakh & India',
    icon: MapPin,
  },
  {
    id: 'Outbound',
    label: 'Outbound Travel',
    subtitle: 'Europe, Asia, Middle East, Africa, Americas, Oceania & Polar voyages',
    icon: Globe2,
  },
  {
    id: 'Inbound',
    label: 'Inbound Travel',
    subtitle: 'Hosted journeys into India, Nepal, Sri Lanka, Bhutan & Maldives',
    icon: Compass,
  },
  {
    id: 'Destination Wedding',
    label: 'Destination Wedding',
    subtitle: 'Palace, coastal, mountain & international wedding travel logistics',
    icon: HeartHandshake,
  },
  {
    id: 'Meetings & Incentive',
    label: 'Meetings & Incentive',
    subtitle: 'Corporate offsites, incentive journeys & executive group programmes',
    icon: Briefcase,
  },
];

const DESTINATION_SUGGESTIONS = {
  Domestic: [
    'Kashmir',
    'Ladakh',
    'Rajasthan',
    'Kerala',
    'Goa',
    'Himachal Pradesh',
    'Uttarakhand',
    'Sikkim',
    'Meghalaya',
    'Gujarat',
  ],
  Outbound: [
    'Switzerland',
    'France',
    'Italy',
    'Greece',
    'Dubai',
    'Singapore',
    'Thailand',
    'Bali',
    'Maldives',
    'Japan',
    'Australia',
    'Iceland',
    'Norway',
    'Arctic / Antarctica',
  ],
  Inbound: ['India — Golden Triangle', 'India — Rajasthan', 'India — Kerala', 'Nepal', 'Sri Lanka', 'Bhutan', 'Maldives'],
  'Destination Wedding': [
    'Udaipur / Jaipur, Rajasthan',
    'Goa Beachfront Resort',
    'Jim Corbett / Rishikesh, Uttarakhand',
    'Shimla / Dharamshala',
    'Thailand / Bali / UAE',
  ],
  'Meetings & Incentive': [
    'Dubai, UAE',
    'Singapore',
    'Thailand',
    'Goa, India',
    'Jaipur / Udaipur, India',
    'Switzerland / Europe',
  ],
};

const DURATION_OPTIONS = [
  '2–4 Days',
  '5–7 Days',
  '8–10 Days',
  '11–14 Days',
  '15+ Days',
  'Flexible / To Be Planned',
];

const BUDGET_OPTIONS = [
  'Prefer to Discuss',
  'Comfort & Boutique (4-Star)',
  'Premium Luxury (5-Star)',
  'Ultra-Luxury / Bespoke',
];

const CORPORATE_PROGRAMME_TYPES = [
  'Corporate Meeting / Offsite',
  'Incentive Journey',
  'Employee Reward Travel',
  'Leadership Retreat',
  'Team Experience Programme',
];

const STEPS = [
  { num: 1, label: 'Journey Type' },
  { num: 2, label: 'Travel Details' },
  { num: 3, label: 'Your Contact' },
  { num: 4, label: 'Review & Send' },
];

export default function MultiStepEnquiry({
  initialJourneyType = '',
  initialDestination = '',
  compact = false,
  onClose = null,
}) {
  const shouldReduceMotion = useReducedMotion();
  const [step, setStep] = useState(1);
  const [submittedChannel, setSubmittedChannel] = useState(null);
  const [copied, setCopied] = useState(false);
  const [errors, setErrors] = useState({});

  const [form, setForm] = useState({
    journeyType: initialJourneyType || '',
    destination: initialDestination || '',
    travelDate: '',
    weddingDate: '',
    flexibleDates: false,
    adults: '2',
    children: '0',
    duration: '5–7 Days',
    rooms: '1',
    guestCount: '',
    organisationName: '',
    corporateEventType: 'Incentive Journey',
    participants: '',
    budget: 'Prefer to Discuss',
    requirements: '',
    fullName: '',
    email: '',
    phone: '',
    whatsapp: '',
    message: '',
  });

  useEffect(() => {
    setForm((prev) => ({
      ...prev,
      journeyType: initialJourneyType || prev.journeyType,
      destination: initialDestination || prev.destination,
    }));
    if (initialJourneyType && initialDestination) {
      setStep(2);
    } else if (initialJourneyType) {
      setStep(2);
    }
  }, [initialJourneyType, initialDestination]);

  const suggestions = useMemo(() => {
    return DESTINATION_SUGGESTIONS[form.journeyType] || DESTINATION_SUGGESTIONS.Outbound;
  }, [form.journeyType]);

  const updateField = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const validateStep = (targetStep) => {
    const nextErrors = {};

    if (targetStep === 1) {
      if (!form.journeyType || !JOURNEY_TYPES.includes(form.journeyType)) {
        nextErrors.journeyType = 'Please select a journey category to continue.';
      }
    }

    if (targetStep === 2) {
      if (!form.destination.trim()) {
        nextErrors.destination = 'Please enter your preferred destination or region.';
      }
      if (form.journeyType === 'Destination Wedding') {
        if (!form.weddingDate && !form.flexibleDates) {
          nextErrors.weddingDate = 'Please select a tentative wedding date or mark dates flexible.';
        }
        if (!form.guestCount || Number(form.guestCount) < 1) {
          nextErrors.guestCount = 'Please provide an approximate guest count.';
        }
      } else if (form.journeyType === 'Meetings & Incentive') {
        if (!form.organisationName.trim()) {
          nextErrors.organisationName = 'Please enter your organisation or company name.';
        }
        if (!form.participants || Number(form.participants) < 1) {
          nextErrors.participants = 'Please enter the estimated number of participants.';
        }
        if (!form.travelDate && !form.flexibleDates) {
          nextErrors.travelDate = 'Please choose a preferred date or mark dates flexible.';
        }
      } else {
        if (!form.travelDate && !form.flexibleDates) {
          nextErrors.travelDate = 'Please select a preferred travel date or choose flexible dates.';
        }
        if (!form.adults || Number(form.adults) < 1) {
          nextErrors.adults = 'At least 1 adult traveller is required.';
        }
      }
    }

    if (targetStep === 3) {
      if (!form.fullName.trim() || form.fullName.trim().length < 2) {
        nextErrors.fullName = 'Please enter your full name.';
      }
      const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim());
      if (!emailOk) {
        nextErrors.email = 'Please enter a valid email address.';
      }
      const phoneDigits = form.phone.replace(/[^\d]/g, '');
      if (phoneDigits.length < 8) {
        nextErrors.phone = 'Please enter a valid contact phone number (at least 8 digits).';
      }
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep(step)) {
      setStep((s) => Math.min(4, s + 1));
    }
  };

  const handleBack = () => {
    setErrors({});
    setStep((s) => Math.max(1, s - 1));
  };

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(buildWhatsAppMessage(form));
      setCopied(true);
      setTimeout(() => setCopied(false), 2600);
    } catch {
      setCopied(false);
    }
  };

  const handleChannelTrigger = (channel) => {
    setSubmittedChannel(channel);
  };

  const handleReset = () => {
    setSubmittedChannel(null);
    setStep(1);
    setErrors({});
  };

  const transitionProps = shouldReduceMotion
    ? {}
    : {
        initial: { opacity: 0, x: 12 },
        animate: { opacity: 1, x: 0 },
        exit: { opacity: 0, x: -12 },
        transition: { duration: 0.25, ease: [0.22, 1, 0.36, 1] },
      };

  if (submittedChannel) {
    return (
      <div className={`enquiry-shell ${compact ? 'enquiry-shell--compact' : ''}`}>
        <div className="enquiry-confirmation">
          <div className="enquiry-confirmation__badge">
            <Sparkles size={22} />
          </div>
          <span className="eyebrow">Enquiry Draft Prepared</span>
          <h3 className="enquiry-confirmation__title">
            Your {form.destination || form.journeyType} brief is ready to send
          </h3>
          <p className="enquiry-confirmation__copy">
            {submittedChannel === 'whatsapp'
              ? 'WhatsApp has been opened in a new window with your complete formatted journey brief so you can review and send it directly to our travel desk (+91 70423 79789).'
              : 'Your email client has been opened with a prefilled enquiry draft addressed to our travel desk. Review the details and hit send whenever you are ready.'}
          </p>

          <div className="enquiry-confirmation__preview">
            <pre>{buildWhatsAppMessage(form)}</pre>
          </div>

          <div className="enquiry-confirmation__actions">
            <a
              href={buildWhatsAppUrl(form)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--primary"
            >
              <MessageCircle size={17} />
              Open WhatsApp Again
            </a>
            <a href={buildMailtoUrl(form, COMPANY.emails.primary)} className="btn btn--navy">
              <Mail size={17} />
              Open Email Draft ({COMPANY.emails.primary})
            </a>
            <button type="button" onClick={handleCopySummary} className="btn btn--outline">
              <Copy size={16} />
              {copied ? 'Copied Brief' : 'Copy Enquiry Text'}
            </button>
          </div>

          <div className="enquiry-confirmation__footer">
            <button type="button" onClick={() => setSubmittedChannel(null)} className="enquiry-text-btn">
              Edit Details
            </button>
            <button type="button" onClick={handleReset} className="enquiry-text-btn">
              Start Another Enquiry
            </button>
            {onClose && (
              <button type="button" onClick={onClose} className="enquiry-text-btn">
                Return to Page
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`enquiry-shell ${compact ? 'enquiry-shell--compact' : ''}`}>
      {/* Progress Indicator */}
      <div className="enquiry-progress" role="navigation" aria-label="Enquiry form progress">
        <div className="enquiry-progress__track">
          <div
            className="enquiry-progress__fill"
            style={{ width: `${((step - 1) / (STEPS.length - 1)) * 100}%` }}
          />
        </div>
        <ol className="enquiry-steps">
          {STEPS.map((item) => {
            const isActive = step === item.num;
            const isComplete = step > item.num;
            return (
              <li
                key={item.num}
                className={`enquiry-step ${isActive ? 'is-active' : ''} ${isComplete ? 'is-complete' : ''}`}
              >
                <span className="enquiry-step__dot">
                  {isComplete ? <Check size={13} strokeWidth={2.5} /> : item.num}
                </span>
                <span className="enquiry-step__label">{item.label}</span>
              </li>
            );
          })}
        </ol>
      </div>

      {/* Step Content */}
      <AnimatePresence mode="wait">
        {step === 1 && (
          <motion.div key="step-1" className="enquiry-panel" {...transitionProps}>
            <div className="enquiry-panel__head">
              <span className="eyebrow">Step 01 of 04</span>
              <h3 className="enquiry-panel__title">What kind of journey are you planning?</h3>
              <p className="enquiry-panel__sub">
                Select a service category so we can tailor the travel brief to your needs.
              </p>
            </div>

            <div className="journey-grid">
              {JOURNEY_OPTIONS.map((opt) => {
                const Icon = opt.icon;
                const selected = form.journeyType === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    className={`journey-option ${selected ? 'is-selected' : ''}`}
                    onClick={() => updateField('journeyType', opt.id)}
                  >
                    <span className="journey-option__icon">
                      <Icon size={20} />
                    </span>
                    <span className="journey-option__body">
                      <strong>{opt.label}</strong>
                      <span>{opt.subtitle}</span>
                    </span>
                    <span className="journey-option__check" aria-hidden="true">
                      {selected && <Check size={14} strokeWidth={2.5} />}
                    </span>
                  </button>
                );
              })}
            </div>

            {errors.journeyType && (
              <p className="enquiry-error" role="alert">
                <AlertCircle size={15} /> {errors.journeyType}
              </p>
            )}
          </motion.div>
        )}

        {step === 2 && (
          <motion.div key="step-2" className="enquiry-panel" {...transitionProps}>
            <div className="enquiry-panel__head">
              <span className="eyebrow">Step 02 of 04 — {form.journeyType}</span>
              <h3 className="enquiry-panel__title">Share your travel preferences</h3>
              <p className="enquiry-panel__sub">
                Provide your destination, preferred timing, and party size.
              </p>
            </div>

            <div className="enquiry-form-grid">
              <div className="field field--full">
                <label htmlFor="enq-destination">
                  Preferred Destination <span className="req">*</span>
                </label>
                <input
                  id="enq-destination"
                  type="text"
                  placeholder="e.g. Kashmir, Switzerland, Rajasthan, Maldives..."
                  value={form.destination}
                  onChange={(e) => updateField('destination', e.target.value)}
                />
                <div className="field-chips" aria-label="Suggested destinations">
                  {suggestions.slice(0, 6).map((item) => (
                    <button
                      key={item}
                      type="button"
                      className={`field-chip ${form.destination === item ? 'is-active' : ''}`}
                      onClick={() => updateField('destination', item)}
                    >
                      {item}
                    </button>
                  ))}
                </div>
                {errors.destination && (
                  <span className="field-error">
                    <AlertCircle size={13} /> {errors.destination}
                  </span>
                )}
              </div>

              {form.journeyType === 'Destination Wedding' ? (
                <>
                  <div className="field">
                    <label htmlFor="enq-wedding-date">
                      Tentative Wedding Date {!form.flexibleDates && <span className="req">*</span>}
                    </label>
                    <input
                      id="enq-wedding-date"
                      type="date"
                      value={form.weddingDate}
                      onChange={(e) => updateField('weddingDate', e.target.value)}
                    />
                    {errors.weddingDate && (
                      <span className="field-error">
                        <AlertCircle size={13} /> {errors.weddingDate}
                      </span>
                    )}
                  </div>
                  <div className="field">
                    <label htmlFor="enq-guest-count">
                      Estimated Guest Count <span className="req">*</span>
                    </label>
                    <input
                      id="enq-guest-count"
                      type="number"
                      min="10"
                      placeholder="e.g. 150"
                      value={form.guestCount}
                      onChange={(e) => updateField('guestCount', e.target.value)}
                    />
                    {errors.guestCount && (
                      <span className="field-error">
                        <AlertCircle size={13} /> {errors.guestCount}
                      </span>
                    )}
                  </div>
                  <div className="field">
                    <label htmlFor="enq-rooms-wed">Rooms Required (Approx.)</label>
                    <input
                      id="enq-rooms-wed"
                      type="number"
                      min="1"
                      placeholder="e.g. 60"
                      value={form.rooms}
                      onChange={(e) => updateField('rooms', e.target.value)}
                    />
                  </div>
                </>
              ) : form.journeyType === 'Meetings & Incentive' ? (
                <>
                  <div className="field">
                    <label htmlFor="enq-org">
                      Organisation Name <span className="req">*</span>
                    </label>
                    <input
                      id="enq-org"
                      type="text"
                      placeholder="Company or organisation name"
                      value={form.organisationName}
                      onChange={(e) => updateField('organisationName', e.target.value)}
                    />
                    {errors.organisationName && (
                      <span className="field-error">
                        <AlertCircle size={13} /> {errors.organisationName}
                      </span>
                    )}
                  </div>
                  <div className="field">
                    <label htmlFor="enq-corp-type">Programme Type</label>
                    <select
                      id="enq-corp-type"
                      value={form.corporateEventType}
                      onChange={(e) => updateField('corporateEventType', e.target.value)}
                    >
                      {CORPORATE_PROGRAMME_TYPES.map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="field">
                    <label htmlFor="enq-participants">
                      Number of Participants <span className="req">*</span>
                    </label>
                    <input
                      id="enq-participants"
                      type="number"
                      min="2"
                      placeholder="e.g. 45"
                      value={form.participants}
                      onChange={(e) => updateField('participants', e.target.value)}
                    />
                    {errors.participants && (
                      <span className="field-error">
                        <AlertCircle size={13} /> {errors.participants}
                      </span>
                    )}
                  </div>
                  <div className="field">
                    <label htmlFor="enq-corp-date">
                      Preferred Travel Date {!form.flexibleDates && <span className="req">*</span>}
                    </label>
                    <input
                      id="enq-corp-date"
                      type="date"
                      value={form.travelDate}
                      onChange={(e) => updateField('travelDate', e.target.value)}
                    />
                    {errors.travelDate && (
                      <span className="field-error">
                        <AlertCircle size={13} /> {errors.travelDate}
                      </span>
                    )}
                  </div>
                </>
              ) : (
                <>
                  <div className="field">
                    <label htmlFor="enq-travel-date">
                      Preferred Travel Date {!form.flexibleDates && <span className="req">*</span>}
                    </label>
                    <input
                      id="enq-travel-date"
                      type="date"
                      value={form.travelDate}
                      onChange={(e) => updateField('travelDate', e.target.value)}
                    />
                    {errors.travelDate && (
                      <span className="field-error">
                        <AlertCircle size={13} /> {errors.travelDate}
                      </span>
                    )}
                  </div>
                  <div className="field">
                    <label htmlFor="enq-adults">
                      Adults <span className="req">*</span>
                    </label>
                    <input
                      id="enq-adults"
                      type="number"
                      min="1"
                      max="100"
                      value={form.adults}
                      onChange={(e) => updateField('adults', e.target.value)}
                    />
                    {errors.adults && (
                      <span className="field-error">
                        <AlertCircle size={13} /> {errors.adults}
                      </span>
                    )}
                  </div>
                  <div className="field">
                    <label htmlFor="enq-children">Children</label>
                    <input
                      id="enq-children"
                      type="number"
                      min="0"
                      max="50"
                      value={form.children}
                      onChange={(e) => updateField('children', e.target.value)}
                    />
                  </div>
                  <div className="field">
                    <label htmlFor="enq-rooms">Number of Rooms</label>
                    <input
                      id="enq-rooms"
                      type="number"
                      min="1"
                      max="50"
                      value={form.rooms}
                      onChange={(e) => updateField('rooms', e.target.value)}
                    />
                  </div>
                </>
              )}

              <div className="field">
                <label htmlFor="enq-duration">Trip Duration</label>
                <select
                  id="enq-duration"
                  value={form.duration}
                  onChange={(e) => updateField('duration', e.target.value)}
                >
                  {DURATION_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              <div className="field">
                <label htmlFor="enq-budget">Budget Tier (Optional)</label>
                <select
                  id="enq-budget"
                  value={form.budget}
                  onChange={(e) => updateField('budget', e.target.value)}
                >
                  {BUDGET_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              <div className="field field--full field--checkbox">
                <label className="checkbox-label">
                  <input
                    type="checkbox"
                    checked={form.flexibleDates}
                    onChange={(e) => updateField('flexibleDates', e.target.checked)}
                  />
                  <span>My travel dates are flexible (± a few days or open to seasonal advice)</span>
                </label>
              </div>

              <div className="field field--full">
                <label htmlFor="enq-req">Additional Requirements (Optional)</label>
                <textarea
                  id="enq-req"
                  rows="3"
                  placeholder="Preferred hotel style, departure city, flight/visa assistance, dietary or accessibility notes..."
                  value={form.requirements}
                  onChange={(e) => updateField('requirements', e.target.value)}
                />
              </div>
            </div>
          </motion.div>
        )}

        {step === 3 && (
          <motion.div key="step-3" className="enquiry-panel" {...transitionProps}>
            <div className="enquiry-panel__head">
              <span className="eyebrow">Step 03 of 04</span>
              <h3 className="enquiry-panel__title">How may we reach you?</h3>
              <p className="enquiry-panel__sub">
                Share your contact details so our travel specialists can prepare a tailored proposal.
              </p>
            </div>

            <div className="enquiry-form-grid">
              <div className="field">
                <label htmlFor="enq-fullname">
                  Full Name <span className="req">*</span>
                </label>
                <input
                  id="enq-fullname"
                  type="text"
                  placeholder="Your full name"
                  value={form.fullName}
                  onChange={(e) => updateField('fullName', e.target.value)}
                />
                {errors.fullName && (
                  <span className="field-error">
                    <AlertCircle size={13} /> {errors.fullName}
                  </span>
                )}
              </div>

              <div className="field">
                <label htmlFor="enq-email">
                  Email Address <span className="req">*</span>
                </label>
                <input
                  id="enq-email"
                  type="email"
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={(e) => updateField('email', e.target.value)}
                />
                {errors.email && (
                  <span className="field-error">
                    <AlertCircle size={13} /> {errors.email}
                  </span>
                )}
              </div>

              <div className="field">
                <label htmlFor="enq-phone">
                  Phone Number <span className="req">*</span>
                </label>
                <input
                  id="enq-phone"
                  type="tel"
                  placeholder="+91 98XXX XXXXX"
                  value={form.phone}
                  onChange={(e) => updateField('phone', e.target.value)}
                />
                {errors.phone && (
                  <span className="field-error">
                    <AlertCircle size={13} /> {errors.phone}
                  </span>
                )}
              </div>

              <div className="field">
                <label htmlFor="enq-whatsapp">WhatsApp Number (if different)</label>
                <input
                  id="enq-whatsapp"
                  type="tel"
                  placeholder="Leave blank if same as phone"
                  value={form.whatsapp}
                  onChange={(e) => updateField('whatsapp', e.target.value)}
                />
              </div>

              <div className="field field--full">
                <label htmlFor="enq-message">Personal Note or Best Time to Call (Optional)</label>
                <textarea
                  id="enq-message"
                  rows="3"
                  placeholder="Anything else you would like us to keep in mind before calling..."
                  value={form.message}
                  onChange={(e) => updateField('message', e.target.value)}
                />
              </div>
            </div>
          </motion.div>
        )}

        {step === 4 && (
          <motion.div key="step-4" className="enquiry-panel" {...transitionProps}>
            <div className="enquiry-panel__head">
              <span className="eyebrow">Step 04 of 04</span>
              <h3 className="enquiry-panel__title">Review & send your enquiry</h3>
              <p className="enquiry-panel__sub">
                Verify your brief below, then send directly via WhatsApp or prepare a prefilled email draft.
              </p>
            </div>

            <div className="review-grid">
              <div className="review-card">
                <div className="review-card__head">
                  <span>Journey & Travel Details</span>
                  <button type="button" onClick={() => setStep(2)} className="review-edit-btn">
                    <Edit3 size={13} /> Edit
                  </button>
                </div>
                <dl className="review-list">
                  <div>
                    <dt>Service Category</dt>
                    <dd>{form.journeyType}</dd>
                  </div>
                  <div>
                    <dt>Destination</dt>
                    <dd>{form.destination}</dd>
                  </div>
                  <div>
                    <dt>Preferred Date</dt>
                    <dd>
                      {form.journeyType === 'Destination Wedding'
                        ? form.weddingDate || 'Flexible'
                        : form.travelDate || 'Flexible'}
                      {form.flexibleDates ? ' (Flexible)' : ''}
                    </dd>
                  </div>
                  <div>
                    <dt>Duration</dt>
                    <dd>{form.duration}</dd>
                  </div>
                  {form.journeyType === 'Destination Wedding' ? (
                    <>
                      <div>
                        <dt>Guest Count</dt>
                        <dd>{form.guestCount} guests</dd>
                      </div>
                      <div>
                        <dt>Rooms</dt>
                        <dd>{form.rooms || 'To be discussed'}</dd>
                      </div>
                    </>
                  ) : form.journeyType === 'Meetings & Incentive' ? (
                    <>
                      <div>
                        <dt>Organisation</dt>
                        <dd>{form.organisationName}</dd>
                      </div>
                      <div>
                        <dt>Programme</dt>
                        <dd>{form.corporateEventType}</dd>
                      </div>
                      <div>
                        <dt>Participants</dt>
                        <dd>{form.participants}</dd>
                      </div>
                    </>
                  ) : (
                    <>
                      <div>
                        <dt>Travellers</dt>
                        <dd>
                          {form.adults} Adult(s), {form.children || 0} Child(ren)
                        </dd>
                      </div>
                      <div>
                        <dt>Rooms</dt>
                        <dd>{form.rooms}</dd>
                      </div>
                    </>
                  )}
                  <div>
                    <dt>Budget Tier</dt>
                    <dd>{form.budget}</dd>
                  </div>
                  {form.requirements && (
                    <div className="review-list__full">
                      <dt>Requirements</dt>
                      <dd>{form.requirements}</dd>
                    </div>
                  )}
                </dl>
              </div>

              <div className="review-card">
                <div className="review-card__head">
                  <span>Contact Information</span>
                  <button type="button" onClick={() => setStep(3)} className="review-edit-btn">
                    <Edit3 size={13} /> Edit
                  </button>
                </div>
                <dl className="review-list">
                  <div>
                    <dt>Full Name</dt>
                    <dd>{form.fullName}</dd>
                  </div>
                  <div>
                    <dt>Email</dt>
                    <dd>{form.email}</dd>
                  </div>
                  <div>
                    <dt>Phone</dt>
                    <dd>{form.phone}</dd>
                  </div>
                  <div>
                    <dt>WhatsApp</dt>
                    <dd>{form.whatsapp || form.phone}</dd>
                  </div>
                  {form.message && (
                    <div className="review-list__full">
                      <dt>Note</dt>
                      <dd>{form.message}</dd>
                    </div>
                  )}
                </dl>
              </div>
            </div>

            <div className="review-dispatch">
              <p className="review-dispatch__notice">
                Choose how you prefer to deliver this enquiry. Clicking a button below opens WhatsApp or your email app with all details prefilled for your final review and send.
              </p>
              <div className="review-dispatch__actions">
                <a
                  href={buildWhatsAppUrl(form)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--primary"
                  onClick={() => handleChannelTrigger('whatsapp')}
                >
                  <MessageCircle size={17} />
                  Send via WhatsApp ({COMPANY.whatsapp.number})
                </a>
                <a
                  href={buildMailtoUrl(form, COMPANY.emails.primary)}
                  className="btn btn--navy"
                  onClick={() => handleChannelTrigger('email')}
                >
                  <Mail size={17} />
                  Prepare Email ({COMPANY.emails.primary})
                </a>
                <button type="button" onClick={handleCopySummary} className="btn btn--outline">
                  <Copy size={16} />
                  {copied ? 'Copied!' : 'Copy Summary'}
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Footer Navigation Controls */}
      <div className="enquiry-controls">
        {step > 1 ? (
          <button type="button" onClick={handleBack} className="btn btn--outline">
            <ArrowLeft size={16} />
            Back
          </button>
        ) : (
          <span className="enquiry-controls__hint">
            Or call us directly at <a href={`tel:+${COMPANY.phones.primaryRaw}`}>{COMPANY.phones.primary}</a>
          </span>
        )}

        {step < 4 && (
          <button type="button" onClick={handleNext} className="btn btn--primary">
            Continue
            <ArrowRight size={16} />
          </button>
        )}
      </div>
    </div>
  );
}
