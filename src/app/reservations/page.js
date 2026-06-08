"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Image from "next/image";
import { useState } from "react";

export default function ReservationsPage() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    date: "",
    time: "",
    guests: 2,
    occasion: "",
    notes: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <>
        <Header />
        <main className="min-h-screen pt-20 md:pt-24 flex items-center justify-center bg-warm">
          <div className="text-center px-4 py-20">
            <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-green-100 flex items-center justify-center">
              <svg className="w-10 h-10 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h1 className="text-3xl sm:text-4xl font-serif font-bold text-charcoal mb-3">
              Reservation Request Sent!
            </h1>
            <p className="text-gray-500 max-w-md mx-auto mb-8">
              We&apos;ll confirm your booking within 24 hours. Check your email for details.
            </p>
            <a
              href="/"
              className="inline-flex px-8 py-3 text-sm font-semibold text-charcoal bg-brand-400 rounded-full hover:bg-brand-300 transition-all"
            >
              Back to Home
            </a>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Header />
      <main>
        {/* Hero */}
        <section className="relative pt-20 md:pt-24 pb-16 bg-charcoal overflow-hidden">
          <div className="absolute inset-0 opacity-20">
            <Image
              src="https://images.unsplash.com/photo-1559339352-11d035aa65de?w=1600&auto=format&fit=crop&q=80"
              alt=""
              fill
              className="object-cover"
            />
          </div>
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-10">
            <span className="text-xs md:text-sm tracking-[0.3em] uppercase text-brand-400 font-medium">
              Reserve Your Experience
            </span>
            <h1 className="mt-3 text-4xl sm:text-5xl md:text-6xl font-serif font-bold text-white">
              Book a Table
            </h1>
            <p className="mt-4 text-gray-400 max-w-xl mx-auto text-sm sm:text-base">
              Reserve your table for an unforgettable dining experience at La Maison.
            </p>
          </div>
        </section>

        {/* Form */}
        <section className="py-16 md:py-24 bg-warm">
          <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
            <form onSubmit={handleSubmit} className="bg-white rounded-2xl p-6 md:p-10 shadow-xl shadow-black/5 border border-gray-100">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">
                    Full Name
                  </label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-400/40 focus:border-brand-400 bg-gray-50"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">
                    Email
                  </label>
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-400/40 focus:border-brand-400 bg-gray-50"
                    placeholder="john@example.com"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">
                    Phone
                  </label>
                  <input
                    type="tel"
                    required
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-400/40 focus:border-brand-400 bg-gray-50"
                    placeholder="+1 (555) 123-4567"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">
                    Date
                  </label>
                  <input
                    type="date"
                    required
                    value={form.date}
                    onChange={(e) => setForm({ ...form, date: e.target.value })}
                    className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-400/40 focus:border-brand-400 bg-gray-50"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">
                    Time
                  </label>
                  <input
                    type="time"
                    required
                    value={form.time}
                    onChange={(e) => setForm({ ...form, time: e.target.value })}
                    className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-400/40 focus:border-brand-400 bg-gray-50"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">
                    Guests
                  </label>
                  <div className="flex items-center gap-3 h-[38px]">
                    <button
                      type="button"
                      onClick={() => setForm({ ...form, guests: Math.max(1, form.guests - 1) })}
                      className="w-10 h-full flex items-center justify-center rounded-lg border border-gray-200 hover:border-brand-400 text-gray-600 hover:text-brand-500 transition-colors"
                    >
                      −
                    </button>
                    <span className="w-12 text-center text-lg font-semibold text-charcoal">{form.guests}</span>
                    <button
                      type="button"
                      onClick={() => setForm({ ...form, guests: Math.min(20, form.guests + 1) })}
                      className="w-10 h-full flex items-center justify-center rounded-lg border border-gray-200 hover:border-brand-400 text-gray-600 hover:text-brand-500 transition-colors"
                    >
                      +
                    </button>
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">
                    Occasion
                  </label>
                  <select
                    value={form.occasion}
                    onChange={(e) => setForm({ ...form, occasion: e.target.value })}
                    className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-400/40 focus:border-brand-400 bg-gray-50 h-[38px]"
                  >
                    <option value="">Select...</option>
                    <option value="birthday">Birthday</option>
                    <option value="anniversary">Anniversary</option>
                    <option value="business">Business Dinner</option>
                    <option value="date">Date Night</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">
                    Special Requests
                  </label>
                  <textarea
                    rows={3}
                    value={form.notes}
                    onChange={(e) => setForm({ ...form, notes: e.target.value })}
                    className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-400/40 focus:border-brand-400 bg-gray-50 resize-none"
                    placeholder="Dietary restrictions, seating preferences..."
                  />
                </div>
              </div>
              <button
                type="submit"
                className="w-full mt-6 py-3.5 text-base font-semibold text-charcoal bg-brand-400 rounded-full hover:bg-brand-300 transition-all shadow-lg shadow-brand-400/25"
              >
                Confirm Reservation
              </button>
            </form>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
