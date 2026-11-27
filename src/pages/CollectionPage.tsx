import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import {
  CANDLE_CATALOG,
  CandleCategory,
  CandleProduct,
  CurrencyDisplay,
  buildWhatsAppLink,
  formatCandlePrice,
} from '../data/candles';
import { CandleArtwork } from '../components/CandleArtwork';

type FilterOption = 'All' | CandleCategory;

const FILTER_OPTIONS: Array<{ value: FilterOption; label: string }> = [
  { value: 'All', label: 'All Designs' },
  { value: 'Jar', label: 'Jar Candles' },
  { value: 'Flower', label: 'Flower Candles' },
  { value: 'Fruit', label: 'Fruit Candles' },
  { value: 'Character', label: 'Characters' },
];

interface CollectionPageProps {
  currencyMode: CurrencyDisplay;
  onCurrencyChange: (mode: CurrencyDisplay) => void;
  onSelectCandle: (candle: CandleProduct) => void;
  onAddToInquiry: (candle: CandleProduct, quantity?: number) => void;
}

export function CollectionPage({
  currencyMode,
  onCurrencyChange,
  onSelectCandle,
  onAddToInquiry,
}: CollectionPageProps) {
  const [activeFilter, setActiveFilter] = useState<FilterOption>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredCandles = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return CANDLE_CATALOG.filter((item) => {
      const matchesCategory = activeFilter === 'All' || item.category === activeFilter;
      if (!matchesCategory) return false;
      if (!query) return true;
      return (
        item.name.toLowerCase().includes(query) ||
        item.categoryLabel.toLowerCase().includes(query) ||
        item.scentNotes.toLowerCase().includes(query) ||
        item.shortDescription.toLowerCase().includes(query)
      );
    });
  }, [activeFilter, searchQuery]);

  return (
    <section className="mx-auto max-w-6xl px-6 py-12 md:py-16">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <p className="text-xs font-medium tracking-wider text-zinc-500 uppercase dark:text-zinc-400">
            Catalogue
          </p>
          <h1 className="mt-1.5 text-3xl font-semibold tracking-tight text-zinc-900 sm:text-4xl dark:text-zinc-100">
            Our collection
          </h1>
          <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-zinc-600 sm:text-base dark:text-zinc-300">
            Handmade candles in small-batch development. Estimated prices are shown in Bangladeshi
            Taka (BDT) and US Dollars (USD).
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div
            role="group"
            aria-label="Select currency display"
            className="inline-flex rounded-lg border border-zinc-200 bg-zinc-50 p-0.5 dark:border-zinc-800 dark:bg-zinc-900"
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
                className={`rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap transition ${
                  currencyMode === curr.id
                    ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900'
                    : 'text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100'
                }`}
              >
                {curr.label}
              </button>
            ))}
          </div>

          <div className="relative w-full shrink-0 sm:w-60">
            <Search
              className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-zinc-400"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search scent or name..."
              aria-label="Search candles by name or scent"
              className="w-full rounded-lg border border-zinc-200 bg-white py-2 pr-3 pl-9 text-sm text-zinc-900 placeholder:text-zinc-400 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100"
            />
          </div>
        </div>
      </div>

      {/* Category Filter Tabs */}
      <div
        role="tablist"
        aria-label="Filter candles by category"
        className="mt-7 flex flex-wrap gap-2"
      >
        {FILTER_OPTIONS.map((opt) => {
          const isActive = activeFilter === opt.value;
          return (
            <button
              key={opt.value}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveFilter(opt.value)}
              className={`rounded-lg px-4 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition ${
                isActive
                  ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900'
                  : 'bg-zinc-100 text-zinc-700 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-700'
              }`}
            >
              {opt.label}
            </button>
          );
        })}
      </div>

      {/* Product Grid */}
      {filteredCandles.length === 0 ? (
        <div className="mt-10 rounded-xl border border-zinc-200 bg-white p-10 text-center dark:border-zinc-800 dark:bg-zinc-900">
          <p className="text-xl font-medium text-zinc-900 dark:text-zinc-100">
            No candles match &ldquo;{searchQuery}&rdquo;
          </p>
          <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">
            Try clearing your search or switching back to all designs.
          </p>
          <button
            type="button"
            onClick={() => {
              setActiveFilter('All');
              setSearchQuery('');
            }}
            className="mt-4 rounded-lg bg-zinc-900 px-4 py-2 text-xs font-semibold text-white dark:bg-zinc-100 dark:text-zinc-900"
          >
            Reset filters
          </button>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {filteredCandles.map((candle) => {
            const directWaUrl = buildWhatsAppLink(
              `Hello Pretty Priti, I am interested in ${candle.name}.`
            );
            return (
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
                    <h2 className="mt-1 text-lg font-semibold text-zinc-900 dark:text-zinc-100">
                      <button
                        type="button"
                        onClick={() => onSelectCandle(candle)}
                        className="text-left hover:underline"
                      >
                        {candle.name}
                      </button>
                    </h2>
                    <p className="mt-1 text-sm font-semibold tabular-nums text-zinc-900 dark:text-zinc-100">
                      {formatCandlePrice(candle.priceBdt, candle.priceUsd, currencyMode)}
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                      {candle.shortDescription}
                    </p>
                    <p className="mt-2 text-xs text-zinc-500 dark:text-zinc-500">
                      {candle.scentNotes}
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
                      href={directWaUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-semibold whitespace-nowrap text-zinc-600 underline-offset-4 hover:text-zinc-900 hover:underline dark:text-zinc-300 dark:hover:text-white"
                    >
                      Ask on WhatsApp
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
