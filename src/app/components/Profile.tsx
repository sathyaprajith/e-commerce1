import { motion } from "motion/react";
import { Link } from "react-router";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { ANIMATION_CONFIG } from "../config/animationConfig";
import { profileAppointments, profileOrders, profileOverview, savedItems } from "../data/catalog";
import { formatCurrency } from "../utils/formatCurrency";

export function Profile() {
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
            <p className="text-xs uppercase tracking-[0.3em] text-gray-500 mb-4">Profile</p>
            <h1 className="text-5xl md:text-6xl font-serif text-gray-900">Welcome, {profileOverview.name}</h1>
            <p className="mt-4 text-sm md:text-base text-gray-600 font-light leading-relaxed max-w-xl">
              {profileOverview.tier} since {profileOverview.memberSince}. Manage your appointments, orders, and saved
              pieces.
            </p>
          </div>
          <div className="border border-gray-100 bg-white px-6 py-4 text-sm text-gray-600 font-light">
            <p className="text-xs uppercase tracking-[0.3em] text-gray-400">Atelier Points</p>
            <p className="text-2xl font-serif text-gray-900 mt-2">{profileOverview.points}</p>
            <p className="text-xs text-gray-500 mt-1">Rewards available</p>
          </div>
        </motion.div>

        <div className="mt-16 grid grid-cols-1 lg:grid-cols-[1.1fr_1fr] gap-8">
          <motion.div
            initial={{ opacity: 0, y: ANIMATION_CONFIG.movement.medium }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: ANIMATION_CONFIG.duration.normal, ease: ANIMATION_CONFIG.easing.default }}
            viewport={{ once: ANIMATION_CONFIG.viewport.triggerOnce, amount: ANIMATION_CONFIG.viewport.amountMedium }}
            className="space-y-8"
          >
            <div className="border border-gray-100 bg-white p-6 md:p-8">
              <h2 className="text-2xl font-serif text-gray-900">Account Details</h2>
              <div className="mt-4 text-sm text-gray-600 font-light space-y-2">
                <p>Email: {profileOverview.email}</p>
                <p>Preferred stylist: Maya Rao</p>
                <p>Primary location: Chennai Atelier</p>
              </div>
              <div className="mt-6 flex gap-4">
                <button className="text-xs uppercase tracking-[0.3em] border border-gray-300 px-4 py-2 hover:border-gray-900 transition-colors">
                  Edit Profile
                </button>
                <button className="text-xs uppercase tracking-[0.3em] border border-gray-300 px-4 py-2 hover:border-gray-900 transition-colors">
                  Manage Preferences
                </button>
              </div>
            </div>

            <div className="border border-gray-100 bg-white p-6 md:p-8">
              <h2 className="text-2xl font-serif text-gray-900">Upcoming Appointments</h2>
              <div className="mt-4 space-y-4 text-sm text-gray-600 font-light">
                {profileAppointments.map((appointment, index) => (
                  <div
                    key={appointment.id}
                    className={`flex items-center justify-between ${
                      index === profileAppointments.length - 1 ? "" : "border-b border-gray-100 pb-4"
                    }`}
                  >
                    <div>
                      <p className="text-xs uppercase tracking-[0.3em] text-gray-400">{appointment.label}</p>
                      <p className="text-gray-900 font-serif text-lg mt-2">
                        {appointment.date} · {appointment.time}
                      </p>
                    </div>
                    <button className="text-xs uppercase tracking-[0.3em] border border-gray-300 px-3 py-2 hover:border-gray-900 transition-colors">
                      {appointment.action}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: ANIMATION_CONFIG.movement.medium }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: ANIMATION_CONFIG.duration.normal, ease: ANIMATION_CONFIG.easing.default }}
            viewport={{ once: ANIMATION_CONFIG.viewport.triggerOnce, amount: ANIMATION_CONFIG.viewport.amountMedium }}
            className="space-y-8"
          >
            <div className="border border-gray-100 bg-white p-6 md:p-8">
              <h2 className="text-2xl font-serif text-gray-900">Recent Orders</h2>
              <div className="mt-4 space-y-4 text-sm text-gray-600 font-light">
                {profileOrders.map((order) => (
                  <div key={order.id} className="flex items-center justify-between border-b border-gray-100 pb-4 last:border-b-0 last:pb-0">
                    <div>
                      <p className="text-xs uppercase tracking-[0.3em] text-gray-400">Order {order.id}</p>
                      <p className="text-gray-900 font-serif text-lg mt-2">{formatCurrency(order.total)}</p>
                      <p className="text-xs text-gray-500 mt-1">{order.status} · {order.date}</p>
                    </div>
                    <button className="text-xs uppercase tracking-[0.3em] border border-gray-300 px-3 py-2 hover:border-gray-900 transition-colors">
                      Track
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div className="border border-gray-100 bg-white p-6 md:p-8">
              <h2 className="text-2xl font-serif text-gray-900">Saved Pieces</h2>
              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {savedItems.map((item) => (
                  <Link key={item.id} to={`/product/${item.id}`} className="group">
                    <div className="relative overflow-hidden bg-gray-100 aspect-[3/4]">
                      <ImageWithFallback
                        src={item.image}
                        alt={item.title}
                        className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                    </div>
                    <p className="mt-3 text-sm font-serif text-gray-900">{item.title}</p>
                    <p className="text-xs uppercase tracking-[0.2em] text-gray-500">{item.collection}</p>
                  </Link>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
