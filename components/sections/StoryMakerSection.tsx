import Image from 'next/image';
import { Reveal } from '@/components/layout/Reveal';
import { HOME_COPY } from '@/lib/home-copy';
import type { Dictionary, Locale } from '@/lib/i18n';
import { WORDS } from '@/lib/words';

const RATIOS = ['9:16', '3:4', '4:5', '1:1'];

/**
 * The Story maker, shown as a section of its own: three stories fanned out,
 * the centre one carrying a learned word with its kana and romaji.
 */
export function StoryMakerSection({ locale, story }: { locale: Locale; story: Dictionary['story'] }) {
  const copy = HOME_COPY[locale].storyMaker;
  const word = WORDS.find((w) => w.kanji === '明日');

  return (
    <section id="share" className="mx-auto w-full max-w-6xl px-6 py-14 md:py-24">
      <div className="grid items-center gap-10 md:grid-cols-2 md:gap-16">
        <Reveal>
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-accent">{story.eyebrow}</p>
          <h2 className="text-[32px] font-semibold leading-[1.12] tracking-tight md:text-[44px]">
            {story.titleLead}{' '}
            <span className="font-sans font-semibold not-italic text-accent">{story.titleAccent}</span>
          </h2>
          <p className="mt-5 max-w-lg text-[17px] leading-relaxed text-muted">{story.lede}</p>

          <ol className="mt-8 grid gap-4">
            {copy.steps.map((step, i) => (
              <li key={step} className="flex items-baseline gap-4 text-[15px] text-ink">
                <span className="w-6 font-sans text-lg font-semibold not-italic text-accent">0{i + 1}</span>
                <span>{step}</span>
              </li>
            ))}
          </ol>

          <ul className="mt-8 flex flex-wrap gap-2 text-[13px]">
            {RATIOS.map((r, i) => (
              <li
                key={r}
                className={`rounded-full border px-4 py-2 ${i === 0 ? 'border-accent bg-accent font-semibold text-[#15160F]' : 'border-line text-muted'}`}
              >
                {r}
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="relative mx-auto h-[520px] w-full max-w-[420px]">
            <div className="absolute left-0 top-[80px] h-[400px] w-[190px] -rotate-[7deg] overflow-hidden rounded-[26px] border border-white/10 shadow-lift">
              <Image src="/story/story-1.jpg" alt="" fill sizes="190px" className="object-cover" />
              <div className="absolute inset-0 bg-gradient-to-b from-black/25 via-black/5 to-black/55" />
            </div>
            <div className="absolute right-0 top-[80px] h-[400px] w-[190px] rotate-[7deg] overflow-hidden rounded-[26px] border border-white/10 shadow-lift">
              <Image src="/story/story-3.jpg" alt="" fill sizes="190px" className="object-cover" />
              <div className="absolute inset-0 bg-gradient-to-b from-black/25 via-black/5 to-black/55" />
            </div>

            <div className="absolute left-1/2 top-0 h-[500px] w-[250px] -translate-x-1/2 overflow-hidden rounded-[30px] border border-white/15 shadow-lift">
              <Image src="/story/story-2.jpg" alt="" fill sizes="250px" priority className="object-cover" />
              <div className="absolute inset-0 bg-gradient-to-b from-black/25 via-black/5 to-black/60" />
              <div className="absolute left-3.5 right-3.5 top-3.5 flex gap-1">
                <i className="h-[3px] flex-1 rounded-full bg-white" />
                <i className="h-[3px] flex-1 rounded-full bg-white/35" />
                <i className="h-[3px] flex-1 rounded-full bg-white/35" />
              </div>
              {word && (
                <div className="absolute inset-x-0 bottom-16 text-center text-white">
                  <p className="font-jp text-[56px] font-bold leading-none drop-shadow-lg">{word.kanji}</p>
                  <p className="mt-3 text-[15px] text-accent">
                    {word.kana} · {word.romaji}
                  </p>
                  <p className="mt-1 text-[16px]">{word.meaning[locale]}</p>
                </div>
              )}
              <p className="absolute inset-x-0 bottom-6 text-center text-[11px] uppercase tracking-[0.12em] text-white/85">
                Yumo · N5
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
