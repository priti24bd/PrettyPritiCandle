import { useEffect, useState } from 'react';
import { Minus, Plus, X } from 'lucide-react';
import {
  CandleProduct,
  CurrencyDisplay,
  buildWhatsAppLink,
  formatBdt,
  formatCandlePrice,
  formatUsd,
} from '../data/candles';
import { CandleArtwork } from './CandleArtwork';

interface ProductModalProps {
  candle: CandleProduct | null;
  currencyMode?: CurrencyDisplay;
  onClose: () => void;
  onAddToInquiry: (candle: CandleProduct, quantity: number) => void;
}

export function ProductModal({
  candle,
  currencyMode = 'both',
  onClose,
  onAddToInquiry,
}: ProductModalProps) {
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    setQuantity(1);
  }, [candle?.id]);

  useEffect(() => {
    if (!candle) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [candle, onClose]);

  if (!candle) return null;

  const totalBdt = candle.priceBdt * quantity;
  const totalUsd = candle.priceUsd * quantity;

  const whatsappHref = buildWhatsAppLink(
    `Hello Pretty Priti, I am interested in ${candle.name} (Qty: ${quantity}, Est. ${formatBdt(
      totalBdt
    )} / ${formatUsd(totalUsd)}). Please share availability and order details.`
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-candle-title"
      onClick={onClose}
    >
      <div
        className="relative grid w-full max-w-3xl overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-xl md:grid-cols-2 dark:border-zinc-800 dark:bg-zinc-900"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close product details"
          className="absolute top-4 right-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/95 text-zinc-900 transition hover:bg-zinc-100 dark:bg-zinc-800 dark:text-zinc-100 dark:hover:bg-zinc-700"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Left: Clean White Studio Illustration */}
        <div className="flex items-center justify-center bg-zinc-50 p-6 dark:bg-zinc-950">
          <CandleArtwork
            id={candle.id}
            className="h-auto w-full max-w-[300px] overflow-hidden rounded-lg"
          />
        </div>

        {/* Right: Contiguous Purchase / Inquiry Module */}
        <div className="flex flex-col justify-between p-6 md:p-8">
          <div>
            <p className="text-xs font-medium tracking-wide text-zinc-500 uppercase dark:text-zinc-400">
              {candle.categoryLabel} <span aria-hidden="true">·</span> {candle.status}
            </p>
            <h2
              id="modal-candle-title"
              className="mt-1.5 text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-100"
            >
              {candle.name}
            </h2>
            <p className="mt-2 text-lg font-semibold tabular-nums text-zinc-900 dark:text-zinc-100">
              {formatCandlePrice(candle.priceBdt, candle.priceUsd, currencyMode)}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
              {candle.fullDescription}
            </p>

            <dl className="mt-5 space-y-2.5 border-t border-zinc-200 pt-4 text-sm dark:border-zinc-800">
              <div className="flex justify-between gap-4">
                <dt className="text-zinc-500 dark:text-zinc-400">Scent profile</dt>
                <dd className="text-right font-medium text-zinc-900 dark:text-zinc-100">
                  {candle.scentNotes}
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-zinc-500 dark:text-zinc-400">Wax blend</dt>
                <dd className="text-right font-medium text-zinc-900 dark:text-zinc-100">
                  {candle.waxType}
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-zinc-500 dark:text-zinc-400">Estimated burn</dt>
                <dd className="text-right font-medium tabular-nums text-zinc-900 dark:text-zinc-100">
                  {candle.burnEstimate}
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-zinc-500 dark:text-zinc-400">Suited for</dt>
                <dd className="text-right font-medium text-zinc-900 dark:text-zinc-100">
                  {candle.idealFor}
                </dd>
              </div>
            </dl>
          </div>

          <div className="mt-6 space-y-3 border-t border-zinc-200 pt-4 dark:border-zinc-800">
            <div className="flex items-center justify-between gap-4">
              <div>
                <span className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
                  Quantity
                </span>
                <p className="text-xs tabular-nums text-zinc-500 dark:text-zinc-400">
                  Total: {formatCandlePrice(totalBdt, totalUsd, currencyMode)}
                </p>
              </div>
              <div className="flex items-center rounded-lg border border-zinc-200 dark:border-zinc-700">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="flex h-10 w-10 items-center justify-center text-zinc-900 transition hover:bg-zinc-100 dark:text-zinc-100 dark:hover:bg-zinc-800"
                >
                  <Minus className="h-3.5 w-3.5" />
                </button>
                <span className="w-10 text-center text-sm font-semibold tabular-nums text-zinc-900 dark:text-zinc-100">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(99, q + 1))}
                  aria-label="Increase quantity"
                  className="flex h-10 w-10 items-center justify-center text-zinc-900 transition hover:bg-zinc-100 dark:text-zinc-100 dark:hover:bg-zinc-800"
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            <div className="flex flex-col gap-2.5 sm:flex-row">
              <button
                type="button"
                onClick={() => {
                  onAddToInquiry(candle, quantity);
                  onClose();
                }}
                className="flex-1 rounded-lg bg-zinc-900 px-5 py-2.5 text-sm font-semibold whitespace-nowrap text-white transition hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
              >
                Add to Inquiry List
              </button>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-lg border border-zinc-300 px-4 py-2.5 text-sm font-semibold whitespace-nowrap text-zinc-900 transition hover:bg-zinc-50 dark:border-zinc-700 dark:text-zinc-100 dark:hover:bg-zinc-800"
              >
                Ask on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
