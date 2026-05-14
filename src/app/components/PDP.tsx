import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import * as Accordion from "@radix-ui/react-accordion";
import { ChevronDown, ArrowLeft } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { motion } from "motion/react";
import { useCart } from "../context/CartContext";
import { products } from "../data/catalog";
import { formatCurrency } from "../utils/formatCurrency";

export function PDP() {
  const [selectedSize, setSelectedSize] = useState("Standard");
  const { addItem } = useCart();
  const { id } = useParams();
  const productId = Number(id);
  const product = products.find((item) => item.id === productId) ?? products[0];

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="w-full bg-[#FDFCFB] min-h-screen pt-24">
      {/* Back button (mobile mostly, but elegant on desktop too) */}
      <div className="max-w-[1600px] mx-auto px-6 lg:px-12 py-6">
        <Link to="/shop" className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-gray-500 hover:text-gray-900 transition-colors">
          <ArrowLeft className="w-4 h-4" />
          Back to Shop
        </Link>
      </div>

      <div className="max-w-[1600px] mx-auto px-6 lg:px-12 pb-32">
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 relative items-start">
          
          {/* Left Side: Sticky massive image */}
          <div className="w-full lg:w-1/2 lg:sticky lg:top-32 h-[70vh] lg:h-[85vh]">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="w-full h-full relative"
            >
              <ImageWithFallback
                src={product.image}
                alt={product.title}
                className="w-full h-full object-cover rounded-sm"
              />
            </motion.div>
          </div>

          {/* Right Side: Scrollable Details */}
          <div className="w-full lg:w-1/2 pt-8 lg:pt-16 pb-32 lg:pl-12">
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <h1 className="text-5xl md:text-6xl font-serif text-gray-900 mb-6 leading-tight">{product.title}</h1>
              
              {/* Storytelling Section */}
              <div className="mb-10 p-6 bg-gray-50 border border-gray-100 rounded-sm">
                <p className="text-sm font-light tracking-[0.1em] text-gray-600 uppercase mb-2 flex items-center gap-3">
                  <span className="w-2 h-2 bg-amber-600 rounded-full inline-block"></span>
                  Craftsmanship Heritage
                </p>
                <p className="text-gray-900 font-serif text-xl italic">
                  Handwoven in {product.weave} | 120 Hours of Craftsmanship
                </p>
                <p className="mt-4 text-sm text-gray-500 leading-relaxed font-light">
                  Woven by master artisans using traditional pit looms, this piece features pure mulberry silk interlaced with authentic gold zari. A testament to centuries-old weaving techniques preserved through generations.
                </p>
              </div>

              <div className="text-2xl font-light tracking-wide text-gray-900 mb-12">
                {formatCurrency(product.price)}
              </div>

              {/* Add to Cart UI */}
              <div className="space-y-8 mb-16">
                <div>
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-xs uppercase tracking-widest text-gray-900 font-medium">Drape Style</span>
                    <button className="text-xs text-gray-500 underline underline-offset-4 hover:text-gray-900">Style Guide</button>
                  </div>
                  <div className="flex gap-4">
                    {['Standard', 'Pre-Pleated'].map(size => (
                      <button 
                        key={size}
                        onClick={() => setSelectedSize(size)}
                        className={`flex-1 py-4 border text-sm font-light tracking-wider transition-all ${
                          selectedSize === size 
                            ? 'border-gray-900 bg-gray-900 text-white' 
                            : 'border-gray-300 text-gray-700 hover:border-gray-900'
                        }`}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  onClick={() =>
                    addItem({
                      id: product.id,
                      title: product.title,
                      price: product.price,
                      image: product.image,
                      weave: product.weave,
                      color: product.color,
                    })
                  }
                  className="w-full bg-[#111111] hover:bg-gray-800 text-white py-5 text-sm uppercase tracking-[0.2em] transition-colors font-medium"
                >
                  Add to Cart
                </button>
                <p className="text-center text-xs text-gray-500 tracking-wider">Complimentary global shipping on this item.</p>
              </div>

              {/* Accordions */}
              <div className="border-t border-gray-200">
                <Accordion.Root type="single" collapsible className="w-full">
                  
                  <Accordion.Item value="item-1" className="border-b border-gray-200">
                    <Accordion.Header className="flex">
                      <Accordion.Trigger className="flex flex-1 items-center justify-between py-6 text-sm uppercase tracking-widest text-gray-900 hover:text-gray-600 transition-colors group">
                        Fabric Details
                        <ChevronDown className="w-4 h-4 text-gray-400 group-data-[state=open]:rotate-180 transition-transform duration-300" />
                      </Accordion.Trigger>
                    </Accordion.Header>
                    <Accordion.Content className="overflow-hidden text-sm text-gray-600 font-light leading-relaxed data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down">
                      <div className="pb-6">
                        <ul className="space-y-2 list-disc list-inside">
                          <li>100% Pure Mulberry Silk</li>
                          <li>Authentic 3G Gold Zari</li>
                          <li>Weight: 850 grams</li>
                          <li>Length: 5.5 meters with 0.8 meter unstitched blouse piece</li>
                          <li>Sourced ethically from Kanchipuram, Tamil Nadu</li>
                        </ul>
                      </div>
                    </Accordion.Content>
                  </Accordion.Item>

                  <Accordion.Item value="item-2" className="border-b border-gray-200">
                    <Accordion.Header className="flex">
                      <Accordion.Trigger className="flex flex-1 items-center justify-between py-6 text-sm uppercase tracking-widest text-gray-900 hover:text-gray-600 transition-colors group">
                        Shipping & Returns
                        <ChevronDown className="w-4 h-4 text-gray-400 group-data-[state=open]:rotate-180 transition-transform duration-300" />
                      </Accordion.Trigger>
                    </Accordion.Header>
                    <Accordion.Content className="overflow-hidden text-sm text-gray-600 font-light leading-relaxed data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down">
                      <div className="pb-6">
                        <p className="mb-4">
                          We offer complimentary express shipping globally for all orders above {formatCurrency(500)}. Expected delivery within 5-7 business days.
                        </p>
                        <p>Returns are accepted within 14 days of delivery, provided the saree has not been draped, altered, or the fall/pico service hasn't been applied.</p>
                      </div>
                    </Accordion.Content>
                  </Accordion.Item>

                  <Accordion.Item value="item-3" className="border-b border-gray-200">
                    <Accordion.Header className="flex">
                      <Accordion.Trigger className="flex flex-1 items-center justify-between py-6 text-sm uppercase tracking-widest text-gray-900 hover:text-gray-600 transition-colors group">
                        Wash Care
                        <ChevronDown className="w-4 h-4 text-gray-400 group-data-[state=open]:rotate-180 transition-transform duration-300" />
                      </Accordion.Trigger>
                    </Accordion.Header>
                    <Accordion.Content className="overflow-hidden text-sm text-gray-600 font-light leading-relaxed data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down">
                      <div className="pb-6">
                        <ul className="space-y-2 list-disc list-inside">
                          <li>Strictly dry clean only.</li>
                          <li>Do not machine wash or hand wash.</li>
                          <li>Store in a cool, dry place wrapped in a pure cotton cloth.</li>
                          <li>Air the saree occasionally to maintain its luster.</li>
                          <li>Avoid spraying perfume directly on the zari.</li>
                        </ul>
                      </div>
                    </Accordion.Content>
                  </Accordion.Item>

                </Accordion.Root>
              </div>

              {/* Detail inline images */}
              <div className="mt-16 grid grid-cols-2 gap-4">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1618437542145-38e9015cf8f1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzaWxrJTIwZmFicmljJTIwZ29sZCUyMHRleHR1cmUlMjBjbG9zZSUyMHVwfGVufDF8fHx8MTc3ODc2Mzg5N3ww&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Zari detail"
                  className="w-full aspect-[4/5] object-cover rounded-sm"
                />
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1616756141603-6d37d5cde2a2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBzYXJlZSUyMHNpbGslMjBkZXRhaWwlMjBmYWJyaWN8ZW58MXx8fHwxNzc4NzYzODg3fDA&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Fabric detail"
                  className="w-full aspect-[4/5] object-cover rounded-sm"
                />
              </div>

            </motion.div>
          </div>

        </div>
      </div>
    </div>
  );
}