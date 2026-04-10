import { Footer } from '@/components/Footer';
import { Navigation } from '@/components/Navigation';

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />

      <div className="max-w-4xl mx-auto px-4 py-20">
        <h1 className="text-4xl font-bold text-slate-900 mb-4">Terms of Service</h1>
        <p className="text-slate-600 mb-8">Last updated: November 13, 2024</p>

        <div className="prose prose-slate max-w-none">
          <section className="mb-8">
            <h2 className="text-2xl font-bold text-slate-900 mb-4">1. Acceptance of Terms</h2>
            <p className="text-slate-600 mb-4">
              By accessing and using PoolMatch, you accept and agree to be bound by the terms and provision of this agreement. If you do not agree to these terms, please do not use our services.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-slate-900 mb-4">2. Use of Services</h2>
            <p className="text-slate-600 mb-4">
              PoolMatch provides a platform to connect pool owners with service providers. We are not responsible for the actual services provided by third-party contractors.
            </p>
            <ul className="list-disc pl-6 text-slate-600 space-y-2">
              <li>You must be at least 18 years old to use our services</li>
              <li>You are responsible for maintaining the confidentiality of your account</li>
              <li>You agree to provide accurate and complete information</li>
              <li>You will not use the service for any illegal or unauthorized purpose</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-slate-900 mb-4">3. Service Provider Verification</h2>
            <p className="text-slate-600 mb-4">
              While we verify licenses and insurance for all providers on our platform, PoolMatch does not guarantee the quality of work or services provided. Users should exercise their own judgment when selecting providers.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-slate-900 mb-4">4. Payments and Fees</h2>
            <p className="text-slate-600 mb-4">
              PoolMatch is free for customers. Payments for services are made directly to service providers according to their terms and pricing.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-slate-900 mb-4">5. AI Estimates</h2>
            <p className="text-slate-600 mb-4">
              Our AI-powered estimates are provided as guidance only. Actual costs may vary based on provider assessment and specific circumstances. Final pricing is confirmed by the service provider.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-slate-900 mb-4">6. Limitation of Liability</h2>
            <p className="text-slate-600 mb-4">
              PoolMatch is not liable for any damages arising from the use of our services or services provided by third-party contractors. Our total liability shall not exceed the amount you paid for our services.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-slate-900 mb-4">7. Modifications to Terms</h2>
            <p className="text-slate-600 mb-4">
              We reserve the right to modify these terms at any time. We will notify users of any material changes via email or platform notification.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-slate-900 mb-4">8. Contact Information</h2>
            <p className="text-slate-600">
              For questions about these Terms of Service, please contact us at legal@poolmatch.com
            </p>
          </section>
        </div>
      </div>

      <Footer />
    </div>
  );
}
