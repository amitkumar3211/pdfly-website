import Link from "next/link";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-gray-100 bg-gray-50">
      <div className="max-w-5xl mx-auto px-6 py-10">
        <div className="flex flex-col md:flex-row justify-between gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-red-500 to-orange-500 flex items-center justify-center">
                <span className="text-white font-bold text-xs">P</span>
              </div>
              <span className="font-bold text-lg">
                <span className="text-red-600">PDF</span>
                <span className="text-gray-900">ly</span>
              </span>
            </div>
            <p className="text-sm text-gray-500 max-w-xs">
              All-in-one PDF editor & scanner for Android. Process PDFs entirely on your device.
            </p>
          </div>

          {/* Links */}
          <div className="flex gap-16">
            <div>
              <h4 className="font-semibold text-sm text-gray-900 mb-3">Legal</h4>
              <ul className="space-y-2 text-sm text-gray-500">
                <li><Link href="/privacy" className="hover:text-red-600 transition-colors">Privacy Policy</Link></li>
                <li><Link href="/terms" className="hover:text-red-600 transition-colors">Terms of Service</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-sm text-gray-900 mb-3">Support</h4>
              <ul className="space-y-2 text-sm text-gray-500">
                <li><Link href="/contact" className="hover:text-red-600 transition-colors">Contact Us</Link></li>
                <li><a href="mailto:dinesh.singh@acumenbay.com" className="hover:text-red-600 transition-colors">Email</a></li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-gray-200 text-center text-xs text-gray-400">
          &copy; {year} PDFly. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
