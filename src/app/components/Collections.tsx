import { Link } from "react-router";
import { motion } from "motion/react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { ANIMATION_CONFIG } from "../config/animationConfig";
import { collections } from "../data/catalog";

export function Collections() {
  return (
    <div className="w-full bg-[#FDFCFB] min-h-screen pt-28 pb-32">
      <section className="max-w-[1600px] mx-auto px-6 lg:px-12">
        <motion.div
          initial={ANIMATION_CONFIG.presets.slideUpBlur.initial}
          animate={ANIMATION_CONFIG.presets.slideUpBlur.animate}
          transition={{ duration: ANIMATION_CONFIG.duration.slow, ease: ANIMATION_CONFIG.easing.default }}
          className="grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] gap-10 items-center"
        >
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-gray-500 mb-4">Collections</p>
            <h1 className="text-5xl md:text-6xl font-serif text-gray-900">Curated Editions</h1>
            <p className="mt-4 text-sm md:text-base text-gray-600 font-light leading-relaxed max-w-xl">
              Each collection is a focused narrative of craft, color, and ceremony. Explore the edits that define the
              VAYAM atelier.
            </p>
          </div>
          <div className="relative h-[320px] md:h-[420px]">
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1716504628105-bd76d91e85f2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBzYXJlZSUyMGVsZWdhbnQlMjBkcmFwZSUyMHBvcnRyYWl0fGVufDF8fHx8MTc3ODc2Mzg3N3ww&ixlib=rb-4.1.0&q=80&w=1080"
              alt="Collection hero"
              className="w-full h-full object-cover rounded-sm"
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-black/40 via-transparent to-transparent" />
          </div>
        </motion.div>

        <div className="mt-16 grid grid-cols-1 lg:grid-cols-2 gap-8">
          {collections.map((collection, index) => (
            <motion.article
              key={collection.id}
              initial={{ opacity: 0, y: ANIMATION_CONFIG.movement.large, filter: `blur(${ANIMATION_CONFIG.blur.medium})` }}
              whileInView={{ opacity: 1, y: 0, filter: `blur(${ANIMATION_CONFIG.blur.none})` }}
              transition={{
                duration: ANIMATION_CONFIG.duration.medium,
                ease: ANIMATION_CONFIG.easing.default,
                delay: index * ANIMATION_CONFIG.stagger.small,
              }}
              viewport={{ once: ANIMATION_CONFIG.viewport.triggerOnce, amount: ANIMATION_CONFIG.viewport.amountSmall }}
              className="group relative overflow-hidden border border-gray-100 bg-white"
            >
              <div className="relative h-[320px]">
                <ImageWithFallback
                  src={collection.image}
                  alt={collection.title}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 text-white">
                  <p className="text-xs uppercase tracking-[0.3em] text-white/70">{collection.season}</p>
                  <h2 className="text-3xl font-serif mt-2">{collection.title}</h2>
                </div>
              </div>
              <div className="p-6 md:p-8">
                <p className="text-sm text-gray-600 font-light leading-relaxed">
                  {collection.description}
                </p>
                <div className="mt-6 flex items-center justify-between text-xs uppercase tracking-[0.2em] text-gray-500">
                  <span>{collection.pieceCount}</span>
                  <span>{collection.tone}</span>
                </div>
                <div className="mt-6">
                  <Link
                    to="/shop"
                    className="text-xs uppercase tracking-[0.3em] border-b border-gray-900 pb-1 hover:text-gray-600 hover:border-gray-600 transition-colors"
                  >
                    Explore
                  </Link>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: ANIMATION_CONFIG.movement.medium }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: ANIMATION_CONFIG.duration.slow, ease: ANIMATION_CONFIG.easing.default }}
          viewport={{ once: ANIMATION_CONFIG.viewport.triggerOnce, amount: ANIMATION_CONFIG.viewport.amountMedium }}
          className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {[
            {
              label: "Palette",
              title: "Neutral Golds",
              description: "Refined tones that elevate ceremony dressing without overpowering the silhouette.",
            },
            {
              label: "Weave",
              title: "Sculpted Borders",
              description: "Architectural borders inspired by temple carvings and classical geometry.",
            },
            {
              label: "Finish",
              title: "Soft Sheen",
              description: "A light-catching finish that photographs beautifully across day and evening light.",
            },
          ].map((feature) => (
            <div key={feature.title} className="border border-gray-100 bg-white p-6 md:p-8">
              <p className="text-xs uppercase tracking-[0.3em] text-gray-500">{feature.label}</p>
              <h3 className="text-2xl font-serif text-gray-900 mt-4">{feature.title}</h3>
              <p className="text-sm text-gray-600 font-light mt-3 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </motion.div>
      </section>
    </div>
  );
}
