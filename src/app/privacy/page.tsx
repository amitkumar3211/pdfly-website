import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy - PDFly",
  description: "Privacy Policy for PDFly: PDF Editor & Scanner Android app.",
};

export default function PrivacyPolicy() {
  return (
    <div className="max-w-3xl mx-auto px-6 py-12">
      <h1 className="text-3xl font-bold mb-2">Privacy Policy</h1>
      <p className="text-sm text-gray-500 mb-8">Last updated: July 8, 2026</p>

      <div className="prose prose-gray max-w-none space-y-6 text-gray-700 leading-relaxed">
        <p>
          This Privacy Policy describes how <strong>PDFly: PDF Editor &amp; Scanner</strong> (&ldquo;we&rdquo;, &ldquo;our&rdquo;, or &ldquo;the App&rdquo;) handles your information. We are committed to protecting your privacy.
        </p>

        <h2 className="text-xl font-semibold text-gray-900 mt-8">1. Information We Collect</h2>

        <h3 className="text-lg font-medium text-gray-900">1.1 No Personal Data Collection</h3>
        <p>
          PDFly processes all PDF files <strong>entirely on your device</strong>. We do not upload, transmit, or store your documents on any server. Your files remain on your phone at all times.
        </p>

        <h3 className="text-lg font-medium text-gray-900">1.2 Analytics Data</h3>
        <p>
          We use <strong>Google Firebase Analytics</strong> to collect anonymous usage data such as:
        </p>
        <ul className="list-disc pl-6 space-y-1">
          <li>App open events and screen views</li>
          <li>Feature usage frequency (e.g., which tools are most popular)</li>
          <li>Device type, OS version, and app version</li>
          <li>Crash reports via Firebase Crashlytics</li>
        </ul>
        <p>
          This data is anonymous, aggregated, and cannot be used to identify you personally. It helps us improve app stability and user experience.
        </p>

        <h3 className="text-lg font-medium text-gray-900">1.3 Advertising</h3>
        <p>
          The free version of PDFly displays ads served by <strong>Google AdMob</strong>. AdMob may collect device advertising identifiers and usage data to serve relevant ads. You can opt out of personalized ads in your device&apos;s Google Settings.
        </p>
        <p>
          For more information, see{" "}
          <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer" className="text-red-600 underline">
            Google&apos;s Privacy Policy
          </a>.
        </p>

        <h3 className="text-lg font-medium text-gray-900">1.4 In-App Purchases</h3>
        <p>
          Premium subscriptions are processed through <strong>Google Play Billing</strong>. We do not collect or store any payment information. All billing is handled securely by Google.
        </p>

        <h2 className="text-xl font-semibold text-gray-900 mt-8">2. Permissions We Request</h2>
        <p>PDFly requests the following permissions for functionality purposes only:</p>
        <ul className="list-disc pl-6 space-y-1">
          <li><strong>Camera</strong> &mdash; To scan documents using your device camera</li>
          <li><strong>Storage/Media</strong> &mdash; To read PDF files you select and save processed output files</li>
          <li><strong>Internet</strong> &mdash; To display ads and send anonymous crash reports</li>
        </ul>
        <p>We never access files beyond what you explicitly select.</p>

        <h2 className="text-xl font-semibold text-gray-900 mt-8">3. Data Security</h2>
        <p>
          Since all PDF processing occurs on-device, your documents are never exposed to network transmission. Temporary cache files created during processing are stored in the app&apos;s private directory and can be cleared at any time from Settings.
        </p>

        <h2 className="text-xl font-semibold text-gray-900 mt-8">4. Children&apos;s Privacy</h2>
        <p>
          PDFly is not directed at children under 13. We do not knowingly collect personal information from children. If you believe a child has provided us with personal data, please contact us and we will delete it.
        </p>

        <h2 className="text-xl font-semibold text-gray-900 mt-8">5. Third-Party Services</h2>
        <p>The App uses the following third-party services that may collect data:</p>
        <ul className="list-disc pl-6 space-y-1">
          <li>
            <a href="https://firebase.google.com/support/privacy" target="_blank" rel="noopener noreferrer" className="text-red-600 underline">Google Firebase (Analytics &amp; Crashlytics)</a>
          </li>
          <li>
            <a href="https://support.google.com/admob/answer/6128543" target="_blank" rel="noopener noreferrer" className="text-red-600 underline">Google AdMob</a>
          </li>
          <li>
            <a href="https://support.google.com/googleplay/android-developer/answer/10281282" target="_blank" rel="noopener noreferrer" className="text-red-600 underline">Google Play Billing</a>
          </li>
        </ul>

        <h2 className="text-xl font-semibold text-gray-900 mt-8">6. Changes to This Policy</h2>
        <p>
          We may update this Privacy Policy from time to time. Changes will be posted on this page with an updated &ldquo;Last updated&rdquo; date. We encourage you to review this page periodically.
        </p>

        <h2 className="text-xl font-semibold text-gray-900 mt-8">7. Contact Us</h2>
        <p>
          If you have any questions about this Privacy Policy, please contact us at:
        </p>
        <p>
          <a href="mailto:dinesh.singh@acumenbay.com" className="text-red-600 underline">
            dinesh.singh@acumenbay.com
          </a>
        </p>
      </div>
    </div>
  );
}
