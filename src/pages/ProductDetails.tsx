import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Star, ShieldCheck, Truck, RefreshCw, ShoppingBag, Heart, ChevronLeft, ChevronRight, Check } from 'lucide-react';
import { useCart } from '../App';
import { formatPrice, cn } from '../lib/utils';
import confetti from 'canvas-confetti';
import { Helmet } from 'react-helmet-async';

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [product, setProduct] = useState<any>(null);
  const [activeImage, setActiveImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState('Medium');
  const [quantity, setQuantity] = useState(1);
  const [isAdded, setIsAdded] = useState(false);

  useEffect(() => {
    // Mocking product fetch
    const mockProduct = {
      id: id,
      name: 'Diamond Gloss Press-On Nails',
      price: 45.99,
      category: 'Glam',
      rating: 5,
      reviewsCount: 124,
      description: 'The ultimate statement of luxury. Our Diamond Gloss set features hand-applied reflective crystals and a high-shine top coat that resists chipping and scratches for up to 3 weeks.',
      images: [
        '/images/hero/diamond.png',
        '/images/hero/bridal.png',
        '/images/hero/holographic.png',
        '/images/about/about_process.png',
      ],
      features: [
        'Advanced glue-bond technology',
        'Hand-painted premium designs',
        'Customizablle length & shape',
        'Eco-friendly reusalble packaging'
      ],
      sizes: ['Small', 'Medium', 'Large', 'Custom'],
    };
    setProduct(mockProduct);
  }, [id]);

  if (!product) return <div className="h-screen flex items-center justify-center font-serif text-2xl animate-pulse">Loading Luxury...</div>;

  const handleAddToCart = () => {
    if (isAdded) return;
    addToCart({ ...product, image: product.images[0], quantity });
    setIsAdded(true);
    confetti({
      particleCount: 150,
      spread: 80,
      origin: { y: 0.6 },
      colors: ['#D9B8FF', '#F7D8F2', '#B8F3FF', '#FFFFFF', '#D4AF37'] 
    });
    setTimeout(() => setIsAdded(false), 2500);
  };

  return (
    <div className="bg-white min-h-screen pb-24 px-6 md:px-12 lg:px-24">
      <Helmet>
        <title>{product.name} | Presstigious Nails Luxury Collection</title>
        <meta name="description" content={`Experience ${product.name}. ${product.description}. Salon-quality, reusable, and handcrafted for perfection.`} />
        <meta property="og:title" content={`${product.name} - Presstigious Nails`} />
        <meta property="og:image" content={product.images[0]} />
      </Helmet>
      <div className="max-w-7xl mx-auto">
        <button onClick={() => navigate(-1)} className="flex items-center text-brand-muted hover:text-brand-dark mb-12 transition-colors">
          <ChevronLeft size={20} /> Back to Collection
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          {/* Gallery */}
          <div className="lg:col-span-7 flex flex-col md:flex-row-reverse gap-6">
            <div className="flex-grow aspect-[4/5] rounded-[2rem] overflow-hidden bg-brand-bg relative group">
              <motion.img 
                key={activeImage}
                initial={{ opacity: 0, scale: 1.1 }}
                animate={{ opacity: 1, scale: 1 }}
                src={product.images[activeImage]} 
                alt={product.name} 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-brand-primary/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
            </div>

            <div className="flex md:flex-col gap-4 overflow-x-auto md:overflow-visible no-scrollbar">
              {product.images.map((img: string, i: number) => (
                <button
                  key={i}
                  onClick={() => setActiveImage(i)}
                  className={cn(
                    "w-20 h-20 rounded-2xl overflow-hidden border-2 transition-all duration-300 shrink-0 shadow-sm",
                    activeImage === i ? "border-brand-primary scale-105 shadow-md" : "border-transparent opacity-60 hover:opacity-100"
                  )}
                >
                  <img src={img} alt="Thumb" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </button>
              ))}
            </div>
          </div>

          {/* Info */}
          <div className="lg:col-span-5 space-y-10">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <div className="flex items-center space-x-2 text-brand-primary mb-4">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={14} fill={i < product.rating ? "currentColor" : "none"} className={i < product.rating ? "" : "text-brand-muted"} />
                  ))}
                </div>
                <span className="text-sm font-bold text-brand-dark">{product.rating}</span>
                <span className="text-brand-muted text-sm font-light">({product.reviewsCount} verified reviews)</span>
              </div>
              <h1 className="font-serif text-5xl md:text-6xl font-bold text-brand-dark mb-6 leading-tight">{product.name}</h1>
              <div className="flex items-center gap-4">
                <p className="text-3xl text-brand-muted font-light font-serif">{formatPrice(product.price)}</p>
                <span className="px-3 py-1 bg-brand-primary/10 text-brand-primary text-[10px] font-bold uppercase tracking-widest rounded-full">In Stock</span>
              </div>
            </motion.div>

            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2, duration: 1 }}
              className="text-brand-muted leading-relaxed font-light text-xl"
            >
              {product.description}
            </motion.p>

            {/* Customization */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="space-y-8 pt-6 border-t border-brand-primary/10"
            >
              <div>
                <div className="flex justify-between items-center mb-6">
                  <span className="font-bold text-xs tracking-widest uppercase text-brand-dark">Pick Your Size</span>
                  <button className="text-brand-primary text-xs font-bold underline underline-offset-4 decoration-brand-primary/30 hover:decoration-brand-primary">Sizing Chart</button>
                </div>
                <div className="flex flex-wrap gap-4">
                  {product.sizes.map((size: string) => (
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={cn(
                        "px-8 py-3 rounded-2xl border transition-all duration-300 font-medium text-sm",
                        selectedSize === size 
                          ? "bg-brand-dark text-white border-brand-dark shadow-[0_10px_20px_rgba(0,0,0,0.1)]" 
                          : "border-brand-primary/10 text-brand-muted hover:border-brand-primary bg-brand-bg/30"
                      )}
                    >
                      {size}
                    </motion.button>
                  ))}
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-stretch gap-4">
                <div className="flex items-center border border-brand-primary/10 rounded-2xl bg-brand-bg/20 h-16 px-4">
                  <button 
                    onClick={() => setQuantity(q => Math.max(1, q - 1))}
                    className="w-10 h-10 flex items-center justify-center hover:bg-white rounded-xl transition-all font-bold text-lg"
                  >
                    -
                  </button>
                  <span className="w-12 text-center font-bold text-lg">{quantity}</span>
                  <button 
                    onClick={() => setQuantity(q => q + 1)}
                    className="w-10 h-10 flex items-center justify-center hover:bg-white rounded-xl transition-all font-bold text-lg"
                  >
                    +
                  </button>
                </div>
                <motion.button 
                  whileHover={isAdded ? {} : { scale: 1.02, backgroundColor: '#D9B8FF' }}
                  whileTap={isAdded ? {} : { scale: 0.98 }}
                  onClick={handleAddToCart}
                  layout
                  className={cn(
                    "h-16 text-white rounded-2xl font-bold uppercase tracking-[0.2em] flex items-center justify-center gap-3 transition-all duration-500 shadow-2xl holo-gradient border-0 text-sm overflow-hidden",
                    isAdded ? "w-16 mx-auto !bg-green-500 shadow-green-500/50" : "flex-grow bg-brand-dark"
                  )}
                >
                  <AnimatePresence mode="wait">
                    {isAdded ? (
                      <motion.div key="success" initial={{ scale: 0, rotate: -180 }} animate={{ scale: 1, rotate: 0 }} exit={{ scale: 0 }} transition={{ type: "spring", stiffness: 300, damping: 20 }}>
                        <Check size={28} className="text-white drop-shadow-md" />
                      </motion.div>
                    ) : (
                      <motion.div key="text" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="flex items-center gap-3">
                        <ShoppingBag size={20} /> Add to Collection
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.button>
                <motion.button 
                  whileHover={{ scale: 1.1, color: '#FF7B7B' }}
                  className="w-16 h-16 rounded-2xl border border-brand-primary/10 flex items-center justify-center text-brand-dark hover:bg-white transition-all shadow-sm"
                >
                  <Heart size={24} />
                </motion.button>
              </div>
            </motion.div>

            {/* Features List */}
            <motion.div 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="grid grid-cols-2 gap-y-6 gap-x-12 py-10 bg-brand-bg/10 rounded-[2rem] px-8"
            >
              {product.features.map((f: string, i: number) => (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  key={i} 
                  className="flex items-center space-x-4 text-brand-dark"
                >
                  <div className="w-6 h-6 rounded-full bg-white shadow-sm flex items-center justify-center text-brand-primary shrink-0">
                    <Check size={14} />
                  </div>
                  <span className="text-sm font-medium opacity-80">{f}</span>
                </motion.div>
              ))}
            </motion.div>

            {/* Badges */}
            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-brand-primary/10">
              <div className="text-center space-y-2">
                <Truck size={24} className="mx-auto text-brand-dark/50" />
                <div className="text-[10px] font-bold uppercase tracking-widest text-brand-muted">Fast Shipping</div>
              </div>
              <div className="text-center space-y-2">
                <ShieldCheck size={24} className="mx-auto text-brand-dark/50" />
                <div className="text-[10px] font-bold uppercase tracking-widest text-brand-muted">Secure Payment</div>
              </div>
              <div className="text-center space-y-2">
                <RefreshCw size={24} className="mx-auto text-brand-dark/50" />
                <div className="text-[10px] font-bold uppercase tracking-widest text-brand-muted">Easy Returns</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
