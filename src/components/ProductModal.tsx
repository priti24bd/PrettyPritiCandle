import { useEffect, useState } from 'react';
import { Minus, Plus, X } from 'lucide-react';
import { CandleProduct, buildWhatsAppLink } from '../data/candles';
import { CandleArtwork } from './CandleArtwork';

interface ProductModalProps {
  candle: CandleProduct | null;
  onClose: () => void;
  onAddToInquiry: (candle: CandleProduct, quantity: number) => void;
}

export function ProductModal({ candle, onClose, onAddToInquiry }: ProductModalProps) {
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

  const whatsappHref = buildWhatsAppLink(
    `Hello Pretty Priti, I am interested in ${candle.name} (Qty: ${quantity}). Please share launch availability and details.`
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-candle-title"
      onClick={onClose}
    >
      <div
        className="relative grid w-full max-w-3xl overflow-hidden rounded-2xl border border-[#321328]/10 bg-white shadow-2xl md:grid-cols-2 dark:border-[#F9EAF2]/12 dark:bg-[#24121F]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close product details"
          className="absolute top-4 right-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-[#321328] transition hover:bg-white dark:bg-[#190D16]/85 dark:text-[#F9EAF2] dark:hover:bg-[#190D16]"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Left: Studio Illustration */}
        <div className="flex items-center justify-center bg-[#F6EFF3] p-6 dark:bg-[#1E0F1B]">
          <CandleArtwork
            id={candle.id}
            className="h-auto w-full max-w-[300px] overflow-hidden rounded-xl"
          />
        </div>

        {/* Right: Contiguous Inquiry Module */}
        <div className="flex flex-col justify-between p-6 md:p-8">
          <div>
            <p className="text-xs font-medium tracking-wider text-[#7A536C] uppercase dark:text-[#CFA8BF]">
              {candle.categoryLabel} <span aria-hidden="true">·</span> {candle.status}
            </p>
            <h2
              id="modal-candle-title"
              className="mt-2 font-display text-3xl font-semibold text-[#321328] dark:text-[#F9EAF2]"
            >
              {candle.name}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#5E3A51] dark:text-[#DFC5D4]">
              {candle.fullDescription}
            </p>

            <dl className="mt-6 space-y-3 border-t border-[#321328]/10 pt-5 text-sm dark:border-[#F9EAF2]/10">
              <div className="flex justify-between gap-4">
                <dt className="text-[#7A536C] dark:text-[#CFA8BF]">Scent profile</dt>
                <dd className="text-right font-medium text-[#321328] dark:text-[#F9EAF2]">
                  {candle.scentNotes}
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-[#7A536C] dark:text-[#CFA8BF]">Wax blend</dt>
                <dd className="text-right font-medium text-[#321328] dark:text-[#F9EAF2]">
                  {candle.waxType}
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-[#7A536C] dark:text-[#CFA8BF]">Estimated burn</dt>
                <dd className="text-right font-medium tabular-nums text-[#321328] dark:text-[#F9EAF2]">
                  {candle.burnEstimate}
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-[#7A536C] dark:text-[#CFA8BF]">Suited for</dt>
                <dd className="text-right font-medium text-[#321328] dark:text-[#F9EAF2]">
                  {candle.idealFor}
                </dd>
              </div>
            </dl>
          </div>

          <div className="mt-6 space-y-3 border-t border-[#321328]/10 pt-5 dark:border-[#F9EAF2]/10">
            <div className="flex items-center justify-between gap-4">
              <span className="text-sm font-medium text-[#5E3A51] dark:text-[#DFC5D4]">
                Quantity interest
              </span>
              <div className="flex items-center rounded-lg border border-[#321328]/15 dark:border-[#F9EAF2]/15">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="flex h-10 w-10 items-center justify-center text-[#321328] transition hover:bg-[#F4EEF1] dark:text-[#F9EAF2] dark:hover:bg-[#321A2B]"
                >
                  <Minus className="h-3.5 w-3.5" />
                </button>
                <span className="w-10 text-center text-sm font-semibold tabular-nums text-[#321328] dark:text-[#F9EAF2]">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(99, q + 1))}
                  aria-label="Increase quantity"
                  className="flex h-10 w-10 items-center justify-center text-[#321328] transition hover:bg-[#F4EEF1] dark:text-[#F9EAF2] dark:hover:bg-[#321A2B]"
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
                className="flex-1 rounded-lg bg-[#9A2E66] px-5 py-2.5 text-sm font-semibold whitespace-nowrap text-white transition hover:bg-[#812354] dark:bg-[#EE8BC0] dark:text-[#190D16] dark:hover:bg-[#F5A6D0]"
              >
                Add to Inquiry List
              </button>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-lg border border-[#9A2E66]/35 px-4 py-2.5 text-sm font-semibold whitespace-nowrap text-[#9A2E66] transition hover:bg-[#9A2E66]/5 dark:border-[#EE8BC0]/40 dark:text-[#EE8BC0] dark:hover:bg-[#EE8BC0]/10"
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
