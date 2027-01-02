import type { Metadata } from 'next';
import { LegalLayout } from '@/components/layout/LegalLayout';
import { JsonLd } from '@/components/seo/JsonLd';
import { shareMetadata } from '@/lib/metadata';
import { pageGraph } from '@/lib/schema';
import { SUPPORT_EMAIL } from '@/lib/site';

const DESCRIPTION =
  'Yumo has no advertising and no tracking. Only the Translator uses an account. What the app sends, to whom, how to delete it, and what this website measures.';

const TITLE = 'Yumo Privacy Policy — no ads, no tracking';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: '/privacy' },
  ...shareMetadata({ locale: 'en', path: '/privacy', title: TITLE, description: DESCRIPTION }),
};

export default function PrivacyPage() {
  return (
    <LegalLayout locale="en" title="Yumo — Privacy Policy" updated="Effective January 2, 2027">
      <JsonLd
        data={pageGraph({
          locale: 'en',
          path: '/privacy',
          name: 'Privacy Policy',
          description: DESCRIPTION,
        })}
      />
      <p>
        Yumo is a Japanese vocabulary app. Most of it works entirely on your
        device, with no account. The Translator is the exception: it needs an
        internet connection and, after a first sentence, an account. It is
        described below. Yumo has no advertising and no tracking.
      </p>

      <h2>Data stored on your device</h2>
      <p>
        Your settings (JLPT level, word frequency, language, widget style, theme),
        your saved words, and your learning progress are stored only on your
        device. They are never transmitted to us or anyone else, with three
        exceptions: the Translator, the <em>Sentence on the Lock Screen</em> and the
        weekly count of a monthly Yumo Pro subscription, all described below. Word notifications are scheduled locally on your
        device. Deleting the app deletes all of this data.
      </p>

      <h2>News &amp; updates notifications</h2>
      <p>
        On iPhone, if you allow notifications, Yumo can occasionally send you
        news about new features and study tips. These are delivered through{' '}
        <a href="https://onesignal.com/privacy_policy">OneSignal</a>, which
        receives the push token Apple assigns to your device, an anonymous
        identifier, your device model, operating system version, language, time
        zone and IP address, and when you open the app or a notification. This is
        used only to deliver these notifications and count how many were opened,
        never for advertising. Turn off <em>News &amp; updates</em> in
        Yumo&apos;s Settings to stop them at any time.
      </p>
      <p>
        If you sign in to the Translator, the app also sends our server the
        OneSignal identifier of your device, which is then linked to your Yumo
        account. We use it only to remind you, at most once a week, that your
        free translations are ready again. The same switch stops these
        reminders.
      </p>

      <h2>Sentence on the Lock Screen (Yumo Pro, iPhone)</h2>
      <p>
        Yumo Pro can show an example sentence for the current word on your Lock
        Screen as a Live Activity. It is off until you turn it on in Settings.
        A Live Activity has to start while the app is closed, so Yumo does this
        from its own server, hosted on Vercel and Supabase. When the feature is
        on, the app sends that server the anonymous OneSignal identifier of your
        device, your time zone, your app language and version, and the settings
        that decide which word is current and how the card looks (JLPT level,
        word frequency, active hours, Show romaji, appearance, which lines the
        card shows, and whether you have Yumo Pro). The server stores this with a note of the card on your
        Lock Screen, and uses it only to send the right sentence through
        OneSignal at the right time. It is not linked to your name or email.
        Turning the feature off ends the card and stops
        these updates; the record stays on the server, marked as off, until you
        ask us to delete it at{' '}
        <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>.
      </p>
      <p>
        If your Yumo Pro is a subscription, the server also keeps your
        RevenueCat identifier and the date your subscription runs until, for as
        long as the sentence is on. It uses them only to check with RevenueCat
        whether the subscription was renewed, so that the sentence stops when
        the subscription ends. Turning the feature off removes both.
      </p>

      <h2>The Translator and your account</h2>
      <p>
        The Translator turns a sentence you type or say into Japanese, or
        Japanese into your language, and explains it word by word. Your first
        sentence can be translated without signing in; after that, you sign in
        with Apple or Google. Accounts are handled by{' '}
        <a href="https://supabase.com/privacy">Supabase</a>, which hosts
        Yumo&apos;s server database together with{' '}
        <a href="https://vercel.com/legal/privacy-policy">Vercel</a>.
      </p>
      <p>
        <strong>Your first sentence, before you sign in.</strong> To translate
        it, the app creates a temporary account on our server: a random
        identifier with no name and no email. It holds that sentence, its
        translation, what you open about it, your app language and settings
        listed below, and the record of the AI requests it caused. If you then
        sign in, the sentence moves to your account. If you don&apos;t, we
        remove unused temporary accounts from time to time. The cost and time of
        those AI requests are also kept for about two days, to limit what free
        sentences cost us each day.
      </p>
      <p>
        <strong>One free first sentence each.</strong> So that it is given once,
        even if the app is reinstalled or the browser&apos;s data is cleared, our
        server checks where the request comes from. On iPhone, the app sends a
        one-time token that tells us nothing about you, and Apple keeps a single
        yes or no for us: whether this iPhone has had its free sentence
        (Apple&apos;s DeviceCheck). On Android, the app sends a scrambled form of
        the identifier Android gives Yumo on that phone, with Google&apos;s
        confirmation that the app and the phone are genuine (Google&apos;s{' '}
        <a href="https://policies.google.com/privacy">Play Integrity</a>); we
        keep the scrambled identifier for as long as we offer a free first
        sentence. On the web, and in versions of the app older than this check,
        we keep a scrambled form of your IP address for 30 days. None of this is
        linked to your name, email or sentences, and we use it for nothing else.
      </p>
      <p>
        <strong>What your account holds.</strong> Your email address (Apple
        lets you hide it behind a private relay address), the identifier Apple or
        Google gives your account, and your name if Apple or Google shares it;
        your app language, JLPT level and time zone; the sentences you
        translate, with their translations, the ones you save, the example
        sentences and exercises made for you and your answers, and the words you
        mark as learned; your free translations used this week, your credits and
        your Pro+ status; and a record of each AI request (which step, its
        size, cost and time), used to run the free and fair-use limits and to
        watch costs. We use all of this only to run the Translator. We never
        sell it, never use it for advertising, and never share it except with
        the services named on this page.
      </p>
      <p>
        <strong>The AI.</strong> Translations, breakdowns, examples and
        exercises are written by Claude, an AI model made by{' '}
        <a href="https://www.anthropic.com/legal/privacy">Anthropic</a>. Our
        server sends Anthropic the text of your sentence and our instructions,
        and nothing that identifies you: not your name, email or account
        identifier. Anthropic processes it under its commercial terms, which do
        not allow it to train its models on this data. The app tells you this
        before you send your first sentence.
      </p>
      <p>
        <strong>Shared translations.</strong> When a sentence has been
        translated once, its translation is kept on our server so the same
        sentence is not translated again, for anyone. That stored copy holds the
        sentence and its translation only, not who asked for it. Please
        don&apos;t type information you want to keep private, such as names,
        addresses or phone numbers.
      </p>
      <p>
        <strong>Speaking a sentence.</strong> If you use the microphone, your
        iPhone&apos;s own speech recognition turns your voice into text, and
        Apple may process the audio to do so under{' '}
        <a href="https://www.apple.com/legal/privacy/">Apple&apos;s privacy policy</a>.
        On Android, the speech service set on your phone, usually Google&apos;s,
        does the same under its own privacy policy. Yumo receives only the text, never the audio.
      </p>
      <p>
        <strong>Inviting a friend.</strong> If you open <em>Invite a friend</em>,
        our server creates a code for your account. When someone creates an
        account with your code, we record which account invited which, the date,
        and whether the reward was given, so that each of you gets your free
        translations once. You only see when a friend joined, never their name or
        email. If one of the two accounts is deleted, the record stays but loses
        its link to that account, so that a reward can&apos;t be claimed twice.
      </p>
      <p>
        <strong>Sharing a sentence by link.</strong> On app.yumo.lol you can
        create a link to one of your sentences. Nothing is public before you do.
        Anyone who has the link can then read the sentence, its translation and
        the meaning of each word, without an account; your name and email are not
        shown, and we ask search engines not to list the page. We keep the link
        with your account until you stop sharing, delete the sentence or delete
        your account: the page then stops working. A preview already shown in a
        conversation may stay there, because the messaging service keeps its own
        copy.
      </p>
      <p>
        <strong>Deleting it.</strong> In the Translator&apos;s history you can
        remove one sentence or clear them all. In Settings, <em>Account</em>{' '}
        then <em>Delete account</em> deletes your account and everything linked
        to it at once: history, saved sentences, learned words, examples,
        exercises, credits and the record of AI requests. A Pro+ subscription is
        not cancelled by this; cancel it in your Apple account settings. Your
        account data is kept until you delete it, or until you ask us at{' '}
        <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>.
      </p>
      <p>
        One thing stays for 90 days: a scrambled form of your Apple or Google
        account identifier and of your email address, with how many
        translations you had used and when. It is there so that making the
        account again doesn&apos;t give the week&apos;s free translations or an
        invitation reward a second time. It holds no sentence, no name and no
        readable email address, and we use it for nothing else.
      </p>

      <h2>Purchases</h2>
      <p>
        Yumo offers the Yumo Pro and Pro+ subscriptions, Yumo Pro as a one-time
        purchase in earlier versions of the app, and credit packs for the
        Translator. In the app they are processed by
        Apple&apos;s App Store or Google Play. On the web (app.yumo.lol) they are
        paid by card through{' '}
        <a href="https://stripe.com/privacy">Stripe</a>, which receives your card
        details, your email address, your country and the purchase, to take the
        payment, work out the tax, prevent fraud and send the receipt. To
        validate purchases and enable restoring them,
        Yumo uses <a href="https://www.revenuecat.com/privacy">RevenueCat</a>,
        which receives an app-generated identifier and your purchase history for
        this app. Once you sign in to the Translator, that identifier is your
        Yumo account identifier, so your purchases follow your account, and
        RevenueCat tells our server when you buy, renew, cancel or get a refund.
        It is used for no purpose other than making your purchases work. Card
        and payment details are handled entirely by Apple, Google or Stripe and
        never reach Yumo or RevenueCat.
      </p>

      <h2>The weekly count of a monthly Yumo Pro</h2>
      <p>
        The monthly Yumo Pro subscription includes 3 lessons or exercises and 3
        explained words a week. So that the count stays right if you reinstall the
        app or use several devices, the app and app.yumo.lol send our server your
        RevenueCat identifier, which we use to find your subscription, and the
        lessons, words and kanji you opened with it. We keep, under a scrambled form
        of the subscription&apos;s identifier, the current week&apos;s count and the
        words and kanji already opened, so that they stay open for you. This record
        holds no name, email or account identifier, and we use it for nothing else.
        Because it belongs to the subscription and not to your account or device, it
        stays when you delete the app or your account, until you ask us to delete it
        at <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>. Free use, Pro+
        and Yumo Pro bought once have no such count.
      </p>

      <h2>What we never collect</h2>
      <p>
        No location, contacts, photos, microphone audio, or advertising
        identifiers, and no name or email unless you sign in to the Translator.
        The entire word dataset ships inside the app and works offline. Besides the Translator, RevenueCat, OneSignal, the Lock Screen feature and
        the weekly count of a monthly Yumo Pro, as described above, Yumo&apos;s only automatic network request is a
        daily check of a public file on this website to see whether a newer
        version is available; it sends nothing about you.
      </p>

      <h2>Images you make</h2>
      <p>
        When you make an image to share a word, any photo you choose stays on
        your device. It is never sent to us. If you paste a link to use an image
        from the web, your device downloads it directly from that website, which
        can see your device&apos;s IP address as with any web request. We
        don&apos;t receive the link or the image. Sharing the finished image is
        up to you, through the apps you choose.
      </p>

      <h2>Yumo on the web</h2>
      <p>
        Yumo also runs in a browser, at{' '}
        <a href="https://app.yumo.lol">app.yumo.lol</a>. It uses the same account
        as the app&apos;s Translator, and your first sentence can be translated
        without one: what is said above about that first sentence, your account
        and your translations applies there too. It uses cookies only to keep you
        signed in, and to remember your language, a friend&apos;s code or the
        offer you were looking at. Your saved words and practice progress stay in
        your browser&apos;s storage. If you speak a sentence, your browser turns
        it into text: some browsers, such as Chrome, send the audio to their
        maker to do so.
      </p>
      <p>
        Yumo on the web also counts visits, with the same{' '}
        <a href="https://vercel.com/docs/analytics/privacy-policy">
          Vercel Web Analytics
        </a>{' '}
        as this website and without cookies. We count that the Translator, a
        first translation or the sign-in page was opened, and which site the
        visit came from. Your sentences, the addresses of your translations and
        your account are never part of it.
      </p>
      <p>
        A sentence you type on this website is sent to us when that page opens,
        if it is your first one. Otherwise it waits in your browser until you are
        signed in.
      </p>

      <h2>This website</h2>
      <p>
        Everything above describes the app. This website is a separate thing, and
        it does measure traffic: we use{' '}
        <a href="https://vercel.com/docs/analytics/privacy-policy">
          Vercel Web Analytics
        </a>
        , which counts page views and referrers without cookies, without a device
        or browser fingerprint, and without any identifier that could follow you
        to another site. We can see that a page was visited. We cannot see who
        visited it, and we cannot recognise you on a second visit. Installing the
        app carries none of this with it.
      </p>

      <h2>Children</h2>
      <p>
        Outside the Translator and the services described above, Yumo collects no personal data from anyone. The
        Translator is not meant for children under 13, and we don&apos;t
        knowingly hold an account for one. If you think a child has an account,
        write to us and we will delete it.
      </p>

      <h2>Changes</h2>
      <p>
        If this policy ever changes, the updated version will be posted at this
        address with a new effective date.
      </p>

      <h2>Contact</h2>
      <p>
        Questions? Email <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>.
      </p>
    </LegalLayout>
  );
}
