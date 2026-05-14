import { useMemo, useState } from "react";
import { Link } from "react-router";
import { motion } from "motion/react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { ANIMATION_CONFIG } from "../config/animationConfig";
import { products, shopFilters } from "../data/catalog";
import { formatCurrency } from "../utils/formatCurrency";

export function Shop() {
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [activeWeave, setActiveWeave] = useState<string | null>(null);
  const [activeColor, setActiveColor] = useState<string | null>(null);
  const [activeFilterGroup, setActiveFilterGroup] = useState<
    "categories" | "weaves" | "colors"
  >("categories");
  const [sort, setSort] = useState("featured");

  const filtersActive = Boolean(activeCategory || activeWeave || activeColor);

  const filteredProducts = useMemo(() => {
    let list = [...products];

    if (activeCategory) {
      list = list.filter((product) => product.category === activeCategory);
    }
    if (activeWeave) {
      list = list.filter((product) => product.weave === activeWeave);
    }
    if (activeColor) {
      list = list.filter((product) => product.color === activeColor);
    }

    if (sort === "price-asc") {
      list.sort((a, b) => a.price - b.price);
    }
    if (sort === "price-desc") {
      list.sort((a, b) => b.price - a.price);
    }

    return list;
  }, [activeCategory, activeWeave, activeColor, sort]);

  const chipClass = (active: boolean) =>
    `text-xs uppercase tracking-[0.2em] border px-3 py-1.5 transition-colors ${
      active
        ? "border-gray-900 bg-gray-900 text-white"
        : "border-gray-200 text-gray-600 hover:border-gray-900"
    }`;

  const groupChipClass = (active: boolean) =>
    `text-[11px] uppercase tracking-[0.25em] border px-3 py-2 transition-colors ${
      active
        ? "border-gray-900 text-gray-900"
        : "border-gray-200 text-gray-500 hover:border-gray-900 hover:text-gray-900"
    }`;

  return (
    <div className="w-full bg-[#FDFCFB] min-h-screen pt-28 pb-32">
      <section className="max-w-[1600px] mx-auto px-6 lg:px-12">
        <motion.div
          initial={ANIMATION_CONFIG.presets.slideUpBlur.initial}
          animate={ANIMATION_CONFIG.presets.slideUpBlur.animate}
          transition={{
            duration: ANIMATION_CONFIG.duration.slow,
            ease: ANIMATION_CONFIG.easing.default,
          }}
        >
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-gray-500 mb-4">Shop</p>
              <h1 className="text-5xl md:text-6xl font-serif text-gray-900">Signature Sarees</h1>
              <p className="mt-4 max-w-xl text-sm md:text-base text-gray-600 font-light leading-relaxed">
                Explore our current edit of handwoven sarees. Each piece is crafted by artisan families and curated for
                modern ceremonial dressing.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row sm:items-center gap-3">
              <select
                value={sort}
                onChange={(event) => setSort(event.target.value)}
                className="text-xs uppercase tracking-[0.3em] border border-gray-300 px-4 py-2 bg-white hover:border-gray-900 transition-colors"
              >
                <option value="featured">Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
              <button
                onClick={() => {
                  setActiveCategory(null);
                  setActiveWeave(null);
                  setActiveColor(null);
                }}
                disabled={!filtersActive}
                className={`text-xs uppercase tracking-[0.3em] border px-4 py-2 transition-colors ${
                  filtersActive
                    ? "border-gray-900 hover:border-gray-900"
                    : "border-gray-200 text-gray-400 cursor-not-allowed"
                }`}
              >
                Clear filters
              </button>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: ANIMATION_CONFIG.movement.medium, filter: `blur(${ANIMATION_CONFIG.blur.medium})` }}
          whileInView={{ opacity: 1, y: 0, filter: `blur(${ANIMATION_CONFIG.blur.none})` }}
          transition={{ duration: ANIMATION_CONFIG.duration.normal, ease: ANIMATION_CONFIG.easing.default }}
          viewport={{ once: ANIMATION_CONFIG.viewport.triggerOnce, amount: ANIMATION_CONFIG.viewport.amountMedium }}
          className="mt-10 space-y-6"
        >
          <div className="flex flex-col gap-4">
            <div className="flex flex-wrap items-center gap-3">
              <span className="text-xs uppercase tracking-[0.3em] text-gray-400">Filters</span>
              <button
                className={groupChipClass(activeFilterGroup === "categories")}
                onClick={() => setActiveFilterGroup("categories")}
                aria-pressed={activeFilterGroup === "categories"}
              >
                Categories
              </button>
              <button
                className={groupChipClass(activeFilterGroup === "weaves")}
                onClick={() => setActiveFilterGroup("weaves")}
                aria-pressed={activeFilterGroup === "weaves"}
              >
                Weaves
              </button>
              <button
                className={groupChipClass(activeFilterGroup === "colors")}
                onClick={() => setActiveFilterGroup("colors")}
                aria-pressed={activeFilterGroup === "colors"}
              >
                Colors
              </button>
            </div>
            {activeFilterGroup === "categories" && (
              <div className="flex flex-wrap items-center gap-3">
                <span className="text-xs uppercase tracking-[0.3em] text-gray-400">Categories</span>
                {shopFilters.categories.map((category) => (
                  <button
                    key={category}
                    className={chipClass(activeCategory === category)}
                    onClick={() =>
                      setActiveCategory(activeCategory === category ? null : category)
                    }
                    aria-pressed={activeCategory === category}
                  >
                    {category}
                  </button>
                ))}
              </div>
            )}
            {activeFilterGroup === "weaves" && (
              <div className="flex flex-wrap items-center gap-3">
                <span className="text-xs uppercase tracking-[0.3em] text-gray-400">Weaves</span>
                {shopFilters.weaves.map((weave) => (
                  <button
                    key={weave}
                    className={chipClass(activeWeave === weave)}
                    onClick={() => setActiveWeave(activeWeave === weave ? null : weave)}
                    aria-pressed={activeWeave === weave}
                  >
                    {weave}
                  </button>
                ))}
              </div>
            )}
            {activeFilterGroup === "colors" && (
              <div className="flex flex-wrap items-center gap-3">
                <span className="text-xs uppercase tracking-[0.3em] text-gray-400">Colors</span>
                {shopFilters.colors.map((color) => (
                  <button
                    key={color}
                    className={chipClass(activeColor === color)}
                    onClick={() => setActiveColor(activeColor === color ? null : color)}
                    aria-pressed={activeColor === color}
                  >
                    {color}
                  </button>
                ))}
              </div>
            )}
            <p className="text-xs uppercase tracking-[0.3em] text-gray-400">
              {filteredProducts.length} pieces
            </p>
          </div>
        </motion.div>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.length === 0 ? (
            <div className="col-span-full border border-gray-100 bg-white p-10 text-center text-sm text-gray-600 font-light">
              No pieces match your filters. Try clearing a filter to see more.
            </div>
          ) : (
            filteredProducts.map((product, index) => (
            <motion.article
              key={product.id}
              initial={{
                opacity: 0,
                y: ANIMATION_CONFIG.movement.large,
                filter: `blur(${ANIMATION_CONFIG.blur.heavy})`,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
                filter: `blur(${ANIMATION_CONFIG.blur.none})`,
              }}
              transition={{
                duration: ANIMATION_CONFIG.duration.medium,
                ease: ANIMATION_CONFIG.easing.default,
                delay: index * ANIMATION_CONFIG.stagger.small,
              }}
              viewport={{ once: ANIMATION_CONFIG.viewport.triggerOnce, amount: ANIMATION_CONFIG.viewport.amountSmall }}
              className="group"
            >
              <Link to={`/product/${product.id}`} className="block">
                <div className="relative overflow-hidden bg-gray-100 aspect-[3/4]">
                  <ImageWithFallback
                    src={product.image}
                    alt={product.title}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-500" />
                </div>
                <div className="mt-5 flex items-start justify-between">
                  <div>
                    <h3 className="font-serif text-2xl text-gray-900">{product.title}</h3>
                    <p className="text-xs uppercase tracking-[0.2em] text-gray-500 mt-2">
                      {product.collection} · {product.weave}
                    </p>
                  </div>
                  <span className="text-sm text-gray-700 font-light">{formatCurrency(product.price)}</span>
                </div>
              </Link>
            </motion.article>
            ))
          )}
        </div>

        <motion.div
          initial={{ opacity: 0, y: ANIMATION_CONFIG.movement.medium }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: ANIMATION_CONFIG.duration.slow, ease: ANIMATION_CONFIG.easing.default }}
          viewport={{ once: ANIMATION_CONFIG.viewport.triggerOnce, amount: ANIMATION_CONFIG.viewport.amountMedium }}
          className="mt-24 bg-white border border-gray-100 p-10 md:p-14 flex flex-col lg:flex-row items-center justify-between gap-8"
        >
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-gray-500">Atelier Service</p>
            <h2 className="text-3xl md:text-4xl font-serif text-gray-900 mt-3">Private Styling Appointments</h2>
            <p className="text-sm text-gray-600 font-light mt-4 max-w-xl">
              Reserve a virtual or in-studio consultation with our drape specialists. We will curate pieces based on your
              ceremony, palette, and styling preferences.
            </p>
          </div>
          <button className="text-xs uppercase tracking-[0.3em] border border-gray-900 px-6 py-3 hover:bg-gray-900 hover:text-white transition-colors">
            Book an Appointment
          </button>
        </motion.div>
      </section>
    </div>
  );
}
