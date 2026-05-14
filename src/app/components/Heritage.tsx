import { motion } from "motion/react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { ANIMATION_CONFIG } from "../config/animationConfig";
import { heritageMilestones, heritagePillars } from "../data/catalog";

export function Heritage() {
  return (
    <div className="w-full bg-[#FDFCFB] min-h-screen pt-28 pb-32">
      <section className="max-w-[1600px] mx-auto px-6 lg:px-12">
        <motion.div
          initial={ANIMATION_CONFIG.presets.slideUpBlur.initial}
          animate={ANIMATION_CONFIG.presets.slideUpBlur.animate}
          transition={{ duration: ANIMATION_CONFIG.duration.slow, ease: ANIMATION_CONFIG.easing.default }}
          className="grid grid-cols-1 lg:grid-cols-[1.1fr_1fr] gap-10 items-center"
        >
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-gray-500 mb-4">Heritage</p>
            <h1 className="text-5xl md:text-6xl font-serif text-gray-900">Woven Through Generations</h1>
            <p className="mt-4 text-sm md:text-base text-gray-600 font-light leading-relaxed max-w-xl">
              Our heritage is built on the hands of master weavers and the rituals of the loom. We honor centuries of
              craftsmanship while shaping the future of ceremonial dressing.
            </p>
          </div>
          <div className="relative h-[360px] md:h-[460px]">
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1749317776479-152916e4c158?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBzYXJlZSUyMGFydGlzYW4lMjBwb3J0cmFpdCUyMGxvb218ZW58MXx8fHwxNzc4NzYzODk5fDA&ixlib=rb-4.1.0&q=80&w=1080"
              alt="Heritage loom"
              className="w-full h-full object-cover rounded-sm"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/50 via-transparent to-transparent" />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: ANIMATION_CONFIG.movement.medium }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: ANIMATION_CONFIG.duration.slow, ease: ANIMATION_CONFIG.easing.default }}
          viewport={{ once: ANIMATION_CONFIG.viewport.triggerOnce, amount: ANIMATION_CONFIG.viewport.amountMedium }}
          className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {heritagePillars.map((pillar) => (
            <div key={pillar.title} className="border border-gray-100 bg-white p-6 md:p-8">
              <h3 className="text-2xl font-serif text-gray-900">{pillar.title}</h3>
              <p className="mt-3 text-sm text-gray-600 font-light leading-relaxed">{pillar.description}</p>
            </div>
          ))}
        </motion.div>

        <div className="mt-24 border-t border-gray-200">
          <div className="pt-12">
            <p className="text-xs uppercase tracking-[0.3em] text-gray-500">Timeline</p>
            <h2 className="text-4xl md:text-5xl font-serif text-gray-900 mt-4">Legacy in Motion</h2>
          </div>
          <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-10">
            {heritageMilestones.map((milestone, index) => (
              <motion.div
                key={milestone.year}
                initial={{ opacity: 0, y: ANIMATION_CONFIG.movement.medium, filter: `blur(${ANIMATION_CONFIG.blur.medium})` }}
                whileInView={{ opacity: 1, y: 0, filter: `blur(${ANIMATION_CONFIG.blur.none})` }}
                transition={{
                  duration: ANIMATION_CONFIG.duration.normal,
                  ease: ANIMATION_CONFIG.easing.default,
                  delay: index * ANIMATION_CONFIG.stagger.small,
                }}
                viewport={{ once: ANIMATION_CONFIG.viewport.triggerOnce, amount: ANIMATION_CONFIG.viewport.amountSmall }}
                className="border border-gray-100 bg-white p-6 md:p-8"
              >
                <p className="text-xs uppercase tracking-[0.3em] text-gray-400">{milestone.year}</p>
                <h3 className="text-2xl font-serif text-gray-900 mt-3">{milestone.title}</h3>
                <p className="text-sm text-gray-600 font-light mt-3 leading-relaxed">{milestone.description}</p>
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: ANIMATION_CONFIG.movement.medium }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: ANIMATION_CONFIG.duration.slow, ease: ANIMATION_CONFIG.easing.default }}
          viewport={{ once: ANIMATION_CONFIG.viewport.triggerOnce, amount: ANIMATION_CONFIG.viewport.amountMedium }}
          className="mt-24 bg-[#111111] text-[#FDFCFB] p-10 md:p-14 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8"
        >
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-gray-400">Atelier Heritage</p>
            <h2 className="text-3xl md:text-4xl font-serif mt-3">Commissioned Craft Stories</h2>
            <p className="text-sm text-gray-300 font-light mt-4 max-w-xl">
              Receive updates on limited-run heritage commissions, artisan interviews, and in-studio showcases.
            </p>
          </div>
          <button className="text-xs uppercase tracking-[0.3em] border border-[#FDFCFB] px-6 py-3 hover:bg-[#FDFCFB] hover:text-[#111111] transition-colors">
            Join the Heritage List
          </button>
        </motion.div>
      </section>
    </div>
  );
}
