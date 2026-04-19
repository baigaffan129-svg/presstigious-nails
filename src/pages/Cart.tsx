import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingBag, Trash2, ChevronRight, ArrowLeft } from 'lucide-react';
import { useCart } from '../App';
import { formatPrice } from '../lib/utils';
import { motion, AnimatePresence } from 'motion/react';
import { Helmet } from 'react-helmet-async';

export default function Cart() {
  const { cart, removeFromCart, updateQuantity, total } = useCart();
  const navigate = useNavigate();

  if (cart.length === 0) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center p-6 text-center space-y-8 bg-brand-bg">
        <Helmet>
          <title>Bag is Empty | Presstigious Nails Selection</title>
        </Helmet>
        <div className="w-32 h-32 rounded-full holo-gradient flex items-center justify-center text-white shadow-2xl">
          <ShoppingBag size={48} />
        </div>
        <div className="space-y-4">
          <h1 className="font-serif text-4xl font-bold">Your Bag is Empty</h1>
          <p className="text-brand-muted max-w-sm">Luxury awaits you! Start exploring our premium collections to fill your bag with beauty.</p>
        </div>
        <Link to="/shop" className="premium-button bg-brand-dark text-white hover:bg-brand-primary">
          Start Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-brand-bg min-h-screen py-24 px-6 md:px-12">
      <Helmet>
        <title>Shopping Bag | Your Presstigious Selection</title>
        <meta name="description" content="Review your luxury handcrafted press-on nails before completing your purchase. Experience salon-quality beauty delivered to your door." />
      </Helmet>
      <div className="max-w-6xl mx-auto">
        <h1 className="font-serif text-5xl font-bold text-brand-dark mb-12">Shopping Bag</h1>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          {/* List */}
          <div className="lg:col-span-8 space-y-8">
            <AnimatePresence mode="popLayout">
              {cart.map((item) => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="glass-card p-6 rounded-3xl flex flex-col sm:flex-row items-center gap-6 bg-white/60"
                >
                  <img src={item.image} alt={item.name} className="w-24 h-24 sm:w-32 sm:h-32 rounded-2xl object-cover shadow-md" referrerPolicy="no-referrer" />
                  <div className="flex-grow text-center sm:text-left space-y-2">
                    <h3 className="font-serif text-xl font-bold text-brand-dark">{item.name}</h3>
                    <p className="text-brand-primary font-bold">{formatPrice(item.price)}</p>
                    <div className="flex items-center justify-center sm:justify-start gap-4">
                      <div className="flex items-center border border-brand-primary/20 rounded-full p-1 bg-white">
                        <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="w-8 h-8 flex items-center justify-center hover:bg-brand-bg rounded-full">-</button>
                        <span className="w-8 text-center text-sm font-bold">{item.quantity}</span>
                        <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="w-8 h-8 flex items-center justify-center hover:bg-brand-bg rounded-full">+</button>
                      </div>
                      <button onClick={() => removeFromCart(item.id)} className="text-red-400 hover:text-red-500 transition-colors p-2">
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </div>
                  <div className="text-right hidden sm:block">
                    <p className="font-bold text-lg text-brand-dark">{formatPrice(item.price * item.quantity)}</p>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>

            <Link to="/shop" className="inline-flex items-center text-brand-primary font-bold hover:underline">
              <ArrowLeft size={18} className="mr-2" /> Continue Shopping
            </Link>
          </div>

          {/* Summary */}
          <div className="lg:col-span-4 h-fit">
            <div className="glass-card p-10 rounded-[2.5rem] bg-white space-y-8 sticky top-32 shadow-2xl border-white/80">
              <h2 className="font-serif text-2xl font-bold border-b border-brand-primary/10 pb-6 uppercase tracking-widest text-xs">Order Summary</h2>
              
              <div className="space-y-4">
                <div className="flex justify-between items-center text-brand-muted">
                  <span>Subtotal</span>
                  <span>{formatPrice(total)}</span>
                </div>
                <div className="flex justify-between items-center text-brand-muted">
                  <span>Shipping</span>
                  <span className="text-green-500 font-bold">FREE</span>
                </div>
                <div className="flex justify-between items-center text-brand-muted">
                  <span>Tax</span>
                  <span>{formatPrice(total * 0.05)}</span>
                </div>
              </div>

              <div className="border-t border-brand-primary/10 pt-6 flex justify-between items-center text-2xl">
                <span className="font-serif font-bold">Total</span>
                <span className="font-bold text-brand-primary">{formatPrice(total * 1.05)}</span>
              </div>

              <button 
                onClick={() => navigate('/checkout')}
                className="w-full bg-brand-dark text-white h-16 rounded-full font-bold uppercase tracking-widest hover:bg-brand-primary transition-all duration-500 flex items-center justify-center gap-2 group shadow-xl active:scale-95"
              >
                Checkout <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </button>

              <div className="flex items-center justify-center gap-4 pt-4 grayscale opacity-50">
                <img src="https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_Inc._logo.svg" alt="Visa" className="h-4" />
                <img src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg" alt="Mastercard" className="h-6" />
                <img src="https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg" alt="PayPal" className="h-4" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
