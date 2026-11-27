import { useEffect, useState } from 'react';
import { Check, Copy, Minus, Plus, Trash2, X } from 'lucide-react';
import {
  BRAND_CONTACT,
  CandleProduct,
  CurrencyDisplay,
  buildWhatsAppLink,
  formatBdt,
  formatCandlePrice,
  formatUsd,
} from '../data/candles';
import { CandleArtwork } from './CandleArtwork';

export interface InquiryItem {
  candle: CandleProduct;
  quantity: number;
}

interface InquiryDrawerProps {
  isOpen: boolean;
  items: InquiryItem[];
  currencyMode?: CurrencyDisplay;
  onClose: () => void;
  onUpdateQuantity: (id: string, delta: number) => void;
  onRemoveItem: (id: string) => void;
  onClearAll: () => void;
}

export function InquiryDrawer({
  isOpen,
  items,
  currencyMode = 'both',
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
  const subtotalBdt = items.reduce((sum, item) => sum + item.candle.priceBdt * item.quantity, 0);
  const subtotalUsd = items.reduce((sum, item) => sum + item.candle.priceUsd * item.quantity, 0);

  const formattedMessage =
    items.length > 0
      ? `Hello Pretty Priti Candles,\n\nI would like to inquire about the following designs:\n${items
          .map(
            (item) =>
              `- ${item.candle.name} x ${item.quantity} (${formatBdt(
                item.candle.priceBdt * item.quantity
              )} / ${formatUsd(item.candle.priceUsd * item.quantity)})`
          )
          .join('\n')}\n\nTotal pieces: ${totalPieces}\nEstimated Subtotal: ${formatBdt(
          subtotalBdt
        )} / ${formatUsd(subtotalUsd)}\nPlease share availability and delivery details.`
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
      className="fixed inset-0 z-50 flex justify-end bg-black/40 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Candle inquiry list"
      onClick={onClose}
    >
      <div
        className="flex h-full w-full max-w-md flex-col border-l border-zinc-200 bg-white shadow-2xl dark:border-zinc-800 dark:bg-zinc-900"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-zinc-200 px-6 py-5 dark:border-zinc-800">
          <div>
            <h2 className="text-xl font-semibold text-zinc-900 dark:text-zinc-100">
              Inquiry List
            </h2>
            <p className="text-xs text-zinc-500 tabular-nums dark:text-zinc-400">
              {totalPieces === 0
                ? 'No designs selected yet'
                : `${totalPieces} ${totalPieces === 1 ? 'piece' : 'pieces'} selected`}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close inquiry list"
            className="flex h-10 w-10 items-center justify-center rounded-full text-zinc-700 transition hover:bg-zinc-100 dark:text-zinc-200 dark:hover:bg-zinc-800"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <p className="text-lg font-medium text-zinc-900 dark:text-zinc-100">
                Your inquiry list is empty
              </p>
              <p className="mt-2 max-w-xs text-sm leading-relaxed text-zinc-500 dark:text-zinc-400">
                Browse our candle catalogue and add items to review BDT and USD totals or send an
                inquiry.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-5 rounded-lg bg-zinc-900 px-5 py-2.5 text-sm font-semibold whitespace-nowrap text-white transition hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900"
              >
                Browse Collection
              </button>
            </div>
          ) : (
            <ul className="divide-y divide-zinc-200 dark:divide-zinc-800">
              {items.map(({ candle, quantity }) => (
                <li key={candle.id} className="flex items-center gap-4 py-4">
                  <div className="h-16 w-20 shrink-0 overflow-hidden rounded-lg bg-zinc-50 dark:bg-zinc-950">
                    <CandleArtwork
                      id={candle.id}
                      animateFlame={false}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-base font-semibold text-zinc-900 dark:text-zinc-100">
                      {candle.name}
                    </p>
                    <p className="text-xs tabular-nums text-zinc-500 dark:text-zinc-400">
                      {formatCandlePrice(
                        candle.priceBdt * quantity,
                        candle.priceUsd * quantity,
                        currencyMode
                      )}
                    </p>
                    <div className="mt-2 flex items-center gap-2">
                      <div className="inline-flex items-center rounded-md border border-zinc-200 dark:border-zinc-700">
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(candle.id, -1)}
                          aria-label={`Decrease quantity of ${candle.name}`}
                          className="flex h-8 w-8 items-center justify-center text-zinc-900 hover:bg-zinc-100 dark:text-zinc-100 dark:hover:bg-zinc-800"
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
                          className="flex h-8 w-8 items-center justify-center text-zinc-900 hover:bg-zinc-100 dark:text-zinc-100 dark:hover:bg-zinc-800"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(candle.id)}
                        aria-label={`Remove ${candle.name}`}
                        className="flex h-8 w-8 items-center justify-center rounded-md text-zinc-500 transition hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-100"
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
          <div className="space-y-3 border-t border-zinc-200 bg-zinc-50 px-6 py-5 dark:border-zinc-800 dark:bg-zinc-950">
            <div className="flex items-center justify-between text-sm">
              <span className="text-zinc-600 dark:text-zinc-400">
                Estimated subtotal ({totalPieces})
              </span>
              <span className="font-semibold tabular-nums text-zinc-900 dark:text-zinc-100">
                {formatBdt(subtotalBdt)} / {formatUsd(subtotalUsd)}
              </span>
            </div>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full items-center justify-center rounded-lg bg-zinc-900 px-5 py-3 text-sm font-semibold whitespace-nowrap text-white transition hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
            >
              Send Inquiry on WhatsApp
            </a>
            <div className="grid grid-cols-2 gap-2.5">
              <a
                href={mailtoHref}
                className="flex items-center justify-center rounded-lg border border-zinc-300 bg-white px-3 py-2 text-xs font-semibold whitespace-nowrap text-zinc-900 transition hover:bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:bg-zinc-800"
              >
                Email Inquiry
              </a>
              <button
                type="button"
                onClick={handleCopySummary}
                className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-zinc-300 bg-white px-3 py-2 text-xs font-semibold whitespace-nowrap text-zinc-900 transition hover:bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:bg-zinc-800"
              >
                {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                <span>{copied ? 'Copied' : 'Copy List'}</span>
              </button>
            </div>
            <button
              type="button"
              onClick={onClearAll}
              className="w-full pt-1 text-center text-xs font-medium text-zinc-500 underline-offset-4 hover:underline dark:text-zinc-400"
            >
              Clear list
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
