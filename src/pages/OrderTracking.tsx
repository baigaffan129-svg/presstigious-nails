import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Package, Clock, CheckCircle2, Search, ArrowRight, Loader2, AlertCircle } from 'lucide-react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import { API_URL } from '../lib/api';
import { cn, formatPrice } from '../lib/utils';
import { Helmet } from 'react-helmet-async';

export default function OrderTracking() {
  const { orderId: urlOrderId } = useParams();
  const navigate = useNavigate();
  const [searchId, setSearchId] = useState('');
  const [order, setOrder] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchOrder = async (id: string, isSilent = false) => {
    if (!isSilent) setLoading(true);
    try {
      const resp = await fetch(API_URL(`/api/mongo/orders/${id}`));
      if (!resp.ok) {
        if (!isSilent) setError('Nature of Order: Not Found. Please verify your ID.');
        setOrder(null);
        return;
      }
      const data = await resp.json();
      setOrder(data);
      if (!isSilent) setError(null);
    } catch (err) {
      if (!isSilent) setError('Connection Interrupted. Reconnecting...');
    } finally {
      if (!isSilent) setLoading(false);
    }
  };

  useEffect(() => {
    if (urlOrderId) {
      fetchOrder(urlOrderId);
    }
  }, [urlOrderId]);

  // Realtime Polling
  useEffect(() => {
    if (order && order.status !== 'delivered') {
      const interval = setInterval(() => {
        fetchOrder(order.orderId, true);
      }, 30000); // Poll every 30s
      return () => clearInterval(interval);
    }
  }, [order?.orderId, order?.status]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchId.trim()) {
      navigate(`/track/${searchId.trim()}`);
    }
  };

  const getStatusSteps = (status: string) => {
    const steps = [
      { id: 'pending', name: 'Confirmed', desc: 'Luxury order received', icon: CheckCircle2 },
      { id: 'processing', name: 'Crafting', desc: 'Polish & quality checks', icon: Clock },
      { id: 'shipped', name: 'Manifested', desc: 'En route to your vanity', icon: Package },
      { id: 'delivered', name: 'Graced', desc: 'Awaiting your embrace', icon: MapPin },
    ];

    const activeIndex = steps.findIndex(s => s.id === status);
    return steps.map((s, i) => ({
      ...s,
      completed: i < activeIndex,
      active: i === activeIndex
    }));
  };

  return (
    <div className="min-h-screen bg-brand-bg py-24 px-6 md:px-12 relative overflow-hidden">
      <Helmet>
        <title>{order ? `Track Order ${order.orderId}` : 'Track Your Order'} | Presstigious Nails</title>
      </Helmet>

      {/* Decorative Aura */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-brand-primary/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-4xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-serif text-5xl md:text-7xl font-bold text-brand-dark mb-6 tracking-tight"
          >
            Track Your Glow
          </motion.h1>
          
          <AnimatePresence mode="wait">
            {!order ? (
              <motion.div 
                key="search"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="max-w-lg mx-auto"
              >
                <p className="text-brand-muted mb-10 font-light">Enter your unique Order ID to witness your luxury journey.</p>
                <form onSubmit={handleSearch} className="relative group">
                  <input 
                    type="text" 
                    value={searchId}
                    onChange={(e) => setSearchId(e.target.value)}
                    placeholder="PN-XXXXXXX" 
                    className="w-full bg-white border border-brand-primary/10 rounded-full px-10 py-6 text-brand-dark focus:ring-2 focus:ring-brand-primary/20 outline-none transition-all shadow-xl pr-20 uppercase tracking-widest text-sm"
                  />
                  <button 
                    disabled={loading}
                    className="absolute right-3 top-3 bottom-3 w-14 bg-brand-dark text-white rounded-full flex items-center justify-center hover:bg-brand-primary transition-all disabled:opacity-50"
                  >
                    {loading ? <Loader2 className="animate-spin" size={20} /> : <Search size={20} />}
                  </button>
                </form>
                {error && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }} 
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-6 text-brand-accent flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-widest"
                  >
                    <AlertCircle size={14} /> {error}
                  </motion.div>
                )}
              </motion.div>
            ) : (
              <motion.div 
                key="details"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="space-y-4"
              >
                <p className="text-brand-primary font-bold tracking-[0.3em] uppercase text-[10px]">Active Transmission</p>
                <div className="flex flex-col items-center gap-2">
                   <h2 className="text-2xl font-serif font-bold text-brand-dark tracking-wide italic"># {order.orderId}</h2>
                   <p className="text-brand-muted text-sm font-light">Placed on {new Date(order.createdAt).toLocaleDateString(undefined, { dateStyle: 'long' })}</p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {order && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-10"
          >
            {/* Visual Timeline */}
            <div className="glass-card p-12 md:p-20 rounded-[3rem] bg-white/80 backdrop-blur-xl shadow-[0_50px_100px_rgba(0,0,0,0.05)] border border-white relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-brand-primary/5 rounded-full blur-3xl -mr-16 -mt-16" />
              
              <div className="relative">
                {/* Horizontal Timeline (Desktop) */}
                <div className="hidden md:flex justify-between relative mb-20">
                  <div className="absolute top-[23px] left-0 right-0 h-[2px] bg-brand-primary/10 z-0" />
                  <motion.div 
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: getStatusSteps(order.status).filter(s => s.completed || s.active).length / 4 }}
                    className="absolute top-[23px] left-0 right-0 h-[2px] bg-brand-primary origin-left z-0"
                  />
                  
                  {getStatusSteps(order.status).map((step, i) => (
                    <div key={i} className="flex flex-col items-center gap-6 relative z-10 w-40">
                      <div className={cn(
                        "w-12 h-12 rounded-full flex items-center justify-center border-4 border-white shadow-xl transition-all duration-1000 ease-out",
                        step.completed ? "bg-brand-dark text-white" : step.active ? "bg-brand-primary text-white scale-125" : "bg-white text-brand-muted"
                      )}>
                        {step.completed ? <CheckCircle2 size={20} /> : <step.icon size={20} className={step.active ? "animate-pulse" : ""} />}
                      </div>
                      <div className="text-center">
                        <h4 className={cn("text-sm font-bold uppercase tracking-widest mb-1", step.active ? "text-brand-dark" : "text-brand-muted")}>{step.name}</h4>
                        <p className="text-[10px] text-brand-muted/70 font-light max-w-[120px] mx-auto">{step.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Vertical Timeline (Mobile) */}
                <div className="md:hidden space-y-12 relative">
                  <div className="absolute left-[23px] top-6 bottom-6 w-[2px] bg-brand-primary/10 z-0" />
                  {getStatusSteps(order.status).map((step, i) => (
                    <div key={i} className="flex items-start gap-8 relative z-10">
                      <div className={cn(
                        "w-12 h-12 rounded-full flex items-center justify-center shrink-0 border-4 border-white shadow-xl",
                        step.completed ? "bg-brand-dark text-white" : step.active ? "bg-brand-primary text-white" : "bg-white text-brand-muted"
                      )}>
                        {step.completed ? <CheckCircle2 size={20} /> : <step.icon size={20} />}
                      </div>
                      <div className="pt-1">
                        <h4 className={cn("text-lg font-bold", step.active ? "text-brand-dark" : "text-brand-muted")}>{step.name}</h4>
                        <p className="text-sm text-brand-muted font-light mb-1">{step.desc}</p>
                        {step.active && <span className="text-[10px] font-bold text-brand-primary uppercase tracking-[0.2em] animate-pulse">Live Update in Progress</span>}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Order Content Summary */}
              <div className="mt-16 pt-16 border-t border-brand-primary/5">
                <h4 className="text-[10px] uppercase tracking-[0.4em] text-brand-muted font-bold mb-10 text-center">Journeying Items</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                  {order.items.map((item: any, i: number) => (
                    <div key={i} className="flex items-center gap-6 group">
                      <div className="w-20 h-24 rounded-2xl overflow-hidden bg-brand-bg shrink-0 shadow-sm transition-transform duration-500 group-hover:scale-105">
                        <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                      </div>
                      <div>
                        <h5 className="font-serif text-lg font-bold text-brand-dark group-hover:text-brand-primary transition-colors">{item.name}</h5>
                        <p className="text-sm text-brand-muted font-light">Qty: {item.quantity} • {formatPrice(item.price)}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Logistics Info Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <motion.div 
                whileHover={{ y: -5 }}
                className="premium-card p-10 bg-white/60 flex flex-col gap-6"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-brand-primary/10 flex items-center justify-center text-brand-primary">
                    <MapPin size={20} />
                  </div>
                  <h4 className="font-bold text-xs uppercase tracking-[0.3em] text-brand-muted">Delivery To</h4>
                </div>
                <div className="text-brand-dark italic font-serif text-xl border-l-2 border-brand-primary/20 pl-6 py-2">
                  <span className="font-bold block not-italic font-sans text-sm mb-2 opacity-60">Recipient</span>
                  {order.shipping.firstName} {order.shipping.lastName}<br />
                  <span className="text-sm not-italic font-sans opacity-70">
                    {order.shipping.street}, {order.shipping.city}<br />
                    {order.shipping.zip} • {order.shipping.country}
                  </span>
                </div>
              </motion.div>

              <motion.div 
                whileHover={{ y: -5 }}
                className="premium-card p-10 bg-brand-dark text-white flex flex-col justify-between items-start"
              >
                <div className="space-y-2">
                  <h4 className="font-bold text-[10px] uppercase tracking-[0.4em] text-brand-primary">Official Carrier</h4>
                  <p className="font-serif text-3xl font-bold italic tracking-wide">Express Couture <span className="text-sm not-italic opacity-50 ml-2">Global</span></p>
                </div>
                <div className="w-full flex items-center justify-between mt-10">
                  <div className="space-y-1">
                    <p className="text-[9px] uppercase tracking-widest text-white/40">Expected Entrance</p>
                    <p className="text-sm font-bold">{order.status === 'delivered' ? 'Gracefully Received' : 'Within 3-5 Beauty Cycles'}</p>
                  </div>
                  <motion.button 
                    onClick={() => { setOrder(null); navigate('/track'); }}
                    className="flex items-center gap-2 group text-brand-primary font-bold text-[10px] uppercase tracking-widest"
                  >
                    Search Another <ArrowRight size={14} className="group-hover:translate-x-2 transition-transform" />
                  </motion.button>
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
