"use client";

import { useState } from "react";

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white">
      {/* Demo Banner */}
      <div className="fixed top-0 left-0 right-0 bg-amber-500 text-white text-center py-2 px-4 text-sm font-medium z-50">
        ✨ This is a free redesign mockup created by Byldr — <a href="https://ryancwynar.github.io" className="underline">Learn More</a>
      </div>

      {/* Navigation */}
      <nav className="fixed top-9 left-0 right-0 bg-white/95 backdrop-blur-sm shadow-sm z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <span className="text-xl sm:text-2xl font-bold text-green-700">🌿 Boca Lawn Care</span>
            </div>
            <div className="hidden md:flex items-center space-x-8">
              <a href="#services" className="text-gray-700 hover:text-green-600 transition">Services</a>
              <a href="#about" className="text-gray-700 hover:text-green-600 transition">About</a>
              <a href="#why-us" className="text-gray-700 hover:text-green-600 transition">Why Us</a>
              <a href="#contact" className="text-gray-700 hover:text-green-600 transition">Contact</a>
            </div>
            <a href="tel:+15612574200" className="hidden sm:inline-flex bg-green-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-green-700 transition text-sm whitespace-nowrap">
              (561) 257-4200
            </a>
            <button 
              className="md:hidden p-2"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
        {/* Mobile menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t">
            <div className="px-4 py-3 space-y-3">
              <a href="#services" className="block text-gray-700 hover:text-green-600">Services</a>
              <a href="#about" className="block text-gray-700 hover:text-green-600">About</a>
              <a href="#why-us" className="block text-gray-700 hover:text-green-600">Why Us</a>
              <a href="#contact" className="block text-gray-700 hover:text-green-600">Contact</a>
              <a href="tel:+15612574200" className="block bg-green-600 text-white px-4 py-2 rounded-lg font-semibold text-center">
                Call (561) 257-4200
              </a>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 sm:pt-40 pb-20 px-4 bg-gradient-to-br from-green-50 to-emerald-100">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight mb-6">
                Professional Lawn Care for <span className="text-green-600">Boca Raton</span> Homes & Businesses
              </h1>
              <p className="text-lg sm:text-xl text-gray-600 mb-8">
                Since 2016, we&apos;ve helped hundreds of South Florida property owners achieve beautiful, healthy lawns. Licensed, insured, and 100% satisfaction guaranteed.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <a href="tel:+15612574200" className="inline-flex justify-center items-center bg-green-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-700 transition shadow-lg">
                  📞 Call for Free Estimate
                </a>
                <a href="#services" className="inline-flex justify-center items-center border-2 border-green-600 text-green-600 px-6 py-3 rounded-lg font-semibold hover:bg-green-50 transition">
                  View Services
                </a>
              </div>
              <div className="mt-8 flex items-center gap-6 text-sm text-gray-600">
                <span className="flex items-center gap-2">✅ Licensed & Insured</span>
                <span className="flex items-center gap-2">⭐ 100% Guarantee</span>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-[4/3] bg-gradient-to-br from-green-400 to-emerald-600 rounded-2xl shadow-2xl flex items-center justify-center">
                <span className="text-8xl">🏡</span>
              </div>
              <div className="absolute -bottom-4 -left-4 bg-white rounded-xl shadow-lg p-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                    <span className="text-2xl">🌱</span>
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900">Cecilio Rivera</div>
                    <div className="text-sm text-gray-500">Owner & Operator</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">Our Services</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Complete lawn care and landscaping services tailored to South Florida&apos;s unique climate.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { icon: "🌿", title: "Lawn Maintenance", desc: "Regular mowing at correct heights, clean edging, trimming & debris removal" },
              { icon: "💧", title: "Irrigation Management", desc: "Sprinkler inspection, leak repair, and seasonal watering adjustments" },
              { icon: "🌾", title: "Fertilization", desc: "Soil testing, slow-release fertilizers, and organic amendments" },
              { icon: "🪴", title: "Landscape Maintenance", desc: "Pruning shrubs, maintaining beds, mulching, and seasonal flowers" },
              { icon: "🐛", title: "Pest & Weed Control", desc: "Prevention and treatment for chinch bugs, grubs, and invasive weeds" },
              { icon: "🔄", title: "Aeration & Recovery", desc: "Root health enhancement and lawn recovery after storms or drought" },
            ].map((service, i) => (
              <div key={i} className="bg-gray-50 rounded-xl p-6 hover:shadow-lg transition group">
                <div className="w-14 h-14 bg-green-100 rounded-xl flex items-center justify-center mb-4 group-hover:bg-green-200 transition">
                  <span className="text-3xl">{service.icon}</span>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{service.title}</h3>
                <p className="text-gray-600">{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About / Why Us Section */}
      <section id="about" className="py-20 px-4 bg-green-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">Meet Cecilio Rivera</h2>
              <p className="text-lg text-gray-600 mb-6">
                I started Boca Lawn Care because I understand how important it is for you to have a well-groomed and healthy yard. Your home is your biggest investment, and curb appeal plays an important part in determining its value.
              </p>
              <p className="text-lg text-gray-600 mb-6">
                Unlike companies that are &quot;jacks of all trades,&quot; we focus strictly on lawn and landscaping. This means you get dedicated expertise, not someone pulled in all directions.
              </p>
              <div className="bg-white rounded-xl p-6 border-l-4 border-green-500">
                <p className="text-gray-700 italic mb-3">
                  &quot;It takes the right kind of people with the right kind of training, dedication and equipment to do the job right.&quot;
                </p>
                <p className="text-green-600 font-semibold">— Cecilio Rivera, Owner</p>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square bg-gradient-to-br from-green-400 to-emerald-500 rounded-2xl flex items-center justify-center">
                <span className="text-9xl">👨‍🌾</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section id="why-us" className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">Why Choose Boca Lawn Care</h2>
            <p className="text-lg text-gray-600">What most lawn guys don&apos;t want you to know</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: "📋", title: "Licensed & Insured", desc: "Full coverage protects you if anything happens on your property" },
              { icon: "📝", title: "Written Estimates", desc: "No bait and switch—we visit your property before quoting a price" },
              { icon: "🎯", title: "Lawn Specialists", desc: "We focus only on lawn care, not painting or pressure washing" },
              { icon: "💯", title: "100% Guarantee", desc: "Unconditional money back if you're not completely satisfied" },
            ].map((item, i) => (
              <div key={i} className="text-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-3xl">{item.icon}</span>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-gray-600 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Service Areas */}
      <section className="py-16 px-4 bg-green-600 text-white">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-2xl sm:text-3xl font-bold mb-6">Serving South Palm Beach County</h2>
          <p className="text-green-100 mb-8 text-lg">
            Boca Raton • Delray Beach • Boynton Beach • Lake Worth • Wellington • Greenacres
          </p>
          <div className="flex flex-wrap justify-center gap-3 text-sm">
            {["33433", "33432", "33486", "33434", "33431", "33487", "33496", "33444", "33445", "33483", "33484"].map((zip) => (
              <span key={zip} className="bg-green-700 px-3 py-1 rounded-full">{zip}</span>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">Get Your Free Estimate</h2>
              <p className="text-lg text-gray-600 mb-8">
                Call us today and we&apos;ll come by to look at your yard and give you a fair price. No phone quotes, no surprises.
              </p>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <span className="text-2xl">📞</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">Phone</h3>
                    <a href="tel:+15612574200" className="text-green-600 text-lg font-medium hover:underline">(561) 257-4200</a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <span className="text-2xl">📍</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">Address</h3>
                    <p className="text-gray-600">21346 St Andrews Blvd # 100<br />Boca Raton, FL 33433</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <span className="text-2xl">🌐</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">Website</h3>
                    <p className="text-gray-600">bocalawncare.com</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <h3 className="text-xl font-semibold text-gray-900 mb-6">Request a Consultation</h3>
              <form className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                  <input type="text" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent" placeholder="Your name" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
                  <input type="tel" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent" placeholder="(555) 555-5555" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Service Needed</label>
                  <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent">
                    <option>Lawn Maintenance</option>
                    <option>Irrigation Service</option>
                    <option>Fertilization</option>
                    <option>Landscape Maintenance</option>
                    <option>Pest/Weed Control</option>
                    <option>Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Message</label>
                  <textarea rows={4} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent" placeholder="Tell us about your lawn care needs..."></textarea>
                </div>
                <button type="submit" className="w-full bg-green-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-700 transition">
                  Request Free Estimate
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <div className="text-2xl font-bold mb-4">🌿 Boca Lawn Care</div>
              <p className="text-gray-400">
                Professional lawn care services for Boca Raton and surrounding South Florida communities.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#services" className="hover:text-white transition">Services</a></li>
                <li><a href="#about" className="hover:text-white transition">About Us</a></li>
                <li><a href="#why-us" className="hover:text-white transition">Why Choose Us</a></li>
                <li><a href="#contact" className="hover:text-white transition">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Contact</h4>
              <ul className="space-y-2 text-gray-400">
                <li>📞 (561) 257-4200</li>
                <li>📍 Boca Raton, FL 33433</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-gray-500 text-sm">
            <p>© 2026 Boca Lawn Care. All rights reserved. | Licensed & Insured</p>
          </div>
        </div>
      </footer>

      {/* Tracking Pixel */}
      <script
        dangerouslySetInnerHTML={{
          __html: `
            (function() {
              const params = new URLSearchParams(window.location.search);
              const ref = params.get('ref');
              if (ref) {
                const img = new Image();
                img.src = 'https://convex-actions.byldr.co/track?ref=' + encodeURIComponent(ref) + '&url=' + encodeURIComponent(window.location.href);
              }
            })();
          `,
        }}
      />
    </div>
  );
}
