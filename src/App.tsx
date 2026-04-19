import React, { createContext, useContext, useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { onAuthStateChanged, User } from 'firebase/auth';
import { auth } from './lib/firebase';
import { syncUser, getCart, saveCart } from './lib/firestore';
import { AnimatePresence, motion } from 'motion/react';
import Lenis from '@studio-freight/lenis';
import { HelmetProvider } from 'react-helmet-async';
import { Sparkles } from 'lucide-react';

// Contexts
interface AuthContextType {
  user: User | null;
  loading: boolean;
}

const AuthContext = createContext<AuthContextType>({ user: null, loading: true });
export const useAuth = () => useContext(AuthContext);

interface CartItem {
  id: string;
  name: string;
  price: number;
  image: string;
  quantity: number;
}

interface CartContextType {
  cart: CartItem[];
  addToCart: (item: CartItem) => void;
  removeFromCart: (id: string) => void;
  updateQuantity: (id: string, q: number) => void;
  clearCart: () => void;
  total: number;
}

const CartContext = createContext<CartContextType | null>(null);
export const useCart = () => {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
};

// Components (To be created)
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Shop from './pages/Shop';
import ProductDetails from './pages/ProductDetails';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import Auth from './pages/Auth';
import Account from './pages/Account';
import About from './pages/About';
import Contact from './pages/Contact';
import FAQ from './pages/FAQ';
import OrderTracking from './pages/OrderTracking';
import AIChatbot from './components/AIChatbot';
import LuxuryCursor from './components/LuxuryCursor';

function GlobalLoader({ onComplete }: { onComplete: () => void, key?: string }) {
  return (
    <motion.div
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-center overflow-hidden bg-brand-dark"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, y: "-100%", filter: "blur(20px)" }}
      transition={{ duration: 1.2, ease: [0.76, 0, 0.24, 1] }}
    >
      <div className="absolute inset-0 bg-brand-dark" />
      <div className="absolute inset-0 holo-gradient opacity-20 pointer-events-none mix-blend-screen" />
      
      {/* Cinematic animated curtain split */}
      <motion.div 
        className="absolute inset-0 bg-black pointer-events-none"
        initial={{ height: "100%" }}
        exit={{ height: "0%" }}
        transition={{ duration: 1.2, ease: [0.76, 0, 0.24, 1] }}
      />
      
      <motion.div
        initial={{ opacity: 0, scale: 0.85, filter: "blur(10px)" }}
        animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        className="relative z-10 flex flex-col items-center"
      >
        <motion.div
          animate={{ rotate: 360, scale: [1, 1.1, 1] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        >
          <Sparkles className="w-12 h-12 text-brand-primary mb-8 drop-shadow-[0_0_15px_rgba(212,175,55,0.5)]" />
        </motion.div>
        
        <h1 className="text-transparent bg-clip-text bg-linear-to-r from-brand-primary via-white to-brand-primary font-serif text-5xl md:text-7xl tracking-[0.2em] uppercase mb-10 font-bold text-center drop-shadow-2xl">
          Presstigious
        </h1>
        
        <div className="w-64 h-px bg-white/10 relative overflow-hidden rounded-full">
          <motion.div
            className="absolute inset-0 holo-gradient shadow-[0_0_15px_rgba(255,255,255,0.8)]"
            initial={{ scaleX: 0, originX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 2, ease: [0.76, 0, 0.24, 1], delay: 0.5 }}
            onAnimationComplete={() => setTimeout(onComplete, 400)}
          />
        </div>
        <p className="mt-8 text-brand-primary/60 font-light tracking-widest text-[10px] sm:text-xs uppercase animate-pulse">Loading Luxury Experience</p>
      </motion.div>
    </motion.div>
  );
}

function AppContent() {
  const location = useLocation();
  const [appLoaded, setAppLoaded] = useState(false);

  // Initialize Lenis Smooth Scrolling
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 2,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  // Prevent scrolling during load
  useEffect(() => {
    if (!appLoaded) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
  }, [appLoaded]);

  return (
    <div className="min-h-screen flex flex-col bg-brand-bg relative">
      <AnimatePresence>
        {!appLoaded && <GlobalLoader key="loader" onComplete={() => setAppLoaded(true)} />}
      </AnimatePresence>

      <div className="luxury-grain" />
      
      {/* Background Aura Blobs & Ambient Particles */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none -z-[10]">
        <motion.div 
          animate={{ x: [0, 100, 0], y: [0, 50, 0], rotate: [0, 10, 0] }} 
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute -top-[10%] -left-[10%] w-[50%] h-[50%] rounded-full bg-brand-primary/10 blur-[120px]" 
        />
        <motion.div 
          animate={{ x: [0, -80, 0], y: [0, 100, 0], rotate: [0, -15, 0] }} 
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="absolute -bottom-[20%] -right-[10%] w-[60%] h-[60%] rounded-full bg-brand-accent/10 blur-[150px]" 
        />

        {/* Ambient Floating Sparkles */}
        {[ 
          {t:'15%', l:'20%', d:0, s: 0.8}, 
          {t:'65%', l:'85%', d:2, s: 1.2}, 
          {t:'35%', l:'75%', d:5, s: 0.6}, 
          {t:'85%', l:'15%', d:3, s: 0.9}, 
          {t:'45%', l:'45%', d:7, s: 0.5} 
        ].map((pos, i) => (
          <motion.div
            key={`ambient-sparkle-${i}`}
            className="absolute text-brand-primary flex items-center justify-center mix-blend-screen"
            style={{ top: pos.t, left: pos.l, scale: pos.s }}
            animate={{ 
              y: [0, -60, 0], 
              opacity: [0.1, 0.4, 0.1],
              rotate: [0, 90, 180]
            }}
            transition={{ 
              duration: 15 + pos.d, 
              repeat: Infinity, 
              ease: "linear",
              delay: pos.d
            }}
          >
            <Sparkles size={24} className="opacity-50" />
            <div className="absolute inset-0 bg-brand-primary blur-md opacity-30 rounded-full" />
          </motion.div>
        ))}
      </div>

      <LuxuryCursor />
      <Navbar />
      <main className="flex-grow pt-20">
        <AnimatePresence mode="wait">
          <motion.div key={location.pathname} className="relative w-full h-full">
            {/* Cinematic Page Curtains */}
            <motion.div
              className="fixed inset-0 z-[1000] flex flex-col pointer-events-none"
              initial={{ display: "flex" }}
              animate={{ transitionEnd: { display: "none" } }}
              exit={{ display: "flex" }}
            >
              <motion.div 
                className="h-1/2 w-full bg-brand-dark flex items-end justify-center overflow-hidden"
                initial={{ y: "0%" }}
                animate={{ y: "-100%" }}
                exit={{ y: "0%" }}
                transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }}
              >
                  <div className="text-white font-serif text-[10vw] font-bold leading-none translate-y-[50%] opacity-20">PRESSTIGIOUS</div>
              </motion.div>
              <motion.div 
                className="h-1/2 w-full bg-brand-dark flex items-start justify-center overflow-hidden"
                initial={{ y: "0%" }}
                animate={{ y: "100%" }}
                exit={{ y: "0%" }}
                transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }}
              >
                  <div className="text-white font-serif text-[10vw] font-bold leading-none -translate-y-[50%] opacity-20">PRESSTIGIOUS</div>
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, filter: 'blur(10px)', scale: 0.98 }}
              animate={{ opacity: 1, filter: 'blur(0px)', scale: 1 }}
              exit={{ opacity: 0, filter: 'blur(10px)', scale: 0.98 }}
              transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
            >
              <Routes location={location}>
                <Route path="/" element={<Home />} />
                <Route path="/shop" element={<Shop />} />
                <Route path="/product/:id" element={<ProductDetails />} />
                <Route path="/cart" element={<Cart />} />
                <Route path="/checkout" element={<Checkout />} />
                <Route path="/auth" element={<Auth />} />
                <Route path="/account/*" element={<Account />} />
                <Route path="/about" element={<About />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/faq" element={<FAQ />} />
                <Route path="/track/:orderId?" element={<OrderTracking />} />
              </Routes>
            </motion.div>
          </motion.div>
        </AnimatePresence>
      </main>
      <Footer />
      <AIChatbot />
    </div>
  );
}

