import { ArrowRight } from 'lucide-react';
import {
  BRAND_CONTACT,
  CANDLE_CATALOG,
  CandleProduct,
  CurrencyDisplay,
  STUDIO_PILLARS,
  buildWhatsAppLink,
  formatCandlePrice,
} from '../data/candles';
import { CandleArtwork } from '../components/CandleArtwork';

export type PageId = 'home' | 'collection' | 'craft' | 'care' | 'contact';

interface HomePageProps {
  currencyMode: CurrencyDisplay;
  onCurrencyChange: (mode: CurrencyDisplay) => void;
  onNavigate: (page: PageId) => void;
  onSelectCandle: (candle: CandleProduct) => void;
  onAddToInquiry: (candle: CandleProduct, quantity?: number) => void;
}

const FEATURED_IDS = ['lavender-calm', 'pink-bloom', 'sunny-mango'];

export function HomePage({
  currencyMode,
  onCurrencyChange,
  onNavigate,
  onSelectCandle,
  onAddToInquiry,
}: HomePageProps) {
  const featuredCandles = CANDLE_CATALOG.filter((c) => FEATURED_IDS.includes(c.id));

  return (
    <>
      {/* Simple White Storefront Hero */}
      <section className="mx-auto max-w-6xl px-6 pt-12 pb-14 md:pt-16 md:pb-16">
        <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-center lg:col-span-7">
            <p className="text-xs font-medium tracking-wider text-zinc-500 uppercase dark:text-zinc-400">
              Hand-poured in Bangladesh <span aria-hidden="true">·</span> Natural soy wax
            </p>
            <h1 className="mt-4 max-w-xl text-4xl font-semibold tracking-tight text-zinc-900 sm:text-5xl lg:text-6xl dark:text-zinc-100">
              Little candles, big warmth.
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-zinc-600 sm:text-lg dark:text-zinc-300">
              Simple, handmade soy wax jar candles, botanical blooms, summer fruits, and original
              character candles crafted in Bangladesh.
            </p>
            <p
              lang="bn"
              className="font-bn mt-3 text-base font-normal text-zinc-500 dark:text-zinc-400"
            >
              {BRAND_CONTACT.bengaliTagline}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={() => onNavigate('collection')}
                className="inline-flex items-center gap-2 rounded-lg bg-zinc-900 px-6 py-3 text-sm font-semibold whitespace-nowrap text-white transition hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
              >
                <span>Shop Collection</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="text-sm font-semibold whitespace-nowrap text-zinc-700 underline-offset-4 hover:text-zinc-900 hover:underline dark:text-zinc-300 dark:hover:text-white"
              >
                Export &amp; pre-order inquiries
              </button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="flex h-full flex-col justify-between overflow-hidden rounded-xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900">
              <div className="flex flex-1 items-center justify-center bg-zinc-50 p-6 dark:bg-zinc-950">
                <CandleArtwork
                  id="lavender-calm"
                  className="h-auto w-full max-w-[300px] rounded-lg"
                />
              </div>
              <div className="flex items-center justify-between gap-4 border-t border-zinc-200 px-6 py-4 dark:border-zinc-800">
                <div>
                  <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                    Jar Candle <span aria-hidden="true">·</span> Testing now
                  </p>
                  <p className="text-base font-semibold text-zinc-900 dark:text-zinc-100">
                    Lavender Calm
                  </p>
                  <p className="mt-0.5 text-sm font-medium tabular-nums text-zinc-700 dark:text-zinc-300">
                    {formatCandlePrice(
                      CANDLE_CATALOG[0].priceBdt,
                      CANDLE_CATALOG[0].priceUsd,
                      currencyMode
                    )}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onSelectCandle(CANDLE_CATALOG[0])}
                  className="rounded-lg border border-zinc-200 px-3.5 py-2 text-xs font-semibold whitespace-nowrap text-zinc-900 transition hover:bg-zinc-50 dark:border-zinc-700 dark:text-zinc-100 dark:hover:bg-zinc-800"
                >
                  View item
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* 4-Column Studio Facts Strip */}
        <div className="mt-12 grid grid-cols-1 gap-6 border-t border-zinc-200 pt-8 sm:grid-cols-2 lg:grid-cols-4 dark:border-zinc-800">
          {STUDIO_PILLARS.map((pillar) => (
            <div key={pillar.index}>
              <p className="text-xs font-medium tabular-nums text-zinc-400 dark:text-zinc-500">
                {pillar.index}
              </p>
              <h2 className="mt-1 text-base font-semibold text-zinc-900 dark:text-zinc-100">
                {pillar.title}
              </h2>
              <p className="mt-1 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                {pillar.detail}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Preview Grid on Clean White Canvas */}
      <section className="border-t border-zinc-200 bg-zinc-50/70 py-14 md:py-16 dark:border-zinc-800 dark:bg-zinc-950/60">
        <div className="mx-auto max-w-6xl px-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-medium tracking-wider text-zinc-500 uppercase dark:text-zinc-400">
                Featured
              </p>
              <h2 className="mt-1 text-2xl font-semibold tracking-tight text-zinc-900 sm:text-3xl dark:text-zinc-100">
                A first look
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <div
                role="group"
                aria-label="Select currency display"
                className="inline-flex rounded-lg border border-zinc-200 bg-white p-0.5 dark:border-zinc-800 dark:bg-zinc-900"
              >
                {(
                  [
                    { id: 'both', label: 'BDT & USD' },
                    { id: 'bdt', label: 'BDT (৳)' },
                    { id: 'usd', label: 'USD ($)' },
                  ] as const
                ).map((curr) => (
                  <button
                    key={curr.id}
                    type="button"
                    onClick={() => onCurrencyChange(curr.id)}
                    className={`rounded-md px-2.5 py-1 text-xs font-medium whitespace-nowrap transition ${
                      currencyMode === curr.id
                        ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900'
                        : 'text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100'
                    }`}
                  >
                    {curr.label}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() => onNavigate('collection')}
                className="inline-flex items-center gap-1.5 text-sm font-semibold whitespace-nowrap text-zinc-900 underline-offset-4 hover:underline dark:text-zinc-100"
              >
                <span>View all 8 designs</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {featuredCandles.map((candle) => (
              <article
                key={candle.id}
                className="group flex flex-col overflow-hidden rounded-xl border border-zinc-200 bg-white transition duration-200 hover:-translate-y-0.5 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900"
              >
                <button
                  type="button"
                  onClick={() => onSelectCandle(candle)}
                  className="relative aspect-[4/3] w-full overflow-hidden bg-zinc-50 text-left dark:bg-zinc-950"
                  aria-label={`View details for ${candle.name}`}
                >
                  <CandleArtwork
                    id={candle.id}
                    className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.02]"
                  />
                </button>

                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                      {candle.categoryLabel} <span aria-hidden="true">·</span> {candle.status}
                    </p>
                    <h3 className="mt-1 text-lg font-semibold text-zinc-900 dark:text-zinc-100">
                      <button
                        type="button"
                        onClick={() => onSelectCandle(candle)}
                        className="text-left hover:underline"
                      >
                        {candle.name}
                      </button>
                    </h3>
                    <p className="mt-1 text-sm font-semibold tabular-nums text-zinc-900 dark:text-zinc-100">
                      {formatCandlePrice(candle.priceBdt, candle.priceUsd, currencyMode)}
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                      {candle.shortDescription}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between gap-3 border-t border-zinc-100 pt-4 dark:border-zinc-800">
                    <button
                      type="button"
                      onClick={() => onAddToInquiry(candle, 1)}
                      className="rounded-lg bg-zinc-900 px-3.5 py-2 text-xs font-semibold whitespace-nowrap text-white transition hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
                    >
                      Add to Inquiry
                    </button>
                    <a
                      href={buildWhatsAppLink(
                        `Hello Pretty Priti, I am interested in ${candle.name}.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-semibold whitespace-nowrap text-zinc-600 underline-offset-4 hover:text-zinc-900 hover:underline dark:text-zinc-300 dark:hover:text-white"
                    >
                      Ask on WhatsApp
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
