import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us - PDFly",
  description: "Get in touch with the PDFly team.",
};

export default function Contact() {
  return (
    <div className="max-w-3xl mx-auto px-6 py-12">
      <h1 className="text-3xl font-bold mb-2">Contact Us</h1>
      <p className="text-gray-500 mb-8">
        Have questions, feedback, or need support? We&apos;d love to hear from you.
      </p>

      <div className="grid gap-6 md:grid-cols-2">
        {/* Email */}
        <div className="p-6 rounded-2xl border border-gray-100 hover:border-red-200 hover:shadow-lg hover:shadow-red-50 transition-all">
          <div className="w-10 h-10 rounded-xl bg-red-100 flex items-center justify-center mb-3">
            <svg className="w-5 h-5 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
          </div>
          <h3 className="font-semibold text-gray-900 mb-1">Email</h3>
          <p className="text-sm text-gray-500 mb-3">For general inquiries and support</p>
          <a
            href="mailto:dinesh.singh@acumenbay.com"
            className="text-red-600 font-medium text-sm hover:underline"
          >
            dinesh.singh@acumenbay.com
          </a>
        </div>

        {/* Play Store */}
        <div className="p-6 rounded-2xl border border-gray-100 hover:border-red-200 hover:shadow-lg hover:shadow-red-50 transition-all">
          <div className="w-10 h-10 rounded-xl bg-green-100 flex items-center justify-center mb-3">
            <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
            </svg>
          </div>
          <h3 className="font-semibold text-gray-900 mb-1">Rate & Review</h3>
          <p className="text-sm text-gray-500 mb-3">Love PDFly? Leave us a review!</p>
          <a
            href="https://play.google.com/store/apps/details?id=com.pdftoolkit"
            target="_blank"
            rel="noopener noreferrer"
            className="text-red-600 font-medium text-sm hover:underline"
          >
            Open on Google Play
          </a>
        </div>
      </div>

      <div className="mt-10 p-6 rounded-2xl bg-gray-50 border border-gray-100">
        <h3 className="font-semibold text-gray-900 mb-2">Response Time</h3>
        <p className="text-sm text-gray-600">
          We typically respond within 24-48 hours. For urgent issues, please include
          &ldquo;URGENT&rdquo; in your email subject line.
        </p>
      </div>
    </div>
  );
}
