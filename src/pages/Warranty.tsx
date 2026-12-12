import { Link } from "react-router-dom";

function ShieldIcon() {
  return (
    <svg
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
      width="28"
      height="28"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth="2"
    >
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
      width="28"
      height="28"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth="2"
    >
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}

const details = [
  ["Coverage Term", "24 months from the confirmed date of initial delivery."],
  [
    "What Is Covered",
    "Manufacturing imperfections, electrical and acoustic driver failures, sensor drift, wireless telemetry flaws, and structural solder defects.",
  ],
  [
    "Resolution Guarantee",
    "Prompt free replacement with a brand-new unit or full refund if inventory is unavailable.",
  ],
  [
    "What Is Not Covered",
    "Accidental damage from severe liquid submersion beyond product IP ratings, deliberate structural tampering, and unauthorized third-party teardown.",
  ],
  [
    "Global Warranty",
    "Honored across all 130+ supported delivery countries with prepaid return shipping labels provided.",
  ],
];

const steps = [
  [
    "STEP 01",
    "Provide Serial No.",
    "Email support@hydrastore.io with your order number and product serial code found on the chassis.",
  ],
  [
    "STEP 02",
    "Rapid Diagnostic",
    "Our Stockholm engineering support team reviews your claim within 48 business hours.",
  ],
  [
    "STEP 03",
    "Express Replacement",
    "We dispatch a brand-new replacement via express courier along with a prepaid return satchel.",
  ],
];

export default function Warranty() {
  return (
    <main className="min-h-screen bg-gray-50 dark:bg-gray-950 px-4 py-10 text-gray-800 dark:text-gray-100 sm:px-6 transition-colors">
      <div className="mx-auto max-w-4xl">
        <p className="mb-5 text-sm">
          <Link to="/cart" className="font-medium text-blue-700 dark:text-blue-400 hover:underline">
            ← Back to store
          </Link>
        </p>

        <header className="mb-8">
          <span className="mt-5 inline-block rounded-full bg-blue-100 dark:bg-blue-950/70 border border-blue-200 dark:border-blue-800/60 px-3 py-1 text-sm font-semibold text-blue-700 dark:text-blue-300">
            Hydra Guarantee
          </span>
          <h1 className="mb-4 mt-4 text-3xl font-bold text-gray-900 dark:text-white md:text-4xl">
            2-Year Comprehensive Manufacturer Warranty
          </h1>
          <p className="leading-relaxed text-gray-600 dark:text-gray-400">
            We engineer our products to stand the test of time. Every authentic Hydra hardware purchase is protected by our complimentary 2-year full-replacement worldwide warranty policy.
          </p>
        </header>

        <section className="mb-6 rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-6 shadow-sm">
          <div className="mb-6 flex items-center gap-3">
            <div className="rounded-lg bg-blue-100 dark:bg-blue-950/70 p-3 text-blue-600 dark:text-blue-400">
              <ShieldIcon />
            </div>
            <div>
              <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                Warranty Scope & Eligibility
              </h2>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Everything you need to know about your coverage.
              </p>
            </div>
          </div>

          <div className="space-y-5">
            {details.map(([title, description], index) => (
              <div
                key={title}
                className={
                  index < details.length - 1
                    ? "border-b border-gray-100 dark:border-gray-800 pb-4"
                    : ""
                }
              >
                <h3 className="mb-1 font-semibold text-gray-800 dark:text-gray-100">{title}</h3>
                <p className="text-sm leading-relaxed text-gray-600 dark:text-gray-400">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-6 rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-6 shadow-sm">
          <div className="mb-6 flex items-center gap-3">
            <div className="rounded-lg bg-blue-100 dark:bg-blue-950/70 p-3 text-blue-600 dark:text-blue-400">
              <CheckIcon />
            </div>
            <div>
              <h2 className="text-xl font-bold text-gray-900 dark:text-white">How to Make a Claim</h2>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Follow these three simple steps.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {steps.map(([step, title, description]) => (
              <article
                key={step}
                className="rounded-lg border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-800/60 p-5"
              >
                <span className="text-sm font-bold text-blue-600 dark:text-blue-400">{step}</span>
                <h3 className="mb-2 mt-2 font-bold text-gray-900 dark:text-white">{title}</h3>
                <p className="text-sm leading-relaxed text-gray-600 dark:text-gray-400">
                  {description}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section className="rounded-xl border border-blue-100 dark:border-blue-900/60 bg-blue-50 dark:bg-blue-950/40 p-6 text-center">
          <h2 className="mb-2 text-xl font-bold text-gray-900 dark:text-white">
            Need Warranty Assistance?
          </h2>
          <p className="mb-5 text-sm text-gray-600 dark:text-gray-400">
            Contact our support team for help with your warranty claim.
          </p>
          <a
            href="mailto:support@hydrastore.io"
            className="inline-block rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700"
          >
            Contact Support
          </a>
          <p className="mt-4 text-sm text-gray-500 dark:text-gray-400">support@hydrastore.io</p>
        </section>
      </div>
    </main>
  );
}