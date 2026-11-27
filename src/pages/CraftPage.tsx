import { ArrowRight } from 'lucide-react';
import { BRAND_CONTACT, STUDIO_PILLARS } from '../data/candles';
import { CandleArtwork } from '../components/CandleArtwork';
import { PageId } from './HomePage';

interface CraftPageProps {
  onNavigate: (page: PageId) => void;
}

export function CraftPage({ onNavigate }: CraftPageProps) {
  return (
    <section className="mx-auto max-w-6xl px-6 py-12 md:py-16">
      <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-7">
          <p className="text-xs font-medium tracking-wider text-zinc-500 uppercase dark:text-zinc-400">
            Craft &amp; Origin
          </p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight text-zinc-900 sm:text-4xl dark:text-zinc-100">
            From Bangladesh to the world
          </h1>
          <p className="mt-5 text-base leading-relaxed text-zinc-600 dark:text-zinc-300">
            Pretty Priti begins at home in Bangladesh with small-batch soy wax formulation,
            botanical fragrance blending, and custom mould crafting. Every vessel and sculpted form
            undergoes studio burn testing before release so that fragrance throw, wick stability,
            and wax finish meet consistent standards.
          </p>
          <p className="mt-4 text-base leading-relaxed text-zinc-600 dark:text-zinc-300">
            We are preparing our local launch with pricing in BDT alongside export readiness in
            USD. Boutique stockists, gift curators, and international buyers are welcome to reach
            out early for sample sets and export enquiries.
          </p>
          <p
            lang="bn"
            className="font-bn mt-4 text-base text-zinc-500 dark:text-zinc-400"
          >
            {BRAND_CONTACT.bengaliTagline}
          </p>

          <div className="mt-8 grid grid-cols-2 gap-6 border-t border-zinc-200 pt-6 sm:grid-cols-3 dark:border-zinc-800">
            <div>
              <p className="text-xs text-zinc-500 dark:text-zinc-400">Studio origin</p>
              <p className="mt-1 font-semibold text-zinc-900 dark:text-zinc-100">Bangladesh</p>
            </div>
            <div>
              <p className="text-xs text-zinc-500 dark:text-zinc-400">Pricing currencies</p>
              <p className="mt-1 font-semibold text-zinc-900 dark:text-zinc-100">BDT &amp; USD</p>
            </div>
            <div>
              <p className="text-xs text-zinc-500 dark:text-zinc-400">Export inquiries</p>
              <p className="mt-1 font-semibold text-zinc-900 dark:text-zinc-100">Open early</p>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="inline-flex items-center gap-2 rounded-lg bg-zinc-900 px-5 py-2.5 text-sm font-semibold whitespace-nowrap text-white transition hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
            >
              <span>Inquire About Export</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('care')}
              className="text-sm font-semibold whitespace-nowrap text-zinc-700 underline-offset-4 hover:text-zinc-900 hover:underline dark:text-zinc-300 dark:hover:text-white"
            >
              Read our Candle Care Guide
            </button>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="overflow-hidden rounded-xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900">
            <div className="flex items-center justify-center bg-zinc-50 p-6 dark:bg-zinc-950">
              <CandleArtwork id="rose-blush" className="h-auto w-full max-w-[300px] rounded-lg" />
            </div>
            <div className="border-t border-zinc-200 px-6 py-4 dark:border-zinc-800">
              <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                Artisanal Gifting Series
              </p>
              <p className="text-base font-semibold text-zinc-900 dark:text-zinc-100">
                Rose Blush · Hand-Poured Soy Wax
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Studio Pillars */}
      <div className="mt-14 grid grid-cols-1 gap-6 border-t border-zinc-200 pt-10 sm:grid-cols-2 lg:grid-cols-4 dark:border-zinc-800">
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
  );
}
