import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CreditCard, Truck, User, CheckCircle, ChevronRight, Lock, ShieldCheck, Star, Package, Sparkles } from 'lucide-react';
import { useCart, useAuth } from '../App';
import { formatPrice, cn } from '../lib/utils';
import { useNavigate, Link } from 'react-router-dom';
import { saveOrder } from '../lib/firestore';
import confetti from 'canvas-confetti';
import { Helmet } from 'react-helmet-async';
import { PayPalButtons } from "@paypal/react-paypal-js";
import { API_URL } from '../lib/api';

const STEPS = [
  { id: 1, name: 'Contact', icon: User },
  { id: 2, name: 'Shipping', icon: Truck },
  { id: 3, name: 'Payment', icon: CreditCard },
];

// Input field component for consistent styling
function LuxuryInput({ label, placeholder, type = 'text', required = false, colSpan = 1, value, onChange }: {
  label: string; placeholder: string; type?: string; required?: boolean; colSpan?: number;
  value?: string; onChange?: (val: string) => void;
}) {
  const [focused, setFocused] = useState(false);
  return (
    <div className={cn("flex flex-col gap-2", colSpan === 2 ? "md:col-span-2" : "")}>
      <label className="text-[10px] font-bold uppercase tracking-[0.15em] text-brand-muted">{label}</label>
      <input
        type={type}
        placeholder={placeholder}
        required={required}
        value={value}
        onChange={(e) => onChange?.(e.target.value)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        className={cn(
          "w-full h-14 bg-brand-bg/60 rounded-2xl px-5 outline-none transition-all duration-300 text-brand-dark placeholder:text-brand-muted/50 font-light border-2",
          focused ? "border-brand-primary shadow-[0_0_0_4px_rgba(217,184,255,0.15)]" : "border-transparent"
        )}
      />
    </div>
  );
}

export default function Checkout() {
  const { cart, total, clearCart } = useCart();
  const { user } = useAuth();
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [placedOrderId, setPlacedOrderId] = useState<string | null>(null);
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: user?.email || '',
    phone: '',
    street: '',
    apartment: '',
    city: '',
    state: '',
    zip: '',
    country: 'United States',
    shippingMethod: 'standard'
  });

  const [paymentMethod, setPaymentMethod] = useState<'card' | 'paypal'>('card');

  const updateForm = (field: keyof typeof formData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const tax = total * 0.05;
  const shippingPrice = formData.shippingMethod === 'express' ? 9.99 : formData.shippingMethod === 'overnight' ? 24.99 : 0;
  const grandTotal = total + tax + shippingPrice;

  const handleComplete = async () => {
    setIsSubmitting(true);
    const currentOrderId = `ORD-${Date.now()}`;
    const orderData = {
      orderId: currentOrderId,
      items: cart,
      subtotal: total,
      tax: tax,
      shipping: {
        ...formData,
        price: shippingPrice
      },
      total: grandTotal,
      paymentMethod: 'Credit Card',
      email: formData.email || user?.email,
      uid: user?.uid || 'guest'
    };

    try {
      // Save to Firestore
      if (user) {
        await saveOrder(user.uid, orderData);
      }

      // Sync to MongoDB
      await fetch(API_URL('/api/mongo/orders'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(orderData)
      });

    } catch (error) {
      console.error('Error saving order:', error);
    }

    confetti({ particleCount: 120, spread: 100, origin: { y: 0.55 }, colors: ['#D9B8FF', '#F7D8F2', '#B8F3FF', '#FFFFFF', '#E6BE8A'] });
    setTimeout(() => confetti({ particleCount: 80, spread: 120, origin: { y: 0.4, x: 0.2 }, colors: ['#D9B8FF', '#fff'] }), 300);
    setTimeout(() => confetti({ particleCount: 80, spread: 120, origin: { y: 0.4, x: 0.8 }, colors: ['#B8F3FF', '#fff'] }), 500);

    setStep(4);
    setPlacedOrderId(currentOrderId);
    setTimeout(() => clearCart(), 600);
    setIsSubmitting(false);
  };

  if (cart.length === 0 && step < 4) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center p-6 text-center space-y-8 bg-brand-bg">
        <Helmet><title>Bag is Empty | Presstigious Nails Checkout</title></Helmet>
        <div className="w-28 h-28 rounded-full holo-gradient flex items-center justify-center text-white shadow-2xl">
          <Package size={48} />
        </div>
        <div className="space-y-3">
          <h2 className="font-serif text-4xl font-bold text-brand-dark">Your Bag is Empty</h2>
          <p className="text-brand-muted font-light max-w-xs mx-auto">Fill your bag with luxury before checking out.</p>
        </div>
        <Link to="/shop" className="premium-button bg-brand-dark text-white hover:bg-brand-primary shadow-xl">
          Explore the Collection
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-brand-bg py-16 px-4 sm:px-6">
      <Helmet>
        <title>Secure Checkout | Presstigious Nails</title>
        <meta name="description" content="Securely complete your luxury nail order at Presstigious Nails." />
      </Helmet>

      <div className="max-w-7xl mx-auto">

        {/* Celebration State */}
        <AnimatePresence>
          {step === 4 && (
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="max-w-2xl mx-auto glass-card rounded-[3rem] bg-white p-16 text-center space-y-8 shadow-2xl border border-brand-primary/10"
            >
              <motion.div
                animate={{ scale: [1, 1.15, 1], rotate: [0, 5, -5, 0] }}
                transition={{ duration: 1, repeat: 2 }}
                className="w-28 h-28 rounded-full holo-gradient mx-auto flex items-center justify-center text-white shadow-2xl"
              >
                <CheckCircle size={52} />
              </motion.div>
              <div className="space-y-6">
                <div className="text-[11px] font-bold uppercase tracking-[0.2em] text-brand-primary">Order Confirmed ✨</div>
                <h2 className="font-serif text-5xl font-bold text-brand-dark leading-tight">You're Glowing!</h2>
                
                <div className="bg-brand-bg/50 rounded-2xl p-6 border border-brand-primary/10 max-w-sm mx-auto">
                  <p className="text-[10px] text-brand-muted uppercase tracking-widest font-bold mb-2">Your Order Number</p>
                  <p className="font-serif text-2xl font-bold text-brand-primary italic"># {placedOrderId}</p>
                </div>

                <p className="text-brand-muted text-lg font-light max-w-sm mx-auto leading-relaxed">
                  Your luxury set is being curated with love. Expect a confirmation email very soon, gorgeous.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
                <button 
                  onClick={() => navigate(`/track/${placedOrderId}`)} 
                  className="premium-button bg-brand-dark text-white shadow-xl flex items-center justify-center gap-2"
                >
                  <Package size={16} /> Track My Order
                </button>
                <button onClick={() => navigate('/shop')} className="premium-button border-2 border-brand-primary/30 text-brand-dark hover:bg-brand-primary/10">
                  Continue Shopping
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Main Checkout Layout */}
        {step < 4 && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 xl:gap-16 items-start">

            {/* LEFT: Form Area */}
            <div className="lg:col-span-7 space-y-8">

              {/* Header */}
              <div>
                <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand-primary mb-2">Secure Checkout</div>
                <h1 className="font-serif text-4xl font-bold text-brand-dark">Complete Your Order</h1>
              </div>

              {/* Step Progress */}
              <div className="flex items-center gap-2">
                {STEPS.map((s, i) => {
                  const Icon = s.icon;
                  const isActive = step === s.id;
                  const isDone = step > s.id;
                  return (
                    <React.Fragment key={s.id}>
                      <motion.div
                        animate={{ scale: isActive ? 1.05 : 1 }}
                        className={cn(
                          "flex items-center gap-2.5 px-4 py-2.5 rounded-full transition-all duration-500 cursor-default",
                          isDone ? "bg-emerald-500 text-white" :
                          isActive ? "bg-brand-dark text-white shadow-lg shadow-brand-dark/20" :
                          "bg-white/60 text-brand-muted border border-brand-primary/10"
                        )}
                      >
                        {isDone ? <CheckCircle size={15} /> : <Icon size={15} />}
                        <span className="text-[11px] font-bold uppercase tracking-wider">{s.name}</span>
                      </motion.div>
                      {i < STEPS.length - 1 && (
                        <div className={cn("flex-1 h-px transition-colors duration-500", step > s.id ? "bg-emerald-300" : "bg-brand-primary/15")} />
                      )}
                    </React.Fragment>
                  );
                })}
              </div>

              {/* Form Steps */}
              <AnimatePresence mode="wait">
                {step === 1 && (
                  <motion.div
                    key="step1"
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -30 }}
                    transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                    className="bg-white rounded-[2rem] p-8 md:p-10 shadow-xl shadow-brand-primary/5 border border-brand-primary/8 space-y-8"
                  >
                    <div>
                      <h2 className="font-serif text-2xl font-bold text-brand-dark mb-1">Who are we glamourising?</h2>
                      <p className="text-brand-muted text-sm font-light">Your details are fully encrypted and never shared.</p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      <LuxuryInput label="First Name" placeholder="e.g. Sofia" required value={formData.firstName} onChange={(v) => updateForm('firstName', v)} />
                      <LuxuryInput label="Last Name" placeholder="e.g. Laurent" required value={formData.lastName} onChange={(v) => updateForm('lastName', v)} />
                      <LuxuryInput label="Email Address" placeholder="sofia@example.com" type="email" required colSpan={2} value={formData.email} onChange={(v) => updateForm('email', v)} />
                      <LuxuryInput label="Phone Number" placeholder="+1 (555) 000-0000" type="tel" colSpan={2} value={formData.phone} onChange={(v) => updateForm('phone', v)} />
                    </div>
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => setStep(2)}
                      className="w-full h-14 bg-brand-dark text-white rounded-full font-bold uppercase tracking-[0.18em] text-sm flex items-center justify-center gap-3 shadow-xl shadow-brand-dark/20 hover:bg-brand-primary transition-all duration-500"
                    >
                      Continue to Shipping <ChevronRight size={18} />
                    </motion.button>
                  </motion.div>
                )}

                {step === 2 && (
                  <motion.div
                    key="step2"
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -30 }}
                    transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                    className="bg-white rounded-[2rem] p-8 md:p-10 shadow-xl shadow-brand-primary/5 border border-brand-primary/8 space-y-8"
                  >
                    <div>
                      <h2 className="font-serif text-2xl font-bold text-brand-dark mb-1">Where shall we deliver your beauty?</h2>
                      <p className="text-brand-muted text-sm font-light">We ship worldwide with full package tracking.</p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      <LuxuryInput label="Street Address" placeholder="123 Glamour Avenue" required colSpan={2} value={formData.street} onChange={(v) => updateForm('street', v)} />
                      <LuxuryInput label="Apartment / Suite" placeholder="Apt 4B (optional)" colSpan={2} value={formData.apartment} onChange={(v) => updateForm('apartment', v)} />
                      <LuxuryInput label="City" placeholder="New York" required value={formData.city} onChange={(v) => updateForm('city', v)} />
                      <LuxuryInput label="State / Province" placeholder="NY" required value={formData.state} onChange={(v) => updateForm('state', v)} />
                      <LuxuryInput label="Zip / Postal Code" placeholder="10001" required value={formData.zip} onChange={(v) => updateForm('zip', v)} />
                      <LuxuryInput label="Country" placeholder="United States" required value={formData.country} onChange={(v) => updateForm('country', v)} />
                    </div>

                    {/* Shipping Options */}
                    <div className="space-y-3">
                      <div className="text-[10px] font-bold uppercase tracking-[0.15em] text-brand-muted mb-3">Shipping Method</div>
                      {[
                        { id: 'standard', label: 'Standard Shipping', sub: '5-7 business days', price: 'FREE' },
                        { id: 'express', label: 'Express Delivery', sub: '2-3 business days', price: '$9.99' },
                        { id: 'overnight', label: 'Overnight Luxury', sub: 'Next business day', price: '$24.99' },
                      ].map((opt) => (
                        <label key={opt.id} className={cn(
                          "flex items-center justify-between p-4 rounded-2xl border-2 cursor-pointer transition-all duration-300",
                          formData.shippingMethod === opt.id ? "border-brand-primary bg-brand-primary/5" : "border-transparent bg-brand-bg/60 hover:border-brand-primary/30"
                        )}>
                          <div className="flex items-center gap-3">
                            <input 
                              type="radio" 
                              name="shipping" 
                              checked={formData.shippingMethod === opt.id} 
                              onChange={() => updateForm('shippingMethod', opt.id)}
                              className="accent-brand-primary" 
                            />
                            <div>
                              <div className="font-semibold text-sm text-brand-dark">{opt.label}</div>
                              <div className="text-[11px] text-brand-muted">{opt.sub}</div>
                            </div>
                          </div>
                          <span className={cn("font-bold text-sm", opt.price === 'FREE' ? "text-emerald-500" : "text-brand-dark")}>{opt.price}</span>
                        </label>
                      ))}
                    </div>

                    <div className="flex gap-4">
                      <motion.button whileTap={{ scale: 0.97 }} onClick={() => setStep(1)} className="h-14 px-8 border-2 border-brand-primary/20 text-brand-dark rounded-full font-semibold text-sm hover:bg-brand-primary/5 transition-all">
                        Back
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                        onClick={() => setStep(3)}
                        className="flex-1 h-14 bg-brand-dark text-white rounded-full font-bold uppercase tracking-[0.18em] text-sm flex items-center justify-center gap-3 shadow-xl hover:bg-brand-primary transition-all duration-500"
                      >
                        Continue to Payment <ChevronRight size={18} />
                      </motion.button>
                    </div>
                  </motion.div>
                )}

                {step === 3 && (
                  <motion.div
                    key="step3"
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -30 }}
                    transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                    className="bg-white rounded-[2rem] p-8 md:p-10 shadow-xl shadow-brand-primary/5 border border-brand-primary/8 space-y-8"
                  >
                    <div>
                      <h2 className="font-serif text-2xl font-bold text-brand-dark mb-1">Secure Payment</h2>
                      <p className="text-brand-muted text-sm font-light flex items-center gap-2">
                        <Lock size={13} className="text-emerald-500" /> 256-bit SSL encrypted & PCI compliant
                      </p>
                    </div>

                    <div className="flex gap-4 p-1 bg-brand-bg rounded-2xl mb-8">
                      <button 
                        onClick={() => setPaymentMethod('card')}
                        className={cn("flex-1 py-3 rounded-xl text-xs font-bold uppercase tracking-wider transition-all", paymentMethod === 'card' ? "bg-white text-brand-dark shadow-sm" : "text-brand-muted hover:text-brand-dark")}
                      >
                        Credit Card
                      </button>
                      <button 
                        onClick={() => setPaymentMethod('paypal')}
                        className={cn("flex-1 py-3 rounded-xl text-xs font-bold uppercase tracking-wider transition-all", paymentMethod === 'paypal' ? "bg-white text-brand-dark shadow-sm" : "text-brand-muted hover:text-brand-dark")}
                      >
                        PayPal
                      </button>
                    </div>

                    {paymentMethod === 'card' ? (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        <LuxuryInput label="Name on Card" placeholder="Sofia Laurent" required colSpan={2} />
                        <LuxuryInput label="Card Number" placeholder="•••• •••• •••• ••••" required colSpan={2} />
                        <LuxuryInput label="Expiry Date" placeholder="MM / YY" required />
                        <LuxuryInput label="Security Code (CVV)" placeholder="•••" required />
                      </div>
                    ) : (
                      <div className="space-y-6">
                        <div className="bg-brand-primary/5 rounded-3xl p-8 border border-brand-primary/10 text-center space-y-4">
                          <img src="https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg" alt="PayPal" className="h-8 mx-auto mb-4" />
                          <p className="text-sm text-brand-muted font-light px-4">Pay securely using your PayPal balance or linked bank account.</p>
                          <div className="pt-4 max-w-sm mx-auto">
                            <PayPalButtons 
                               style={{ layout: "vertical", color: "blue", shape: "pill", label: "pay" }}
                               createOrder={(data, actions) => {
                                 return actions.order.create({
                                   intent: "CAPTURE",
                                   purchase_units: [{
                                     amount: {
                                       currency_code: "USD",
                                       value: grandTotal.toFixed(2),
                                     },
                                   }],
                                 });
                               }}
                               onApprove={async (data, actions) => {
                                 const details = await actions.order?.capture();
                                 console.log('PayPal Details:', details);
                                 handleComplete();
                               }}
                            />
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Payment Methods */}
                    <div className="flex items-center gap-3 pt-2">
                      <span className="text-[10px] text-brand-muted uppercase tracking-widest font-bold">Accepted:</span>
                      <div className="flex items-center gap-3 grayscale opacity-60">
                        <img src="https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_Inc._logo.svg" alt="Visa" className="h-5" />
                        <img src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg" alt="Mastercard" className="h-7" />
                        <img src="https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg" alt="PayPal" className="h-5" />
                      </div>
                    </div>

                    <div className="flex gap-4">
                      <motion.button whileTap={{ scale: 0.97 }} onClick={() => setStep(2)} className="h-14 px-8 border-2 border-brand-primary/20 text-brand-dark rounded-full font-semibold text-sm hover:bg-brand-primary/5 transition-all">
                        Back
                      </motion.button>
                      {paymentMethod === 'card' && (
                        <motion.button
                          whileHover={isSubmitting ? {} : { scale: 1.02 }}
                          whileTap={isSubmitting ? {} : { scale: 0.98 }}
                          onClick={handleComplete}
                          disabled={isSubmitting}
                          className="flex-1 h-14 holo-gradient text-white rounded-full font-bold uppercase tracking-[0.18em] text-sm flex items-center justify-center gap-3 shadow-2xl shadow-brand-primary/30 transition-all duration-500 disabled:opacity-70"
                        >
                          {isSubmitting ? (
                            <motion.div animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}>
                              <Sparkles size={20} />
                            </motion.div>
                          ) : (
                            <><Lock size={16} /> Complete Order — {formatPrice(grandTotal)}</>
                          )}
                        </motion.button>
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Trust Strip */}
              <div className="grid grid-cols-3 gap-4">
                {[
                  { icon: ShieldCheck, label: 'Secure Payment', sub: 'SSL Protected' },
                  { icon: Truck, label: 'Free Shipping', sub: 'On all orders' },
                  { icon: Star, label: '5-Star Rated', sub: '10,000+ reviews' },
                ].map(({ icon: Icon, label, sub }) => (
                  <div key={label} className="bg-white/60 rounded-2xl p-4 flex flex-col items-center text-center gap-2 border border-brand-primary/8">
                    <Icon size={20} className="text-brand-primary" />
                    <div className="text-[11px] font-bold text-brand-dark">{label}</div>
                    <div className="text-[10px] text-brand-muted">{sub}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* RIGHT: Order Summary */}
            <div className="lg:col-span-5">
              <div className="sticky top-28 space-y-4">
                <div className="bg-white rounded-[2rem] p-8 shadow-xl shadow-brand-primary/5 border border-brand-primary/8">
                  <h2 className="font-serif text-xl font-bold text-brand-dark mb-6 pb-5 border-b border-brand-primary/10">
                    Your Order
                    <span className="ml-2 text-[11px] font-sans font-bold uppercase tracking-widest text-brand-muted bg-brand-primary/10 px-3 py-1 rounded-full">
                      {cart.reduce((a, i) => a + i.quantity, 0)} {cart.reduce((a, i) => a + i.quantity, 0) === 1 ? 'item' : 'items'}
                    </span>
                  </h2>

                  {/* Cart Items mini-list */}
                  <div className="space-y-4 mb-6">
                    <AnimatePresence>
                      {cart.map((item, idx) => (
                        <motion.div
                          key={item.id}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: idx * 0.07 }}
                          className="flex items-center gap-4"
                        >
                          <div className="relative shrink-0">
                            <img src={item.image} alt={item.name} className="w-16 h-16 rounded-xl object-cover shadow-md" referrerPolicy="no-referrer" />
                            <span className="absolute -top-2 -right-2 w-5 h-5 rounded-full bg-brand-dark text-white text-[10px] font-bold flex items-center justify-center shadow">
                              {item.quantity}
                            </span>
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="font-semibold text-sm text-brand-dark truncate">{item.name}</div>
                            <div className="text-[11px] text-brand-muted mt-0.5">Qty: {item.quantity}</div>
                          </div>
                          <div className="text-sm font-bold text-brand-dark shrink-0">{formatPrice(item.price * item.quantity)}</div>
                        </motion.div>
                      ))}
                    </AnimatePresence>
                  </div>

                  {/* Promo Code */}
                  <div className="flex gap-2 mb-6">
                    <input
                      placeholder="Promo code"
                      className="flex-1 h-11 bg-brand-bg rounded-xl px-4 text-sm outline-none focus:ring-2 focus:ring-brand-primary/30 border-2 border-transparent focus:border-brand-primary/30 transition-all"
                    />
                    <button className="h-11 px-5 bg-brand-dark text-white rounded-xl text-xs font-bold uppercase tracking-wider hover:bg-brand-primary transition-colors">
                      Apply
                    </button>
                  </div>

                  {/* Price Breakdown */}
                  <div className="space-y-3 py-5 border-t border-brand-primary/10">
                    <div className="flex justify-between text-sm text-brand-muted">
                      <span>Subtotal</span>
                      <span className="font-medium text-brand-dark">{formatPrice(total)}</span>
                    </div>
                    <div className="flex justify-between text-sm text-brand-muted">
                      <span>Shipping</span>
                      <span className="font-bold text-emerald-500">FREE</span>
                    </div>
                    <div className="flex justify-between text-sm text-brand-muted">
                      <span>Estimated Tax (5%)</span>
                      <span className="font-medium text-brand-dark">{formatPrice(tax)}</span>
                    </div>
                  </div>

                  <div className="flex justify-between items-center py-5 border-t-2 border-brand-primary/15">
                    <span className="font-serif text-xl font-bold text-brand-dark">Total</span>
                    <span className="font-serif text-2xl font-bold text-brand-primary">{formatPrice(grandTotal)}</span>
                  </div>

                  {/* Luxury note */}
                  <div className="bg-brand-primary/8 rounded-2xl p-4 flex items-start gap-3">
                    <Sparkles size={16} className="text-brand-primary mt-0.5 shrink-0" />
                    <p className="text-[11px] text-brand-muted font-light leading-relaxed">
                      Every Presstigious order is wrapped in our signature gift packaging at no extra cost. Your nails arrive glamour-ready.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
