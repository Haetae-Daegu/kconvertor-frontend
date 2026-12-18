import Link from 'next/link';
import SEO from '@/components/SEO';

const CONTACT_EMAIL = 'nicolas.yapobi@epitech.eu';
const LAST_UPDATED = 'December 18, 2026';

const Section = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <section className="mb-10">
    <h2 className="text-2xl font-bold mb-4">{title}</h2>
    <div className="space-y-3 text-gray-700 leading-relaxed">{children}</div>
  </section>
);

const PrivacyPolicy = () => {
  return (
    <div className="min-h-screen bg-white">
      <SEO
        title="Privacy Policy - Haetae"
        description="How Haetae collects, uses and protects your personal data."
        ogUrl="https://haetaedaegu.vercel.app/privacy"
      />

      <header className="bg-yellow-400 text-white py-12">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold mb-2">Privacy Policy</h1>
          <p className="text-lg">Last updated: {LAST_UPDATED}</p>
        </div>
      </header>

      <main className="container mx-auto px-4 py-12 max-w-3xl">
        <p className="text-gray-700 leading-relaxed mb-10">
          Haetae is a platform that helps students find accommodation
          near Keimyung University. This policy explains what personal data we collect when you use{' '}
          <Link href="/" className="underline">haetaedaegu.vercel.app</Link>, why we collect it, and
          the choices you have.
        </p>

        <Section title="1. Data we collect">
          <p><strong>Account data.</strong> When you create an account with an email and password, we
            store your email address, your username and your password. Passwords are stored as a
            one-way hash, never in readable form.</p>
          <p><strong>Google Sign-In.</strong> If you sign in with Google, Google shares with us your
            name, email address, whether that email is verified, your profile picture and a unique
            Google account identifier. We use your name to create your username, the identifier to
            recognize you the next time you sign in, and the verified email to link Google to an
            existing Haetae account with the same email. We do not receive your Google password and
            we do not access any other data in your Google account.</p>
          <p><strong>Profile and contact details.</strong> Optionally, you can add a Discord username,
            phone number, Instagram username or KakaoTalk ID to your profile.</p>
          <p><strong>Listings.</strong> If you publish an accommodation, we store its description,
            price, address, map coordinates and the photos you upload.</p>
          <p><strong>Usage data.</strong> We use Vercel Analytics to count page views. It does not use
            cookies and does not identify you personally.</p>
        </Section>

        <Section title="2. How we use your data">
          <ul className="list-disc pl-6 space-y-2">
            <li>To create your account and keep you signed in.</li>
            <li>To publish your listings and let students contact you about them.</li>
            <li>To run, secure and fix the service (for example, to be notified of errors and new
              sign-ups).</li>
          </ul>
          <p>We do not sell your data, we do not use it for advertising, and we do not share it with
            anyone.</p>
        </Section>

        <Section title="3. What other users can see">
          <p>Your username, profile picture and the contact details you choose to add to your profile
            (Discord, phone, Instagram, KakaoTalk) are shown to visitors on your listings, so that
            students can reach you. Your email address and password are never shown publicly.</p>
        </Section>

        <Section title="4. Storage on your device">
          <p>We do not use cookies. To keep you signed in, your browser stores your session tokens
            and user ID in its local storage. They are deleted when you log out.</p>
        </Section>

        <Section title="5. How long we keep your data">
          <p>We keep your account data and listings for as long as your account exists. When your
            account is deleted, we delete your personal data and listings from our database. Copies
            in our database backups are overwritten within a few weeks.</p>
        </Section>

        <Section title="6. Your rights">
          <p>You can view and edit your profile at any time from your profile page. You can also ask
            us to give you a copy of your data, to correct it, or to delete your account and all its
            data by emailing{' '}
            <a href={`mailto:${CONTACT_EMAIL}`} className="underline">{CONTACT_EMAIL}</a>.
            We answer within 30 days.</p>
          <p>If you signed in with Google, you can also remove Haetae&apos;s access at any time from{' '}
            <a
              href="https://myaccount.google.com/connections"
              target="_blank"
              rel="noopener noreferrer"
              className="underline"
            >
              your Google account settings
            </a>.</p>
        </Section>

        <Section title="7. Security">
          <p>Connections to Haetae are encrypted with HTTPS and passwords are hashed. No system is
            perfectly secure, but we take reasonable measures to protect your data.</p>
        </Section>

        <Section title="8. Changes to this policy">
          <p>If we change this policy, we will update the date at the top of this page.</p>
        </Section>

        <Section title="9. Contact">
          <p>For any question about this policy or your data, email{' '}
            <a href={`mailto:${CONTACT_EMAIL}`} className="underline">{CONTACT_EMAIL}</a>.</p>
        </Section>
      </main>
    </div>
  );
};

export default PrivacyPolicy;
