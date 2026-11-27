import { ArrowRight } from 'lucide-react';
import { CARE_STEPS } from '../data/candles';
import { CandleArtwork } from '../components/CandleArtwork';
import { PageId } from './HomePage';

interface CarePageProps {
  onNavigate: (page: PageId) => void;
}

export function CarePage({ onNavigate }: CarePageProps) {
  return (
    <section className="mx-auto max-w-6xl px-6 py-12 md:py-16">
      <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <p className="text-xs font-medium tracking-wider text-[#7A536C] uppercase dark:text-[#CFA8BF]">
            Candle Care Guide
          </p>
          <h1 className="mt-2 font-display text-4xl font-semibold text-[#321328] sm:text-5xl dark:text-[#F9EAF2]">
            Getting the cleanest burn
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#5E3A51] dark:text-[#DFC5D4]">
            Natural soy wax and freestanding sculpted candles reward a little care before each
            lighting. Follow these studio guidelines to extend burn hours and preserve delicate
            botanical and character shapes.
          </p>

          <div className="mt-8 overflow-hidden rounded-2xl border border-[#321328]/10 bg-white dark:border-[#F9EAF2]/12 dark:bg-[#24121F]">
            <div className="flex items-center justify-center bg-[#E9F1FA] p-6 dark:bg-[#1B2635]">
              <CandleArtwork id="lilac-lotus" className="h-auto w-full max-w-[260px] rounded-xl" />
            </div>
            <div className="border-t border-[#321328]/10 px-5 py-4 dark:border-[#F9EAF2]/10">
              <p className="text-xs text-[#7A536C] dark:text-[#CFA8BF]">
                Sculptural Tip <span aria-hidden="true">·</span> Always rest freestanding flower,
                fruit, and character candles on a ceramic dish.
              </p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="divide-y divide-[#321328]/10 border-t border-b border-[#321328]/10 dark:divide-[#F9EAF2]/10 dark:border-[#F9EAF2]/10">
            {CARE_STEPS.map((step) => (
              <div key={step.number} className="grid gap-2 py-6 sm:grid-cols-12 sm:gap-4">
                <p className="text-xs font-semibold tabular-nums text-[#9A2E66] sm:col-span-2 dark:text-[#EE8BC0]">
                  {step.number}
                </p>
                <div className="sm:col-span-10">
                  <h2 className="font-display text-2xl font-semibold text-[#321328] dark:text-[#F9EAF2]">
                    {step.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#5E3A51] sm:text-base dark:text-[#DFC5D4]">
                    {step.body}
                  </p>
                </div>
              </div>
            ))}
            <div className="grid gap-2 py-6 sm:grid-cols-12 sm:gap-4">
              <p className="text-xs font-semibold tabular-nums text-[#9A2E66] sm:col-span-2 dark:text-[#EE8BC0]">
                04
              </p>
              <div className="sm:col-span-10">
                <h2 className="font-display text-2xl font-semibold text-[#321328] dark:text-[#F9EAF2]">
                  Store away from direct sun
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#5E3A51] sm:text-base dark:text-[#DFC5D4]">
                  Keep unlit soy and beeswax candles in a cool, shaded spot away from windows to
                  preserve natural pastel pigments and top fragrance notes.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => onNavigate('collection')}
              className="inline-flex items-center gap-2 rounded-lg bg-[#9A2E66] px-5 py-2.5 text-sm font-semibold whitespace-nowrap text-white transition hover:bg-[#812354] dark:bg-[#EE8BC0] dark:text-[#190D16] dark:hover:bg-[#F5A6D0]"
            >
              <span>Browse Candles</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="text-sm font-semibold whitespace-nowrap text-[#9A2E66] underline-offset-4 hover:underline dark:text-[#EE8BC0]"
            >
              Ask a care question
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
