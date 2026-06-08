"use client";

import Link from "next/link";
import { useState } from "react";

export default function ReservationSection() {
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [guests, setGuests] = useState(2);

  const handleSubmit = (e) => {
    e.preventDefault();
    const params = new URLSearchParams({ date, time, guests });
    window.location.href = `/reservations?${params.toString()}`;
  };

  return (
    <section className="py-20 md:py-28 bg-warm relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left - Text */}
          <div className="lg:col-span-5">
            <span className="text-xs md:text-sm tracking-[0.3em] uppercase text-brand-600 font-medium">
              Reserve Your Experience
            </span>
            <h2 className="mt-3 text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-charcoal leading-tight">
              Book Your
              <span className="block text-brand-500">Table Today</span>
            </h2>
            <p className="mt-4 text-gray-600 text-sm sm:text-base leading-relaxed">
              Join us for an unforgettable evening. Whether it&apos;s an intimate dinner for two or
              a celebration with friends, we look forward to serving you.
            </p>

            <div className="mt-8 space-y-4">
              {[
                { icon: "🕐", text: "Mon–Thu: 5pm – 10pm | Fri–Sun: 5pm – 11pm" },
                { icon: "📍", text: "123 Gourmet Street, Culinary District" },
                { icon: "📞", text: "(555) 123-4567" },
              ].map((item) => (
                <div key={item.text} className="flex items-center gap-3 text-sm text-gray-600">
                  <span>{item.icon}</span>
                  <span>{item.text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right - Form */}
          <div className="lg:col-span-6 lg:col-start-7">
            <form
              onSubmit={handleSubmit}
              className="bg-white rounded-2xl p-6 md:p-8 shadow-xl shadow-black/5 border border-gray-100"
            >
              <h3 className="text-xl font-serif font-semibold text-charcoal mb-6">
                Make a Reservation
              </h3>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">
                      Date
                    </label>
                    <input
                      type="date"
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      required
                      className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-400/40 focus:border-brand-400 bg-gray-50"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">
                      Time
                    </label>
                    <input
                      type="time"
                      value={time}
                      onChange={(e) => setTime(e.target.value)}
                      required
                      className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-400/40 focus:border-brand-400 bg-gray-50"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">
                    Number of Guests
                  </label>
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setGuests(Math.max(1, guests - 1))}
                      className="w-10 h-10 flex items-center justify-center rounded-lg border border-gray-200 hover:border-brand-400 text-gray-600 hover:text-brand-500 transition-colors"
                    >
                      −
                    </button>
                    <span className="w-12 text-center text-lg font-semibold text-charcoal">
                      {guests}
                    </span>
                    <button
                      type="button"
                      onClick={() => setGuests(Math.min(20, guests + 1))}
                      className="w-10 h-10 flex items-center justify-center rounded-lg border border-gray-200 hover:border-brand-400 text-gray-600 hover:text-brand-500 transition-colors"
                    >
                      +
                    </button>
                  </div>
                </div>
                <button
                  type="submit"
                  className="w-full py-3.5 text-base font-semibold text-charcoal bg-brand-400 rounded-full hover:bg-brand-300 transition-all shadow-lg shadow-brand-400/25 mt-2"
                >
                  Find a Table
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
