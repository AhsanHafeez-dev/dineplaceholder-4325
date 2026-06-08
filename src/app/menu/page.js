import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Image from "next/image";

const menuCategories = [
  {
    name: "Starters",
    items: [
      { name: "Roasted Bone Marrow", description: "Parsley salad, toasted brioche, sea salt", price: "$18" },
      { name: "Tuna Tartare", description: "Avocado mousse, sesame crisps, yuzu dressing", price: "$22" },
      { name: "French Onion Soup", description: "Gruyère gratinée, caramelized onions, herb croutons", price: "$16" },
      { name: "Burrata", description: "Heirloom tomatoes, basil pesto, aged balsamic", price: "$19" },
    ],
  },
  {
    name: "Mains",
    items: [
      { name: "Wagyu Steak", description: "Prime Australian wagyu, truffle jus, roasted root vegetables", price: "$48" },
      { name: "Pan-Seared Salmon", description: "Lemon beurre blanc, asparagus, herb-crusted potatoes", price: "$36" },
      { name: "Herb-Roasted Chicken", description: "Free-range chicken, wild mushroom ragout, thyme jus", price: "$32" },
      { name: "Lamb Rack", description: "New Zealand lamb, mint chimichurri, gratin dauphinois", price: "$44" },
    ],
  },
  {
    name: "Pasta & Risotto",
    items: [
      { name: "Truffle Fettuccine", description: "Parmesan cream, black truffle shavings, chives", price: "$32" },
      { name: "Lobster Risotto", description: "Arborio rice, lobster tail, saffron, champagne cream", price: "$38" },
      { name: "Pappardelle Bolognese", description: "Slow-braised beef ragù, pecorino, fresh herbs", price: "$28" },
    ],
  },
  {
    name: "Desserts",
    items: [
      { name: "Crème Brûlée", description: "Madagascar vanilla bean, caramelized sugar, berries", price: "$14" },
      { name: "Chocolate Fondant", description: "Dark chocolate, salted caramel, vanilla ice cream", price: "$16" },
      { name: "Tiramisu", description: "Espresso-soaked ladyfingers, mascarpone, cocoa", price: "$15" },
    ],
  },
];

export default function MenuPage() {
  return (
    <>
      <Header />
      <main>
        {/* Hero */}
        <section className="relative pt-20 md:pt-24 pb-16 md:pb-20 bg-charcoal overflow-hidden">
          <div className="absolute inset-0 opacity-20">
            <Image
              src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=1600&auto=format&fit=crop&q=80"
              alt=""
              fill
              className="object-cover"
            />
          </div>
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-10">
            <span className="text-xs md:text-sm tracking-[0.3em] uppercase text-brand-400 font-medium">
              Curated with Passion
            </span>
            <h1 className="mt-3 text-4xl sm:text-5xl md:text-6xl font-serif font-bold text-white">
              Our Menu
            </h1>
            <p className="mt-4 text-gray-400 max-w-xl mx-auto text-sm sm:text-base">
              A carefully crafted selection of dishes that celebrate seasonal ingredients and culinary artistry.
            </p>
          </div>
        </section>

        {/* Menu Sections */}
        <section className="py-16 md:py-24 bg-warm">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            {menuCategories.map((category, idx) => (
              <div key={category.name} className={`${idx > 0 ? "mt-14" : ""}`}>
                <div className="flex items-center gap-4 mb-8">
                  <div className="h-px flex-1 bg-brand-200" />
                  <h2 className="text-2xl sm:text-3xl font-serif font-bold text-charcoal text-center">
                    {category.name}
                  </h2>
                  <div className="h-px flex-1 bg-brand-200" />
                </div>
                <div className="space-y-6">
                  {category.items.map((item) => (
                    <div
                      key={item.name}
                      className="flex items-start justify-between gap-4 pb-6 border-b border-brand-100/50 last:border-0"
                    >
                      <div>
                        <h3 className="text-lg sm:text-xl font-serif font-semibold text-charcoal">
                          {item.name}
                        </h3>
                        <p className="mt-1 text-sm text-gray-500">{item.description}</p>
                      </div>
                      <span className="text-lg font-semibold text-brand-600 shrink-0">
                        {item.price}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
