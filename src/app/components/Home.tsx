import { Link } from "react-router";
import { Play } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { motion } from "motion/react";
import { ANIMATION_CONFIG } from "../config/animationConfig";
import { featuredProducts } from "../data/catalog";
import { formatCurrency } from "../utils/formatCurrency";

export function Home() {
  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative h-screen w-full overflow-hidden bg-black">
        <motion.div 
          initial={{ scale: 1.05, opacity: 0.8 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: ANIMATION_CONFIG.duration.slower, ease: ANIMATION_CONFIG.easing.default }}
          className="absolute inset-0"
        >
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1716504628105-bd76d91e85f2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBzYXJlZSUyMGVsZWdhbnQlMjBkcmFwZSUyMHBvcnRyYWl0fGVufDF8fHx8MTc3ODc2Mzg3N3ww&ixlib=rb-4.1.0&q=80&w=1080"
            alt="The Art of the Drape"
            className="w-full h-full object-cover object-[50%_30%] opacity-80"
          />
        </motion.div>
        
        {/* Subtle Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/60" />

        <div className="absolute inset-0 flex flex-col items-center justify-center text-white px-4">
          <motion.h1 
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: ANIMATION_CONFIG.duration.slow, delay: 0.5, ease: ANIMATION_CONFIG.easing.default }}
            className="text-6xl md:text-8xl lg:text-9xl font-serif text-center font-light tracking-tight mb-6"
          >
            The Art of the Drape
          </motion.h1>
          <motion.p 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: ANIMATION_CONFIG.duration.slow, delay: 0.8, ease: ANIMATION_CONFIG.easing.default }}
            className="text-sm md:text-base tracking-[0.3em] uppercase font-light text-white/80"
          >
            Spring / Summer 2026 Collection
          </motion.p>
        </div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: ANIMATION_CONFIG.duration.slow, delay: 1.5 }}
          className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4"
        >
          <span className="text-[10px] uppercase tracking-[0.2em] text-white/60">Scroll to explore</span>
          <div className="w-[1px] h-12 bg-gradient-to-b from-white/60 to-transparent" />
        </motion.div>
      </section>

      {/* Editorial Quote Section */}
      <motion.section 
        initial={ANIMATION_CONFIG.presets.slideUpBlur.initial}
        whileInView={ANIMATION_CONFIG.presets.slideUpBlur.animate}
        transition={{ 
          duration: ANIMATION_CONFIG.duration.slow, 
          ease: ANIMATION_CONFIG.easing.default 
        }}
        viewport={{ 
          once: ANIMATION_CONFIG.viewport.triggerOnce, 
          amount: ANIMATION_CONFIG.viewport.amountLarge 
        }}
        className="py-32 px-6 lg:px-12 max-w-4xl mx-auto text-center"
      >
        <h2 className="text-3xl md:text-5xl font-serif leading-relaxed text-gray-900">
          "Elegance is not about being noticed, it's about being remembered. Our sarees are woven with history, ready to be worn by the modern muse."
        </h2>
      </motion.section>

      {/* Collection Grid - Bento Box / Masonry mix */}
      <section className="max-w-[1600px] mx-auto px-6 lg:px-12 pb-32">
        <div className="flex justify-between items-end mb-16">
          <div>
            <h3 className="text-sm tracking-[0.3em] uppercase text-gray-500 mb-4">Curated Selection</h3>
            <h2 className="text-4xl md:text-5xl font-serif text-gray-900">The Heritage Edit</h2>
          </div>
          <Link to="/shop" className="hidden md:inline-block border-b border-gray-900 pb-1 text-sm tracking-widest uppercase hover:text-gray-600 hover:border-gray-600 transition-colors">
            View All
          </Link>
        </div>

        {/* Custom CSS Grid for Bento Box */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6 auto-rows-[300px] md:auto-rows-[400px]">
          {featuredProducts.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ 
                opacity: 0, 
                y: ANIMATION_CONFIG.movement.large, 
                filter: `blur(${ANIMATION_CONFIG.blur.heavy})` 
              }}
              whileInView={{ 
                opacity: 1, 
                y: 0, 
                filter: `blur(${ANIMATION_CONFIG.blur.none})` 
              }}
              transition={{ 
                duration: ANIMATION_CONFIG.duration.medium, 
                ease: ANIMATION_CONFIG.easing.default,
                delay: index * ANIMATION_CONFIG.stagger.medium
              }}
              viewport={{ 
                once: ANIMATION_CONFIG.viewport.triggerOnce, 
                amount: ANIMATION_CONFIG.viewport.amountSmall 
              }}
            >
              <Link 
                to={`/product/${product.id}`}
                className={`group relative overflow-hidden bg-gray-100 flex flex-col h-full ${
                  product.colSpan === 2 ? 'md:col-span-2' : 'col-span-1'
                } ${
                  product.rowSpan === 2 ? 'row-span-2' : 'row-span-1'
                }`}
              >
                <div className="absolute inset-0 z-0">
                  <ImageWithFallback
                    src={product.image}
                    alt={product.title}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </div>
              
              {/* Overlay for hover state */}
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-500 z-10" />

              {/* Play icon for portrait items */}
              {product.type === "portrait" && (
                <div className="absolute bottom-6 right-6 z-20 w-12 h-12 rounded-full border border-white/50 backdrop-blur-sm flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-500">
                  <Play className="w-4 h-4 fill-white ml-1" />
                </div>
              )}

              {/* Product Info */}
              <div className="relative z-20 mt-auto p-6 md:p-8 flex justify-between items-end bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <div className="text-white">
                  <h4 className="font-serif text-2xl mb-2">{product.title}</h4>
                  {product.price > 0 && (
                    <p className="text-sm font-light tracking-wide">{formatCurrency(product.price)}</p>
                  )}
                </div>
              </div>
            </Link>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}