import type { Metadata } from 'next';
import { LegalLayout } from '@/components/layout/LegalLayout';
import { JsonLd } from '@/components/seo/JsonLd';
import { shareMetadata } from '@/lib/metadata';
import { pageGraph } from '@/lib/schema';
import { SUPPORT_EMAIL } from '@/lib/site';

const DESCRIPTION =
  'The terms for Yumo, the Yumo Pro and Pro+ subscriptions, Yumo Pro bought once, and the Translator and its credits: acceptable use, refunds and data credits.';

const TITLE = 'Yumo Terms of Use — the app, Pro, Pro+ and attribution';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: '/terms' },
  ...shareMetadata({ locale: 'en', path: '/terms', title: TITLE, description: DESCRIPTION }),
};

export default function TermsPage() {
  return (
    <LegalLayout locale="en" title="Yumo — Terms of Use" updated="Effective January 1, 2027">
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
        Yumo Pro is sold in one of two ways, and the price and the kind of purchase
        are always shown before you buy: as a monthly subscription that renews
        automatically, or, in versions of the app before 1.4.4, as a single
        one-time purchase. It is processed by Apple&apos;s App Store or Google Play
        under their respective terms, or on the web as described under{' '}
        <a href="#web">Buying on the web</a>.
      </p>
      <p>
        Yumo Pro bought once stays yours, with everything it included when you
        bought it, and is never turned into a subscription. It unlocks additional JLPT levels and Extra everyday words, faster word
        frequencies, widget styling, full word breakdowns and example sentences,
        unlimited practice and, on iPhone, the sentence on the Lock Screen, on
        devices signed in to the same store account. The Lock Screen sentence needs
        an internet connection and relies on Apple&apos;s and OneSignal&apos;s
        services, so it may not always arrive on time. After reinstalling the app,
        use &quot;Restore purchase&quot; on the upgrade screen to bring Pro back at
        no charge. Refunds of purchases made in the app are handled by Apple or
        Google under their store policies. Yumo Pro does not include Pro+.
      </p>
      <p>
        The monthly Yumo Pro subscription unlocks every JLPT level and Extra
        everyday words, a new word every 4 hours, the basic widget style and, on
        iPhone, the sentence on the Lock Screen. Each week it includes 3 lessons
        or exercises, 3 words with their full breakdown and examples, and the 3
        translations every account has. The weekly counts start again on Monday
        and do not carry over. They apply on the web and from version 1.4.4 of
        the app.
      </p>
      <p>
        Bought in the app, the subscription is charged to your Apple or Google
        Play account when you confirm the purchase. It renews automatically each
        month at the same price unless you cancel at least 24 hours before the end
        of the current period. Manage or cancel it in your store account settings;
        deleting the app or your Yumo account does not cancel it. Cancelling stops
        the next renewal, and Yumo Pro stays active until the end of the period you
        paid for. Pro+ includes everything in Yumo Pro and replaces it: switch from
        one to the other instead of paying for both.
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
        Apple&apos;s App Store, or on the web (see{' '}
        <a href="#web">Buying on the web</a>), at the price shown before you
        buy. In the app, payment is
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
        Refunds of packs bought in the app are handled by Apple under its
        policies; a refunded pack&apos;s credits are removed.
      </p>

      <h2 id="web">Buying on the web</h2>
      <p>
        On Yumo on the web (app.yumo.lol), Yumo Pro, Pro+ and credit packs can be
        bought by card, signed in to your Yumo account. Payment is processed by
        Stripe and the purchase is managed by RevenueCat; the price, including
        any tax for your country, is shown before you pay. What you buy is tied
        to your Yumo account and is available wherever you sign in to it,
        including in the app.
      </p>
      <p>
        A Yumo Pro or Pro+ subscription bought on the web renews automatically for
        the same period and price until you cancel it. If a free trial is offered,
        its length and the price that follows are shown before you confirm, and you
        pay nothing if you cancel before it ends. Cancel at any time from Settings
        in Yumo on the web; your plan stays active until the end of the period you
        paid for. Deleting your Yumo account does not cancel it by
        itself, so cancel first.
      </p>
      <p>
        For a refund of a web purchase, email{' '}
        <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a> with the email
        address on your receipt. If you live in the European Union, the United
        Kingdom or another country that gives you a legal right to withdraw from
        or cancel an online purchase, nothing in these terms limits that right.
        A refunded Yumo Pro or Pro+ purchase is removed from your account, and so
        are a refunded pack&apos;s credits.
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
