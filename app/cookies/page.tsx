import { Footer } from '@/components/Footer';
import { Navigation } from '@/components/Navigation';

export default function CookiesPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />

      <div className="max-w-4xl mx-auto px-4 py-20">
        <h1 className="text-4xl font-bold text-slate-900 mb-4">Cookie Policy</h1>
        <p className="text-slate-600 mb-8">Last updated: November 13, 2024</p>

        <div className="prose prose-slate max-w-none">
          <section className="mb-8">
            <h2 className="text-2xl font-bold text-slate-900 mb-4">1. What Are Cookies</h2>
            <p className="text-slate-600 mb-4">
              Cookies are small text files that are placed on your device when you visit our website. They help us provide you with a better experience by remembering your preferences and understanding how you use our site.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-slate-900 mb-4">2. Types of Cookies We Use</h2>

            <h3 className="text-xl font-bold text-slate-900 mb-3 mt-6">Essential Cookies</h3>
            <p className="text-slate-600 mb-4">
              These cookies are necessary for the website to function properly. They enable core functionality such as security, network management, and accessibility.
            </p>

            <h3 className="text-xl font-bold text-slate-900 mb-3 mt-6">Performance Cookies</h3>
            <p className="text-slate-600 mb-4">
              These cookies collect information about how visitors use our website, such as which pages are visited most often. This data helps us improve how our website works.
            </p>

            <h3 className="text-xl font-bold text-slate-900 mb-3 mt-6">Functionality Cookies</h3>
            <p className="text-slate-600 mb-4">
              These cookies allow our website to remember choices you make and provide enhanced features. They may be used to remember your language preference or region.
            </p>

            <h3 className="text-xl font-bold text-slate-900 mb-3 mt-6">Marketing Cookies</h3>
            <p className="text-slate-600 mb-4">
              These cookies track your online activity to help advertisers deliver more relevant advertising or to limit how many times you see an ad.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-slate-900 mb-4">3. How We Use Cookies</h2>
            <ul className="list-disc pl-6 text-slate-600 space-y-2">
              <li>To keep you signed in to your account</li>
              <li>To understand and save your preferences for future visits</li>
              <li>To compile aggregate data about site traffic and interactions</li>
              <li>To provide personalized content and advertising</li>
              <li>To improve our website based on user behavior</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-slate-900 mb-4">4. Third-Party Cookies</h2>
            <p className="text-slate-600 mb-4">
              We may also use third-party cookies from trusted partners for analytics and advertising purposes. These third parties have their own privacy policies.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-slate-900 mb-4">5. Managing Cookies</h2>
            <p className="text-slate-600 mb-4">
              You can control and manage cookies in various ways:
            </p>
            <ul className="list-disc pl-6 text-slate-600 space-y-2">
              <li>Most browsers allow you to refuse or accept cookies</li>
              <li>You can delete cookies that have already been set</li>
              <li>You can set your browser to notify you when you receive a cookie</li>
            </ul>
            <p className="text-slate-600 mt-4">
              Please note that disabling cookies may affect the functionality of our website.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-slate-900 mb-4">6. Updates to This Policy</h2>
            <p className="text-slate-600 mb-4">
              We may update this Cookie Policy from time to time. We will notify you of any changes by posting the new policy on this page with an updated revision date.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-slate-900 mb-4">7. Contact Us</h2>
            <p className="text-slate-600">
              If you have any questions about our use of cookies, please contact us at privacy@poolmatch.com
            </p>
          </section>
        </div>
      </div>

      <Footer />
    </div>
  );
}
