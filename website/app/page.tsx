"use client"
import { Instrument_Serif } from "next/font/google"

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-instrument-serif",
})

export default function Home() {
  return (
    <div
      className={`min-h-screen bg-[#f8f6f0] font-[system-ui,-apple-system,BlinkMacSystemFont,'Segoe_UI',Roboto,sans-serif] ${instrumentSerif.variable}`}
    >
      {/* Header */}
      <header className="flex items-center justify-between px-6 py-4 max-w-7xl mx-auto">
        <div className="flex items-center gap-2">
          <img src="/stage-ai-logo.png" alt="Stage AI" className="w-12 h-12" />
          <span className="text-xl font-semibold text-gray-900">Stage AI</span>
        </div>
      </header>

      {/* Notification Banner */}
      <div className="flex justify-center py-4">
        <div className="border border-gray-300 rounded-full px-4 py-1 flex items-center gap-3 bg-transparent">
          <svg
            width="16"
            height="16"
            viewBox="0 -.01 39.5 39.53"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-4 h-4"
          >
            <path
              d="m7.75 26.27 7.77-4.36.13-.38-.13-.21h-.38l-1.3-.08-4.44-.12-3.85-.16-3.73-.2-.94-.2-.88-1.16.09-.58.79-.53 1.13.1 2.5.17 3.75.26 2.72.16 4.03.42h.64l.09-.26-.22-.16-.17-.16-3.88-2.63-4.2-2.78-2.2-1.6-1.19-.81-.6-.76-.26-1.66 1.08-1.19 1.45.1.37.1 1.47 1.13 3.14 2.43 4.1 3.02.6.5.24-.17.03-.12-.27-.45-2.23-4.03-2.38-4.1-1.06-1.7-.28-1.02c-.1-.42-.17-.77-.17-1.2l1.23-1.67.68-.22 1.64.22.69.6 1.02 2.33 1.65 3.67 2.56 4.99.75 1.48.4 1.37.15.42h.26v-.24l.21-2.81.39-3.45.38-4.44.13-1.25.62-1.5 1.23-.81.96.46.79 1.13-.11.73-.47 3.05-.92 4.78-.6 3.2h.35l.4-.4 1.62-2.15 2.72-3.4 1.2-1.35 1.4-1.49.9-.71h1.7l1.25 1.86-.56 1.92-1.75 2.22-1.45 1.88-2.08 2.8-1.3 2.24.12.18.31-.03 4.7-1 2.54-.46 3.03-.52 1.37.64.15.65-.54 1.33-3.24.8-3.8.76-5.66 1.34-.07.05.08.1 2.55.24 1.09.06h2.67l4.97.37 1.3.86.78 1.05-.13.8-2 1.02-2.7-.64-6.3-1.5-2.16-.54h-.3v.18l1.8 1.76 3.3 2.98 4.13 3.84.21.95-.53.75-.56-.08-3.63-2.73-1.4-1.23-3.17-2.67h-.21v.28l.73 1.07 3.86 5.8.2 1.78-.28.58-1 .35-1.1-.2-2.26-3.17-2.33-3.57-1.88-3.2-.23.13-1.11 11.95-.52.61-1.2.46-1-.76-.53-1.23.53-2.43.64-3.17.52-2.52.47-3.13.28-1.04-.02-.07-.23.03-2.36 3.24-3.59 4.85-2.84 3.04-.68.27-1.18-.61.11-1.09.66-.97 3.93-5 2.37-3.1 1.53-1.79-.01-.26h-.09l-10.44 6.78-1.86.24-.8-.75.1-1.23.38-.4 3.14-2.16z"
              fill="#d97757"
            />
          </svg>
          <span className="text-sm text-gray-700">Integrates with Claude desktop</span>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-6 py-16 text-center">
        {/* Hero Headline */}
        <h1 className="text-7xl leading-[80px] sm:leading-tight mb-4 font-serif font-medium">
          <span className="text-black">We create winning </span>
          <span className="text-[#3d0079]">static ads</span>
          <span className="text-black"> end-to-end</span>
        </h1>

        {/* Subtitle */}
        <p className="text-xl text-[#6b6b7d] mb-12 max-w-2xl mx-auto">
          We run your entire static pipeline so you continuously find untapped audiences, scale winning messaging, and ship more winning ads.
        </p>

        {/* Download Button */}
        <div className="flex justify-center mb-20">
          <a
            href="https://calendly.com/boivertimothy/30min?back=1&month=2025-09"
            target="_blank"
            rel="noopener noreferrer"
            className="relative text-white font-medium px-8 py-3 rounded-xl text-base h-12 flex items-center justify-center border-2 border-t-[#5a4fb8]/40 border-l-[#5a4fb8]/40 border-r-[#2d0059]/60 border-b-[#2d0059]/60 transition-all duration-500 ease-out cursor-pointer"
            style={{
              background: "linear-gradient(135deg, #3d0079 0%, #4a1a8a 30%, #6e66d4 100%)",
              boxShadow: `
                0 4px 8px rgba(61, 0, 121, 0.3),
                0 8px 16px rgba(61, 0, 121, 0.2),
                4px 4px 12px rgba(45, 0, 89, 0.4),
                2px 6px 20px rgba(45, 0, 89, 0.15)
              `,
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background =
                "linear-gradient(135deg, #2d0059 0%, #3d0079 20%, #4a1a8a 60%, #5a4fb8 100%)"
              e.currentTarget.style.boxShadow = `
                0 6px 12px rgba(61, 0, 121, 0.4),
                0 12px 24px rgba(61, 0, 121, 0.25),
                6px 6px 16px rgba(45, 0, 89, 0.5),
                3px 8px 28px rgba(45, 0, 89, 0.2)
              `
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "linear-gradient(135deg, #3d0079 0%, #4a1a8a 30%, #6e66d4 100%)"
              e.currentTarget.style.boxShadow = `
                0 4px 8px rgba(61, 0, 121, 0.3),
                0 8px 16px rgba(61, 0, 121, 0.2),
                4px 4px 12px rgba(45, 0, 89, 0.4),
                2px 6px 20px rgba(45, 0, 89, 0.15)
              `
            }}
          >
            <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-white/20 via-transparent to-transparent pointer-events-none" />
            <span className="relative z-10 text-base font-medium">Speak to Founder</span>
          </a>
        </div>
      </main>

      {/* How We Create Winning Static Ads Section */}
      <section className="bg-[#f8f6f0] py-24">
        <div className="max-w-6xl mx-auto px-6">
          {/* Section Title */}
          <h2 className="text-4xl md:text-5xl font-serif font-medium text-center text-black mb-20">
            How We Create Winning Static Ads
          </h2>

          {/* Steps Container */}
          <div className="space-y-24">
            {/* Step 01 - Deep Persona Research */}
            <div className="grid md:grid-cols-2 gap-12 items-center">
              {/* Text Content - Left */}
              <div className="order-2 md:order-1">
                <div className="text-sm text-gray-500 mb-4">01</div>
                <h3 className="text-3xl font-serif font-medium text-black mb-4">
                  Deep Persona Research
                </h3>
                <p className="text-lg text-gray-600 leading-relaxed">
                  Consolidate and analyse best-performing ads, reviews, support tickets, comments, post-purchase surveys, and Reddit threads to build a deep understanding of what your customers want.
                </p>
              </div>

              {/* Mockup Image - Right */}
              <div className="order-1 md:order-2">
                <div className="rounded-2xl shadow-2xl p-8 md:p-12 aspect-[4/3] flex items-center justify-center" style={{background: 'linear-gradient(to bottom, rgba(184, 184, 255, 0.1) 0%, rgba(184, 184, 255, 0.3) 40%, rgba(184, 184, 255, 0.7) 70%, #b8b8ff 100%)'}}>
                  <div className="bg-white rounded-lg shadow-lg p-6 w-full max-w-md">
                    {/* Mac Window Controls */}
                    <div className="flex gap-2 mb-4">
                      <div className="w-3 h-3 bg-red-400 rounded-full"></div>
                      <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
                      <div className="w-3 h-3 bg-green-400 rounded-full"></div>
                    </div>

                    <div className="border-b border-gray-100 pb-4">
                      <button className="flex items-center gap-2 text-sm text-gray-600 hover:text-gray-800 transition-colors">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                        <span>Thought 32m 10s • 210 sources</span>
                      </button>

                      <div className="mt-3 ml-6 relative">
                        {/* Connecting line */}
                        <div className="absolute left-2 top-2 bottom-2 w-px bg-gray-200"></div>

                        <div className="space-y-4">
                          {/* Item 1 - Analysing winners */}
                          <div className="flex items-start gap-3 relative">
                            <div className="w-4 h-4 bg-gray-200 rounded-full flex items-center justify-center flex-shrink-0 relative z-10">
                              <svg className="w-2.5 h-2.5 text-gray-600" fill="currentColor" viewBox="0 0 20 20">
                                <path
                                  fillRule="evenodd"
                                  d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                                  clipRule="evenodd"
                                />
                              </svg>
                            </div>
                            <div className="flex-1">
                              <span className="text-sm text-gray-700">Analysing winners</span>
                              <div className="mt-2">
                                <div className="flex items-center gap-2 bg-gray-100 px-3 py-1 rounded-full inline-flex">
                                  <img src="/meta-icon.webp" alt="Meta" className="w-3 h-3" />
                                  <span className="text-xs text-gray-700">Meta</span>
                                </div>
                              </div>
                            </div>
                          </div>

                          {/* Item 2 - Finding visceral quotes */}
                          <div className="flex items-start gap-3 relative">
                            <div className="w-4 h-4 bg-gray-200 rounded-full flex items-center justify-center flex-shrink-0 relative z-10">
                              <svg className="w-2.5 h-2.5 text-gray-600" fill="currentColor" viewBox="0 0 20 20">
                                <path
                                  fillRule="evenodd"
                                  d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                                  clipRule="evenodd"
                                />
                              </svg>
                            </div>
                            <div className="flex-1">
                              <span className="text-sm text-gray-700">Finding visceral quotes</span>
                              <div className="mt-2">
                                <div className="flex items-center gap-2 bg-gray-100 px-3 py-1 rounded-full inline-flex">
                                  <img src="/trustpilot-icon.png" alt="Trustpilot" className="w-3 h-3" />
                                  <span className="text-xs text-gray-700">Trustpilot</span>
                                </div>
                              </div>
                            </div>
                          </div>

                          {/* Item 3 - Finding education gaps */}
                          <div className="flex items-start gap-3 relative">
                            <div className="w-4 h-4 bg-gray-200 rounded-full flex items-center justify-center flex-shrink-0 relative z-10">
                              <svg className="w-2.5 h-2.5 text-gray-600" fill="currentColor" viewBox="0 0 20 20">
                                <path
                                  fillRule="evenodd"
                                  d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                                  clipRule="evenodd"
                                />
                              </svg>
                            </div>
                            <div className="flex-1">
                              <span className="text-sm text-gray-700">Finding education gaps</span>
                              <div className="mt-2">
                                <div className="flex items-center gap-2 bg-gray-100 px-3 py-1 rounded-full inline-flex">
                                  <img src="/gorgias-icon.png" alt="Gorgias" className="w-3 h-3" />
                                  <span className="text-xs text-gray-700">Gorgias</span>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Step 02 - Living Brand DNA */}
            <div className="grid md:grid-cols-2 gap-12 items-center">
              {/* Mockup Image - Left */}
              <div className="order-1">
                <div className="rounded-2xl shadow-2xl p-8 md:p-12 aspect-[4/3] flex items-center justify-center" style={{background: 'linear-gradient(to bottom, rgba(184, 184, 255, 0.1) 0%, rgba(184, 184, 255, 0.3) 40%, rgba(184, 184, 255, 0.7) 70%, #b8b8ff 100%)'}}>
                  <div className="bg-white rounded-lg shadow-xl p-6 w-full max-w-md h-full overflow-hidden relative">
                    {/* Mac Window Controls */}
                    <div className="flex gap-2 mb-4">
                      <div className="w-3 h-3 bg-red-400 rounded-full"></div>
                      <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
                      <div className="w-3 h-3 bg-green-400 rounded-full"></div>
                    </div>

                    {/* Scrolling Document */}
                    <div className="overflow-hidden h-[calc(100%-2rem)] relative">
                      <style>{`
                        @keyframes auto-scroll {
                          0% { transform: translateY(0); }
                          100% { transform: translateY(-50%); }
                        }
                        .scrolling-document {
                          animation: auto-scroll 30s linear infinite;
                        }
                        .scrolling-document:hover {
                          animation-play-state: paused;
                        }
                      `}</style>
                      <div className="absolute inset-0 overflow-hidden pr-4">
                        <div className="scrolling-document"
                          onMouseEnter={(e) => e.currentTarget.style.animationPlayState = 'paused'}
                          onMouseLeave={(e) => e.currentTarget.style.animationPlayState = 'running'}>
                          <div className="text-xs leading-relaxed text-gray-800 space-y-3 font-mono">
                          <h2 className="font-bold text-sm text-gray-900">COLLIDER BRAND CONTEXT</h2>

                          <div>
                            <h3 className="font-bold text-gray-900">BRAND POSITIONING</h3>
                            <p className="mt-1"><strong>Category:</strong> Functional non-alcoholic beer</p>
                            <p className="mt-1"><strong>Position:</strong> The Third Way—escaping the binary choice between drinking alcohol (with negative side effects) or abstaining entirely.</p>
                          </div>

                          <div>
                            <h4 className="font-bold text-gray-900">Core Positioning Statement</h4>
                            <p className="mt-1">Non-alcoholic beer infused with functional mushrooms and mood-boosting botanicals that delivers both the sensory experience and relaxation of alcoholic beer, without the hangover or negative side effects.</p>
                          </div>

                          <div>
                            <h3 className="font-bold text-gray-900">VALUE PROPOSITION</h3>
                            <h4 className="font-bold text-gray-900 mt-2">Primary Promise</h4>
                            <p className="mt-1">Real beer flavor + functional relaxation - alcohol - hangover</p>
                          </div>

                          <div>
                            <h4 className="font-bold text-gray-900">The Offer</h4>
                            <ul className="list-disc pl-5 mt-1 space-y-1">
                              <li><strong>Functional effect:</strong> Proprietary Unwind Blend™ (L-Theanine, Lion's Mane, Ashwagandha) delivers "euphoric calm"</li>
                              <li><strong>Authentic taste:</strong> Brewed like alcoholic beer using special yeast strains and temperature control</li>
                              <li><strong>No consequences:</strong> Under 0.5% ABV (same as banana), 70% fewer calories, no headaches, no anxiety, no terrible sleep</li>
                              <li><strong>Fast acting:</strong> Effects felt in 20 minutes; maximum dose at 2-3 cans</li>
                            </ul>
                          </div>

                          <div>
                            <h4 className="font-bold text-gray-900">Key Differentiators</h4>
                            <ul className="list-disc pl-5 mt-1 space-y-1">
                              <li>Not imitation NA beer - doesn't just replicate taste, adds functional benefit</li>
                              <li>Science-backed formula - clinical studies, third-party tested adaptogens</li>
                              <li>Taste-neutral adaptogens - functional ingredients don't compromise flavor</li>
                              <li>Brewing process - never goes above 0.5% (vs. dealcoholization that denatures flavor)</li>
                            </ul>
                          </div>

                          <div>
                            <h3 className="font-bold text-gray-900">TARGET CUSTOMER INSIGHTS</h3>
                            <h4 className="font-bold text-gray-900 mt-2">Psychographic Profile</h4>
                            <ul className="list-disc pl-5 mt-1 space-y-1">
                              <li>Beer drinkers seeking relaxation without alcohol's downsides</li>
                              <li>Wellness-conscious but not willing to sacrifice social rituals or taste</li>
                              <li>Initially skeptical of "bold claims" but become advocates post-trial</li>
                              <li>Values: moderation, quality, functionality, social enjoyment without consequence</li>
                            </ul>
                          </div>

                          <div>
                            <h4 className="font-bold text-gray-900">Customer Language (from reviews)</h4>
                            <ul className="list-disc pl-5 mt-1 space-y-1">
                              <li>"The buzz of alcohol but with zero hangover"</li>
                              <li>"Great sleep" (unexpected benefit)</li>
                              <li>"No trip to the pub needed"</li>
                              <li>"Genuinely relaxing"</li>
                              <li>"Tastes like the real thing"</li>
                            </ul>
                          </div>

                          <div>
                            <h3 className="font-bold text-gray-900">TONE OF VOICE</h3>
                            <h4 className="font-bold text-gray-900 mt-2">Voice Characteristics</h4>
                            <ul className="list-disc pl-5 mt-1 space-y-1">
                              <li><strong>Credible, not clinical</strong> - Science-backed but accessible; uses "euphoric calm" not "reduces cortisol levels" in primary messaging</li>
                              <li><strong>Confident, not arrogant</strong> - Direct claims ("Real Beer Flavour") backed by proof (87% stat, clinical studies)</li>
                              <li><strong>Transparent, not defensive</strong> - Proactively addresses objections (driving, pregnancy, "is it psychoactive?")</li>
                              <li><strong>Inclusive, not preachy</strong> - Meets drinkers where they are; doesn't moralize about alcohol</li>
                            </ul>
                          </div>

                          <div>
                            <h3 className="font-bold text-gray-900">BRAND GUARDRAILS</h3>
                            <h4 className="font-bold text-gray-900 mt-2">Never Say</h4>
                            <ul className="list-disc pl-5 mt-1 space-y-1">
                              <li>"Healthier alternative" (implied, not primary message)</li>
                              <li>Overtly anti-alcohol messaging (we're pro-choice)</li>
                              <li>"Tastes like real beer" (it IS real beer, just NA)</li>
                              <li>Wellness clichés without grounding ("elevate your vibe")</li>
                            </ul>
                          </div>

                          <div>
                            <h4 className="font-bold text-gray-900">Always Include</h4>
                            <ul className="list-disc pl-5 mt-1 space-y-1">
                              <li>Function + flavor together (never one without the other)</li>
                              <li>Scientific credibility markers (studies, testing, percentages)</li>
                              <li>Transparent ingredient sourcing when relevant</li>
                              <li>Clear efficacy expectations (effects vary by person)</li>
                            </ul>
                          </div>

                          <div className="pb-4">
                            <h4 className="font-bold text-gray-900">Brand Personality In 3 Words</h4>
                            <p className="mt-1">Confident. Credible. Chill.</p>
                          </div>

                          {/* Duplicate content for seamless loop */}
                          <h2 className="font-bold text-sm text-gray-900">COLLIDER BRAND CONTEXT</h2>

                          <div>
                            <h3 className="font-bold text-gray-900">BRAND POSITIONING</h3>
                            <p className="mt-1"><strong>Category:</strong> Functional non-alcoholic beer</p>
                            <p className="mt-1"><strong>Position:</strong> The Third Way—escaping the binary choice between drinking alcohol (with negative side effects) or abstaining entirely.</p>
                          </div>

                          <div>
                            <h4 className="font-bold text-gray-900">Core Positioning Statement</h4>
                            <p className="mt-1">Non-alcoholic beer infused with functional mushrooms and mood-boosting botanicals that delivers both the sensory experience and relaxation of alcoholic beer, without the hangover or negative side effects.</p>
                          </div>

                          <div>
                            <h3 className="font-bold text-gray-900">VALUE PROPOSITION</h3>
                            <h4 className="font-bold text-gray-900 mt-2">Primary Promise</h4>
                            <p className="mt-1">Real beer flavor + functional relaxation - alcohol - hangover</p>
                          </div>

                          <div>
                            <h4 className="font-bold text-gray-900">The Offer</h4>
                            <ul className="list-disc pl-5 mt-1 space-y-1">
                              <li><strong>Functional effect:</strong> Proprietary Unwind Blend™ (L-Theanine, Lion's Mane, Ashwagandha) delivers "euphoric calm"</li>
                              <li><strong>Authentic taste:</strong> Brewed like alcoholic beer using special yeast strains and temperature control</li>
                              <li><strong>No consequences:</strong> Under 0.5% ABV (same as banana), 70% fewer calories, no headaches, no anxiety, no terrible sleep</li>
                              <li><strong>Fast acting:</strong> Effects felt in 20 minutes; maximum dose at 2-3 cans</li>
                            </ul>
                          </div>
                          </div>
                        </div>
                      </div>

                      {/* Fade gradient overlay at bottom */}
                      <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-white to-transparent pointer-events-none"></div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Text Content - Right */}
              <div className="order-2">
                <div className="text-sm text-gray-500 mb-4">02</div>
                <h3 className="text-3xl font-serif font-medium text-black mb-4">
                  Living Brand DNA
                </h3>
                <p className="text-lg text-gray-600 leading-relaxed">
                  Generate a Persona Report that captures your tone of voice, positioning, winning examples, vision, brand quirks, and constraints. The blueprint for your best message-market fit.
                </p>
              </div>
            </div>

            {/* Step 03 - Autonomous Static Creation */}
            <div className="grid md:grid-cols-2 gap-12 items-center">
              {/* Text Content - Left */}
              <div className="order-2 md:order-1">
                <div className="text-sm text-gray-500 mb-4">03</div>
                <h3 className="text-3xl font-serif font-medium text-black mb-4">
                  Autonomous Static Creation
                </h3>
                <p className="text-lg text-gray-600 leading-relaxed">
                  Context-aware AI identifies untapped personas, drafts concepts, and generates your favorites in seconds.
                </p>
              </div>

              {/* Mockup Image - Right */}
              <div className="order-1 md:order-2">
                <div className="rounded-2xl shadow-2xl p-8 md:p-12 aspect-[4/3] flex items-center justify-center" style={{background: 'linear-gradient(to bottom, rgba(184, 184, 255, 0.1) 0%, rgba(184, 184, 255, 0.3) 40%, rgba(184, 184, 255, 0.7) 70%, #b8b8ff 100%)'}}>
                  <div className="bg-white rounded-lg shadow-xl p-6 w-full max-w-md">
                    {/* Header */}
                    <h3 className="text-center font-semibold text-gray-900 mb-6">Messaging Angle Opportunities</h3>

                    {/* Opportunity Cards */}
                    <div className="grid grid-cols-3 gap-3 mb-6">
                      {/* Card 1 */}
                      <div className="text-center">
                        <div className="text-2xl font-bold text-gray-900">840</div>
                        <div className="text-xs text-green-600 font-medium mb-2">↑ 10%</div>
                        <p className="text-xs text-gray-600 leading-tight">Target wellness-conscious skeptics</p>
                      </div>

                      {/* Card 2 */}
                      <div className="text-center">
                        <div className="text-2xl font-bold text-gray-900">472</div>
                        <div className="text-xs text-green-600 font-medium mb-2">↑ 18%</div>
                        <p className="text-xs text-gray-600 leading-tight">Highlight functional benefits</p>
                      </div>

                      {/* Card 3 */}
                      <div className="text-center">
                        <div className="text-2xl font-bold text-gray-900">225</div>
                        <div className="text-xs text-green-600 font-medium mb-2">↑ 8%</div>
                        <p className="text-xs text-gray-600 leading-tight">Address taste concerns upfront</p>
                      </div>
                    </div>

                    {/* Donut Chart */}
                    <div className="relative w-48 h-48 mx-auto">
                      <svg viewBox="0 0 200 200" className="transform -rotate-90">
                        {/* Background circle */}
                        <circle cx="100" cy="100" r="80" fill="none" stroke="#e5e7eb" strokeWidth="30"/>

                        {/* Colored segments - ordered from largest to smallest */}
                        <circle cx="100" cy="100" r="80" fill="none" stroke="#340059" strokeWidth="30"
                          strokeDasharray="150.8 351.86" strokeDashoffset="0"/>
                        <circle cx="100" cy="100" r="80" fill="none" stroke="#9c52f2" strokeWidth="30"
                          strokeDasharray="50.27 451.59" strokeDashoffset="-150.8"/>
                        <circle cx="100" cy="100" r="80" fill="none" stroke="#b8b8ff" strokeWidth="30"
                          strokeDasharray="50.27 451.59" strokeDashoffset="-201.07"/>
                        <circle cx="100" cy="100" r="80" fill="none" stroke="#00d973" strokeWidth="30"
                          strokeDasharray="37.7 464.16" strokeDashoffset="-251.34"/>
                        <circle cx="100" cy="100" r="80" fill="none" stroke="#80ffcc" strokeWidth="30"
                          strokeDasharray="37.7 464.16" strokeDashoffset="-289.04"/>
                        <circle cx="100" cy="100" r="80" fill="none" stroke="#d60036" strokeWidth="30"
                          strokeDasharray="37.7 464.16" strokeDashoffset="-326.74"/>
                        <circle cx="100" cy="100" r="80" fill="none" stroke="#ff6688" strokeWidth="30"
                          strokeDasharray="25.13 476.73" strokeDashoffset="-364.44"/>
                        <circle cx="100" cy="100" r="80" fill="none" stroke="#ffb3c4" strokeWidth="30"
                          strokeDasharray="25.13 476.73" strokeDashoffset="-389.57"/>
                      </svg>

                      {/* Center text */}
                      <div className="absolute inset-0 flex flex-col items-center justify-center">
                        <div className="text-3xl font-bold text-gray-900">34%</div>
                        <div className="text-xs text-gray-500">Improvement</div>
                        <div className="text-xs text-gray-500">Opportunity</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Demo Section - COMMENTED OUT FOR FUTURE USE */}
      {false && (
      <main className="max-w-6xl mx-auto px-6 py-16">
        <div className="flex items-center justify-center gap-8 max-w-5xl mx-auto">
          {/* Before - Bad AI Response */}
          <div className="flex-1 relative hidden md:block">
            <div className="text-sm text-gray-600 mb-4 text-left">Without context</div>
            <div className="bg-white rounded-lg shadow-lg p-6 text-left relative">
              {/* Mac Window Controls */}
              <div className="flex gap-2 mb-4">
                <div className="w-3 h-3 bg-red-400 rounded-full"></div>
                <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
                <div className="w-3 h-3 bg-green-400 rounded-full"></div>
              </div>

              <div className="space-y-4">
                <div className="bg-gray-100 rounded-2xl px-4 py-3 max-w-xs flex items-center gap-3">
                  <div className="w-6 h-6 bg-[#3d0079] rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-white text-xs font-medium">T</span>
                  </div>
                  <p className="text-sm text-gray-900">Write 3 thumbstopping static ad headlines for gruns.co</p>
                </div>

                <div className="text-gray-700 space-y-4">
                  <p className="text-sm">Based on the Grüns website, here are 3 thumb-stopping static ad headlines:</p>

                  <div className="space-y-4">
                    <div>
                      <h3 className="text-lg font-serif font-bold text-gray-700">
                        1. "92% Of People Are Missing These Critical Nutrients"
                      </h3>
                      <p className="text-xs text-gray-700 italic mt-1">
                        Stop-pattern: Shocking statistic that creates immediate concern about personal health
                      </p>
                    </div>

                    <div>
                      <h3 className="text-lg font-serif font-bold text-gray-700">
                        2. "Finally, A Multivitamin That Doesn't Taste Like Medicine"
                      </h3>
                      <p className="text-xs text-gray-700 italic mt-1">
                        Stop-pattern: Relatable pain point with promise of solution - targets the common hatred of
                        pills/powders
                      </p>
                    </div>

                    <div>
                      <h3 className="text-lg font-serif font-bold text-gray-700">
                        3. "60 Superfoods In 8 Delicious Gummies (Tastes Like Strawberries!)"
                      </h3>
                      <p className="text-xs text-gray-700 italic mt-1">
                        Stop-pattern: Specific benefit + taste appeal that seems too good to be true
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Arrow */}
          <div className="items-center justify-center hidden md:flex">
            <div className="w-12 h-12 bg-[#6e66d4]/20 rounded-full flex items-center justify-center">
              <span className="text-[#3d0079]">→</span>
            </div>
          </div>

          {/* After - Great AI Response with Context */}
          <div className="flex-1 relative">
            <div className="text-sm text-gray-600 mb-4 text-left items-center gap-2 hidden md:flex">
              <span className="text-[#6e66d4]">✨</span>
              With context
            </div>
            <div className="bg-white rounded-lg shadow-lg p-6 text-left">
              {/* Mac Window Controls */}
              <div className="flex gap-2 mb-4">
                <div className="w-3 h-3 bg-red-400 rounded-full"></div>
                <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
                <div className="w-3 h-3 bg-green-400 rounded-full"></div>
              </div>

              <div className="space-y-4">
                <div className="bg-gray-100 rounded-2xl px-4 py-3 max-w-xs flex items-center gap-3">
                  <div className="w-6 h-6 bg-[#3d0079] rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-white text-xs font-medium">T</span>
                  </div>
                  <p className="text-sm text-gray-900">Write 3 thumbstopping static ad headlines for gruns.co</p>
                </div>

                <div className="border-b border-gray-100 pb-4">
                  <button className="flex items-center gap-2 text-sm text-gray-600 hover:text-gray-800 transition-colors">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                    <span>Thought for 2s • 3 sources</span>
                  </button>

                  <div className="mt-3 ml-6 relative">
                    {/* Connecting line */}
                    <div className="absolute left-2 top-2 bottom-2 w-px bg-gray-200"></div>

                    <div className="space-y-4">
                      <div className="flex items-start gap-3 relative">
                        <div className="w-4 h-4 bg-gray-200 rounded-full flex items-center justify-center flex-shrink-0 relative z-10">
                          <svg className="w-2.5 h-2.5 text-gray-600" fill="currentColor" viewBox="0 0 20 20">
                            <path
                              fillRule="evenodd"
                              d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                              clipRule="evenodd"
                            />
                          </svg>
                        </div>
                        <div className="flex-1">
                          <span className="text-sm text-gray-700">Analyzing brand positioning and voice</span>
                          <div className="mt-2">
                            <div className="flex items-center gap-2 bg-gray-100 px-3 py-1 rounded-full inline-flex">
                              <img src="/google-drive-icon.webp" alt="Google Drive" className="w-3 h-3" />
                              <span className="text-xs text-gray-700">Brand context</span>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-start gap-3 relative">
                        <div className="w-4 h-4 bg-gray-200 rounded-full flex items-center justify-center flex-shrink-0 relative z-10">
                          <svg className="w-2.5 h-2.5 text-gray-600" fill="currentColor" viewBox="0 0 20 20">
                            <path
                              fillRule="evenodd"
                              d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                              clipRule="evenodd"
                            />
                          </svg>
                        </div>
                        <div className="flex-1">
                          <span className="text-sm text-gray-700">Reviewing top-performing creative patterns</span>
                          <div className="mt-2">
                            <div className="flex items-center gap-2 bg-gray-100 px-3 py-1 rounded-full inline-flex">
                              <img src="/google-drive-icon.webp" alt="Google Drive" className="w-3 h-3" />
                              <span className="text-xs text-gray-700">Best performing headlines</span>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-start gap-3 relative">
                        <div className="w-4 h-4 bg-gray-200 rounded-full flex items-center justify-center flex-shrink-0 relative z-10">
                          <svg className="w-2.5 h-2.5 text-gray-600" fill="currentColor" viewBox="0 0 20 20">
                            <path
                              fillRule="evenodd"
                              d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                              clipRule="evenodd"
                            />
                          </svg>
                        </div>
                        <div className="flex-1">
                          <span className="text-sm text-gray-700">Applying headline best practices framework</span>
                          <div className="mt-2">
                            <div className="flex items-center gap-2 bg-gray-100 px-3 py-1 rounded-full inline-flex">
                              <img src="/google-drive-icon.webp" alt="Google Drive" className="w-3 h-3" />
                              <span className="text-xs text-gray-700">Ad headlines best practice</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="text-sm text-gray-700 mb-4">
                    Based on my thinking, here are three thumb-stopping static add headlines.
                  </h4>
                  <div className="space-y-4">
                    <div>
                      <h3 className="text-lg font-serif font-bold text-gray-900">
                        1. "Lose Weight, Not Your Metabolism"
                      </h3>
                      <p className="text-xs text-gray-700 italic mt-1">
                        Stop-pattern: Paradox/contradiction that challenges common dieting beliefs - creates cognitive
                        dissonance that demands resolution
                      </p>
                    </div>

                    <div>
                      <h3 className="text-lg font-serif font-bold text-gray-900">2. "Ozempic's New Bestie"</h3>
                      <p className="text-xs text-gray-700 italic mt-1">
                        Stop-pattern: Trending topic hijack + personification - leverages hot cultural moment while
                        making medication seem friendly/relatable
                      </p>
                    </div>

                    <div>
                      <h3 className="text-lg font-serif font-bold text-gray-900">
                        3. "Carry the MTHFR Gene? You Need Methylated Vitamins."
                      </h3>
                      <p className="text-xs text-gray-700 italic mt-1">
                        Stop-pattern: Hyper-specific targeting that makes people think "how did they know?" - creates
                        immediate relevance for genetic-aware audience
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      )}
      {/* END COMMENTED OUT DEMO SECTION */}

      {/* Footer CTA Section */}
      <section className="bg-[#f8f6f0] py-20">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-5xl leading-tight mb-6 font-serif font-normal text-black">
            Ready to achieve message market fit?
          </h2>

          <p className="text-xl text-gray-600 mb-12">
            Your static ad strategy, execution, and optimisation, completely done for you.
          </p>

          <div className="flex justify-center gap-4">
            <a
              href="https://calendly.com/boivertimothy/30min?back=1&month=2025-09"
              target="_blank"
              rel="noopener noreferrer"
              className="relative text-white font-medium px-8 py-3 rounded-xl text-base h-12 flex items-center justify-center border-2 border-t-[#5a4fb8]/40 border-l-[#5a4fb8]/40 border-r-[#2d0059]/60 border-b-[#2d0059]/60 transition-all duration-500 ease-out cursor-pointer"
              style={{
                background: "linear-gradient(135deg, #3d0079 0%, #4a1a8a 30%, #6e66d4 100%)",
                boxShadow: `
                  0 4px 8px rgba(61, 0, 121, 0.3),
                  0 8px 16px rgba(61, 0, 121, 0.2),
                  4px 4px 12px rgba(45, 0, 89, 0.4),
                  2px 6px 20px rgba(45, 0, 89, 0.15)
                `,
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background =
                  "linear-gradient(135deg, #2d0059 0%, #3d0079 20%, #4a1a8a 60%, #5a4fb8 100%)"
                e.currentTarget.style.boxShadow = `
                  0 6px 12px rgba(61, 0, 121, 0.4),
                  0 12px 24px rgba(61, 0, 121, 0.25),
                  6px 6px 16px rgba(45, 0, 89, 0.5),
                  3px 8px 28px rgba(45, 0, 89, 0.2)
                `
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "linear-gradient(135deg, #3d0079 0%, #4a1a8a 30%, #6e66d4 100%)"
                e.currentTarget.style.boxShadow = `
                  0 4px 8px rgba(61, 0, 121, 0.3),
                  0 8px 16px rgba(61, 0, 121, 0.2),
                  4px 4px 12px rgba(45, 0, 89, 0.4),
                  2px 6px 20px rgba(45, 0, 89, 0.15)
                `
              }}
            >
              <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-white/20 via-transparent to-transparent pointer-events-none" />
              <span className="relative z-10 text-base font-medium">Speak to Founder</span>
            </a>
          </div>
        </div>
      </section>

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
