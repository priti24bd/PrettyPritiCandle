import { useEffect, useState } from 'react';
import { Check, Copy, Minus, Plus, Trash2, X } from 'lucide-react';
import { BRAND_CONTACT, CandleProduct, buildWhatsAppLink } from '../data/candles';
import { CandleArtwork } from './CandleArtwork';

export interface InquiryItem {
  candle: CandleProduct;
  quantity: number;
}

interface InquiryDrawerProps {
  isOpen: boolean;
  items: InquiryItem[];
  onClose: () => void;
  onUpdateQuantity: (id: string, delta: number) => void;
  onRemoveItem: (id: string) => void;
  onClearAll: () => void;
}

export function InquiryDrawer({
  isOpen,
  items,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onClearAll,
}: InquiryDrawerProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const totalPieces = items.reduce((sum, item) => sum + item.quantity, 0);

  const formattedMessage =
    items.length > 0
      ? `Hello Pretty Priti Candles,\n\nI would like to inquire about the following designs:\n${items
          .map((item) => `- ${item.candle.name} (${item.candle.categoryLabel}) x ${item.quantity}`)
          .join('\n')}\n\nTotal pieces: ${totalPieces}\nPlease share availability, pricing, and shipping options.`
      : 'Hello Pretty Priti Candles, I would like to inquire about your upcoming collection.';

  const whatsappHref = buildWhatsAppLink(formattedMessage);
  const mailtoHref = `mailto:${BRAND_CONTACT.email}?subject=${encodeURIComponent(
    'Candle Inquiry — Pretty Priti'
  )}&body=${encodeURIComponent(formattedMessage)}`;

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(formattedMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/45 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Candle inquiry list"
      onClick={onClose}
    >
      <div
        className="flex h-full w-full max-w-md flex-col border-l border-[#321328]/10 bg-[#FBF8F6] shadow-2xl dark:border-[#F9EAF2]/12 dark:bg-[#190D16]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#321328]/10 px-6 py-5 dark:border-[#F9EAF2]/12">
          <div>
            <h2 className="font-display text-2xl font-semibold text-[#321328] dark:text-[#F9EAF2]">
              Inquiry List
            </h2>
            <p className="text-xs text-[#7A536C] tabular-nums dark:text-[#CFA8BF]">
              {totalPieces === 0
                ? 'No designs selected yet'
                : `${totalPieces} ${totalPieces === 1 ? 'piece' : 'pieces'} selected`}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close inquiry list"
            className="flex h-10 w-10 items-center justify-center rounded-full text-[#321328] transition hover:bg-[#F0E6EB] dark:text-[#F9EAF2] dark:hover:bg-[#2A1525]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <p className="font-display text-2xl font-medium text-[#321328] dark:text-[#F9EAF2]">
                Your inquiry list is empty
              </p>
              <p className="mt-2 max-w-xs text-sm leading-relaxed text-[#7A536C] dark:text-[#CFA8BF]">
                Browse our jar, flower, fruit, or character candles and add designs you would like
                to pre-order or request for wholesale.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-5 rounded-lg bg-[#9A2E66] px-5 py-2.5 text-sm font-semibold whitespace-nowrap text-white transition hover:bg-[#812354] dark:bg-[#EE8BC0] dark:text-[#190D16]"
              >
                Browse Collection
              </button>
            </div>
          ) : (
            <ul className="divide-y divide-[#321328]/10 dark:divide-[#F9EAF2]/10">
              {items.map(({ candle, quantity }) => (
                <li key={candle.id} className="flex items-center gap-4 py-4">
                  <div className="h-16 w-20 shrink-0 overflow-hidden rounded-lg bg-white dark:bg-[#24121F]">
                    <CandleArtwork id={candle.id} animateFlame={false} className="h-full w-full object-cover" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-display text-lg font-semibold text-[#321328] dark:text-[#F9EAF2]">
                      {candle.name}
                    </p>
                    <p className="text-xs text-[#7A536C] dark:text-[#CFA8BF]">
                      {candle.categoryLabel} · {candle.status}
                    </p>
                    <div className="mt-2 flex items-center gap-2">
                      <div className="inline-flex items-center rounded-md border border-[#321328]/15 dark:border-[#F9EAF2]/15">
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(candle.id, -1)}
                          aria-label={`Decrease quantity of ${candle.name}`}
                          className="flex h-8 w-8 items-center justify-center text-[#321328] hover:bg-[#F0E6EB] dark:text-[#F9EAF2] dark:hover:bg-[#2A1525]"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="w-8 text-center text-xs font-semibold tabular-nums">
                          {quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(candle.id, 1)}
                          aria-label={`Increase quantity of ${candle.name}`}
                          className="flex h-8 w-8 items-center justify-center text-[#321328] hover:bg-[#F0E6EB] dark:text-[#F9EAF2] dark:hover:bg-[#2A1525]"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(candle.id)}
                        aria-label={`Remove ${candle.name}`}
                        className="flex h-8 w-8 items-center justify-center rounded-md text-[#7A536C] transition hover:bg-[#F0E6EB] hover:text-[#9A2E66] dark:text-[#CFA8BF] dark:hover:bg-[#2A1525] dark:hover:text-[#EE8BC0]"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {items.length > 0 && (
          <div className="space-y-3 border-t border-[#321328]/10 bg-white px-6 py-5 dark:border-[#F9EAF2]/12 dark:bg-[#24121F]">
            <div className="flex items-center justify-between text-sm">
              <span className="text-[#7A536C] dark:text-[#CFA8BF]">Selected pieces</span>
              <span className="font-semibold tabular-nums text-[#321328] dark:text-[#F9EAF2]">
                {totalPieces}
              </span>
            </div>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full items-center justify-center rounded-lg bg-[#9A2E66] px-5 py-3 text-sm font-semibold whitespace-nowrap text-white transition hover:bg-[#812354] dark:bg-[#EE8BC0] dark:text-[#190D16] dark:hover:bg-[#F5A6D0]"
            >
              Send Inquiry on WhatsApp
            </a>
            <div className="grid grid-cols-2 gap-2.5">
              <a
                href={mailtoHref}
                className="flex items-center justify-center rounded-lg border border-[#321328]/15 px-3 py-2 text-xs font-semibold whitespace-nowrap text-[#321328] transition hover:bg-[#F4EEF1] dark:border-[#F9EAF2]/15 dark:text-[#F9EAF2] dark:hover:bg-[#321A2B]"
              >
                Email Inquiry
              </a>
              <button
                type="button"
                onClick={handleCopySummary}
                className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#321328]/15 px-3 py-2 text-xs font-semibold whitespace-nowrap text-[#321328] transition hover:bg-[#F4EEF1] dark:border-[#F9EAF2]/15 dark:text-[#F9EAF2] dark:hover:bg-[#321A2B]"
              >
                {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                <span>{copied ? 'Copied' : 'Copy List'}</span>
              </button>
            </div>
            <button
              type="button"
              onClick={onClearAll}
              className="w-full pt-1 text-center text-xs font-medium text-[#7A536C] underline-offset-4 hover:underline dark:text-[#CFA8BF]"
            >
              Clear list
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
