import { Outlet, Link, useLocation } from "react-router";
import { Search, ShoppingBag, User } from "lucide-react";
import { useCart } from "../context/CartContext";

export function Root() {
  const location = useLocation();
  const isHome = location.pathname === "/";
  const { cartCount } = useCart();

  return (
    <div className="min-h-screen bg-[#FDFCFB] text-gray-900 font-sans selection:bg-rose-100 selection:text-rose-900">
      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-colors duration-300 ${isHome ? 'bg-transparent text-white' : 'bg-[#FDFCFB]/80 backdrop-blur-md text-gray-900 border-b border-gray-100'}`}>
        <div className="max-w-[1600px] mx-auto px-6 lg:px-12">
          <div className="flex justify-between items-center h-24">
            <div className="flex items-center gap-8 md:gap-12 w-1/3">
              <Link to="/shop" className="text-sm uppercase tracking-[0.2em] hover:opacity-70 transition-opacity">Shop</Link>
              <Link to="/collections" className="text-sm uppercase tracking-[0.2em] hover:opacity-70 transition-opacity hidden md:block">Collections</Link>
              <Link to="/heritage" className="text-sm uppercase tracking-[0.2em] hover:opacity-70 transition-opacity hidden lg:block">Heritage</Link>
            </div>

            <div className="flex justify-center w-1/3">
              <Link to="/" className="text-3xl md:text-4xl font-serif tracking-wide">
                VAYAM
              </Link>
            </div>

            <div className="flex items-center justify-end gap-6 md:gap-8 w-1/3">
              <button className="hover:opacity-70 transition-opacity">
                <Search className="w-5 h-5 stroke-[1.5]" />
              </button>
              <Link to="/profile" className="hover:opacity-70 transition-opacity hidden md:block">
                <User className="w-5 h-5 stroke-[1.5]" />
              </Link>
              <Link to="/cart" className="hover:opacity-70 transition-opacity relative">
                <ShoppingBag className="w-5 h-5 stroke-[1.5]" />
                {cartCount > 0 && (
                  <span
                    className={`absolute -top-1 -right-2 w-4 h-4 text-[10px] flex items-center justify-center rounded-full ${isHome ? "bg-white text-black" : "bg-black text-white"}`}
                  >
                    {cartCount}
                  </span>
                )}
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <main>
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-[#111111] text-[#FDFCFB] py-24">
        <div className="max-w-[1600px] mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 lg:gap-8">
            <div className="lg:pr-12">
              <Link to="/" className="text-4xl font-serif tracking-wide mb-6 block">
                VAYAM
              </Link>
              <p className="text-gray-400 font-light tracking-wide leading-relaxed text-sm">
                The art of the drape, redefined for the modern connoisseur. Experience heritage woven into every thread.
              </p>
            </div>
            
            <div>
              <h4 className="text-xs uppercase tracking-[0.2em] mb-8 text-gray-500">Explore</h4>
              <ul className="space-y-4 text-sm font-light tracking-wide">
                <li><Link to="/shop" className="hover:text-white text-gray-300 transition-colors">New Arrivals</Link></li>
                <li><Link to="/collections" className="hover:text-white text-gray-300 transition-colors">Bridal Collection</Link></li>
                <li><Link to="/heritage" className="hover:text-white text-gray-300 transition-colors">Kanchipuram Silks</Link></li>
                <li><Link to="/heritage" className="hover:text-white text-gray-300 transition-colors">Banarasi Heritage</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="text-xs uppercase tracking-[0.2em] mb-8 text-gray-500">Assistance</h4>
              <ul className="space-y-4 text-sm font-light tracking-wide">
                <li><a href="#" className="hover:text-white text-gray-300 transition-colors">Client Services</a></li>
                <li><a href="#" className="hover:text-white text-gray-300 transition-colors">Care Instructions</a></li>
                <li><a href="#" className="hover:text-white text-gray-300 transition-colors">Shipping & Returns</a></li>
                <li><a href="#" className="hover:text-white text-gray-300 transition-colors">Bespoke Appointments</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-xs uppercase tracking-[0.2em] mb-8 text-gray-500">Newsletter</h4>
              <p className="text-gray-400 font-light tracking-wide text-sm mb-6">
                Subscribe to receive updates on exclusive collections and private events.
              </p>
              <div className="flex border-b border-gray-700 pb-2">
                <input 
                  type="email" 
                  placeholder="Email Address" 
                  className="bg-transparent border-none outline-none w-full text-sm font-light placeholder:text-gray-600 focus:ring-0"
                />
                <button className="text-xs uppercase tracking-[0.2em] hover:text-gray-300 transition-colors">
                  Join
                </button>
              </div>
            </div>
          </div>
          
          <div className="mt-24 pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-xs text-gray-500 tracking-wider">&copy; 2026 VAYAM. ALL RIGHTS RESERVED.</p>
            <div className="flex gap-6 text-xs text-gray-500 tracking-wider">
              <a href="#" className="hover:text-white transition-colors">PRIVACY</a>
              <a href="#" className="hover:text-white transition-colors">TERMS</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}