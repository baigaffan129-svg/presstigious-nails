import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, Minus, ChevronDown, MessageCircle } from 'lucide-react';
import { cn } from '../lib/utils';
import { Helmet } from 'react-helmet-async';

export default function FAQ() {
  const faqs = [
    { 
      q: "How long do luxury press-on nails last?", 
      a: "With proper preparation using our included luxury bond glue, your Presstigious Nails set can last up to 3 weeks. However, if you prefer changing your look frequently, our signature adhesive tabs are perfect for short-term wear (1-3 days), allowing for easy removal and re-application. The lifespan depends on your daily activities and how well you care for your artificial nails." 
    },
    { 
      q: "Are Presstigious Nails actually reusable?", 
      a: "Yes! Our artificial nails are crafted from high-grade, salon-quality resin which is significantly more durable than standard store-bought sets. To reuse them, gently buff away any dried glue residue from the underside and they are ready for your next event. This sustainability is at the core of our beauty mission, allowing you to get 15-20 wears per set." 
    },
    { 
      q: "What's the best way to find my nail size?", 
      a: "Finding the perfect fit is crucial for a salon-look. We highly recommend ordering our 'Sizing Sample Kit' first. Alternatively, you can measure your natural nails at home with a soft measuring tape (measuring the widest part of each nail in millimeters) and compare it to our Sizing Guide. Proper sizing ensures the best application and wear time." 
    },
    { 
      q: "How do I apply and remove press-on nails safely?", 
      a: "Application starts with pushing back cuticles and using the included prep pad to remove oils. For removal, soak your hands in warm soapy water with a little cuticle oil for 10-15 minutes. Never force them off; they should glide off naturally once the adhesive is softened. This gentle removal method keeps your natural nails healthy." 
    },
    { 
      q: "Do you ship your salon-quality nails internationally?", 
      a: "Absolutely! We deliver our luxury nail experiences to style-conscious individuals worldwide. Shipping times vary by continent, but we offer tracked, expedited shipping to all major international hubs including the UK, EU, and Australia. Import duties may apply for certain countries." 
    },
    { 
      q: "What's the difference between press-on nails and acrylics?", 
      a: "Press-on artificial nails are applied using adhesive or tabs without any chemicals or equipment, taking just 5-10 minutes. Acrylics require professional application, dry time, and maintenance. Press-ons are more affordable, reusable, and don't damage your natural nails like acrylics can." 
    },
    { 
      q: "Are your artificial nails suitable for sensitive skin?", 
      a: "Yes! Our luxury press-on nails are made from hypoallergenic, non-toxic materials. We use medical-grade adhesive tabs and glues that are latex-free. However, if you have extremely sensitive skin, we recommend doing a patch test first with our sample kit." 
    },
    { 
      q: "How do I maintain my press-on nails for longevity?", 
      a: "Keep your nails dry as much as possible - wear gloves while washing dishes. Avoid extreme heat and harsh chemicals. Don't use your nails as tools. Apply cuticle oil regularly. Store them in the provided case away from direct sunlight. With proper care, a set can be reused 15-20 times." 
    },
    { 
      q: "Can I customize my nail design?", 
      a: "Yes! We offer custom design services where you can work with our nail artists to create your perfect set. Whether it's your wedding date, favorite colors, or unique patterns, we'll create bespoke artificial nails just for you. Custom orders typically take 7-10 business days." 
    },
    { 
      q: "What is your return and refund policy?", 
      a: "We offer a 30-day satisfaction guarantee. If you're not completely happy with your luxury press-on nails, you can return them for a full refund or exchange. Returns must be unused or in original condition. This ensures you feel confident when shopping with us." 
    },
  ];

  const [active, setActive] = useState<number | null>(0);

  return (
    <div className="min-h-screen bg-brand-bg py-24 px-6 md:px-12">
      <Helmet>
        <title>Frequently Asked Questions | Luxury Nail Care & Support</title>
        <meta name="description" content="Have questions about applying, removing, or reusing our luxury press-on nails? Visit our FAQ for expert advice on achieving a salon-quality manicure at home." />
        <meta name="keywords" content="nail application tips, press-on nail removal, reusable nails guide, sizing press-on nails, luxury manicure support" />
      </Helmet>
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-20 space-y-4">
          <h1 className="font-serif text-5xl font-bold text-brand-dark">Curious Minds</h1>
          <p className="text-brand-muted font-light text-lg">Everything you need to know about your luxury nail journey.</p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <div key={i} className="glass-card rounded-3xl overflow-hidden bg-white/60">
              <button 
                onClick={() => setActive(active === i ? null : i)}
                className="w-full p-8 flex items-center justify-between text-left hover:bg-white/40 transition-colors"
              >
                <span className="font-serif text-xl font-bold text-brand-dark">{faq.q}</span>
                <div className={cn(
                  "w-10 h-10 rounded-full bg-brand-primary/10 flex items-center justify-center text-brand-primary transition-transform duration-300",
                  active === i ? "rotate-180" : ""
                )}>
                  <ChevronDown size={20} />
                </div>
              </button>
              
              <AnimatePresence>
                {active === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="px-8 pb-8 text-brand-muted font-light leading-relaxed border-t border-brand-primary/5 pt-4">
                      {faq.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>

        <div className="mt-20 text-center glass-card p-12 rounded-[2.5rem] bg-brand-dark text-white space-y-6">
          <h3 className="font-serif text-2xl">Still have questions?</h3>
          <p className="opacity-80 font-light">Our beauty concierge is here to help you 24/7.</p>
          <button className="premium-button bg-brand-primary text-white font-bold px-12">Chat with AI Support</button>
        </div>
      </div>
    </div>
  );
}