export default function App() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem('presstigious_cart');
      return saved ? JSON.parse(saved) : [];
    } catch { return []; }
  });

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (u) => {
      setUser(u);
      if (u) {
        // Sync user profile
        await syncUser(u);
        
        // Load and merge cart
        const savedCart = await getCart(u.uid);
        if (savedCart && savedCart.length > 0) {
          setCart(prev => {
            // Simple merge: prefer items in savedCart, but add ones that are only in local
            const merged = [...savedCart];
            prev.forEach(pItem => {
              if (!merged.find(m => m.id === pItem.id)) {
                merged.push(pItem);
              }
            });
            return merged;
          });
        }
      } else {
        // If logged out, we can either clear or keep as guest
        // For this app, let's keep it as guest but it won't sync anymore
      }
      setLoading(false);
    });
    return unsub;
  }, []);

  // Sync cart to localStorage immediately on every change
  useEffect(() => {
    localStorage.setItem('presstigious_cart', JSON.stringify(cart));
  }, [cart]);

  // Sync cart to Firestore when changes (debounced)
  useEffect(() => {
    if (user && !loading) {
      const timer = setTimeout(() => {
        saveCart(user.uid, cart);
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [cart, user, loading]);

  const addToCart = (item: CartItem) => {
    setCart(prev => {
      const existing = prev.find(i => i.id === item.id);
      if (existing) {
        return prev.map(i => i.id === item.id ? { ...i, quantity: i.quantity + (item.quantity || 1) } : i);
      }
      return [...prev, { ...item, quantity: item.quantity || 1 }];
    });
  };

  const removeFromCart = (id: string) => setCart(prev => prev.filter(i => i.id !== id));
  const updateQuantity = (id: string, q: number) => setCart(prev => prev.map(i => i.id === id ? { ...i, quantity: Math.max(1, q) } : i));
  const clearCart = () => { setCart([]); localStorage.removeItem('presstigious_cart'); };
  const total = cart.reduce((acc, i) => acc + i.price * i.quantity, 0);

  return (
    <HelmetProvider>
      <AuthContext.Provider value={{ user, loading }}>
        <CartContext.Provider value={{ cart, addToCart, removeFromCart, updateQuantity, clearCart, total }}>
          <Router>
            <AppContent />
          </Router>
        </CartContext.Provider>
      </AuthContext.Provider>
    </HelmetProvider>
  );
}
