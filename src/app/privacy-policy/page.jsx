
import Link from 'next/link';

export const metadata = {
  title: 'Privacy Policy',
  description: 'Privacy Policy for Summit Seeding. Learn how we collect, use, and protect your data.',
};

export default function PrivacyPolicy() {
  return (
    <div className="bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-3xl px-6 lg:px-8">
        <h1 className="text-3xl font-serif font-bold tracking-tight text-gray-900 sm:text-4xl mb-10">Privacy Policy</h1>
        <p className="text-base font-semibold leading-7 text-emerald-600 mb-6">Last updated: January 14, 2026</p>

        <div className="space-y-8 text-base leading-7 text-gray-700">
          <section>
            <h2 className="text-2xl font-serif font-bold tracking-tight text-gray-900 mb-4">Who we are</h2>
            <p>
              Summit Seeding (“we,” “us,” or “our”) is a hydroseeding business based in South Jordan, Utah, serving the Intermountain West region of the United States. This Privacy Policy explains how we collect, use, and protect information when you use our website.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-serif font-bold tracking-tight text-gray-900 mb-4">Information we collect</h2>
            <p className="mb-4">
              We collect personal information that you choose to give us, such as when you:
            </p>
            <ul className="list-disc pl-6 mb-4 space-y-2">
              <li>Fill out a contact or quote request form on our website.</li>
              <li>Contact us by phone, email, or other means.</li>
            </ul>
            <p className="mb-4">
              This may include your name, email address, phone number, address or job location, and details about your project.
            </p>
            <p>
              Like most websites, our servers and tools may also automatically collect basic technical information, such as IP address, browser type, pages viewed, and the date and time of your visit.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-serif font-bold tracking-tight text-gray-900 mb-4">How we use your information</h2>
            <p className="mb-4">
              We use your information to:
            </p>
            <ul className="list-disc pl-6 space-y-2 mb-4">
              <li>Respond to your inquiries and provide quotes.</li>
              <li>Communicate with you about your project and schedule services.</li>
              <li>Operate, maintain, and improve our website and services.</li>
            </ul>
            <p>
              We do not sell or rent your personal information to third parties.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-serif font-bold tracking-tight text-gray-900 mb-4">Cookies and analytics</h2>
            <p className="mb-4">
              Our website uses cookies and similar technologies to help it function properly and to understand how people use it.
            </p>
            <p className="mb-4">
              <span className="font-semibold">Necessary cookies</span> help with basic functions such as managing form submissions and keeping the site secure.
            </p>
            <p className="mb-4">
              <span className="font-semibold">Analytics:</span> We use Google Analytics to collect information about how visitors use our site, such as pages visited, time spent on pages, and general location based on IP address. We use this information in aggregate form to understand overall trends and improve our website. We do not attempt to use Google Analytics to identify individual visitors.
            </p>
            <p>
              You can control cookies through your browser settings. You can also use tools such as Google’s Analytics Opt‑out Browser Add‑on if you prefer not to be tracked by Google Analytics.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-serif font-bold tracking-tight text-gray-900 mb-4">Third‑party services and sharing</h2>
            <p className="mb-4">
              We may share your information with trusted third‑party service providers who help us operate our business and website, such as:
            </p>
            <ul className="list-disc pl-6 space-y-2 mb-4">
              <li>Website hosting and maintenance providers.</li>
              <li>Email and communication tools.</li>
              <li>Analytics providers like Google Analytics.</li>
            </ul>
            <p>
              These service providers are allowed to use your information only to perform services for us and must protect it appropriately. We do not sell personal information to third parties.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-serif font-bold tracking-tight text-gray-900 mb-4">Data retention</h2>
            <p className="mb-4">
              We keep personal information for as long as needed to respond to your request, work on your project, and for a reasonable period afterward for business and record‑keeping purposes. We may keep information longer if required by law or to protect our rights.
            </p>
            <p>
              Google Analytics data is retained according to Google’s settings and policies, which you can review in Google’s own documentation.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-serif font-bold tracking-tight text-gray-900 mb-4">Data security</h2>
            <p>
              We use reasonable physical, technical, and administrative measures to protect your personal information from unauthorized access, use, or disclosure. However, no method of transmission over the internet or electronic storage is 100% secure, and we cannot guarantee absolute security.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-serif font-bold tracking-tight text-gray-900 mb-4">Children’s privacy</h2>
            <p>
              Our website and services are not directed to children under the age of 13, and we do not knowingly collect personal information from children. If you believe a child under 13 has provided us with personal information, please contact us so we can delete it.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-serif font-bold tracking-tight text-gray-900 mb-4">Your choices and rights</h2>
            <p className="mb-4">
              You can contact us at any time to:
            </p>
            <ul className="list-disc pl-6 space-y-2 mb-4">
              <li>Ask what personal information we have about you.</li>
              <li>Request that we update, correct, or delete your information where appropriate.</li>
              <li>Ask questions about how we handle personal information.</li>
            </ul>
            <p>
              We will respond to reasonable requests within a practical timeframe and in accordance with applicable law.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-serif font-bold tracking-tight text-gray-900 mb-4">Changes to this Privacy Policy</h2>
            <p>
              We may update this Privacy Policy from time to time. When we do, we will post the updated policy on this page and change the “Last updated” date at the top. Your continued use of the website after any changes means you accept the updated policy.
            </p>
          </section>


          <section>
            <h2 className="text-2xl font-serif font-bold tracking-tight text-gray-900 mb-4">Contact us</h2>
            <p className="mb-4">
              If you have any questions about this Privacy Policy or how we handle your information, please contact us:
            </p>
            <div className="mt-4">
              <p className="font-semibold">Summit Seeding</p>
              <p>South Jordan, UT 84009</p>
            </div>
            <div className="mt-10">
              <Link
                href="/privacy-contact"
                className="rounded-md bg-emerald-600 px-3.5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-emerald-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600"
              >
                Contact Us
              </Link>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
