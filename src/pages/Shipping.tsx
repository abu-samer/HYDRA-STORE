import { Link } from 'react-router-dom';

export default function Shipping() {
  return (
    <main className="flex-grow max-w-4xl mx-auto px-4 py-12 w-full">
      {/* Breadcrumbs */}
      <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400 mb-6">
        <Link to="/" className="hover:text-blue-600 dark:hover:text-blue-400 transition">Home</Link>
        <span>/</span>
        <span className="text-gray-900 dark:text-white font-semibold">Shipping Policy</span>
      </div>

      {/* Back Button */}
      <Link
        to="/"
        className="inline-flex items-center gap-2 text-sm font-semibold text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/30 px-3.5 py-1.5 rounded-lg hover:bg-blue-100 dark:hover:bg-blue-900/50 transition mb-8"
      >
        ← Back to Store
      </Link>

      {/* Title & Subtitle */}
      <div className="mb-8">
        <span className="inline-block px-3 py-1 mb-3 text-xs font-semibold text-blue-700 dark:text-blue-300 bg-blue-100 dark:bg-blue-900/40 rounded-full">
          Global Logistics
        </span>
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-3">
          Worldwide Express Shipping Policy
        </h1>
        <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
          Every Hydra purchase is handled with care, packed in sustainable FSC-certified protective materials, and dispatched from our primary distribution hubs in Stockholm and Frankfurt.
        </p>
      </div>

      {/* Shipping Specs Box */}
      <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl p-6 sm:p-8 shadow-sm mb-8">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-lg bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 flex items-center justify-center text-xl">
            🚚
          </div>
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">
            Shipping Methods & Transit Times
          </h2>
        </div>

        {/* Specs Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm border-collapse">
            <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
              <tr className="hover:bg-gray-50 dark:hover:bg-gray-800/50 transition">
                <td className="py-4 pr-4 font-semibold text-gray-500 dark:text-gray-400 w-1/3 align-top">
                  Standard Delivery
                </td>
                <td className="py-4 font-medium text-gray-800 dark:text-gray-200">
                  5–8 business days • Free on orders over $75 ($8 flat rate below $75)
                </td>
              </tr>
              <tr className="hover:bg-gray-50 dark:hover:bg-gray-800/50 transition">
                <td className="py-4 pr-4 font-semibold text-gray-500 dark:text-gray-400 w-1/3 align-top">
                  Express Courier (DHL/FedEx)
                </td>
                <td className="py-4 font-medium text-gray-800 dark:text-gray-200">
                  2–4 business days worldwide • Priority customs clearance with live GPS tracking ($18)
                </td>
              </tr>
              <tr className="hover:bg-gray-50 dark:hover:bg-gray-800/50 transition">
                <td className="py-4 pr-4 font-semibold text-gray-500 dark:text-gray-400 w-1/3 align-top">
                  Carbon Neutrality
                </td>
                <td className="py-4 font-medium text-gray-800 dark:text-gray-200">
                  100% of transit emissions offset via verified bio-char & forestry regeneration programs
                </td>
              </tr>
              <tr className="hover:bg-gray-50 dark:hover:bg-gray-800/50 transition">
                <td className="py-4 pr-4 font-semibold text-gray-500 dark:text-gray-400 w-1/3 align-top">
                  Fulfillment Speed
                </td>
                <td className="py-4 font-medium text-gray-800 dark:text-gray-200">
                  Orders placed before 14:00 CET are dispatched the same business day
                </td>
              </tr>
              <tr className="hover:bg-gray-50 dark:hover:bg-gray-800/50 transition">
                <td className="py-4 pr-4 font-semibold text-gray-500 dark:text-gray-400 w-1/3 align-top">
                  Customs & Duties
                </td>
                <td className="py-4 font-medium text-gray-800 dark:text-gray-200">
                  All applicable VAT, import taxes, and duties are prepaid by Hydra for over 130 countries
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Feature Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl p-6 shadow-sm">
          <h3 className="text-base font-bold text-gray-900 dark:text-white mb-2">Real-Time Tracking</h3>
          <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
            You receive an interactive tracking link via SMS and email as soon as your parcel departs our Stockholm facility.
          </p>
        </div>

        <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl p-6 shadow-sm">
          <h3 className="text-base font-bold text-gray-900 dark:text-white mb-2">Secure Signature Delivery</h3>
          <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
            High-value packages require recipient signature upon arrival to guarantee safe and verified handover.
          </p>
        </div>
      </div>
    </main>
  );
}