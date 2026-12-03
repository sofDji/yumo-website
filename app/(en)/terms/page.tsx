import type { Metadata } from 'next';
import { LegalLayout } from '@/components/layout/LegalLayout';
import { JsonLd } from '@/components/seo/JsonLd';
import { shareMetadata } from '@/lib/metadata';
import { pageGraph } from '@/lib/schema';
import { SUPPORT_EMAIL } from '@/lib/site';

const DESCRIPTION =
  'The terms covering Yumo, the one-time Yumo Pro purchase, the Translator with its Pro+ subscription and credits: acceptable use, refunds, and the open dictionary data Yumo credits.';

const TITLE = 'Yumo Terms of Use — the app, Pro, Pro+ and attribution';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: '/terms' },
  ...shareMetadata({ locale: 'en', path: '/terms', title: TITLE, description: DESCRIPTION }),
};

export default function TermsPage() {
  return (
    <LegalLayout locale="en" title="Yumo — Terms of Use" updated="Effective December 3, 2026">
      <JsonLd
        data={pageGraph({
          locale: 'en',
          path: '/terms',
          name: 'Terms of Use',
          description: DESCRIPTION,
        })}
      />
      <h2>The app</h2>
      <p>
        Yumo helps you learn Japanese vocabulary through widgets, notifications,
        and practice tools. It is provided as-is, without warranty of any kind.
        Word translations and stroke diagrams are provided for study purposes; we
        work to keep them accurate but cannot guarantee they are error-free.
      </p>
      <p>
        If you downloaded Yumo from the App Store, Apple&apos;s{' '}
        <a href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/">
          Standard End User License Agreement
        </a>{' '}
        also applies. If the two differ, these terms add to it and do not limit
        your rights under it.
      </p>

      <h2>Yumo Pro</h2>
      <p>
        Yumo Pro is a single one-time purchase — not a subscription — processed by
        Apple&apos;s App Store or Google Play under their respective terms. It
        unlocks additional JLPT levels and Extra everyday words, faster word
        frequencies, widget styling, full word breakdowns and example sentences,
        unlimited practice and, on iPhone, the sentence on the Lock Screen, on
        devices signed in to the same store account. The Lock Screen sentence needs
        an internet connection and relies on Apple&apos;s and OneSignal&apos;s
        services, so it may not always arrive on time. After reinstalling the app,
        use &quot;Restore purchase&quot; on the upgrade screen to bring Pro back at
        no charge. Refunds are handled by Apple or Google under their store
        policies. Yumo Pro does not include Pro+.
      </p>

      <h2>The Translator</h2>
      <p>
        The Translator needs an internet connection and an account, made by
        signing in with Apple or Google. Its translations, breakdowns, examples
        and exercises are written by an AI model (Claude, by Anthropic). They are
        meant for learning and can be wrong: don&apos;t rely on them for
        medical, legal, safety or other important matters. You keep the rights
        to the sentences you write, and you give us the right to process them to
        run the Translator, as described in the{' '}
        <a href="/privacy">Privacy Policy</a>. You can delete your account at any
        time in Settings.
      </p>
      <p>
        Every account gets 3 free translations a week. They reset each Monday and
        do not carry over.
      </p>

      <h2>Pro+</h2>
      <p>
        Pro+ is an auto-renewing subscription, monthly or yearly, sold through
        Apple&apos;s App Store at the price shown before you buy. Payment is
        charged to your Apple account when you confirm the purchase. It renews
        automatically for the same period and price unless you turn off
        auto-renew at least 24 hours before the end of the current period, and
        your account is charged for the renewal within the 24 hours before that
        end. Manage or cancel it in your Apple account settings; deleting the app
        or your Yumo account does not cancel it. Cancelling stops the next
        renewal, and Pro+ stays active until the end of the period you paid for.
      </p>
      <p>
        Pro+ gives unlimited translations for normal personal use. To keep the
        service fair and affordable, a fair-use limit applies: an unusually high
        number of translations in a day or a month can be paused for a while,
        and the app tells you when it happens and when it ends. If you also
        have credits, they are used during that pause. Automated or bulk use is
        not allowed.
      </p>

      <h2>Credits</h2>
      <p>
        Credit packs are one-time purchases of 10, 30 or 100 credits. One credit
        is one translation. Credits do not expire, stay with your Yumo account,
        and are used after your free translations of the week. They are not
        transferable and have no cash value. They are deleted with your account.
        Refunds are handled by Apple under its policies; a refunded pack&apos;s
        credits are removed.
      </p>

      <h2>Acceptable use</h2>
      <p>
        Don&apos;t attempt to resell, redistribute, or extract the app&apos;s
        bundled dictionary data for other products; the underlying open datasets
        are available from their original sources under their own licenses.
        Don&apos;t use the Translator to make illegal, harassing or harmful
        content, to get around its limits (for example with several accounts or
        automated requests), or to resell its output. We may suspend or delete
        an account that does.
        When you make an image to share, you are responsible for the photos and
        image links you use, and for having the right to use and share them.
      </p>

      <h2>Attribution</h2>
      <p>
        Stroke order diagrams © <a href="https://kanjivg.tagaini.net">KanjiVG</a>{' '}
        (Ulrich Apel), CC BY-SA. French, German and Spanish translations include
        data from{' '}
        <a href="https://www.edrdg.org/jmdict/j_jmdict.html">JMdict/EDICT</a>{' '}
        (EDRDG), used under CC BY-SA 4.0.
      </p>

      <h2>Contact</h2>
      <p>
        Questions? Email <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>.
      </p>
    </LegalLayout>
  );
}
