import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Filter, Search, ShoppingBag, Heart, Star, SlidersHorizontal } from 'lucide-react';
import { useCart } from '../App';
import { formatPrice, cn } from '../lib/utils';
import { Link, useSearchParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';

export default function Shop() {
  const { addToCart } = useCart();
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState(searchParams.get('q') || '');

  const categories = ['All', 'Glam', 'Pastel', 'Classic', 'Glossy', 'Bridal'];

  useEffect(() => {
    const categoryParam = searchParams.get('category');
    if (categoryParam) {
      const match = categories.find(c => c.toLowerCase() === categoryParam.toLowerCase());
      if (match) setActiveCategory(match);
    }
    const q = searchParams.get('q');
    if (q) setSearchQuery(q);

    // In real app, fetch from Firestore. Mocking for now.
    const mockProducts = [
      { id: '1', name: 'Diamond Gloss Press-On Nails', price: 45.99, image: '/images/hero/diamond.png', category: 'Glam', rating: 5, description: 'Luxury diamond-finished artificial nails with high-gloss shine' },
      { id: '2', name: 'Lavender Queen Set', price: 39.99, image: '/images/hero/bridal.png', category: 'Pastel', rating: 4.8, description: 'Soft lavender luxury press-on nails for everyday elegance' },
      { id: '3', name: 'French Luxe Tips', price: 34.99, image: '/images/hero/bridal.png', category: 'Classic', rating: 4.9, description: 'Classic French manicure artificial nails - timeless and elegant' },
      { id: '4', name: 'Pink Pearl Glam', price: 42.00, image: '/images/hero/holographic.png', category: 'Glam', rating: 5, description: 'Pearl-finish pink glamorous artificial nails with holographic accents' },
      { id: '5', name: 'Holographic Fantasy', price: 49.99, image: '/images/hero/holographic.png', category: 'Glossy', rating: 4.7, description: 'Stunning holographic luxury press-on nails with rainbow effects' },
      { id: '6', name: 'Bridal Elegance', price: 55.00, image: '/images/hero/bridal.png', category: 'Bridal', rating: 5, description: 'Elegant bridal collection artificial nails perfect for weddings' },
      { id: '7', name: 'Midnight Diva Black', price: 38.50, image: '/images/hero/diamond.png', category: 'Glam', rating: 4.6, description: 'Deep black luxury press-on nails with mysterious glamour' },
      { id: '8', name: 'Rose Gold Sparkle', price: 44.99, image: '/images/hero/diamond.png', category: 'Glam', rating: 4.9, description: 'Rose gold sparkle artificial nails with glitter details' },
      { id: '9', name: 'Crystal Wedding Nails', price: 59.99, image: '/images/hero/bridal.png', category: 'Bridal', rating: 5, description: 'Crystal-studded wedding artificial nails for special occasions' },
      { id: '10', name: 'Summer Candy Collection', price: 32.99, image: '/images/hero/holographic.png', category: 'Pastel', rating: 4.5, description: 'Pastel candy-colored luxury press-on nails for summer style' },
      { id: '11', name: 'Sunset Gradient Nails', price: 48.99, image: '/images/hero/holographic.png', category: 'Glam', rating: 4.8, description: 'Sunset gradient artificial nails with ombre effect' },
      { id: '12', name: 'Emerald Crown Set', price: 52.00, image: '/images/hero/diamond.png', category: 'Glam', rating: 5, description: 'Royal emerald luxury press-on nails with crown embellishment' },
    ];
    setProducts(mockProducts);
    setLoading(false);
  }, [searchParams]);

  const filteredProducts = products.filter(p => {
    const matchesCat = activeCategory === 'All' || p.category.toLowerCase() === activeCategory.toLowerCase();
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  return (
    <div className="bg-brand-bg min-h-screen pt-12 pb-24 px-6">
      <Helmet>
        <title>Shop Luxury Nails | Presstigious Nails Collection</title>
        <meta name="description" content="Shop our exclusive collection of luxury reusable press-on nails. From everyday pastels to bridal crystals, find your perfect manicure at Presstigious Nails." />
        <meta name="keywords" content="buy press-on nails, luxury nail sets, bridal nails, holographic nail collection, glamour nails, shop artificial nails" />
      </Helmet>

      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12 text-center"
        >
          <h1 className="font-serif text-5xl md:text-6xl font-bold text-brand-dark mb-4">
            The <span className="text-brand-primary italic">Collection</span>
          </h1>
          <p className="text-brand-muted max-w-xl mx-auto font-light text-lg">
            Explore our curated selection of salon-quality luxury press-on nails. Every set is a masterpiece, handcrafted for your elegance. 
            From <span className="font-bold">Bridal Elegance</span> to <span className="font-bold">Holographic Fantasies</span>, our collections are designed to make a statement.
          </p>
        </motion.div>

        {/* Toolbar */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="flex flex-col lg:flex-row gap-6 mb-12 items-center justify-between"
        >
          <div className="flex flex-wrap items-center justify-center gap-2">
            {categories.map((cat, i) => (
              <motion.button
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3 + i * 0.05 }}
                key={cat}
                onClick={() => {
                  setActiveCategory(cat);
                  setSearchParams(cat === 'All' ? {} : { category: cat.toLowerCase() });
                }}
                className={cn(
                  "px-6 py-2 rounded-full text-sm font-bold tracking-widest uppercase transition-all duration-300",
                  activeCategory === cat ? "bg-brand-dark text-white shadow-lg scale-105" : "bg-white text-brand-muted hover:bg-brand-primary/10"
                )}
              >
                {cat}
              </motion.button>
            ))}
          </div>

          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.6 }}
            className="relative w-full lg:w-80"
          >
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-muted" size={18} />
            <input 
              type="text" 
              placeholder="Search products..."
              className="w-full bg-white border border-brand-primary/10 rounded-full py-3 pl-12 pr-12 focus:ring-2 focus:ring-brand-primary outline-none transition-all shadow-sm focus:shadow-md"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </motion.div>
        </motion.div>

        {/* Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProducts.map((product, i) => (
              <motion.div
                layout
                key={product.id}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
                transition={{ 
                  duration: 0.6, 
                  delay: i * 0.05,
                  ease: [0.16, 1, 0.3, 1] 
                }}
                className="group glass-card rounded-3xl overflow-hidden flex flex-col h-full hover:shadow-2xl transition-all duration-500 bg-white/40 border border-brand-primary/5 hover:border-brand-primary/20 perspective-1000"
              >
                <Link to={`/product/${product.id}`} className="block aspect-[4/5] overflow-hidden relative group/image">
                  <motion.img 
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 1.2, ease: [0.33, 1, 0.68, 1] }}
                    src={product.image} 
                    alt={product.name} 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  
                  {/* Luxury Glass Shutters Reveal */}
                  <div className="absolute top-0 left-0 w-full h-1/2 bg-brand-bg/40 backdrop-blur-md border-b border-white/30 -translate-y-full group-hover/image:translate-y-0 transition-transform duration-500 ease-[cubic-bezier(0.33,1,0.68,1)] z-10" />
                  <div className="absolute bottom-0 left-0 w-full h-1/2 bg-brand-bg/40 backdrop-blur-md border-t border-white/30 translate-y-full group-hover/image:translate-y-0 transition-transform duration-500 ease-[cubic-bezier(0.33,1,0.68,1)] z-10" />
                  
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover/image:opacity-100 transition-opacity duration-300 delay-100 z-20">
                     <span className="bg-brand-dark/90 text-white border border-white/20 px-8 py-4 rounded-full text-[10px] font-bold uppercase tracking-widest shadow-[0_0_30px_rgba(0,0,0,0.5)] holo-gradient">Explore Details</span>
                  </div>

                  <div className="absolute top-4 right-4 z-30">
                    <button className="w-10 h-10 rounded-full bg-white/80 backdrop-blur-sm flex items-center justify-center text-brand-dark hover:text-red-500 transition-all shadow-sm hover:scale-110 active:scale-95">
                      <Heart size={18} />
                    </button>
                  </div>
                  {product.category === 'Bridal' && (
                    <motion.div 
                      initial={{ x: -20, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      className="absolute top-4 left-4 px-4 py-1.5 bg-brand-primary text-white text-[10px] font-bold uppercase tracking-widest rounded-full shadow-lg z-30"
                    >
                      Exclusive
                    </motion.div>
                  )}
                </Link>

                <div className="p-6 flex flex-col flex-grow bg-white/50 backdrop-blur-md">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-brand-muted">{product.category}</span>
                    <div className="flex items-center text-brand-primary">
                      {[...Array(5)].map((_, starI) => (
                        <Star 
                          key={starI} 
                          size={10} 
                          fill={starI < Math.floor(product.rating) ? "currentColor" : "none"} 
                          className={cn(starI < Math.floor(product.rating) ? "" : "text-brand-muted")}
                        />
                      ))}
                      <span className="text-[10px] font-bold ml-1 text-brand-dark">{product.rating}</span>
                    </div>
                  </div>
                  <h3 className="font-serif text-lg font-bold text-brand-dark mb-4 flex-grow group-hover:text-brand-primary transition-colors">{product.name}</h3>
                  <div className="flex items-center justify-between pt-2 border-t border-brand-primary/5">
                    <p className="text-xl text-brand-dark font-serif font-bold">{formatPrice(product.price)}</p>
                    <motion.button 
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={() => addToCart({ ...product, quantity: 1 })}
                      className="w-10 h-10 rounded-full bg-brand-dark text-white flex items-center justify-center hover:bg-brand-primary hover:shadow-brand-primary/40 transition-all duration-300 shadow-lg"
                    >
                      <ShoppingBag size={18} />
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {filteredProducts.length === 0 && (
          <div className="py-24 text-center">
            <div className="font-serif text-2xl text-brand-muted">No beauty matches found.</div>
            <button 
              onClick={() => {
                setActiveCategory('All'); 
                setSearchQuery('');
                setSearchParams({});
              }} 
              className="mt-4 text-brand-primary font-bold underline"
            >
              Clear filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
