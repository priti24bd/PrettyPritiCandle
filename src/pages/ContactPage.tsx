import { useMemo, useState } from 'react';
import { Check, Copy, Mail } from 'lucide-react';
import {
  BRAND_CONTACT,
  CANDLE_CATALOG,
  buildWhatsAppLink,
  formatBdt,
  formatUsd,
} from '../data/candles';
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
      const subtotalBdt = inquiryItems.reduce(
        (sum, i) => sum + i.candle.priceBdt * i.quantity,
        0
      );
      const subtotalUsd = inquiryItems.reduce(
        (sum, i) => sum + i.candle.priceUsd * i.quantity,
        0
      );
      lines.push(
        `Saved Inquiry List: ${inquiryItems
          .map((i) => `${i.candle.name} (x${i.quantity})`)
          .join(', ')} — Est. ${formatBdt(subtotalBdt)} / ${formatUsd(subtotalUsd)}`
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
          <p className="text-xs font-medium tracking-wider text-zinc-500 uppercase dark:text-zinc-400">
            Get in Touch
          </p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight text-zinc-900 sm:text-4xl dark:text-zinc-100">
            Contact Pretty Priti
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-zinc-600 sm:text-base dark:text-zinc-300">
            Ask about upcoming candle releases, custom gift sets, launch dates, or future
            international export orders.
          </p>

          <div className="mt-8 space-y-4">
            <div className="rounded-xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900">
              <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                WhatsApp · Direct studio chat
              </p>
              <p className="mt-1 text-lg font-semibold tabular-nums text-zinc-900 dark:text-zinc-100">
                {BRAND_CONTACT.whatsappIntl}
              </p>
              <p className="text-xs tabular-nums text-zinc-500 dark:text-zinc-400">
                Local: {BRAND_CONTACT.whatsappDisplay}
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-3">
                <a
                  href={BRAND_CONTACT.whatsappBaseUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg bg-zinc-900 px-4 py-2 text-xs font-semibold whitespace-nowrap text-white transition hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900"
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
                  className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 px-3.5 py-2 text-xs font-semibold whitespace-nowrap text-zinc-900 transition hover:bg-zinc-50 dark:border-zinc-700 dark:text-zinc-100 dark:hover:bg-zinc-800"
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

            <div className="rounded-xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900">
              <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                Email · Partnerships &amp; export
              </p>
              <p className="mt-1 text-base font-semibold break-all text-zinc-900 dark:text-zinc-100">
                {BRAND_CONTACT.email}
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${BRAND_CONTACT.email}`}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-300 px-4 py-2 text-xs font-semibold whitespace-nowrap text-zinc-900 transition hover:bg-zinc-50 dark:border-zinc-700 dark:text-zinc-100 dark:hover:bg-zinc-800"
                >
                  <Mail className="h-3.5 w-3.5" />
                  <span>Write an Email</span>
                </a>
                <button
                  type="button"
                  onClick={() =>
                    handleCopyText(BRAND_CONTACT.email, 'email', 'email address')
                  }
                  className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 px-3.5 py-2 text-xs font-semibold whitespace-nowrap text-zinc-900 transition hover:bg-zinc-50 dark:border-zinc-700 dark:text-zinc-100 dark:hover:bg-zinc-800"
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

            <div className="rounded-xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900">
              <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400">Location</p>
              <p className="mt-1 text-base font-semibold text-zinc-900 dark:text-zinc-100">
                {BRAND_CONTACT.origin}
              </p>
              <p className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">
                Worldwide export planned · BDT &amp; USD pricing available
              </p>
            </div>
          </div>

          <p
            role="status"
            aria-live="polite"
            className="mt-4 min-h-5 text-xs font-medium text-zinc-700 dark:text-zinc-300"
          >
            {statusMessage}
          </p>
        </div>

        {/* Interactive Inquiry Composer */}
        <div className="lg:col-span-7">
          <div className="rounded-xl border border-zinc-200 bg-white p-6 sm:p-8 dark:border-zinc-800 dark:bg-zinc-900">
            <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100">
              Prepare a pre-order or export message
            </h2>
            <p className="mt-1.5 text-sm text-zinc-500 dark:text-zinc-400">
              Compose your note below and send directly through WhatsApp or your email app.
            </p>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <label className="block text-sm font-medium text-zinc-900 dark:text-zinc-100">
                <span>Your name</span>
                <input
                  type="text"
                  value={senderName}
                  onChange={(e) => setSenderName(e.target.value)}
                  placeholder="e.g. Anika Rahman"
                  className="mt-1.5 w-full rounded-lg border border-zinc-200 bg-zinc-50 px-3.5 py-2.5 text-sm text-zinc-900 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100"
                />
              </label>

              <label className="block text-sm font-medium text-zinc-900 dark:text-zinc-100">
                <span>Inquiry type</span>
                <select
                  value={inquiryType}
                  onChange={(e) => setInquiryType(e.target.value)}
                  className="mt-1.5 w-full rounded-lg border border-zinc-200 bg-zinc-50 px-3.5 py-2.5 text-sm text-zinc-900 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100"
                >
                  <option value="Personal Pre-Order">Personal Pre-Order</option>
                  <option value="Gift Box / Event Favours">Gift Box / Event Favours</option>
                  <option value="Wholesale & Export Inquiry">
                    Wholesale &amp; Export Inquiry
                  </option>
                </select>
              </label>
            </div>

            <label className="mt-4 block text-sm font-medium text-zinc-900 dark:text-zinc-100">
              <span>Primary candle of interest</span>
              <select
                value={preferredDesign}
                onChange={(e) => setPreferredDesign(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-zinc-200 bg-zinc-50 px-3.5 py-2.5 text-sm text-zinc-900 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100"
              >
                {CANDLE_CATALOG.map((c) => (
                  <option key={c.id} value={c.name}>
                    {c.name} — {formatBdt(c.priceBdt)} / {formatUsd(c.priceUsd)}
                  </option>
                ))}
                <option value="Mixed Assortment">Mixed Assortment</option>
              </select>
            </label>

            <label className="mt-4 block text-sm font-medium text-zinc-900 dark:text-zinc-100">
              <span>Message or destination country</span>
              <textarea
                rows={4}
                value={customNote}
                onChange={(e) => setCustomNote(e.target.value)}
                placeholder="Share preferred quantities, delivery city/country, or gift dates..."
                className="mt-1.5 w-full rounded-lg border border-zinc-200 bg-zinc-50 px-3.5 py-2.5 text-sm text-zinc-900 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100"
              />
            </label>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={formWhatsAppHref}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg bg-zinc-900 px-5 py-2.5 text-sm font-semibold whitespace-nowrap text-white transition hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
              >
                Send via WhatsApp
              </a>
              <a
                href={formMailtoHref}
                className="rounded-lg border border-zinc-300 px-4 py-2.5 text-sm font-semibold whitespace-nowrap text-zinc-900 transition hover:bg-zinc-50 dark:border-zinc-700 dark:text-zinc-100 dark:hover:bg-zinc-800"
              >
                Send via Email
              </a>
              <button
                type="button"
                onClick={() =>
                  handleCopyText(composedInquiryBody, 'form', 'formatted message')
                }
                className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-300 px-4 py-2.5 text-sm font-semibold whitespace-nowrap text-zinc-900 transition hover:bg-zinc-50 dark:border-zinc-700 dark:text-zinc-100 dark:hover:bg-zinc-800"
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
