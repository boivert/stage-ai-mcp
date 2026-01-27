"use client"
import { Instrument_Serif } from "next/font/google"

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-instrument-serif",
})

export default function TermsAndConditions() {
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
        <h1 className="text-4xl font-serif font-bold text-black mb-8 text-center">Terms and Conditions</h1>

        <div className="prose prose-lg max-w-none">
            <p className="text-gray-600 mb-6">
              <strong>Last updated:</strong> September 19, 2025
            </p>

            <div className="space-y-8 text-gray-700 leading-relaxed">
              <section>
                <h2 className="text-2xl font-serif font-bold text-black mb-4">Agreement to Our Legal Terms</h2>
                <p>
                  We are <strong>Stage AI</strong> ('Company', 'we', 'us', or 'our'), a company registered in the United
                  Kingdom at Flat 3, 8 Highbury Place, London, London N5 1QZ.
                </p>
                <p className="mt-4">
                  We operate the website{" "}
                  <a href="https://www.trystage.dev" className="text-black hover:underline">
                    https://www.trystage.dev
                  </a>{" "}
                  (the 'Site'), as well as any other related products and services that refer or link to these legal
                  terms (the 'Legal Terms') (collectively, the 'Services').
                </p>
                <p className="mt-4">
                  You can contact us by phone at 07398186004, email at{" "}
                  <a href="mailto:boivertimothy@gmail.com" className="text-black hover:underline">
                    boivertimothy@gmail.com
                  </a>
                  , or by mail to Flat 3, 8 Highbury Place, London, London N5 1QZ, United Kingdom.
                </p>
                <p className="mt-4">
                  These Legal Terms constitute a legally binding agreement made between you, whether personally or on
                  behalf of an entity ('you'), and Stage AI, concerning your access to and use of the Services. You
                  agree that by accessing the Services, you have read, understood, and agreed to be bound by all of
                  these Legal Terms.{" "}
                  <strong>
                    IF YOU DO NOT AGREE WITH ALL OF THESE LEGAL TERMS, THEN YOU ARE EXPRESSLY PROHIBITED FROM USING THE
                    SERVICES AND YOU MUST DISCONTINUE USE IMMEDIATELY.
                  </strong>
                </p>
                <p className="mt-4">
                  The Services are intended for users who are at least 18 years old. Persons under the age of 18 are not
                  permitted to use or register for the Services.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-serif font-bold text-black mb-4">Our Services</h2>
                <p>
                  The information provided when using the Services is not intended for distribution to or use by any
                  person or entity in any jurisdiction or country where such distribution or use would be contrary to
                  law or regulation or which would subject us to any registration requirement within such jurisdiction
                  or country.
                </p>
                <p className="mt-4">
                  The Services are not tailored to comply with industry-specific regulations (Health Insurance
                  Portability and Accountability Act (HIPAA), Federal Information Security Management Act (FISMA),
                  etc.), so if your interactions would be subjected to such laws, you may not use the Services.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-serif font-bold text-black mb-4">Intellectual Property Rights</h2>
                <p>
                  We are the owner or the licensee of all intellectual property rights in our Services, including all
                  source code, databases, functionality, software, website designs, audio, video, text, photographs, and
                  graphics in the Services (collectively, the 'Content'), as well as the trademarks, service marks, and
                  logos contained therein (the 'Marks').
                </p>
                <p className="mt-4">
                  Our Content and Marks are protected by copyright and trademark laws (and various other intellectual
                  property rights and unfair competition laws) and treaties in the United States and around the world.
                </p>
                <p className="mt-4">
                  Subject to your compliance with these Legal Terms, including the 'PROHIBITED ACTIVITIES' section
                  below, we grant you a non-exclusive, non-transferable, revocable licence to:
                </p>
                <ul className="list-disc pl-6 mt-2 space-y-1">
                  <li>access the Services; and</li>
                  <li>
                    download or print a copy of any portion of the Content to which you have properly gained access,
                  </li>
                </ul>
                <p className="mt-4">solely for your personal, non-commercial use or internal business purpose.</p>
              </section>

              <section>
                <h2 className="text-2xl font-serif font-bold text-black mb-4">User Representations</h2>
                <p>By using the Services, you represent and warrant that:</p>
                <ol className="list-decimal pl-6 mt-4 space-y-2">
                  <li>you have the legal capacity and you agree to comply with these Legal Terms;</li>
                  <li>you are not a minor in the jurisdiction in which you reside;</li>
                  <li>
                    you will not access the Services through automated or non-human means, whether through a bot, script
                    or otherwise;
                  </li>
                  <li>you will not use the Services for any illegal or unauthorised purpose; and</li>
                  <li>your use of the Services will not violate any applicable law or regulation.</li>
                </ol>
              </section>

              <section>
                <h2 className="text-2xl font-serif font-bold text-black mb-4">Purchases and Payment</h2>
                <p>We accept the following forms of payment:</p>
                <ul className="list-disc pl-6 mt-4 space-y-1">
                  <li>Visa</li>
                  <li>Mastercard</li>
                  <li>American Express</li>
                  <li>Discover</li>
                </ul>
                <p className="mt-4">
                  You agree to provide current, complete, and accurate purchase and account information for all
                  purchases made via the Services. All payments shall be in British Pounds.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-serif font-bold text-black mb-4">Subscriptions</h2>
                <p>
                  Your subscription will continue and automatically renew unless cancelled. You consent to our charging
                  your payment method on a recurring basis without requiring your prior approval for each recurring
                  charge, until such time as you cancel the applicable order.
                </p>
                <p className="mt-4">
                  <strong>Cancellation:</strong> All purchases are non-refundable. You can cancel your subscription at
                  any time by contacting us using the contact information provided below.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-serif font-bold text-black mb-4">Prohibited Activities</h2>
                <p>
                  You may not access or use the Services for any purpose other than that for which we make the Services
                  available. The Services may not be used in connection with any commercial endeavours except those that
                  are specifically endorsed or approved by us.
                </p>
                <p className="mt-4">As a user of the Services, you agree not to:</p>
                <ul className="list-disc pl-6 mt-4 space-y-2">
                  <li>
                    Systematically retrieve data or other content from the Services to create or compile, directly or
                    indirectly, a collection, compilation, database, or directory without written permission from us.
                  </li>
                  <li>
                    Trick, defraud, or mislead us and other users, especially in any attempt to learn sensitive account
                    information such as user passwords.
                  </li>
                  <li>Circumvent, disable, or otherwise interfere with security-related features of the Services.</li>
                  <li>Disparage, tarnish, or otherwise harm, in our opinion, us and/or the Services.</li>
                  <li>
                    Use any information obtained from the Services in order to harass, abuse, or harm another person.
                  </li>
                  <li>Use the Services in a manner inconsistent with any applicable laws or regulations.</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-serif font-bold text-black mb-4">Services Management</h2>
                <p>
                  We reserve the right, but not the obligation, to: (1) monitor the Services for violations of these
                  Legal Terms; (2) take appropriate legal action against anyone who, in our sole discretion, violates
                  the law or these Legal Terms; (3) refuse, restrict access to, limit the availability of, or disable
                  any of your Contributions or any portion thereof; (4) remove from the Services or otherwise disable
                  all files and content that are excessive in size or are in any way burdensome to our systems; and (5)
                  otherwise manage the Services in a manner designed to protect our rights and property and to
                  facilitate the proper functioning of the Services.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-serif font-bold text-black mb-4">Privacy Policy</h2>
                <p>
                  We care about data privacy and security. By using the Services, you agree to be bound by our Privacy
                  Policy posted on the Services, which is incorporated into these Legal Terms. Please be advised the
                  Services are hosted in the United Kingdom.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-serif font-bold text-black mb-4">Term and Termination</h2>
                <p>
                  These Legal Terms shall remain in full force and effect while you use the Services.{" "}
                  <strong>
                    WITHOUT LIMITING ANY OTHER PROVISION OF THESE LEGAL TERMS, WE RESERVE THE RIGHT TO, IN OUR SOLE
                    DISCRETION AND WITHOUT NOTICE OR LIABILITY, DENY ACCESS TO AND USE OF THE SERVICES (INCLUDING
                    BLOCKING CERTAIN IP ADDRESSES), TO ANY PERSON FOR ANY REASON OR FOR NO REASON.
                  </strong>
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-serif font-bold text-black mb-4">Governing Law</h2>
                <p>
                  These Legal Terms are governed by and interpreted following the laws of the United Kingdom, and the
                  use of the United Nations Convention of Contracts for the International Sales of Goods is expressly
                  excluded. Stage AI and yourself both agree to submit to the non-exclusive jurisdiction of the courts
                  of London.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-serif font-bold text-black mb-4">Disclaimer</h2>
                <p>
                  <strong>
                    THE SERVICES ARE PROVIDED ON AN AS-IS AND AS-AVAILABLE BASIS. YOU AGREE THAT YOUR USE OF THE
                    SERVICES WILL BE AT YOUR SOLE RISK. TO THE FULLEST EXTENT PERMITTED BY LAW, WE DISCLAIM ALL
                    WARRANTIES, EXPRESS OR IMPLIED, IN CONNECTION WITH THE SERVICES AND YOUR USE THEREOF.
                  </strong>
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-serif font-bold text-black mb-4">Limitations of Liability</h2>
                <p>
                  <strong>
                    IN NO EVENT WILL WE OR OUR DIRECTORS, EMPLOYEES, OR AGENTS BE LIABLE TO YOU OR ANY THIRD PARTY FOR
                    ANY DIRECT, INDIRECT, CONSEQUENTIAL, EXEMPLARY, INCIDENTAL, SPECIAL, OR PUNITIVE DAMAGES, INCLUDING
                    LOST PROFIT, LOST REVENUE, LOSS OF DATA, OR OTHER DAMAGES ARISING FROM YOUR USE OF THE SERVICES.
                  </strong>
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-serif font-bold text-black mb-4">Contact Us</h2>
                <p>
                  In order to resolve a complaint regarding the Services or to receive further information regarding use
                  of the Services, please contact us at:
                </p>
                <div className="mt-4 pl-4 border-l-4 border-[#3d0079]/20">
                  <p>
                    <strong>Stage AI</strong>
                  </p>
                  <p>Flat 3, 8 Highbury Place</p>
                  <p>London, London N5 1QZ</p>
                  <p>United Kingdom</p>
                  <p>Phone: 07398186004</p>
                  <p>
                    <a href="mailto:boivertimothy@gmail.com" className="text-black hover:underline">
                      boivertimothy@gmail.com
                    </a>
                  </p>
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