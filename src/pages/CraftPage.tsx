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
          <p className="text-xs font-medium tracking-wider text-[#7A536C] uppercase dark:text-[#CFA8BF]">
            Craft &amp; Origin
          </p>
          <h1 className="mt-2 font-display text-4xl font-semibold text-[#321328] sm:text-5xl dark:text-[#F9EAF2]">
            From Bangladesh to the world
          </h1>
          <p className="mt-5 text-base leading-relaxed text-[#5E3A51] dark:text-[#DFC5D4]">
            Pretty Priti begins at home in Bangladesh with small-batch soy wax formulation,
            botanical fragrance blending, and custom mould crafting. Every vessel and sculpted form
            undergoes studio burn testing before release so that fragrance throw, wick stability,
            and wax finish meet boutique standards.
          </p>
          <p className="mt-4 text-base leading-relaxed text-[#5E3A51] dark:text-[#DFC5D4]">
            We are preparing our debut local release first while laying the groundwork for
            international export. Boutique stockists, corporate gift curators, and international
            buyers are welcome to connect with us early for sample sets and export enquiries.
          </p>
          <p
            lang="bn"
            className="font-bn mt-4 text-base text-[#7A536C] dark:text-[#CFA8BF]"
          >
            {BRAND_CONTACT.bengaliTagline}
          </p>

          <div className="mt-8 grid grid-cols-2 gap-6 border-t border-[#321328]/10 pt-6 sm:grid-cols-3 dark:border-[#F9EAF2]/10">
            <div>
              <p className="text-xs text-[#7A536C] dark:text-[#CFA8BF]">Studio origin</p>
              <p className="mt-1 font-semibold text-[#321328] dark:text-[#F9EAF2]">Bangladesh</p>
            </div>
            <div>
              <p className="text-xs text-[#7A536C] dark:text-[#CFA8BF]">Current stage</p>
              <p className="mt-1 font-semibold text-[#321328] dark:text-[#F9EAF2]">
                Small-batch testing
              </p>
            </div>
            <div>
              <p className="text-xs text-[#7A536C] dark:text-[#CFA8BF]">Export inquiries</p>
              <p className="mt-1 font-semibold text-[#321328] dark:text-[#F9EAF2]">Open early</p>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="inline-flex items-center gap-2 rounded-lg bg-[#9A2E66] px-5 py-2.5 text-sm font-semibold whitespace-nowrap text-white transition hover:bg-[#812354] dark:bg-[#EE8BC0] dark:text-[#190D16] dark:hover:bg-[#F5A6D0]"
            >
              <span>Inquire About Export</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('care')}
              className="text-sm font-semibold whitespace-nowrap text-[#9A2E66] underline-offset-4 hover:underline dark:text-[#EE8BC0]"
            >
              Read our Candle Care Guide
            </button>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="overflow-hidden rounded-2xl border border-[#321328]/10 bg-white dark:border-[#F9EAF2]/12 dark:bg-[#24121F]">
            <div className="flex items-center justify-center bg-[#F9EBF1] p-6 dark:bg-[#341B29]">
              <CandleArtwork id="rose-blush" className="h-auto w-full max-w-[300px] rounded-xl" />
            </div>
            <div className="border-t border-[#321328]/10 px-6 py-4 dark:border-[#F9EAF2]/10">
              <p className="text-xs font-medium text-[#7A536C] dark:text-[#CFA8BF]">
                Artisanal Gifting Series
              </p>
              <p className="font-display text-xl font-semibold text-[#321328] dark:text-[#F9EAF2]">
                Rose Blush · Hand-Poured Soy Wax
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Studio Pillars */}
      <div className="mt-14 grid grid-cols-1 gap-6 border-t border-[#321328]/10 pt-10 sm:grid-cols-2 lg:grid-cols-4 dark:border-[#F9EAF2]/10">
        {STUDIO_PILLARS.map((pillar) => (
          <div key={pillar.index}>
            <p className="text-xs font-medium tabular-nums text-[#9A2E66] dark:text-[#EE8BC0]">
              {pillar.index}
            </p>
            <h2 className="mt-1 font-display text-xl font-semibold text-[#321328] dark:text-[#F9EAF2]">
              {pillar.title}
            </h2>
            <p className="mt-1 text-sm leading-relaxed text-[#7A536C] dark:text-[#CFA8BF]">
              {pillar.detail}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
