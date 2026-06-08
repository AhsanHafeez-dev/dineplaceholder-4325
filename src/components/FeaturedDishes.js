import Image from "next/image";
import Link from "next/link";

const dishes = [
  {
    name: "Wagyu Steak",
    description: "Prime Australian wagyu with truffle jus, roasted root vegetables, and red wine reduction.",
    price: "$48",
    image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=600&auto=format&fit=crop&q=80",
  },
  {
    name: "Lobster Bisque",
    description: "Velvety smooth lobster bisque finished with cognac cream and chive oil.",
    price: "$22",
    image: "https://images.unsplash.com/photo-1594756202469-9ff9799b2e4e?w=600&auto=format&fit=crop&q=80",
  },
  {
    name: "Truffle Pasta",
    description: "House-made fettuccine tossed in a rich parmesan cream with black truffle shavings.",
    price: "$32",
    image: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=600&auto=format&fit=crop&q=80",
  },
  {
    name: "Seared Salmon",
    description: "Atlantic salmon with lemon beurre blanc, asparagus, and herb-crusted potatoes.",
    price: "$36",
    image: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=600&auto=format&fit=crop&q=80",
  },
];

export default function FeaturedDishes() {
  return (
    <section className="py-20 md:py-28 bg-warm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-14">
          <span className="text-xs md:text-sm tracking-[0.3em] uppercase text-brand-600 font-medium">
            Signature Dishes
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-charcoal">
            From Our Kitchen
          </h2>
          <p className="mt-4 text-gray-600 max-w-xl mx-auto text-sm sm:text-base">
            Carefully curated dishes that showcase the best of seasonal ingredients and culinary craftsmanship.
          </p>
        </div>

        {/* Dishes Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {dishes.map((dish) => (
            <div
              key={dish.name}
              className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 hover:-translate-y-1"
            >
              <div className="relative h-56 overflow-hidden">
                <Image
                  src={dish.image}
                  alt={dish.name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                <span className="absolute bottom-3 right-3 px-3 py-1.5 bg-charcoal/80 backdrop-blur-sm text-white text-sm font-semibold rounded-full">
                  {dish.price}
                </span>
              </div>
              <div className="p-5">
                <h3 className="text-lg font-serif font-semibold text-charcoal mb-2">
                  {dish.name}
                </h3>
                <p className="text-sm text-gray-500 leading-relaxed">
                  {dish.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <Link
            href="/menu"
            className="inline-flex items-center gap-2 px-8 py-3.5 text-base font-semibold text-charcoal bg-brand-400 rounded-full hover:bg-brand-300 transition-all shadow-lg"
          >
            View Full Menu
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
