import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service - PDFly",
  description: "Terms of Service for PDFly: PDF Editor & Scanner Android app.",
};

export default function TermsOfService() {
  return (
    <div className="max-w-3xl mx-auto px-6 py-12">
      <h1 className="text-3xl font-bold mb-2">Terms of Service</h1>
      <p className="text-sm text-gray-500 mb-8">Last updated: July 8, 2026</p>

      <div className="prose prose-gray max-w-none space-y-6 text-gray-700 leading-relaxed">
        <p>
          By downloading, installing, or using <strong>PDFly: PDF Editor &amp; Scanner</strong> (&ldquo;the App&rdquo;), you agree to be bound by these Terms of Service. If you do not agree, please do not use the App.
        </p>

        <h2 className="text-xl font-semibold text-gray-900 mt-8">1. License</h2>
        <p>
          We grant you a limited, non-exclusive, non-transferable, revocable license to use the App for personal, non-commercial purposes on any Android device that you own or control, subject to these Terms.
        </p>

        <h2 className="text-xl font-semibold text-gray-900 mt-8">2. Acceptable Use</h2>
        <p>You agree not to:</p>
        <ul className="list-disc pl-6 space-y-1">
          <li>Reverse engineer, decompile, or disassemble the App</li>
          <li>Use the App for any unlawful purpose</li>
          <li>Attempt to bypass any security features or access restrictions</li>
          <li>Redistribute, sublicense, or sell the App or any part of it</li>
          <li>Use the App to process documents you do not have the right to modify</li>
        </ul>

        <h2 className="text-xl font-semibold text-gray-900 mt-8">3. Premium Subscription</h2>
        <p>
          PDFly offers optional premium subscriptions through Google Play. Subscriptions are billed through your Google Play account. You can manage or cancel your subscription at any time through Google Play Settings. Refunds are handled according to Google Play&apos;s refund policy.
        </p>

        <h2 className="text-xl font-semibold text-gray-900 mt-8">4. Intellectual Property</h2>
        <p>
          All rights, title, and interest in and to the App, including all intellectual property rights, are owned by us. These Terms do not grant you any rights to our trademarks, logos, or brand features.
        </p>

        <h2 className="text-xl font-semibold text-gray-900 mt-8">5. Your Content</h2>
        <p>
          You retain all rights to the documents and files you process using the App. Since all processing occurs on-device, we never access, view, or store your content. You are solely responsible for the content you process.
        </p>

        <h2 className="text-xl font-semibold text-gray-900 mt-8">6. Disclaimer of Warranties</h2>
        <p>
          The App is provided &ldquo;as is&rdquo; without warranties of any kind, either express or implied. We do not guarantee that the App will be error-free, uninterrupted, or that processing results will be accurate in all cases. Always keep backup copies of important documents.
        </p>

        <h2 className="text-xl font-semibold text-gray-900 mt-8">7. Limitation of Liability</h2>
        <p>
          To the fullest extent permitted by law, we shall not be liable for any indirect, incidental, special, consequential, or punitive damages, including loss of data, arising from your use of the App.
        </p>

        <h2 className="text-xl font-semibold text-gray-900 mt-8">8. Changes to Terms</h2>
        <p>
          We reserve the right to modify these Terms at any time. Updated Terms will be posted on this page. Your continued use of the App after changes constitutes acceptance of the updated Terms.
        </p>

        <h2 className="text-xl font-semibold text-gray-900 mt-8">9. Contact</h2>
        <p>
          For questions about these Terms, contact us at:{" "}
          <a href="mailto:dinesh.singh@acumenbay.com" className="text-red-600 underline">
            dinesh.singh@acumenbay.com
          </a>
        </p>
      </div>
    </div>
  );
}
