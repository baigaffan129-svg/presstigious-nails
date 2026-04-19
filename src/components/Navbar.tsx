import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { ShoppingBag, User as UserIcon, Heart, Search, Menu, X, ArrowRight } from 'lucide-react';
import { useAuth, useCart } from '../App';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';

import { LOGO_URL } from '../constants';

export default function Navbar() {
  const { user } = useAuth();
  const { cart } = useCart();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [hoveredLink, setHoveredLink] = useState<string | null>(null);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/shop?q=${encodeURIComponent(searchQuery.trim())}`);
      setIsSearchOpen(false);
      setIsMobileMenuOpen(false);
      setSearchQuery('');
    }
  };

  const navLinks = [
    { name: 'Home', href: '/' },
    { 
      name: 'Products', 
      href: '/shop',
      children: [
        { name: 'All Products', href: '/shop' },
        { name: 'Glam', href: '/shop?category=glam' },
        { name: 'Pastel', href: '/shop?category=pastel' },
        { name: 'Classic', href: '/shop?category=classic' },
        { name: 'Glossy', href: '/shop?category=glossy' },
        { name: 'Bridal', href: '/shop?category=bridal' },
      ]
    },
    { name: 'About', href: '/about' },
    { name: 'Contact', href: '/contact' },
  ];

  return (
    <nav className={cn(
      "fixed left-0 right-0 z-50 transition-all duration-700 pointer-events-none",
      isScrolled 
        ? "top-6 px-4 sm:px-6" 
        : "top-0 px-0"
    )}>
      <div className={cn(
        "max-w-7xl mx-auto flex items-center justify-between relative transition-all duration-700 pointer-events-auto",
        isScrolled
          ? "bg-white/60 backdrop-blur-xl py-3 px-6 sm:px-8 rounded-full shadow-[0_20px_50px_rgba(94,75,110,0.15)] border border-white/40"
          : "bg-transparent py-5 px-6 sm:px-8"
      )}>
        {/* Mobile Menu Toggle */}
        <motion.button 
          whileTap={{ scale: 0.9 }}
          onClick={() => setIsMobileMenuOpen(true)} 
          className="lg:hidden p-2 text-brand-dark hover:text-brand-primary"
        >
          <Menu size={24} />
        </motion.button>

        {/* Logo */}
        <Link to="/" className={cn("flex items-center transition-all duration-700", isSearchOpen ? "opacity-0 pointer-events-none lg:opacity-100 lg:pointer-events-auto" : "opacity-100")}>
          <img 
            src={LOGO_URL} 
            alt="Presstigious Nails Luxury Logo" 
            className="h-10 sm:h-16 w-auto object-contain drop-shadow-2xl transition-all duration-500 hover:scale-110" 
            style={{ mixBlendMode: 'multiply' }}
            referrerPolicy="no-referrer" 
          />
        </Link>

        {/* Desktop Links */}
        <div className={cn("hidden lg:flex items-center space-x-12 transition-all duration-700", isSearchOpen ? "opacity-0 pointer-events-none -translate-y-4" : "opacity-100 translate-y-0")}>
          {navLinks.map((link) => (
            <div 
              key={link.name} 
              className="relative px-2 group"
              onMouseEnter={() => setHoveredLink(link.name)}
              onMouseLeave={() => setHoveredLink(null)}
            >
              {/* Sliding Pill Background */}
              <AnimatePresence>
                {hoveredLink === link.name && (
                  <motion.div
                    layoutId="nav-pill"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                    className="absolute inset-0 bg-brand-primary/10 backdrop-blur-3xl rounded-full -z-10 shadow-[0_10px_30px_rgba(217,184,255,0.15)] border border-brand-primary/20"
                  />
                )}
              </AnimatePresence>

              <Link 
                to={link.href} 
                className={cn(
                  "relative group font-ui text-[10px] sm:text-[11px] uppercase tracking-[0.4em] transition-all duration-500 font-bold py-4 block px-4",
                  location.pathname === link.href || (link.name === 'Products' && location.pathname.includes('/shop'))
                    ? "text-brand-primary"
                    : "text-brand-dark group-hover:text-brand-primary"
                )}
              >
                {/* Holographic Text Glow on Hover */}
                <span className="relative">
                  {link.name}
                  {hoveredLink === link.name && (
                    <motion.span 
                      layoutId="holographic-glow"
                      className="absolute -inset-1 bg-brand-primary/20 blur-xl rounded-full -z-20"
                    />
                  )}
                </span>
                
                {(location.pathname === link.href || (link.name === 'Products' && location.pathname.includes('/shop'))) && (
                  <motion.span 
                    layoutId="nav-underline"
                    className="absolute bottom-2 left-4 right-4 h-[2px] bg-brand-primary rounded-full shadow-[0_0_15px_rgba(217,184,255,1)]" 
                  />
                )}
              </Link>

              {link.children && (
                <AnimatePresence>
                  {hoveredLink === link.name && (
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.95, rotateX: -10 }}
                      animate={{ opacity: 1, y: 0, scale: 1, rotateX: 0 }}
                      exit={{ opacity: 0, y: 10, scale: 0.95, rotateX: -10 }}
                      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                      style={{ transformOrigin: 'top center' }}
                      className="absolute top-full left-1/2 -translate-x-1/2 pt-4 z-50 perspective-1000"
                    >
                      <div className="bg-white/40 backdrop-blur-3xl border border-white/40 shadow-2xl rounded-3xl py-4 flex flex-col overflow-hidden min-w-[240px] relative">
                         {/* Subtle Dropdown Aurora */}
                        <div className="absolute inset-0 bg-aurora opacity-[0.05] pointer-events-none" />
                        
                        {link.children.map((child, idx) => (
                          <motion.div
                            key={child.name}
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: idx * 0.05 }}
                          >
                            <Link
                              to={child.href}
                              className="px-8 py-3 hover:bg-brand-primary/20 text-brand-dark hover:text-brand-primary text-[10px] uppercase tracking-[0.3em] font-bold transition-all w-full text-center block"
                            >
                              {child.name}
                            </Link>
                          </motion.div>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              )}
            </div>
          ))}
        </div>

        {/* Icons */}
        <div className="flex items-center space-x-2 sm:space-x-4">
          <div className="flex items-center relative">
            <AnimatePresence>
              {isSearchOpen && (
                <motion.form
                  initial={{ width: 0, opacity: 0, x: 20 }}
                  animate={{ width: window.innerWidth < 640 ? 200 : 320, opacity: 1, x: 0 }}
                  exit={{ width: 0, opacity: 0, x: 20 }}
                  onSubmit={handleSearchSubmit}
                  className="absolute right-0 flex items-center bg-white/60 backdrop-blur-xl border border-white/40 rounded-full overflow-hidden shadow-2xl"
                >
                  <input
                    autoFocus
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search..."
                    className="w-full bg-transparent px-4 sm:px-8 py-2 sm:py-3 outline-none text-sm font-ui"
                  />
                  <button type="submit" className="p-2 sm:p-3 pr-4 sm:pr-5 text-brand-dark hover:text-brand-primary transition-transform active:scale-95">
                    <Search size={18} />
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
            
            <motion.button 
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setIsSearchOpen(!isSearchOpen)}
              className={cn(
                "p-2 text-brand-dark hover:text-brand-primary transition-all",
                isSearchOpen ? "z-10 text-brand-primary translate-x-4 lg:translate-x-0" : ""
              )}
            >
              {isSearchOpen ? <X size={20} className="lg:hidden" /> : <Search size={20} className="sm:w-6 sm:h-6" />}
            </motion.button>
          </div>

          <motion.div 
            whileHover={{ scale: 1.1, rotate: 5 }} 
            whileTap={{ scale: 0.9 }}
            className="magnetic-wrap"
            onMouseMove={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              const x = e.clientX - rect.left - rect.width / 2;
              const y = e.clientY - rect.top - rect.height / 2;
              e.currentTarget.style.transform = `translate(${x * 0.4}px, ${y * 0.4}px)`;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = `translate(0px, 0px)`;
            }}
          >
            <Link to="/auth" className="flex items-center text-brand-dark hover:text-brand-primary transition-all p-2 relative group">
              {user?.photoURL ? (
                <img src={user.photoURL} alt="Profile" className="w-8 h-8 sm:w-9 sm:h-9 rounded-full border-2 border-brand-primary" />
              ) : (
                <>
                  <UserIcon size={20} className="sm:w-6 sm:h-6" />
                  <span className="absolute inset-0 bg-brand-primary/20 blur-xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
                </>
              )}
            </Link>
          </motion.div>

          <motion.div 
            whileHover={{ scale: 1.1, rotate: -5 }} 
            whileTap={{ scale: 0.9 }}
            className="magnetic-wrap"
            onMouseMove={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              const x = e.clientX - rect.left - rect.width / 2;
              const y = e.clientY - rect.top - rect.height / 2;
              e.currentTarget.style.transform = `translate(${x * 0.4}px, ${y * 0.4}px)`;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = `translate(0px, 0px)`;
            }}
          >
            <Link to="/cart" className="relative text-brand-dark hover:text-brand-primary transition-all p-2 group">
              <ShoppingBag size={20} className="sm:w-6 sm:h-6" />
              <span className="absolute inset-0 bg-brand-primary/20 blur-xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
              {cart.length > 0 && (
                <motion.span 
                  initial={{ scale: 0 }} 
                  animate={{ scale: 1 }} 
                  className="absolute top-0 right-0 bg-brand-primary text-brand-dark text-[8px] font-bold w-4 h-4 flex items-center justify-center rounded-full shadow-lg border-2 border-white ring-2 ring-brand-primary/20"
                >
                  {cart.reduce((acc, item) => acc + item.quantity, 0)}
                </motion.span>
              )}
            </Link>
          </motion.div>
        </div>
      </div>

      {/* Full-Screen Bloom Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="fixed inset-0 bg-white z-[60] flex flex-col p-8 overflow-hidden pointer-events-auto"
          >
            {/* Aurora Background for Mobile Menu */}
            <div className="bg-aurora opacity-10" />
            
            <div className="flex justify-between items-center mb-16">
              <img 
                src={LOGO_URL} 
                alt="Presstigious Nails" 
                className="h-12 w-auto object-contain" 
                style={{ mixBlendMode: 'multiply' }}
                referrerPolicy="no-referrer" 
              />
              <button onClick={() => setIsMobileMenuOpen(false)} className="p-2 w-12 h-12 rounded-full bg-brand-bg flex items-center justify-center text-brand-dark">
                <X size={24} />
              </button>
            </div>
            
            <div className="flex flex-col space-y-6 flex-grow overflow-y-auto hide-scrollbar pb-6">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.name}
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 + i * 0.1 }}
                  className="flex flex-col"
                >
                  <Link 
                    to={link.href} 
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="group flex items-center justify-between py-2"
                  >
                    <span className="text-4xl font-serif font-bold text-brand-dark group-hover:text-brand-primary transition-colors">
                      {link.name}
                    </span>
                    <ArrowRight className="text-brand-primary opacity-0 group-hover:opacity-100 -translate-x-4 group-hover:translate-x-0 transition-all" />
                  </Link>
                  {link.children && (
                    <div className="pl-6 mt-3 flex flex-col space-y-4 border-l-2 border-brand-primary/20">
                      {link.children.map(child => (
                        <Link 
                          key={child.name} 
                          to={child.href} 
                          onClick={() => setIsMobileMenuOpen(false)} 
                          className="text-xl font-serif text-brand-muted hover:text-brand-primary"
                        >
                          {child.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </motion.div>
              ))}
            </div>

            <div className="mt-auto space-y-8 pt-8 border-t border-brand-primary/10">
              <Link to="/auth" onClick={() => setIsMobileMenuOpen(false)} className="flex items-center space-x-4 text-brand-dark font-bold uppercase tracking-widest text-xs">
                <UserIcon size={18} />
                <span>{user ? 'My Profile' : 'Sign In / Register'}</span>
              </Link>
              <div className="flex space-x-6 text-brand-muted">
                <Heart size={20} />
                <Search size={20} />
                <ShoppingBag size={20} />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
