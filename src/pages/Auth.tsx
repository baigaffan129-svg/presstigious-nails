import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { LogIn, UserPlus, Mail, Lock, User, Sparkles, Chrome, ChevronLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { signInWithGoogle, auth } from '../lib/firebase';
import { cn } from '../lib/utils';
import confetti from 'canvas-confetti';
import { Helmet } from 'react-helmet-async';

import { LOGO_URL } from '../constants';
import { API_URL } from '../lib/api';

export default function Auth() {
  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleGoogleLogin = async () => {
    setLoading(true);
    try {
      await signInWithGoogle();
      
      // Sync to MongoDB
      const currentUser = auth.currentUser;
      if (currentUser) {
        await fetch(API_URL('/api/mongo/users'), {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            uid: currentUser.uid,
            email: currentUser.email,
            displayName: currentUser.displayName,
            photoURL: currentUser.photoURL,
            provider: 'google'
          })
        });
      }

      confetti({
        particleCount: 150,
        spread: 100,
        origin: { y: 0.6 },
        colors: ['#D9B8FF', '#F7D8F2', '#B8F3FF']
      });
      setTimeout(() => navigate('/'), 1500);
    } catch (err: any) {
      console.error(err);
      alert('Login Error: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-brand-bg flex items-center justify-center p-6 relative overflow-hidden">
      <Helmet>
        <title>{isLogin ? 'Login' : 'Create Account'} | Presstigious Nails Beauty Membership</title>
        <meta name="description" content="Join the Presstigious Nails community. Manage your orders, save your favorite luxury sets, and access exclusive beauty perks." />
      </Helmet>
      {/* Background Orbs */}
      <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-brand-primary/20 rounded-full blur-[120px]" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-brand-accent/20 rounded-full blur-[120px]" />

      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-2 glass-card rounded-[3rem] overflow-hidden shadow-2xl relative z-10"
      >
        {/* Decorative Side */}
        <div className="hidden lg:flex flex-col justify-center p-20 holo-gradient text-white relative overflow-hidden">
          <div className="absolute inset-0 bg-black/10 backdrop-blur-[2px]" />
          <div className="relative z-10 space-y-8">
            <button onClick={() => navigate('/')} className="flex items-center text-white/80 hover:text-white transition-colors mb-20">
              <ChevronLeft size={20} /> Back to Store
            </button>
            <div className="w-32 h-32 rounded-3xl bg-white/20 backdrop-blur-md flex items-center justify-center shadow-xl border border-white/30 rotate-12 overflow-hidden">
              <img src={LOGO_URL} alt="Presstigious Nails" className="w-full h-full object-contain p-2" referrerPolicy="no-referrer" />
            </div>
            <h1 className="font-serif text-6xl font-bold leading-tight">Welcome to the Club Couture.</h1>
            <p className="text-xl font-light opacity-90 leading-relaxed">
              Join our community of beauty visionaries and unlock exclusive rewards, early access to limited edition drops, and a personalized luxury experience.
            </p>
          </div>
        </div>

        {/* Form Side */}
        <div className="p-10 sm:p-20 bg-white/40 flex flex-col justify-center">
          <div className="text-center mb-10">
            <h2 className="font-serif text-4xl font-bold text-brand-dark mb-2">
              {isLogin ? 'Welcome Back' : 'Create Account'}
            </h2>
            <p className="text-brand-muted font-light">
              {isLogin ? 'Please enter your luxury details to continue' : 'Join the prestigious beauty movement today'}
            </p>
          </div>

          <div className="space-y-6">
            <button 
              onClick={handleGoogleLogin}
              disabled={loading}
              className="w-full h-14 bg-white border border-brand-primary/20 rounded-full font-bold text-brand-dark flex items-center justify-center gap-4 hover:bg-brand-bg transition-all shadow-md active:scale-95 disabled:opacity-50"
            >
              <Chrome size={20} className="text-brand-primary" />
              {loading ? 'Entering Salon...' : `Continue with Google`}
            </button>

            <div className="flex items-center gap-4 text-brand-muted/30">
              <div className="grow h-px bg-brand-primary/10" />
              <span className="text-[10px] uppercase font-bold tracking-[0.2em]">OR</span>
              <div className="grow h-px bg-brand-primary/10" />
            </div>

            <div className="space-y-4">
              {!isLogin && (
                <div className="relative">
                  <User className="absolute left-5 top-1/2 -translate-y-1/2 text-brand-muted" size={18} />
                  <input 
                    type="text" 
                    placeholder="Full Name" 
                    className="w-full h-14 bg-white/60 border border-brand-primary/10 rounded-full px-14 focus:ring-2 focus:ring-brand-primary outline-none transition-all"
                  />
                </div>
              )}
              <div className="relative">
                <Mail className="absolute left-5 top-1/2 -translate-y-1/2 text-brand-muted" size={18} />
                <input 
                  type="email" 
                  placeholder="Email Address" 
                  className="w-full h-14 bg-white/60 border border-brand-primary/10 rounded-full px-14 focus:ring-2 focus:ring-brand-primary outline-none transition-all"
                />
              </div>
              <div className="relative">
                <Lock className="absolute left-5 top-1/2 -translate-y-1/2 text-brand-muted" size={18} />
                <input 
                  type="password" 
                  placeholder="Password" 
                  className="w-full h-14 bg-white/60 border border-brand-primary/10 rounded-full px-14 focus:ring-2 focus:ring-brand-primary outline-none transition-all"
                />
              </div>
            </div>

            <button className="w-full h-14 bg-brand-dark text-white rounded-full font-bold uppercase tracking-widest hover:bg-brand-primary transition-all duration-500 shadow-xl mt-4 active:scale-95">
              {isLogin ? 'Sign In' : 'Create My Account'}
            </button>

            <div className="text-center pt-6">
              <p className="text-brand-muted text-sm font-light">
                {isLogin ? "Don't have a luxury account?" : "Already a member?"}{' '}
                <button 
                  onClick={() => setIsLogin(!isLogin)}
                  className="text-brand-primary font-bold hover:underline ml-2"
                >
                  {isLogin ? 'Join Now' : 'Sign In'}
                </button>
              </p>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
