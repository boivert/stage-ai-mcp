"use client"
import { Instrument_Serif } from "next/font/google"

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-instrument-serif",
})

export default function PrivacyPolicy() {
  return (
    <div
      className={`min-h-screen bg-[#f8f6f0] font-[system-ui,-apple-system,BlinkMacSystemFont,'Segoe_UI',Roboto,sans-serif] ${instrumentSerif.variable}`}
    >
      {/* Header */}
      <header className="flex items-center justify-between px-6 py-4 max-w-7xl mx-auto">
        <a href="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
          <img src="/stage-ai-logo.png" alt="Stage AI" className="w-12 h-12" />
          <span className="text-xl font-semibold text-gray-900">Stage AI</span>
        </a>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-6 py-16">
        <h1 className="text-4xl font-serif font-bold text-black mb-8 text-center">Privacy Policy</h1>

        <div className="prose prose-lg max-w-none">
            <p className="text-gray-600 mb-6">
              <strong>Last updated:</strong> September 19, 2025
            </p>

            <div className="space-y-8 text-gray-700 leading-relaxed">
              <section>
                <p>
                  This Privacy Notice for <strong>Stage AI</strong> ('we', 'us', or 'our'), describes how and why we
                  might access, collect, store, use, and/or share ('process') your personal information when you use our
                  services ('Services'), including when you:
                </p>
                <ul className="list-disc pl-6 mt-4 space-y-2">
                  <li>
                    Visit our website at{" "}
                    <a href="http://www.trystage.dev" className="text-black hover:underline">
                      http://www.trystage.dev
                    </a>{" "}
                    or any website of ours that links to this Privacy Notice
                  </li>
                  <li>Engage with us in other related ways, including any sales, marketing, or events</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-serif font-bold text-black mb-4">What Information Do We Collect?</h2>
                <p>
                  We collect personal information that you voluntarily provide to us when you express an interest in
                  obtaining information about us or our products and Services, when you participate in activities on the
                  Services, or otherwise when you contact us.
                </p>
                <p className="mt-4">
                  <strong>Personal Information Provided by You.</strong> The personal information we collect may
                  include:
                </p>
                <ul className="list-disc pl-6 mt-2 space-y-1">
                  <li>Names</li>
                  <li>Email addresses</li>
                  <li>Contact preferences</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-serif font-bold text-black mb-4">
                  How Do We Process Your Information?
                </h2>
                <p>
                  We process your information to provide, improve, and administer our Services, communicate with you,
                  for security and fraud prevention, and to comply with law. We may also process your information for
                  other purposes with your consent.
                </p>
                <p className="mt-4">
                  <strong>We process your personal information for a variety of reasons, including:</strong>
                </p>
                <ul className="list-disc pl-6 mt-2 space-y-1">
                  <li>To deliver and facilitate delivery of services to the user</li>
                  <li>To respond to user inquiries/offer support to users</li>
                  <li>To send administrative information to you</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-serif font-bold text-black mb-4">
                  Do We Offer Artificial Intelligence-Based Products?
                </h2>
                <p>
                  As part of our Services, we offer products, features, or tools powered by artificial intelligence,
                  machine learning, or similar technologies ('AI Products'). These tools are designed to enhance your
                  experience and provide you with innovative solutions.
                </p>
                <p className="mt-4">Our AI Products are designed for the following functions:</p>
                <ul className="list-disc pl-6 mt-2 space-y-1">
                  <li>AI search</li>
                  <li>Natural language processing</li>
                  <li>Text analysis</li>
                  <li>AI insights</li>
                  <li>AI document generation</li>
                  <li>AI automation</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-serif font-bold text-black mb-4">
                  How Long Do We Keep Your Information?
                </h2>
                <p>
                  We keep your information for as long as necessary to fulfill the purposes outlined in this Privacy
                  Notice unless otherwise required by law. When we have no ongoing legitimate business need to process
                  your personal information, we will either delete or anonymize such information.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-serif font-bold text-black mb-4">
                  How Do We Keep Your Information Safe?
                </h2>
                <p>
                  We aim to protect your personal information through a system of organizational and technical security
                  measures. However, despite our safeguards and efforts to secure your information, no electronic
                  transmission over the Internet or information storage technology can be guaranteed to be 100% secure.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-serif font-bold text-black mb-4">What Are Your Privacy Rights?</h2>
                <p>
                  Depending on your state of residence in the US or in some regions, such as the European Economic Area
                  (EEA), United Kingdom (UK), Switzerland, and Canada, you have rights that allow you greater access to
                  and control over your personal information.
                </p>
                <p className="mt-4">
                  In some regions, you have certain rights under applicable data protection laws. These may include the
                  right to request access and obtain a copy of your personal information, to request rectification or
                  erasure, to restrict the processing of your personal information, and to data portability.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-serif font-bold text-black mb-4">
                  How Can You Contact Us About This Notice?
                </h2>
                <p>
                  If you have questions or comments about this notice, you may email us at{" "}
                  <a href="mailto:boivertimothy@gmail.com" className="text-black hover:underline">
                    boivertimothy@gmail.com
                  </a>{" "}
                  or contact us by post at:
                </p>
                <div className="mt-4 pl-4 border-l-4 border-[#3d0079]/20">
                  <p>Stage AI</p>
                  <p>Flat 3</p>
                  <p>8 Highbury Place</p>
                  <p>London, London N5 1QZ</p>
                  <p>United Kingdom</p>
                </div>
              </section>
            </div>
          </div>
      </main>

      {/* Footer */}
      <footer className="bg-[#f8f6f0] border-t border-gray-200 py-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-start justify-between">
            {/* Left side - Logo and copyright */}
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-2">
                <img src="/stage-ai-logo.png" alt="Stage AI" className="w-8 h-8" />
                <span className="text-lg font-semibold text-gray-900">Stage AI</span>
              </div>
              <p className="text-sm text-gray-600">© Stage AI Inc 2025</p>
            </div>

            {/* Right side - Legal links */}
            <div className="flex flex-col gap-3">
              <a href="/privacy" className="text-sm text-gray-600 hover:text-gray-900 transition-colors">
                Privacy Policy
              </a>
              <a href="/terms" className="text-sm text-gray-600 hover:text-gray-900 transition-colors">
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}