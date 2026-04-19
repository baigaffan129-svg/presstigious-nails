import { Link } from 'react-router-dom';
import { Instagram, Facebook, Twitter, Mail, Phone, MapPin } from 'lucide-react';
import { LOGO_URL } from '../constants';
import { API_URL } from '../lib/api';

export default function Footer() {
  return (
    <footer className="bg-brand-dark text-white border-t border-white/5 pt-24 pb-12 relative overflow-hidden">
      {/* Background Decorative Glow */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand-primary/5 rounded-full blur-[150px] -z-10" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-brand-accent/5 rounded-full blur-[150px] -z-10" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 lg:gap-8 mb-20">
          {/* Brand & Mission */}
          <div className="space-y-8">
            <Link to="/" className="inline-block">
              <img 
                src={LOGO_URL} 
                alt="Presstigious Nails Luxury Logo" 
                className="h-24 w-auto object-contain transition-transform hover:scale-105" 
                style={{ mixBlendMode: 'screen', filter: 'invert(1)' }}
                referrerPolicy="no-referrer" 
              />
            </Link>
            <p className="text-white/60 leading-relaxed font-light text-sm max-w-sm">
              Redefining the boundaries of at-home beauty. We craft salon-grade, high-fashion press-on nails for those who demand excellence in every detail.
            </p>
            <div className="flex space-x-5">
              {[
                { icon: <Instagram size={18} />, label: "Instagram" },
                { icon: <Facebook size={18} />, label: "Facebook" },
                { icon: <Twitter size={18} />, label: "Twitter" }
              ].map((social, i) => (
                <a 
                  key={i} 
                  href="#" 
                  className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-white/50 hover:bg-brand-primary hover:text-brand-dark hover:rotate-12 transition-all duration-300 border border-white/10"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Luxury Collections */}
          <div>
            <h4 className="font-serif text-xl font-bold mb-8 tracking-wide">Collections</h4>
            <ul className="space-y-4 text-white/50 text-sm">
              <li><Link to="/shop" className="hover:text-brand-primary transition-all hover:pl-2">The Royal Box</Link></li>
              <li><Link to="/shop?cat=bridal" className="hover:text-brand-primary transition-all hover:pl-2">Bridal Couture</Link></li>
              <li><Link to="/shop?cat=everyday" className="hover:text-brand-primary transition-all hover:pl-2">Daily Elegance</Link></li>
              <li><Link to="/track" className="hover:text-brand-primary transition-all hover:pl-2">Limited Editions</Link></li>
              <li><Link to="/shop" className="hover:text-brand-primary transition-all hover:pl-2">New Arrivals</Link></li>
            </ul>
          </div>

          {/* The Maison */}
          <div>
            <h4 className="font-serif text-xl font-bold mb-8 tracking-wide">The Maison</h4>
            <ul className="space-y-4 text-white/50 text-sm">
              <li><Link to="/about" className="hover:text-brand-primary transition-all hover:pl-2">Our Craftmanship</Link></li>
              <li><Link to="/contact" className="hover:text-brand-primary transition-all hover:pl-2">VIP Membership</Link></li>
              <li><Link to="/faq" className="hover:text-brand-primary transition-all hover:pl-2">Application Guide</Link></li>
              <li><Link to="/contact" className="hover:text-brand-primary transition-all hover:pl-2">Contact Salon</Link></li>
              <li><Link to="/faq" className="hover:text-brand-primary transition-all hover:pl-2">Returns & Shipping</Link></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="space-y-6">
            <h4 className="font-serif text-xl font-bold mb-2 tracking-wide">Stay Inspired</h4>
            <p className="text-white/40 text-sm font-light leading-relaxed">
              Join our mailing list to receive early access to new drops and private collection alerts.
            </p>
            <form 
              onSubmit={async (e) => {
                e.preventDefault();
                const email = (e.currentTarget.elements.namedItem('email') as HTMLInputElement).value;
                try {
                  await fetch(API_URL('/api/mongo/newsletter'), {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ email })
                  });
                  alert('Subscribed successfully!');
                } catch (err) {
                  console.error(err);
                }
              }}
              className="relative group"
            >
              <input 
                name="email"
                type="email" 
                required
                placeholder="Exquisite Email" 
                className="w-full bg-white/5 border border-white/10 px-6 py-4 rounded-2xl focus:ring-1 focus:ring-brand-primary outline-none text-white transition-all group-hover:bg-white/10"
              />
              <button type="submit" className="absolute right-2 top-2 bottom-2 bg-brand-primary text-brand-dark px-6 rounded-xl font-bold text-xs uppercase tracking-widest hover:bg-white transition-all active:scale-95 shadow-lg">
                Join
              </button>
            </form>
          </div>
        </div>

        {/* Global Bottom Bar */}
        <div className="mt-20 pt-10 border-t border-white/5 flex flex-col lg:flex-row justify-between items-center gap-8">
          <div className="flex flex-col md:flex-row items-center gap-4 md:gap-10 text-white/30 text-[10px] uppercase tracking-[0.2em] font-medium">
            <span>© 2026 Presstigious Nails Luxury Maison</span>
            <div className="flex gap-6">
              <a href="#" className="hover:text-brand-primary transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-brand-primary transition-colors">Terms of Service</a>
            </div>
          </div>
          <div className="flex items-center gap-4">
             <div className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center grayscale opacity-30 hover:grayscale-0 hover:opacity-100 transition-all cursor-pointer">
                <span className="text-[8px] font-bold">VISA</span>
             </div>
             <div className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center grayscale opacity-30 hover:grayscale-0 hover:opacity-100 transition-all cursor-pointer">
                <span className="text-[8px] font-bold">MC</span>
             </div>
             <div className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center grayscale opacity-30 hover:grayscale-0 hover:opacity-100 transition-all cursor-pointer">
                <span className="text-[8px] font-bold">PP</span>
             </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
