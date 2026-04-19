import React from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { Sparkles, Heart, Zap, ShieldCheck, Gem, Leaf, Globe, Droplets } from 'lucide-react';
import { Helmet } from 'react-helmet-async';

export default function About() {
  const { scrollYProgress } = useScroll();
  const y1 = useTransform(scrollYProgress, [0, 1], [0, -200]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, 200]);

  return (
    <div className="min-h-screen bg-white">
      <Helmet>
        <title>About Us | The Vision Behind Presstigious Nails</title>
        <meta name="description" content="Learn about our journey to redefine luxury manicures. Presstigious Nails combines sustainability with high-fashion designs to bring salon-quality press-ons to your home." />
        <meta name="keywords" content="luxury nails mission, sustainable beauty, nail art vision, handmade press-on nails story, salon quality at home" />
      </Helmet>

      {/* Hero */}
      <section className="h-[80vh] relative flex items-center justify-center overflow-hidden bg-brand-bg">
        <div className="absolute inset-0 holo-gradient opacity-20" />
        {/* Floating background text */}
        <motion.div 
          style={{ x: y1 }}
          className="absolute top-1/2 -translate-y-1/2 left-0 font-serif text-[20vw] font-bold text-brand-primary opacity-5 whitespace-nowrap pointer-events-none select-none"
        >
          PRESSTIGIOUS LUXE
        </motion.div>
        
        <div className="relative z-10 text-center space-y-8 max-w-4xl px-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
          >
            <h1 className="font-serif text-7xl md:text-9xl font-bold text-brand-dark leading-none tracking-tighter">
              The Art of <br /> <span className="text-brand-primary italic">Precision</span>
            </h1>
          </motion.div>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 1 }}
            className="text-xl md:text-2xl text-brand-muted font-light leading-relaxed max-w-2xl mx-auto"
          >
            Presstigious Nails was born from a simple mission: To bring the high-end salon experience to your doorstep without compromise.
          </motion.p>
        </div>

        {/* Scroll Indicator */}
        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 w-6 h-10 rounded-full border-2 border-brand-primary/30 flex justify-center p-1"
        >
          <div className="w-1 h-2 bg-brand-primary rounded-full" />
        </motion.div>
      </section>

      {/* Story Grid */}
      <section className="py-32 px-6 md:px-24">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-32 items-center">
          <div className="relative">
            <motion.div 
              style={{ y: y1 }} 
              className="aspect-[4/5] rounded-[4rem] overflow-hidden shadow-[0_50px_100px_-20px_rgba(0,0,0,0.2)] z-20 relative"
            >
              <img src="/images/about/about_process.png" alt="Process" className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000" />
            </motion.div>
            <motion.div 
              style={{ y: y2 }} 
              className="absolute -bottom-16 -right-16 w-3/4 aspect-square rounded-[3rem] overflow-hidden shadow-2xl z-10 border-[12px] border-white"
            >
              <div className="absolute inset-0 holo-gradient opacity-20" />
              <img src="/images/about/about_packaging.png" alt="Packaging" className="w-full h-full object-cover" />
            </motion.div>
          </div>

          <div className="space-y-12">
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="inline-block text-brand-primary font-bold tracking-[0.4em] uppercase text-xs px-4 py-2 bg-brand-primary/5 rounded-full"
            >
              Our Heritage
            </motion.div>
            <motion.h2 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="font-serif text-5xl md:text-6xl font-bold text-brand-dark leading-[1.1]"
            >
              Masterfully Crafted, <br /> Lovingly Applied.
            </motion.h2>
            <div className="space-y-8 text-brand-muted text-xl font-light leading-relaxed">
            <motion.p 
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
              >
                Founded in 2024 by world-class nail artists and fashion visionaries, Presstigious Nails represents the intersection of sustainable beauty and effortless luxury. Our mission is to democratize high-end manicure experiences by offering salon-quality artificial press-on nails that are affordable, reusable, and environmentally conscious.
              </motion.p>
              <motion.p 
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 }}
              >
                We believe that your hands are your most powerful canvas. Every set we design is meticulously tested for durability, high-fashion aesthetic, and individual expression. Whether you're looking for everyday elegance or statement-making glamour, our curated collections offer artificial nail solutions for every occasion - from bridal perfection to casual chic.
              </motion.p>
              <motion.p 
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.6 }}
              >
                Unlike traditional nail salon visits that take hours and require constant maintenance, Presstigious luxury press-on nails can be applied in minutes and reused multiple times. Our commitment to quality means every set is crafted using premium non-toxic materials, hand-applied holographic pigments, and salon-grade resins that rival any professional manicure experience.
              </motion.p>
            </div>
            
            <div className="grid grid-cols-2 gap-8 pt-8">
              {[
                { count: "10k+", label: "Happy Queens" },
                { count: "50+", label: "Elite Designs" },
              ].map((stat, i) => (
                <div key={i} className="space-y-2">
                  <div className="font-serif text-4xl font-bold text-brand-primary">{stat.count}</div>
                  <div className="text-[10px] font-bold uppercase tracking-widest text-brand-muted">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="py-24 px-6 bg-brand-bg relative overflow-hidden">
        <motion.div style={{ rotate: 15 }} className="absolute -top-40 -left-40 w-[600px] h-[600px] holo-gradient opacity-10 rounded-full blur-[100px]" />
        
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-1">
              <h2 className="font-serif text-4xl font-bold text-brand-dark mb-6">Our Design Philosophy</h2>
              <p className="text-brand-muted font-light leading-relaxed">
                We don't just follow trends; we create them. Every set is a sculptural masterpiece designed to withstand the rigors of modern life while looking divine.
              </p>
            </div>
            <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-8">
              {[
                { icon: <Droplets />, title: "Precision Fit", desc: "Our 10-size sets ensure a gap-free, professional look for every nail plate shape." },
                { icon: <Gem />, title: "Hand-Curated", desc: "Crafted with hand-placed crystals and artisanal pigments for unmatched depth." },
                { icon: <Leaf />, title: "Eco-Conscious", desc: "Reduced waste compared to traditional salons, with biodegradable packaging options." },
                { icon: <Globe />, title: "Inclusive Beauty", desc: "Celebrating all hands, styles, and expressions of self-care." },
              ].map((item, i) => (
                <div key={i} className="glass-card p-8 rounded-3xl space-y-4 hover:shadow-xl transition-shadow bg-white/60">
                  <div className="text-brand-primary">{item.icon}</div>
                  <h4 className="font-serif text-xl font-bold text-brand-dark">{item.title}</h4>
                  <p className="text-brand-muted text-sm font-light">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Promise */}
      <section className="py-24 px-6 bg-brand-bg">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="font-serif text-4xl font-bold mb-16 underline decoration-brand-primary decoration-4 underline-offset-8">Our Beauty Promise</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
            {[
              { icon: <Heart size={32} />, title: "Sustainable", desc: "Eco-friendly reusable packaging and materials." },
              { icon: <ShieldCheck size={32} />, title: "Certified", desc: "Dermatologically tested adhesive technologies." },
              { icon: <Zap size={32} />, title: "Instant", desc: "Perfect salon results in under 10 minutes." },
              { icon: <Sparkles size={32} />, title: "Premium", desc: "Hand-curated designs from top global artists." },
            ].map((p, i) => (
              <div key={i} className="space-y-4">
                <div className="w-16 h-16 rounded-full bg-white mx-auto flex items-center justify-center text-brand-primary shadow-lg border border-brand-primary/10">
                  {p.icon}
                </div>
                <h4 className="font-bold text-brand-dark">{p.title}</h4>
                <p className="text-brand-muted text-sm font-light leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
