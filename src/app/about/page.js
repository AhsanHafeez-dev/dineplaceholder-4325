import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Image from "next/image";
import Link from "next/link";

export default function AboutPage() {
  return (
    <>
      <Header />
      <main>
        {/* Hero */}
        <section className="relative pt-20 md:pt-24 pb-16 bg-charcoal overflow-hidden">
          <div className="absolute inset-0 opacity-20">
            <Image
              src="https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?w=1600&auto=format&fit=crop&q=80"
              alt=""
              fill
              className="object-cover"
            />
          </div>
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-10">
            <span className="text-xs md:text-sm tracking-[0.3em] uppercase text-brand-400 font-medium">
              Our Story
            </span>
            <h1 className="mt-3 text-4xl sm:text-5xl md:text-6xl font-serif font-bold text-white">
              About La Maison
            </h1>
          </div>
        </section>

        {/* Story */}
        <section className="py-16 md:py-24 bg-warm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
              <div className="relative">
                <div className="relative h-[300px] sm:h-[400px] rounded-2xl overflow-hidden">
                  <Image
                    src="https://images.unsplash.com/photo-1550966871-3ed3cdb51f3a?w=800&auto=format&fit=crop&q=80"
                    alt="Chef at work"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="absolute -bottom-4 -right-4 w-24 h-24 border-2 border-brand-400/40 rounded-2xl -z-10" />
              </div>
              <div>
                <h2 className="text-3xl sm:text-4xl font-serif font-bold text-charcoal leading-tight">
                  A Passion for
                  <span className="block text-brand-500">Gastronomy</span>
                </h2>
                <div className="mt-6 space-y-4 text-gray-600 text-sm sm:text-base leading-relaxed">
                  <p>
                    Founded in 2010 by Chef Antoine Moreau, La Maison was born from a vision to create
                    a dining experience that transcends the ordinary. Trained in the kitchens of Paris
                    and Lyon, Chef Moreau brings decades of expertise to every plate.
                  </p>
                  <p>
                    Our philosophy is simple: source the finest seasonal ingredients, honor traditional
                    techniques, and present them with modern elegance. Every dish tells a story of
                    craftsmanship and dedication.
                  </p>
                  <p>
                    From our intimate dining room to our seasonal tasting menus, every detail is
                    designed to transport you on a culinary journey. We believe that great food is
                    meant to be shared, savored, and remembered.
                  </p>
                </div>
                <div className="mt-8 flex items-center gap-4">
                  <div className="w-16 h-[2px] bg-brand-400" />
                  <span className="text-sm text-brand-600 font-medium italic">
                    &mdash; Chef Antoine Moreau
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Team */}
        <section className="py-20 bg-surface">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-14">
              <span className="text-xs md:text-sm tracking-[0.3em] uppercase text-brand-600 font-medium">
                Our Team
              </span>
              <h2 className="mt-3 text-3xl sm:text-4xl font-serif font-bold text-charcoal">
                Meet the Culinary Artists
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
              {[
                { name: "Antoine Moreau", role: "Executive Chef", image: "https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=400&auto=format&fit=crop&q=80" },
                { name: "Maria Santos", role: "Head Pastry Chef", image: "https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?w=400&auto=format&fit=crop&q=80" },
                { name: "David Kim", role: "Sous Chef", image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&auto=format&fit=crop&q=80" },
                { name: "Sophie Laurent", role: "Sommelier", image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&auto=format&fit=crop&q=80" },
              ].map((member) => (
                <div key={member.name} className="text-center group">
                  <div className="relative w-48 h-48 mx-auto rounded-full overflow-hidden mb-4 ring-2 ring-brand-200/50 group-hover:ring-brand-400 transition-all">
                    <Image
                      src={member.image}
                      alt={member.name}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <h3 className="text-lg font-serif font-semibold text-charcoal">{member.name}</h3>
                  <p className="text-sm text-gray-500">{member.role}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-20 bg-charcoal relative overflow-hidden">
          <div className="absolute inset-0 opacity-[0.03]">
            <div className="h-full w-full" style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")" }} />
          </div>
          <div className="relative z-10 max-w-3xl mx-auto px-4 text-center">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-white leading-tight">
              Ready to Experience
              <span className="block text-brand-400">La Maison?</span>
            </h2>
            <p className="mt-4 text-gray-400 max-w-lg mx-auto">
              Join us for an evening of culinary excellence. Reserve your table today.
            </p>
            <Link
              href="/reservations"
              className="inline-flex mt-8 px-8 py-3.5 text-base font-semibold text-charcoal bg-brand-400 rounded-full hover:bg-brand-300 transition-all shadow-xl shadow-brand-400/25"
            >
              Reserve a Table
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
