import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import {
  CANDLE_CATALOG,
  CandleCategory,
  CandleProduct,
  buildWhatsAppLink,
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
  onSelectCandle: (candle: CandleProduct) => void;
  onAddToInquiry: (candle: CandleProduct, quantity?: number) => void;
}

export function CollectionPage({ onSelectCandle, onAddToInquiry }: CollectionPageProps) {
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
          <p className="text-xs font-medium tracking-wider text-[#7A536C] uppercase dark:text-[#CFA8BF]">
            Studio Catalogue
          </p>
          <h1 className="mt-2 font-display text-4xl font-semibold text-[#321328] sm:text-5xl dark:text-[#F9EAF2]">
            Our collection
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#5E3A51] sm:text-base dark:text-[#DFC5D4]">
            Our candles are currently in small-batch development. Illustrations preview each
            concept—finished vessels and wax hues may vary slightly upon release.
          </p>
        </div>

        <div className="relative w-full shrink-0 md:w-64">
          <Search
            className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#7A536C] dark:text-[#CFA8BF]"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search scent or name..."
            aria-label="Search candles by name or scent"
            className="w-full rounded-lg border border-[#321328]/15 bg-white py-2.5 pr-3 pl-9 text-sm text-[#321328] placeholder:text-[#7A536C]/70 dark:border-[#F9EAF2]/15 dark:bg-[#24121F] dark:text-[#F9EAF2] dark:placeholder:text-[#CFA8BF]/60"
          />
        </div>
      </div>

      {/* Category Filter Tabs */}
      <div
        role="tablist"
        aria-label="Filter candles by category"
        className="mt-8 flex flex-wrap gap-2"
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
                  ? 'bg-[#321328] text-white dark:bg-[#EE8BC0] dark:text-[#190D16]'
                  : 'bg-[#F0E7EC] text-[#5E3A51] hover:bg-[#E5D7DF] dark:bg-[#2A1624] dark:text-[#DFC5D4] dark:hover:bg-[#361D2F]'
              }`}
            >
              {opt.label}
            </button>
          );
        })}
      </div>

      {/* Product Grid */}
      {filteredCandles.length === 0 ? (
        <div className="mt-10 rounded-2xl border border-[#321328]/10 bg-white p-10 text-center dark:border-[#F9EAF2]/12 dark:bg-[#24121F]">
          <p className="font-display text-2xl font-medium text-[#321328] dark:text-[#F9EAF2]">
            No candles match &ldquo;{searchQuery}&rdquo;
          </p>
          <p className="mt-2 text-sm text-[#7A536C] dark:text-[#CFA8BF]">
            Try clearing your search or switching back to all designs.
          </p>
          <button
            type="button"
            onClick={() => {
              setActiveFilter('All');
              setSearchQuery('');
            }}
            className="mt-4 rounded-lg bg-[#9A2E66] px-4 py-2 text-xs font-semibold text-white dark:bg-[#EE8BC0] dark:text-[#190D16]"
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
                className="group flex flex-col overflow-hidden rounded-2xl border border-[#321328]/10 bg-white transition duration-200 hover:-translate-y-0.5 hover:shadow-md dark:border-[#F9EAF2]/12 dark:bg-[#24121F]"
              >
                <button
                  type="button"
                  onClick={() => onSelectCandle(candle)}
                  className="relative aspect-[4/3] w-full overflow-hidden text-left"
                  aria-label={`View details for ${candle.name}`}
                >
                  <CandleArtwork
                    id={candle.id}
                    className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.02]"
                  />
                </button>

                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <p className="text-xs font-medium text-[#7A536C] dark:text-[#CFA8BF]">
                      {candle.categoryLabel} <span aria-hidden="true">·</span> {candle.status}
                    </p>
                    <h2 className="mt-1.5 font-display text-2xl font-semibold text-[#321328] dark:text-[#F9EAF2]">
                      <button
                        type="button"
                        onClick={() => onSelectCandle(candle)}
                        className="text-left hover:text-[#9A2E66] dark:hover:text-[#EE8BC0]"
                      >
                        {candle.name}
                      </button>
                    </h2>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#5E3A51] dark:text-[#DFC5D4]">
                      {candle.shortDescription}
                    </p>
                    <p className="mt-2.5 text-xs text-[#7A536C] dark:text-[#CFA8BF]">
                      {candle.scentNotes}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between gap-3 border-t border-[#321328]/10 pt-4 dark:border-[#F9EAF2]/10">
                    <button
                      type="button"
                      onClick={() => onAddToInquiry(candle, 1)}
                      className="rounded-lg bg-[#9A2E66]/10 px-3.5 py-2 text-xs font-semibold whitespace-nowrap text-[#9A2E66] transition hover:bg-[#9A2E66] hover:text-white dark:bg-[#EE8BC0]/15 dark:text-[#EE8BC0] dark:hover:bg-[#EE8BC0] dark:hover:text-[#190D16]"
                    >
                      Add to Inquiry
                    </button>
                    <a
                      href={directWaUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-semibold whitespace-nowrap text-[#5E3A51] underline-offset-4 hover:text-[#9A2E66] hover:underline dark:text-[#DFC5D4] dark:hover:text-[#EE8BC0]"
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
