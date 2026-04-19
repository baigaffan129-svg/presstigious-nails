import React, { useEffect, useState, useRef } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'motion/react';
import { Sparkles, ShoppingBag, Star, ArrowRight, ShieldCheck, Zap, Repeat, Heart, Award, Gem, ChevronRight, ChevronLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCart } from '../App';
import { formatPrice, cn } from '../lib/utils';
import { Helmet } from 'react-helmet-async';
import { LOGO_URL } from '../constants';
import { API_URL } from '../lib/api';

export default function Home() {
  const { addToCart } = useCart();
  const { scrollYProgress } = useScroll();
  const heroOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 0.2], [1, 1.1]);
  
  const [carouselIndex, setCarouselIndex] = useState(0);
  const [autoSlide, setAutoSlide] = useState(true);

  const horizontalRef = useRef<HTMLDivElement>(null);
  const horizontalScrollProgress = useScroll({ target: horizontalRef });
  const xOffset = useTransform(horizontalScrollProgress.scrollYProgress, [0, 1], ["0%", "-65%"]);

  const featuredProducts = [
    { id: '1', name: 'Diamond Gloss Press-On Nails', price: 45.99, image: '/images/hero/diamond.png', rating: 5, category: 'Glam', description: 'Luxury diamond-finished press-on nails' },
    { id: '2', name: 'Lavender Queen Set', price: 39.99, image: '/images/hero/bridal.png', rating: 4.8, category: 'Pastel', description: 'Soft lavender luxury artificial nails' },
    { id: '3', name: 'French Luxe Tips', price: 34.99, image: '/images/hero/bridal.png', rating: 4.9, category: 'Classic', description: 'Classic French manicure press-on nails' },
    { id: '4', name: 'Pink Pearl Glam', price: 42.00, image: '/images/hero/holographic.png', rating: 5, category: 'Glam', description: 'Pearl-finish pink glamorous artificial nails' },
    { id: '5', name: 'Holographic Fantasy', price: 49.99, image: '/images/hero/holographic.png', rating: 4.7, category: 'Glossy', description: 'Stunning holographic luxury press-on nails' },
    { id: '6', name: 'Bridal Elegance', price: 55.00, image: '/images/hero/bridal.png', rating: 5, category: 'Bridal', description: 'Elegant bridal collection artificial nails' },
  ];

  const heroImages = [
    {
      url: "/logo.png",
      title: "Presstigious Nails",
      subtitle: "The New Standard of Luxury",
      color: "brand-primary",
      accent: "brand-gold"
    },
    {
      url: "/images/hero/diamond.png",
      title: "The Diamond Collection",
      subtitle: "Unmatched Brilliance",
      color: "brand-primary",
      accent: "brand-gold"
    },
    {
      url: "/images/hero/holographic.png",
      title: "Holographic Future",
      subtitle: "Prismatic Perfection",
      color: "brand-accent",
      accent: "brand-midnight"
    },
    {
       url: "/images/hero/bridal.png",
       title: "Bridal Elegance",
       subtitle: "For Your Special Day",
       color: "brand-rose",
       accent: "brand-pearl"
    }
  ];

  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroImages.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="overflow-hidden bg-brand-bg relative">
      <div className="bg-aurora overflow-hidden">
        <div className="aurora-blob aurora-1" />
        <div className="aurora-blob aurora-2" />
        <div className="aurora-blob aurora-3" />
      </div>
      <Helmet>
        <title>Presstigious Nails | Luxury Press-On Nails & Salon-Quality Accessories</title>
        <meta name="description" content="Discover Presstigious Nails - the ultimate destination for luxury press-on nails. Salon-quality, reusable, and easy to apply. Elevate your beauty with our handcrafted holographic designs." />
        <meta name="keywords" content="luxury press-on nails, reusable nails, salon quality nails, artificial nails, holographic nails, bridal nails, handmade nails, nail accessories" />
      </Helmet>

      {/* Immersive Hero Carousel Section */}
      <section className="relative h-screen w-full overflow-hidden flex items-center justify-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, transition: { duration: 1.2 } }}
            transition={{ duration: 1.5, ease: [0.33, 1, 0.68, 1] }}
            className="absolute inset-0"
          >
            <motion.div
              style={{ y: useTransform(scrollYProgress, [0, 1], ["0%", "50%"]) }}
              className="absolute inset-0"
            >
               <img 
                 src={heroImages[currentSlide].url}
                 alt={heroImages[currentSlide].title}
                 className="w-full h-full object-cover"
                 loading="eager"
                 fetchPriority="high"
               />
               {/* Vignette & Gradient Overlay */}
               <div className="absolute inset-0 bg-linear-to-t from-brand-dark/90 via-brand-dark/30 to-brand-dark/10" />
            </motion.div>
          </motion.div>
        </AnimatePresence>

        {/* Floating Controls */}
        <div className="absolute bottom-12 left-12 right-12 z-20 flex items-center justify-between pointer-events-none">
          <div className="flex gap-3 pointer-events-auto">
            {heroImages.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentSlide(i)}
                className={`h-1.5 transition-all duration-500 rounded-full ${i === currentSlide ? 'w-12 bg-white' : 'w-4 bg-white/40 hover:bg-white/70'}`}
              />
            ))}
          </div>
          <div className="flex gap-4 pointer-events-auto">
             <button 
               onClick={() => setCurrentSlide((prev) => (prev === 0 ? heroImages.length - 1 : prev - 1))}
               className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-white backdrop-blur-md hover:bg-white/10 transition-all active:scale-90"
             >
               <ChevronLeft className="w-5 h-5 ml-[-2px]" />
             </button>
             <button 
               onClick={() => setCurrentSlide((prev) => (prev + 1) % heroImages.length)}
               className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-white backdrop-blur-md hover:bg-white/10 transition-all active:scale-90"
             >
               <ChevronRight className="w-5 h-5 mr-[-2px]" />
             </button>
          </div>
        </div>

        {/* Hero Content */}
        <div className="relative z-10 text-center px-6 max-w-5xl mx-auto mt-20">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide}
              initial={{ opacity: 0, y: 100, filter: "blur(20px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: -100, filter: "blur(20px)", transition: { duration: 0.8 } }}
              transition={{ duration: 1.2, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            >
              <motion.span 
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className={cn(
                  "inline-flex items-center px-6 py-3 rounded-full bg-white/10 backdrop-blur-2xl border border-white/20 text-[10px] md:text-xs font-bold uppercase tracking-[0.5em] text-white mb-8 shadow-2xl transition-colors duration-500",
                )}
              >
                <Sparkles className="w-4 h-4 mr-3 text-brand-primary animate-pulse" />
                {heroImages[currentSlide].subtitle}
              </motion.span>

              <motion.h1 
                style={{ 
                  rotateX: useTransform(scrollYProgress, [0, 0.2], [0, 15]),
                  rotateY: useTransform(scrollYProgress, [0, 0.2], [0, 5]),
                  WebkitTextStroke: "2px rgba(255,255,255,0.9)"
                }}
                className="font-serif flex flex-wrap justify-center gap-x-4 gap-y-2 xl:gap-x-6 text-5xl sm:text-6xl md:text-8xl lg:text-[9rem] xl:text-[11rem] font-bold text-transparent leading-[0.85] mb-10 tracking-tighter"
              >
                {heroImages[currentSlide].title.split(' ').map((word, i) => (
                  <motion.span 
                    key={i}
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 + i * 0.1, duration: 0.8 }}
                    className="block leading-none"
                  >
                    {word}
                  </motion.span>
                ))}
              </motion.h1>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-12 mt-16">
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="magnetic-wrap"
                  onMouseMove={(e) => {
                    const rect = e.currentTarget.getBoundingClientRect();
                    const x = e.clientX - rect.left - rect.width / 2;
                    const y = e.clientY - rect.top - rect.height / 2;
                    e.currentTarget.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = `translate(0px, 0px)`;
                  }}
                >
                  <Link to="/shop" className="group relative px-12 py-5 overflow-hidden rounded-full font-bold uppercase tracking-[0.2em] text-xs bg-brand-primary text-brand-dark shadow-[0_0_50px_rgba(217,184,255,0.4)] transition-all duration-500 hover:shadow-[0_0_70px_rgba(217,184,255,0.6)] active:scale-95 flex items-center">
                    <span className="relative z-10 flex items-center">
                      Explore Collection <ArrowRight className="ml-3 w-5 h-5 group-hover:translate-x-2 transition-transform duration-300" />
                    </span>
                    <div className="absolute inset-0 bg-white/40 translate-y-full group-hover:translate-y-[0%] transition-transform duration-700 rounded-full" />
                  </Link>
                </motion.div>

                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="magnetic-wrap"
                  onMouseMove={(e) => {
                    const rect = e.currentTarget.getBoundingClientRect();
                    const x = e.clientX - rect.left - rect.width / 2;
                    const y = e.clientY - rect.top - rect.height / 2;
                    e.currentTarget.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = `translate(0px, 0px)`;
                  }}
                >
                  <Link to="/about" className="group px-12 py-5 rounded-full font-bold uppercase tracking-[0.2em] text-xs text-white border border-white/30 hover:border-white/60 hover:bg-white/10 backdrop-blur-md transition-all duration-300 block">
                    The Craftsmanship
                  </Link>
                </motion.div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* Infinite Trust Ticker */}
      <div className="w-full bg-brand-dark py-5 overflow-hidden flex items-center border-y border-white/5 relative z-20 shadow-2xl">
        <motion.div 
          animate={{ x: ["0%", "-50%"] }} 
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          className="flex whitespace-nowrap"
        >
          {[...Array(4)].map((_, i) => (
            <div key={i} className="flex items-center space-x-16 px-8 shrink-0">
              <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-white/70">✦ Free Worldwide Shipping</span>
              <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-white/70">✦ Hand-Painted Perfection</span>
              <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-brand-primary animate-pulse">✦ Limited Edition Drops</span>
              <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-white/70">✦ Reusable Up To 5 Times</span>
            </div>
          ))}
        </motion.div>
      </div>

      <section className="py-24 px-6 bg-white lg:hidden">
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="max-w-7xl mx-auto"
        >
          <div className="flex flex-col mb-16 gap-6">
            <div>
              <h2 className="font-serif text-4xl font-bold text-brand-dark mb-4">Finest Arrivals</h2>
              <p className="text-brand-muted max-w-lg font-light">Discover our latest handcrafted designs, inspired by international high-fashion runways.</p>
            </div>
            <Link to="/shop" className="group flex items-center text-brand-dark font-bold tracking-widest uppercase text-[10px]">
              View All Arrivals <div className="ml-4 w-12 h-px bg-brand-dark group-hover:w-20 transition-all duration-500" />
            </Link>
          </div>

          <div className="flex overflow-x-auto pb-8 snap-x snap-mandatory gap-8 -mx-6 px-6 hide-scrollbar">
            {featuredProducts.map((product, i) => (
              <motion.div
                key={product.id}
                className="group relative perspective-1000 min-w-[280px] sm:min-w-[320px] snap-center"
              >
                <div className="aspect-4/5 rounded-4xl overflow-hidden bg-brand-bg relative mb-6 shadow-sm group-hover:shadow-2xl transition-all duration-500">
                  <img src={product.image} alt={product.name} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" referrerPolicy="no-referrer" />
                  <div className="absolute inset-0 bg-linear-to-t from-brand-midnight/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <button onClick={() => addToCart({ ...product, quantity: 1 })} className="absolute bottom-6 left-6 right-6 translate-y-8 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 bg-white text-brand-dark py-4 rounded-full font-bold text-[10px] uppercase tracking-widest shadow-2xl flex items-center justify-center gap-2 hover:bg-brand-primary hover:text-white">
                    <ShoppingBag size={14} /> Quick Add
                  </button>
                </div>
                <div className="space-y-3 px-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[9px] uppercase tracking-[0.3em] text-brand-muted font-bold">{product.category}</span>
                    <div className="flex items-center text-brand-gold">
                      <Star size={10} fill="currentColor" />
                      <span className="text-[10px] font-bold ml-1">{product.rating}</span>
                    </div>
                  </div>
                  <h3 className="font-serif text-xl font-bold text-brand-dark group-hover:text-brand-primary transition-colors">{product.name}</h3>
                  <p className="text-brand-primary font-bold text-sm tracking-tight">{formatPrice(product.price)}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Advanced Horizontal Scroll Layout for Desktop */}
      <section ref={horizontalRef} className="relative h-[300vh] bg-neutral-50 hidden lg:block overflow-hidden">
        <div className="sticky top-0 h-screen flex items-center overflow-hidden">
          <motion.div style={{ x: xOffset }} className="flex gap-24 px-32 items-center">
            <div className="w-[600px] shrink-0">
              <h2 className="font-serif text-[10rem] font-bold text-brand-dark leading-[0.8] tracking-tighter">Finest<br/>Arrivals</h2>
              <p className="text-brand-muted mt-12 font-light text-2xl max-w-md">Discover our latest handcrafted designs, inspired by international high-fashion runways.</p>
              <Link to="/shop" className="group mt-12 inline-flex items-center text-brand-dark font-bold tracking-widest uppercase text-xs">
                View All Arrivals <div className="ml-4 w-16 h-px bg-brand-dark group-hover:w-32 transition-all duration-500" />
              </Link>
            </div>
            
            {featuredProducts.map((product, i) => (
              <div key={product.id} className={cn("w-[400px] shrink-0 group perspective-1000", i % 2 !== 0 ? 'mt-48' : '-mt-32')}>
                <div className="aspect-[3/4] rounded-4xl overflow-hidden bg-brand-bg relative mb-8 shadow-sm group-hover:shadow-[0_40px_80px_rgba(0,0,0,0.1)] transition-all duration-700">
                  <img src={product.image} alt={product.name} className="w-full h-full object-cover transition-transform duration-[1.5s] group-hover:scale-110" referrerPolicy="no-referrer" />
                  <div className="absolute inset-0 bg-linear-to-t from-brand-midnight/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                  <button onClick={() => addToCart({ ...product, quantity: 1 })} className="absolute bottom-8 left-8 right-8 translate-y-12 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 bg-white text-brand-dark py-5 rounded-full font-bold text-xs uppercase tracking-widest shadow-2xl flex items-center justify-center gap-2 hover:bg-brand-primary hover:text-white">
                    <ShoppingBag size={16} /> Quick Add
                  </button>
                </div>
                <div className="space-y-4 px-4">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] uppercase tracking-[0.4em] text-brand-muted font-bold">{product.category}</span>
                    <div className="flex items-center text-brand-gold">
                      <Star size={12} fill="currentColor" />
                      <span className="text-xs font-bold ml-2">{product.rating}</span>
                    </div>
                  </div>
                  <h3 className="font-serif text-3xl font-bold text-brand-dark group-hover:text-brand-primary transition-colors">{product.name}</h3>
                  <p className="text-brand-primary font-bold text-xl">{formatPrice(product.price)}</p>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Why Presstigious */}
      <section className="py-24 px-6 bg-brand-bg relative overflow-hidden">
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="max-w-7xl mx-auto relative z-10"
        >
          <div className="text-center mb-20">
            <h2 className="font-serif text-4xl md:text-6xl font-bold text-brand-dark mb-6">Crafted for Quality</h2>
            <p className="text-brand-muted font-light max-w-2xl mx-auto">Why beauty enthusiasts choose Presstigious for their luxury nail needs. Each set is a masterpiece of precision and style.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { icon: <ShieldCheck size={32} />, title: "Salon Grade", desc: "Expertly crafted using non-toxic premium resins for a high-gloss finish that lasts." },
              { icon: <Zap size={32} />, title: "Minutes to Apply", desc: "No mess, no dry time. Get a perfect manicure in under 10 minutes from anywhere." },
              { icon: <Repeat size={32} />, title: "Truly Reusable", desc: "Our sets are designed to be worn multiple times without losing their structure or shine." },
            ].map((feature, i) => (
              <motion.div 
                key={i} 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className="premium-card text-center space-y-6 group"
              >
                <div className="w-16 h-16 rounded-full holo-gradient mx-auto flex items-center justify-center text-white shadow-lg transition-transform duration-500 group-hover:rotate-360">
                  {feature.icon}
                </div>
                <h3 className="font-serif text-2xl font-bold text-brand-dark">{feature.title}</h3>
                <p className="text-brand-muted leading-relaxed font-light text-sm">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Quality Section */}
      <section className="py-32 px-6 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
            <motion.div
              initial={{ opacity: 0, x: -100, rotate: -5 }}
              whileInView={{ opacity: 1, x: 0, rotate: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="relative"
            >
              <div className="aspect-square rounded-4xl overflow-hidden shadow-[0_50px_100px_rgba(94,75,110,0.2)] relative z-10 border-12 border-brand-bg">
                <img src="https://picsum.photos/seed/beauty-nails/1200/1200" alt="Luxury Nail Application" className="w-full h-full object-cover" />
              </div>
              <div className="absolute -bottom-20 -right-20 w-80 h-80 holo-gradient rounded-full blur-[100px] opacity-20 -z-10 animate-pulse" />
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, x: 100 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="space-y-10"
            >
              <div className="space-y-4">
                <span className="text-brand-gold font-bold uppercase tracking-[0.4em] text-[10px]">The Beauty Revolution</span>
                <h2 className="font-serif text-5xl md:text-7xl font-bold text-brand-dark leading-none">Beyond Traditional <br /> Manicures.</h2>
              </div>
              <p className="text-brand-muted text-xl font-light leading-relaxed">
                Why settle for hours at a salon when you can achieve professional perfection in minutes? Presstigious Nails offers a high-end alternative to acrylics and gel, designed for the modern woman. 
              </p>
              <div className="space-y-8">
                {[
                  { icon: <Award size={24} />, title: "Award-Winning Quality", desc: "Our designs are recognized by industry leaders for their precision and durability." },
                  { icon: <Gem size={24} />, title: "Premium Materials", desc: "We use only the finest salon-grade resins and hand-applied holographic pigments." },
                ].map((item, i) => (
                  <motion.div 
                    key={i} 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 + i * 0.2 }}
                    className="flex gap-8 group"
                  >
                    <div className="w-14 h-14 rounded-2xl bg-brand-bg flex items-center justify-center text-brand-primary shrink-0 shadow-sm transition-all duration-500 group-hover:bg-brand-primary group-hover:text-white group-hover:scale-110">
                      {item.icon}
                    </div>
                    <div>
                      <h4 className="font-serif text-2xl font-bold text-brand-dark mb-2">{item.title}</h4>
                      <p className="text-brand-muted text-base font-light leading-relaxed">{item.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.8 }}
              >
                <Link to="/about" className="inline-flex items-center gap-3 text-brand-primary font-bold hover:gap-6 transition-all duration-500 uppercase tracking-widest text-xs">
                  Discover our craftsmanship <ArrowRight size={18} />
                </Link>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-32 px-6 bg-white overflow-hidden">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-5xl mx-auto glass-glow bg-brand-midnight/5 rounded-[4rem] p-12 md:p-24 text-center relative overflow-hidden"
        >
          <div className="absolute inset-0 holo-gradient opacity-[0.03]" />
          <div className="relative z-10 space-y-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <h2 className="font-serif text-4xl md:text-6xl font-bold text-brand-dark mb-6 tracking-tight">Join the VIP Circle</h2>
              <p className="text-brand-muted text-lg mb-10 max-w-xl mx-auto font-light leading-relaxed">
                Receive exclusive access to new collections, beauty tips, and 10% off your first luxury set.
              </p>
            </motion.div>
            
            <motion.form 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              onSubmit={async (e) => {
                e.preventDefault();
                const email = (e.currentTarget.elements.namedItem('email') as HTMLInputElement).value;
                try {
                  await fetch(API_URL('/api/mongo/newsletter'), {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ email })
                  });
                  alert('Thank you for joining the VIP circle!');
                } catch (err) {
                  console.error(err);
                }
              }}
              className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto"
            >
              <input 
                name="email"
                type="email" 
                required
                placeholder="Enter your luxury email" 
                className="grow px-10 py-5 rounded-full bg-white border border-brand-primary/10 focus:ring-2 focus:ring-brand-primary outline-none text-brand-dark shadow-sm transition-all text-sm"
              />
              <button type="submit" className="premium-button bg-brand-dark text-white hover:bg-brand-primary font-bold uppercase tracking-widest text-[10px] px-12">
                Subscribe
              </button>
            </motion.form>

            <motion.p 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6 }}
              className="text-[10px] text-brand-muted uppercase tracking-[0.2em]"
            >
              No spam. Just pure beauty, delivered.
            </motion.p>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
