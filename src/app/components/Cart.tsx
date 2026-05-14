import { motion } from "motion/react";
import { Link } from "react-router";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { ANIMATION_CONFIG } from "../config/animationConfig";
import { formatCurrency } from "../utils/formatCurrency";
import { useCart } from "../context/CartContext";

export function Cart() {
  const { items, updateQuantity, removeItem } = useCart();
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = subtotal >= 1000 ? 0 : 45;
  const tax = Math.round(subtotal * 0.08);
  const total = subtotal + shipping + tax;

  return (
    <div className="w-full bg-[#FDFCFB] min-h-screen pt-28 pb-32">
      <section className="max-w-[1600px] mx-auto px-6 lg:px-12">
        <motion.div
          initial={ANIMATION_CONFIG.presets.slideUpBlur.initial}
          animate={ANIMATION_CONFIG.presets.slideUpBlur.animate}
          transition={{ duration: ANIMATION_CONFIG.duration.slow, ease: ANIMATION_CONFIG.easing.default }}
          className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6"
        >
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-gray-500 mb-4">Cart</p>
            <h1 className="text-5xl md:text-6xl font-serif text-gray-900">Your Atelier Bag</h1>
            <p className="mt-4 text-sm md:text-base text-gray-600 font-light leading-relaxed max-w-xl">
              Review your selections and confirm your styling preferences before checkout.
            </p>
          </div>
          <Link
            to="/shop"
            className="text-xs uppercase tracking-[0.3em] border-b border-gray-900 pb-1 hover:text-gray-600 hover:border-gray-600 transition-colors"
          >
            Continue Shopping
          </Link>
        </motion.div>

        <div className="mt-16 grid grid-cols-1 lg:grid-cols-[1.2fr_0.8fr] gap-10">
          <div className="space-y-6">
            {items.length === 0 ? (
              <div className="border border-gray-100 bg-white p-10 text-center">
                <p className="text-sm text-gray-600 font-light">Your cart is empty.</p>
                <Link
                  to="/shop"
                  className="mt-4 inline-block text-xs uppercase tracking-[0.3em] border-b border-gray-900 pb-1"
                >
                  Continue Shopping
                </Link>
              </div>
            ) : (
              items.map((item, index) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: ANIMATION_CONFIG.movement.medium }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: ANIMATION_CONFIG.duration.normal,
                    ease: ANIMATION_CONFIG.easing.default,
                    delay: index * ANIMATION_CONFIG.stagger.small,
                  }}
                  viewport={{ once: ANIMATION_CONFIG.viewport.triggerOnce, amount: ANIMATION_CONFIG.viewport.amountSmall }}
                  className="border border-gray-100 bg-white p-6 md:p-8 flex flex-col md:flex-row gap-6"
                >
                  <div className="w-full md:w-40 h-52 overflow-hidden bg-gray-100">
                    <ImageWithFallback src={item.image} alt={item.title} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="text-2xl font-serif text-gray-900">{item.title}</h3>
                        <p className="text-xs uppercase tracking-[0.2em] text-gray-500 mt-2">
                          {item.weave} · {item.color}
                        </p>
                      </div>
                      <span className="text-sm text-gray-700 font-light">{formatCurrency(item.price)}</span>
                    </div>
                    <div className="mt-6 flex items-center gap-4">
                      <div className="flex items-center border border-gray-200">
                        <button
                          className="px-3 py-2 text-sm disabled:opacity-40"
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          disabled={item.quantity <= 1}
                        >
                          -
                        </button>
                        <span className="px-4 text-sm">{item.quantity}</span>
                        <button
                          className="px-3 py-2 text-sm"
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        >
                          +
                        </button>
                      </div>
                      <button
                        className="text-xs uppercase tracking-[0.3em] text-gray-500 hover:text-gray-900"
                        onClick={() => removeItem(item.id)}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))
            )}
          </div>

          <motion.div
            initial={{ opacity: 0, y: ANIMATION_CONFIG.movement.medium }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: ANIMATION_CONFIG.duration.normal, ease: ANIMATION_CONFIG.easing.default }}
            viewport={{ once: ANIMATION_CONFIG.viewport.triggerOnce, amount: ANIMATION_CONFIG.viewport.amountMedium }}
            className="border border-gray-100 bg-white p-6 md:p-8 h-fit"
          >
            <h2 className="text-2xl font-serif text-gray-900">Order Summary</h2>
            <div className="mt-6 space-y-4 text-sm text-gray-600 font-light">
              <div className="flex items-center justify-between">
                <span>Subtotal</span>
                <span>{formatCurrency(subtotal)}</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Shipping</span>
                <span>{shipping === 0 ? "Complimentary" : formatCurrency(shipping)}</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Estimated tax</span>
                <span>{formatCurrency(tax)}</span>
              </div>
              <div className="border-t border-gray-200 pt-4 flex items-center justify-between text-gray-900 font-medium">
                <span>Total</span>
                <span>{formatCurrency(total)}</span>
              </div>
            </div>
            <button className="mt-8 w-full bg-[#111111] text-white py-4 text-xs uppercase tracking-[0.3em] hover:bg-gray-800 transition-colors">
              Proceed to Checkout
            </button>
            <p className="text-xs text-gray-500 mt-4 text-center">
              Complimentary shipping for orders over {formatCurrency(1000)}.
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
