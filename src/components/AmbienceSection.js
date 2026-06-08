import Image from "next/image";

export default function AmbienceSection() {
  return (
    <section className="py-20 md:py-28 bg-charcoal relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-[0.04]">
        <div className="h-full w-full" style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")" }} />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Image */}
          <div className="relative">
            <div className="relative h-[300px] sm:h-[400px] lg:h-[500px] rounded-2xl overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&auto=format&fit=crop&q=80"
                alt="Restaurant interior"
                fill
                className="object-cover"
              />
            </div>
            {/* Decorative element */}
            <div className="absolute -bottom-4 -right-4 w-24 h-24 border-2 border-brand-400/40 rounded-2xl -z-10" />
            <div className="absolute -top-4 -left-4 w-24 h-24 border-2 border-brand-400/40 rounded-2xl -z-10" />
          </div>

          {/* Content */}
          <div>
            <span className="text-xs md:text-sm tracking-[0.3em] uppercase text-brand-400 font-medium">
              The Experience
            </span>
            <h2 className="mt-3 text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-white leading-tight">
              An Evening to
              <span className="block text-brand-400">Remember</span>
            </h2>
            <p className="mt-6 text-gray-400 leading-relaxed text-sm sm:text-base">
              Step into an ambiance of refined elegance where soft lighting, warm tones, and
              curated music create the perfect backdrop for an unforgettable meal.
            </p>

            <div className="mt-10 grid grid-cols-2 gap-6">
              {[
                { number: "15+", label: "Years of Excellence" },
                { number: "200+", label: "Wine Selections" },
                { number: "4.9", label: "Star Rating" },
                { number: "50K+", label: "Happy Guests" },
              ].map((stat) => (
                <div key={stat.label}>
                  <span className="text-3xl sm:text-4xl font-serif font-bold text-brand-400">
                    {stat.number}
                  </span>
                  <p className="text-xs sm:text-sm text-gray-500 mt-1">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
