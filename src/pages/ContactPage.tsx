import { useMemo, useState } from 'react';
import { Check, Copy, Mail } from 'lucide-react';
import { BRAND_CONTACT, CANDLE_CATALOG, buildWhatsAppLink } from '../data/candles';
import { InquiryItem } from '../components/InquiryDrawer';

interface ContactPageProps {
  inquiryItems: InquiryItem[];
}

export function ContactPage({ inquiryItems }: ContactPageProps) {
  const [copiedField, setCopiedField] = useState<'phone' | 'email' | 'form' | null>(null);
  const [statusMessage, setStatusMessage] = useState('');
  const [senderName, setSenderName] = useState('');
  const [inquiryType, setInquiryType] = useState('Personal Pre-Order');
  const [preferredDesign, setPreferredDesign] = useState('Lavender Calm');
  const [customNote, setCustomNote] = useState('');

  const handleCopyText = async (
    value: string,
    field: 'phone' | 'email' | 'form',
    label: string
  ) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setStatusMessage(`Copied ${label}: ${value}`);
      window.setTimeout(() => setCopiedField(null), 2500);
    } catch {
      setStatusMessage(`Please select and copy manually: ${value}`);
    }
  };

  const composedInquiryBody = useMemo(() => {
    const lines = [
      `Hello Pretty Priti Candles,`,
      ``,
      `Inquiry Type: ${inquiryType}`,
      `Design of Interest: ${preferredDesign}`,
    ];
    if (senderName.trim()) {
      lines.push(`Name: ${senderName.trim()}`);
    }
    if (customNote.trim()) {
      lines.push(`Message: ${customNote.trim()}`);
    }
    if (inquiryItems.length > 0) {
      lines.push(
        `Saved Inquiry List: ${inquiryItems
          .map((i) => `${i.candle.name} (x${i.quantity})`)
          .join(', ')}`
      );
    }
    lines.push(``, `Looking forward to hearing from you.`);
    return lines.join('\n');
  }, [customNote, inquiryItems, inquiryType, preferredDesign, senderName]);

  const formWhatsAppHref = buildWhatsAppLink(composedInquiryBody);
  const formMailtoHref = `mailto:${BRAND_CONTACT.email}?subject=${encodeURIComponent(
    `${inquiryType} — ${preferredDesign}`
  )}&body=${encodeURIComponent(composedInquiryBody)}`;

  return (
    <section className="mx-auto max-w-6xl px-6 py-12 md:py-16">
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-12">
        {/* Direct Contact Channels */}
        <div className="lg:col-span-5">
          <p className="text-xs font-medium tracking-wider text-[#7A536C] uppercase dark:text-[#CFA8BF]">
            Get in Touch
          </p>
          <h1 className="mt-2 font-display text-4xl font-semibold text-[#321328] sm:text-5xl dark:text-[#F9EAF2]">
            Contact Pretty Priti
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-[#5E3A51] sm:text-base dark:text-[#DFC5D4]">
            Ask about upcoming candle releases, custom gift sets, launch dates, or future
            international export orders.
          </p>

          <div className="mt-8 space-y-4">
            <div className="rounded-2xl border border-[#321328]/10 bg-white p-5 dark:border-[#F9EAF2]/12 dark:bg-[#24121F]">
              <p className="text-xs font-medium text-[#7A536C] dark:text-[#CFA8BF]">
                WhatsApp · Direct studio chat
              </p>
              <p className="mt-1 text-lg font-semibold tabular-nums text-[#321328] dark:text-[#F9EAF2]">
                {BRAND_CONTACT.whatsappIntl}
              </p>
              <p className="text-xs tabular-nums text-[#7A536C] dark:text-[#CFA8BF]">
                Local: {BRAND_CONTACT.whatsappDisplay}
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-3">
                <a
                  href={BRAND_CONTACT.whatsappBaseUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg bg-[#9A2E66] px-4 py-2 text-xs font-semibold whitespace-nowrap text-white transition hover:bg-[#812354] dark:bg-[#EE8BC0] dark:text-[#190D16]"
                >
                  Open WhatsApp
                </a>
                <button
                  type="button"
                  onClick={() =>
                    handleCopyText(
                      BRAND_CONTACT.whatsappCopyValue,
                      'phone',
                      'WhatsApp number'
                    )
                  }
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#321328]/15 px-3.5 py-2 text-xs font-semibold whitespace-nowrap text-[#321328] transition hover:bg-[#F4EEF1] dark:border-[#F9EAF2]/15 dark:text-[#F9EAF2] dark:hover:bg-[#321A2B]"
                >
                  {copiedField === 'phone' ? (
                    <Check className="h-3.5 w-3.5" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                  <span>{copiedField === 'phone' ? 'Copied' : 'Copy number'}</span>
                </button>
              </div>
            </div>

            <div className="rounded-2xl border border-[#321328]/10 bg-white p-5 dark:border-[#F9EAF2]/12 dark:bg-[#24121F]">
              <p className="text-xs font-medium text-[#7A536C] dark:text-[#CFA8BF]">
                Email · Partnerships &amp; export
              </p>
              <p className="mt-1 text-base font-semibold break-all text-[#321328] dark:text-[#F9EAF2]">
                {BRAND_CONTACT.email}
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${BRAND_CONTACT.email}`}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#9A2E66]/35 px-4 py-2 text-xs font-semibold whitespace-nowrap text-[#9A2E66] transition hover:bg-[#9A2E66]/5 dark:border-[#EE8BC0]/40 dark:text-[#EE8BC0] dark:hover:bg-[#EE8BC0]/10"
                >
                  <Mail className="h-3.5 w-3.5" />
                  <span>Write an Email</span>
                </a>
                <button
                  type="button"
                  onClick={() =>
                    handleCopyText(BRAND_CONTACT.email, 'email', 'email address')
                  }
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#321328]/15 px-3.5 py-2 text-xs font-semibold whitespace-nowrap text-[#321328] transition hover:bg-[#F4EEF1] dark:border-[#F9EAF2]/15 dark:text-[#F9EAF2] dark:hover:bg-[#321A2B]"
                >
                  {copiedField === 'email' ? (
                    <Check className="h-3.5 w-3.5" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                  <span>{copiedField === 'email' ? 'Copied' : 'Copy email'}</span>
                </button>
              </div>
            </div>

            <div className="rounded-2xl border border-[#321328]/10 bg-white p-5 dark:border-[#F9EAF2]/12 dark:bg-[#24121F]">
              <p className="text-xs font-medium text-[#7A536C] dark:text-[#CFA8BF]">Location</p>
              <p className="mt-1 text-base font-semibold text-[#321328] dark:text-[#F9EAF2]">
                {BRAND_CONTACT.origin}
              </p>
              <p className="mt-0.5 text-xs text-[#7A536C] dark:text-[#CFA8BF]">
                Worldwide export planned · Early inquiries welcome
              </p>
            </div>
          </div>

          <p
            role="status"
            aria-live="polite"
            className="mt-4 min-h-5 text-xs font-medium text-[#9A2E66] dark:text-[#EE8BC0]"
          >
            {statusMessage}
          </p>
        </div>

        {/* Interactive Inquiry Composer */}
        <div className="lg:col-span-7">
          <div className="rounded-2xl border border-[#321328]/10 bg-white p-6 sm:p-8 dark:border-[#F9EAF2]/12 dark:bg-[#24121F]">
            <h2 className="font-display text-3xl font-semibold text-[#321328] dark:text-[#F9EAF2]">
              Prepare a pre-order or export message
            </h2>
            <p className="mt-1.5 text-sm text-[#7A536C] dark:text-[#CFA8BF]">
              Compose your note below and send directly through WhatsApp or your email app.
            </p>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <label className="block text-sm font-medium text-[#321328] dark:text-[#F9EAF2]">
                <span>Your name</span>
                <input
                  type="text"
                  value={senderName}
                  onChange={(e) => setSenderName(e.target.value)}
                  placeholder="e.g. Anika Rahman"
                  className="mt-1.5 w-full rounded-lg border border-[#321328]/15 bg-[#FBF8F6] px-3.5 py-2.5 text-sm text-[#321328] dark:border-[#F9EAF2]/15 dark:bg-[#190D16] dark:text-[#F9EAF2]"
                />
              </label>

              <label className="block text-sm font-medium text-[#321328] dark:text-[#F9EAF2]">
                <span>Inquiry type</span>
                <select
                  value={inquiryType}
                  onChange={(e) => setInquiryType(e.target.value)}
                  className="mt-1.5 w-full rounded-lg border border-[#321328]/15 bg-[#FBF8F6] px-3.5 py-2.5 text-sm text-[#321328] dark:border-[#F9EAF2]/15 dark:bg-[#190D16] dark:text-[#F9EAF2]"
                >
                  <option value="Personal Pre-Order">Personal Pre-Order</option>
                  <option value="Gift Box / Event Favours">Gift Box / Event Favours</option>
                  <option value="Wholesale & Export Inquiry">
                    Wholesale &amp; Export Inquiry
                  </option>
                </select>
              </label>
            </div>

            <label className="mt-4 block text-sm font-medium text-[#321328] dark:text-[#F9EAF2]">
              <span>Primary candle of interest</span>
              <select
                value={preferredDesign}
                onChange={(e) => setPreferredDesign(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-[#321328]/15 bg-[#FBF8F6] px-3.5 py-2.5 text-sm text-[#321328] dark:border-[#F9EAF2]/15 dark:bg-[#190D16] dark:text-[#F9EAF2]"
              >
                {CANDLE_CATALOG.map((c) => (
                  <option key={c.id} value={c.name}>
                    {c.name} ({c.categoryLabel} — {c.status})
                  </option>
                ))}
                <option value="Mixed Assortment">Mixed Assortment</option>
              </select>
            </label>

            <label className="mt-4 block text-sm font-medium text-[#321328] dark:text-[#F9EAF2]">
              <span>Message or destination country</span>
              <textarea
                rows={4}
                value={customNote}
                onChange={(e) => setCustomNote(e.target.value)}
                placeholder="Share preferred quantities, delivery city/country, or gift dates..."
                className="mt-1.5 w-full rounded-lg border border-[#321328]/15 bg-[#FBF8F6] px-3.5 py-2.5 text-sm text-[#321328] dark:border-[#F9EAF2]/15 dark:bg-[#190D16] dark:text-[#F9EAF2]"
              />
            </label>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={formWhatsAppHref}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg bg-[#9A2E66] px-5 py-2.5 text-sm font-semibold whitespace-nowrap text-white transition hover:bg-[#812354] dark:bg-[#EE8BC0] dark:text-[#190D16] dark:hover:bg-[#F5A6D0]"
              >
                Send via WhatsApp
              </a>
              <a
                href={formMailtoHref}
                className="rounded-lg border border-[#321328]/15 px-4 py-2.5 text-sm font-semibold whitespace-nowrap text-[#321328] transition hover:bg-[#F4EEF1] dark:border-[#F9EAF2]/15 dark:text-[#F9EAF2] dark:hover:bg-[#321A2B]"
              >
                Send via Email
              </a>
              <button
                type="button"
                onClick={() =>
                  handleCopyText(composedInquiryBody, 'form', 'formatted message')
                }
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#321328]/15 px-4 py-2.5 text-sm font-semibold whitespace-nowrap text-[#321328] transition hover:bg-[#F4EEF1] dark:border-[#F9EAF2]/15 dark:text-[#F9EAF2] dark:hover:bg-[#321A2B]"
              >
                {copiedField === 'form' ? (
                  <Check className="h-3.5 w-3.5" />
                ) : (
                  <Copy className="h-3.5 w-3.5" />
                )}
                <span>{copiedField === 'form' ? 'Copied' : 'Copy text'}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
