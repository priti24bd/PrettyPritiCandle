import { ArrowRight } from 'lucide-react';
import {
  BRAND_CONTACT,
  CANDLE_CATALOG,
  CandleProduct,
  STUDIO_PILLARS,
  buildWhatsAppLink,
} from '../data/candles';
import { CandleArtwork } from '../components/CandleArtwork';

export type PageId = 'home' | 'collection' | 'craft' | 'care' | 'contact';

interface HomePageProps {
  onNavigate: (page: PageId) => void;
  onSelectCandle: (candle: CandleProduct) => void;
  onAddToInquiry: (candle: CandleProduct, quantity?: number) => void;
}

const FEATURED_IDS = ['lavender-calm', 'pink-bloom', 'sunny-mango'];

export function HomePage({ onNavigate, onSelectCandle, onAddToInquiry }: HomePageProps) {
  const featuredCandles = CANDLE_CATALOG.filter((c) => FEATURED_IDS.includes(c.id));

  return (
    <>
      {/* Storefront Split Hero */}
      <section className="mx-auto max-w-6xl px-6 pt-12 pb-14 md:pt-16 md:pb-16">
        <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-center lg:col-span-7">
            <p className="text-xs font-medium tracking-wider text-[#7A536C] uppercase dark:text-[#CFA8BF]">
              Hand-poured in Bangladesh <span aria-hidden="true">·</span> Small-batch candle studio
            </p>
            <h1 className="mt-4 max-w-xl font-display text-4xl font-semibold tracking-tight text-[#321328] sm:text-5xl lg:text-6xl dark:text-[#F9EAF2]">
              Little candles, big warmth.
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#5E3A51] sm:text-lg dark:text-[#DFC5D4]">
              Pretty Priti is a new handmade candle studio from Bangladesh preparing soy wax jar
              candles, sculptural botanical blooms, summer fruits, and original character keepsakes.
            </p>
            <p
              lang="bn"
              className="font-bn mt-3 text-base font-normal text-[#7A536C] dark:text-[#CFA8BF]"
            >
              {BRAND_CONTACT.bengaliTagline}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={() => onNavigate('collection')}
                className="inline-flex items-center gap-2 rounded-lg bg-[#9A2E66] px-6 py-3 text-sm font-semibold whitespace-nowrap text-white transition hover:bg-[#812354] dark:bg-[#EE8BC0] dark:text-[#190D16] dark:hover:bg-[#F5A6D0]"
              >
                <span>Explore Collection</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="text-sm font-semibold whitespace-nowrap text-[#9A2E66] underline-offset-4 hover:underline dark:text-[#EE8BC0]"
              >
                Export &amp; pre-order inquiries
              </button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-[#321328]/10 bg-white dark:border-[#F9EAF2]/12 dark:bg-[#24121F]">
              <div className="flex flex-1 items-center justify-center bg-[#EFEAF8] p-6 dark:bg-[#261D35]">
                <CandleArtwork
                  id="lavender-calm"
                  className="h-auto w-full max-w-[320px] rounded-xl"
                />
              </div>
              <div className="flex items-center justify-between gap-4 border-t border-[#321328]/10 px-6 py-4 dark:border-[#F9EAF2]/10">
                <div>
                  <p className="text-xs font-medium text-[#7A536C] dark:text-[#CFA8BF]">
                    Signature Series <span aria-hidden="true">·</span> Testing now
                  </p>
                  <p className="font-display text-xl font-semibold text-[#321328] dark:text-[#F9EAF2]">
                    Lavender Calm
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onSelectCandle(CANDLE_CATALOG[0])}
                  className="rounded-lg border border-[#321328]/15 px-3.5 py-2 text-xs font-semibold whitespace-nowrap text-[#321328] transition hover:bg-[#F4EEF1] dark:border-[#F9EAF2]/15 dark:text-[#F9EAF2] dark:hover:bg-[#321A2B]"
                >
                  Inspect Note
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* 4-Column Studio Strip */}
        <div className="mt-12 grid grid-cols-1 gap-6 border-t border-[#321328]/10 pt-8 sm:grid-cols-2 lg:grid-cols-4 dark:border-[#F9EAF2]/10">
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

      {/* First Look Preview Strip (Links directly to full Collection page) */}
      <section className="border-t border-[#321328]/10 bg-[#F5EFF2] py-14 md:py-16 dark:border-[#F9EAF2]/10 dark:bg-[#20111C]">
        <div className="mx-auto max-w-6xl px-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-medium tracking-wider text-[#7A536C] uppercase dark:text-[#CFA8BF]">
                A First Look
              </p>
              <h2 className="mt-1.5 font-display text-3xl font-semibold text-[#321328] dark:text-[#F9EAF2]">
                Highlights from the studio
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('collection')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold whitespace-nowrap text-[#9A2E66] underline-offset-4 hover:underline dark:text-[#EE8BC0]"
            >
              <span>View all 8 designs</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {featuredCandles.map((candle) => (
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
                    <h3 className="mt-1.5 font-display text-2xl font-semibold text-[#321328] dark:text-[#F9EAF2]">
                      <button
                        type="button"
                        onClick={() => onSelectCandle(candle)}
                        className="text-left hover:text-[#9A2E66] dark:hover:text-[#EE8BC0]"
                      >
                        {candle.name}
                      </button>
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#5E3A51] dark:text-[#DFC5D4]">
                      {candle.shortDescription}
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
                      href={buildWhatsAppLink(
                        `Hello Pretty Priti, I am interested in ${candle.name}.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-semibold whitespace-nowrap text-[#5E3A51] underline-offset-4 hover:text-[#9A2E66] hover:underline dark:text-[#DFC5D4] dark:hover:text-[#EE8BC0]"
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
