import Link from "next/link";

const features = [
  { title: "Merge PDF", desc: "Combine multiple PDFs into one document", icon: "M" },
  { title: "Split PDF", desc: "Split a PDF into separate files", icon: "S" },
  { title: "Compress", desc: "Reduce file size while keeping quality", icon: "C" },
  { title: "Convert", desc: "PDF to Word, Excel, JPG and more", icon: "V" },
  { title: "Sign PDF", desc: "Add your digital signature", icon: "N" },
  { title: "Lock PDF", desc: "Protect with password encryption", icon: "L" },
  { title: "OCR Scanner", desc: "Extract text from images", icon: "O" },
  { title: "Scan to PDF", desc: "Use your camera to scan documents", icon: "D" },
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-red-50 via-orange-50 to-white" />
        <div className="relative max-w-5xl mx-auto px-6 py-20 md:py-28 text-center">
          <div className="inline-flex items-center gap-2 bg-red-100 text-red-700 text-xs font-semibold px-4 py-1.5 rounded-full mb-6">
            <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
            Available on Google Play
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight">
            Your Complete{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-orange-500">
              PDF Toolkit
            </span>
          </h1>
          <p className="mt-5 text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Merge, split, compress, convert, sign, and scan PDFs — all on your
            device. No uploads, no cloud, 100% private.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://play.google.com/store/apps/details?id=com.pdftoolkit"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-red-600 to-orange-500 text-white font-semibold px-8 py-3.5 rounded-xl hover:opacity-90 transition-opacity shadow-lg shadow-red-200"
            >
              Get on Google Play
            </a>
            <Link
              href="/privacy"
              className="inline-flex items-center justify-center gap-2 border border-gray-300 text-gray-700 font-medium px-8 py-3.5 rounded-xl hover:bg-gray-50 transition-colors"
            >
              Privacy Policy
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-5xl mx-auto px-6 py-16">
        <h2 className="text-2xl font-bold text-center mb-3">30+ PDF Tools</h2>
        <p className="text-center text-gray-500 mb-10">Everything you need, right on your phone</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {features.map((f) => (
            <div
              key={f.title}
              className="group p-5 rounded-2xl border border-gray-100 hover:border-red-200 hover:shadow-lg hover:shadow-red-50 transition-all"
            >
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-red-500 to-orange-500 flex items-center justify-center mb-3">
                <span className="text-white font-bold text-sm">{f.icon}</span>
              </div>
              <h3 className="font-semibold text-gray-900">{f.title}</h3>
              <p className="text-sm text-gray-500 mt-1">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Privacy highlight */}
      <section className="bg-gray-50 border-y border-gray-100">
        <div className="max-w-5xl mx-auto px-6 py-16 text-center">
          <h2 className="text-2xl font-bold mb-3">100% On-Device Processing</h2>
          <p className="text-gray-600 max-w-lg mx-auto">
            Your files never leave your device. All PDF processing happens locally — no cloud uploads,
            no servers, no data collection. Your documents stay private.
          </p>
        </div>
      </section>
    </>
  );
}
