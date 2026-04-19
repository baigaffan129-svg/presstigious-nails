import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Send, Instagram, Facebook, Crown, CheckCircle2, AlertCircle } from 'lucide-react';
import { Helmet } from 'react-helmet-async';
import { API_URL } from '../lib/api';

export default function Contact() {
  const [formData, setFormData] = useState({ fullName: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatus('idle');

    try {
      // 1. Existing Telegram notification
      await fetch(API_URL('/api/contact'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.fullName,
          email: formData.email,
          message: formData.message,
          subject: 'Contact Form Submission'
        })
      });

      // 2. MongoDB sync
      await fetch(API_URL('/api/mongo/contact'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      setStatus('success');
      setFormData({ fullName: '', email: '', message: '' });
    } catch (err) {
      console.error('Contact Error:', err);
      setStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };
  return (
    <div className="min-h-screen bg-brand-bg py-24 px-6">
      <Helmet>
        <title>Contact Us | Presstigious Nails Beauty Concierge</title>
        <meta name="description" content="Get in touch with Presstigious Nails. Whether you have questions about our luxury nail sets, custom designs, or wholesale inquiries, our beauty concierge is ready to help." />
        <meta name="keywords" content="contact luxury nails, nail support, customer service beauty, custom press-on nails inquiry, business collaboration beauty" />
      </Helmet>
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <h1 className="font-serif text-6xl font-bold text-brand-dark mb-6">Let's <span className="text-brand-primary italic">Connect</span></h1>
          <p className="text-brand-muted max-w-xl mx-auto font-light text-lg">Detailed attention for every client. Reach out for custom designs, press inquiries, or support.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          {/* Info Side */}
          <div className="lg:col-span-5 space-y-12">
            <div className="glass-card p-10 rounded-[3rem] bg-brand-primary/10 border-brand-primary/20 space-y-8">
              <h3 className="font-serif text-3xl font-bold text-brand-dark">Conciege Desk</h3>
              <div className="space-y-6">
                <div className="flex items-start gap-6">
                  <div className="w-12 h-12 rounded-2xl bg-white shadow-lg flex items-center justify-center text-brand-primary shrink-0">
                    <Mail size={24} />
                  </div>
                  <div>
                    <div className="text-xs font-bold uppercase tracking-widest text-brand-muted mb-1">Email Us</div>
                    <div className="text-brand-dark font-medium">concierge@presstigious.com</div>
                  </div>
                </div>
                <div className="flex items-start gap-6">
                  <div className="w-12 h-12 rounded-2xl bg-white shadow-lg flex items-center justify-center text-brand-primary shrink-0">
                    <Phone size={24} />
                  </div>
                  <div>
                    <div className="text-xs font-bold uppercase tracking-widest text-brand-muted mb-1">Call Representative</div>
                    <div className="text-brand-dark font-medium">+1 (908) 202-8591</div>
                  </div>
                </div>
                <div className="flex items-start gap-6">
                  <div className="w-12 h-12 rounded-2xl bg-white shadow-lg flex items-center justify-center text-brand-primary shrink-0">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <div className="text-xs font-bold uppercase tracking-widest text-brand-muted mb-1">Headquarters</div>
                    <div className="text-brand-dark font-medium">Beauty District, Singapore 10020</div>
                  </div>
                </div>
              </div>

              <div className="pt-8 border-t border-brand-primary/20 flex gap-4">
                <a href="#" className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-brand-dark hover:bg-brand-primary hover:text-white transition-all shadow-md">
                  <Instagram size={20} />
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-brand-dark hover:bg-brand-primary hover:text-white transition-all shadow-md">
                  <Facebook size={20} />
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-brand-dark hover:bg-brand-primary hover:text-white transition-all shadow-md">
                  <Crown size={20} />
                </a>
              </div>
            </div>
          </div>

          {/* Form Side */}
          <div className="lg:col-span-7">
            <form onSubmit={handleSubmit} className="glass-card p-10 md:p-16 rounded-4xl bg-white shadow-2xl space-y-8">
              <div className="flex justify-between items-center">
                <h3 className="font-serif text-3xl font-bold">Send a Message</h3>
                {status === 'success' && (
                  <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="flex items-center gap-2 text-emerald-500 font-bold text-sm bg-emerald-50 px-4 py-2 rounded-full">
                    <CheckCircle2 size={18} /> Sent Successfully
                  </motion.div>
                )}
                {status === 'error' && (
                  <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="flex items-center gap-2 text-red-500 font-bold text-sm bg-red-50 px-4 py-2 rounded-full">
                    <AlertCircle size={18} /> Error Sending
                  </motion.div>
                )}
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-brand-muted ml-4">Full Name</label>
                  <input 
                    required
                    value={formData.fullName}
                    onChange={e => setFormData({...formData, fullName: e.target.value})}
                    placeholder="e.g. Sofia Laurent"
                    className="w-full h-14 bg-brand-bg rounded-full px-8 focus:ring-1 focus:ring-brand-primary outline-none transition-all" 
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-brand-muted ml-4">Email Address</label>
                  <input 
                    required
                    type="email"
                    value={formData.email}
                    onChange={e => setFormData({...formData, email: e.target.value})}
                    placeholder="sofia@example.com"
                    className="w-full h-14 bg-brand-bg rounded-full px-8 focus:ring-1 focus:ring-brand-primary outline-none transition-all" 
                  />
                </div>
                <div className="space-y-2 md:col-span-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-brand-muted ml-4">Message</label>
                  <textarea 
                    required
                    rows={5} 
                    value={formData.message}
                    onChange={e => setFormData({...formData, message: e.target.value})}
                    placeholder="How can we glamourise your day?"
                    className="w-full bg-brand-bg rounded-4xl p-8 focus:ring-1 focus:ring-brand-primary outline-none transition-all" 
                  />
                </div>
              </div>
              <button 
                type="submit"
                disabled={isSubmitting}
                className="premium-button bg-brand-dark text-white w-full h-16 holo-gradient border-0! text-lg flex items-center justify-center gap-3 disabled:opacity-50"
              >
                {isSubmitting ? 'Sending...' : <>Send Request <Send size={20} /></>}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
