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
          <p className="text-xs font-medium tracking-wider text-zinc-500 uppercase dark:text-zinc-400">
            Candle Care Guide
          </p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight text-zinc-900 sm:text-4xl dark:text-zinc-100">
            Getting the cleanest burn
          </h1>
          <p className="mt-4 text-base leading-relaxed text-zinc-600 dark:text-zinc-300">
            Natural soy wax and freestanding sculpted candles reward a little care before each
            lighting. Follow these studio guidelines to extend burn hours and preserve delicate
            botanical and character shapes.
          </p>

          <div className="mt-8 overflow-hidden rounded-xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900">
            <div className="flex items-center justify-center bg-zinc-50 p-6 dark:bg-zinc-950">
              <CandleArtwork id="lilac-lotus" className="h-auto w-full max-w-[260px] rounded-lg" />
            </div>
            <div className="border-t border-zinc-200 px-5 py-4 dark:border-zinc-800">
              <p className="text-xs text-zinc-500 dark:text-zinc-400">
                Sculptural Tip <span aria-hidden="true">·</span> Always rest freestanding flower,
                fruit, and character candles on a ceramic dish.
              </p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="divide-y divide-zinc-200 border-t border-b border-zinc-200 dark:divide-zinc-800 dark:border-zinc-800">
            {CARE_STEPS.map((step) => (
              <div key={step.number} className="grid gap-2 py-6 sm:grid-cols-12 sm:gap-4">
                <p className="text-xs font-semibold tabular-nums text-zinc-400 sm:col-span-2 dark:text-zinc-500">
                  {step.number}
                </p>
                <div className="sm:col-span-10">
                  <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">
                    {step.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-600 sm:text-base dark:text-zinc-300">
                    {step.body}
                  </p>
                </div>
              </div>
            ))}
            <div className="grid gap-2 py-6 sm:grid-cols-12 sm:gap-4">
              <p className="text-xs font-semibold tabular-nums text-zinc-400 sm:col-span-2 dark:text-zinc-500">
                04
              </p>
              <div className="sm:col-span-10">
                <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">
                  Store away from direct sun
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-zinc-600 sm:text-base dark:text-zinc-300">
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
              className="inline-flex items-center gap-2 rounded-lg bg-zinc-900 px-5 py-2.5 text-sm font-semibold whitespace-nowrap text-white transition hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
            >
              <span>Browse Candles</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="text-sm font-semibold whitespace-nowrap text-zinc-700 underline-offset-4 hover:text-zinc-900 hover:underline dark:text-zinc-300 dark:hover:text-white"
            >
              Ask a care question
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
