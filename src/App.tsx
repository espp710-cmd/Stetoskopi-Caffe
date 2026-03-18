import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Coffee, Utensils, Info, MapPin, Instagram, Facebook, Twitter, Menu as MenuIcon, X, Plus, Trash2, Edit2, Save, LogIn, LogOut, Upload, Image as ImageIcon, MessageCircle, Settings, Sun, Moon, Eye, LayoutDashboard } from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { MenuItem } from './types';

interface SiteSettings {
  cafeName: string;
  logoUrl: string;
  heroImageUrl: string;
  heroSubtitle: string;
  address: string;
  whatsappNumber: string;
  adminEmail: string;
  instagramUrl: string;
  facebookUrl: string;
  twitterUrl: string;
  menuTitle: string;
  menuSubtitle: string;
  galleryTitle: string;
  gallerySubtitle: string;
  footerDescription: string;
  contactTitle: string;
  openingHoursTitle: string;
  locationTitle: string;
  openingHours: { days: string, hours: string }[];
}

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const Navbar = ({ onAdminClick, isAdmin, settings, theme, toggleTheme, adminView, setAdminView }: { 
  onAdminClick: () => void, 
  isAdmin: boolean, 
  settings: SiteSettings | null,
  theme: 'light' | 'dark',
  toggleTheme: () => void,
  adminView: 'admin' | 'live',
  setAdminView: (view: 'admin' | 'live') => void
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Menu', href: '#menu' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'About', href: '#about' },
    { name: 'Location', href: '#location' },
  ];

  return (
    <nav className={cn(
      "fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 py-4",
      isScrolled ? "bg-cream/90 backdrop-blur-md shadow-sm py-3" : "bg-transparent"
    )}>
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <div className="flex items-center gap-2">
          {settings?.logoUrl ? (
            <img src={settings.logoUrl} alt="Logo" className="w-10 h-10 rounded-full object-cover" referrerPolicy="no-referrer" />
          ) : (
            <div className="w-10 h-10 bg-olive rounded-full flex items-center justify-center text-white">
              <Coffee size={20} />
            </div>
          )}
          <span className="font-serif text-2xl font-semibold tracking-tight">{settings?.cafeName || 'Stetoskopi'}</span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href}
              className="text-sm font-medium hover:text-olive transition-colors"
            >
              {link.name}
            </a>
          ))}

          <div className="h-6 w-[1px] bg-stone-200" />

          <button 
            onClick={toggleTheme}
            className="p-2 rounded-full hover:bg-stone-100 transition-colors text-stone-600"
            title={theme === 'light' ? 'Switch to Dark Mode' : 'Switch to Light Mode'}
          >
            {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
          </button>

          {isAdmin && (
            <button 
              onClick={() => setAdminView(adminView === 'admin' ? 'live' : 'admin')}
              className="p-2 rounded-full hover:bg-stone-100 transition-colors text-olive"
              title={adminView === 'admin' ? 'View Live Site' : 'View Admin Dashboard'}
            >
              {adminView === 'admin' ? <Eye size={20} /> : <LayoutDashboard size={20} />}
            </button>
          )}

          <button 
            onClick={onAdminClick}
            className={cn(
              "px-6 py-2 rounded-full text-sm font-medium transition-all flex items-center gap-2",
              isAdmin ? "bg-red-500 text-white hover:bg-red-600" : "bg-olive text-white hover:bg-opacity-90"
            )}
          >
            {isAdmin ? <LogOut size={16} /> : <LogIn size={16} />}
            {isAdmin ? 'Exit Admin' : 'Admin Panel'}
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <div className="flex items-center gap-2 md:hidden">
          <button 
            onClick={toggleTheme}
            className="p-2 rounded-full hover:bg-stone-100 transition-colors text-stone-600"
          >
            {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
          </button>
          <button 
            className="p-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X /> : <MenuIcon />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-cream shadow-lg p-6 flex flex-col gap-4 md:hidden"
          >
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-lg font-serif"
              >
                {link.name}
              </a>
            ))}
            
            {isAdmin && (
              <button 
                onClick={() => {
                  setAdminView(adminView === 'admin' ? 'live' : 'admin');
                  setIsMobileMenuOpen(false);
                }}
                className="flex items-center gap-2 text-olive font-medium"
              >
                {adminView === 'admin' ? <Eye size={20} /> : <LayoutDashboard size={20} />}
                {adminView === 'admin' ? 'View Live Site' : 'View Admin Dashboard'}
              </button>
            )}

            <button 
              onClick={() => {
                onAdminClick();
                setIsMobileMenuOpen(false);
              }}
              className="bg-olive text-white px-6 py-3 rounded-full text-sm font-medium flex items-center justify-center gap-2"
            >
              {isAdmin ? <LogOut size={16} /> : <LogIn size={16} />}
              {isAdmin ? 'Exit Admin' : 'Admin Panel'}
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const CoffeeDecoration = () => {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden select-none">
      <motion.div 
        animate={{ 
          y: [0, -20, 0],
          rotate: [0, 10, 0]
        }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-20 left-[10%] text-olive/10 dark:text-olive/20"
      >
        <Coffee size={120} />
      </motion.div>
      <motion.div 
        animate={{ 
          y: [0, 20, 0],
          rotate: [0, -15, 0]
        }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-40 right-[5%] text-olive/10 dark:text-olive/20"
      >
        <Coffee size={180} />
      </motion.div>
      <motion.div 
        animate={{ 
          scale: [1, 1.1, 1],
          opacity: [0.1, 0.2, 0.1]
        }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-olive/5 dark:text-olive/10"
      >
        <Coffee size={400} />
      </motion.div>
    </div>
  );
};

const Hero = ({ settings }: { settings: SiteSettings | null }) => {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img 
          src={settings?.heroImageUrl || "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?q=80&w=2078&auto=format&fit=crop"} 
          alt="Cafe Interior" 
          className="w-full h-full object-cover brightness-75"
          referrerPolicy="no-referrer"
        />
      </div>
      <CoffeeDecoration />
      <div className="relative z-10 text-center text-white px-6">
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="font-serif italic text-xl mb-4"
        >
          {settings?.heroSubtitle || 'Selamat Datang di'}
        </motion.p>
        <motion.h1 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="text-6xl md:text-8xl font-bold mb-8 tracking-tighter uppercase"
        >
          {settings?.cafeName || 'STETOSKOPI CAFE'}
        </motion.h1>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          <a 
            href="#menu"
            className="inline-block bg-white text-stone-900 px-10 py-4 rounded-full text-lg font-medium hover:bg-olive hover:text-white transition-all duration-300"
          >
            Explore Our Menu
          </a>
        </motion.div>
      </div>
    </section>
  );
};

const MenuSection = ({ menuItems, onAddToOrder, settings }: { menuItems: MenuItem[], onAddToOrder: (item: MenuItem) => void, settings: SiteSettings | null }) => {
  const [activeCategory, setActiveCategory] = useState<'coffee' | 'non-coffee' | 'food'>('coffee');

  const categories = [
    { id: 'coffee', name: 'Coffee', icon: <Coffee size={18} /> },
    { id: 'non-coffee', name: 'Non-Coffee', icon: <Info size={18} /> },
    { id: 'food', name: 'Food', icon: <Utensils size={18} /> },
  ];

  const filteredItems = menuItems.filter(item => item.category === activeCategory);

  return (
    <section id="menu" className="py-24 px-6 max-w-7xl mx-auto relative">
      <CoffeeDecoration />
      <div className="text-center mb-16 relative z-10">
        <h2 className="text-4xl md:text-5xl font-bold mb-4">{settings?.menuTitle || 'Our Curated Menu'}</h2>
        <p className="text-stone-500 dark:text-stone-400 max-w-2xl mx-auto">
          {settings?.menuSubtitle || 'Setiap sajian kami dibuat dengan penuh ketelitian untuk memberikan pengalaman rasa yang tak terlupakan.'}
        </p>
      </div>

      <div className="flex justify-center gap-4 mb-12 relative z-10">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setActiveCategory(cat.id as any)}
            className={cn(
              "flex items-center gap-2 px-6 py-3 rounded-full transition-all",
              activeCategory === cat.id 
                ? "bg-olive text-white shadow-md" 
                : "bg-white dark:bg-stone-800 text-stone-600 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-700"
            )}
          >
            {cat.icon}
            <span className="font-medium">{cat.name}</span>
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <AnimatePresence mode="wait">
          {filteredItems.map((item) => (
            <motion.div
              key={item.id}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="card overflow-hidden flex flex-col justify-between hover:translate-y-[-4px] transition-transform"
            >
              {item.image && (
                <div className="h-48 overflow-hidden">
                  <img 
                    src={item.image} 
                    alt={item.name} 
                    className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                </div>
              )}
              <div className="p-8">
                <div>
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-2xl font-bold leading-tight">{item.name}</h3>
                    <span className="font-serif text-xl text-olive">
                      Rp {(item.price / 1000).toFixed(0)}k
                    </span>
                  </div>
                  <p className="text-stone-500 text-sm leading-relaxed">
                    {item.description}
                  </p>
                </div>
                <div className="mt-6 pt-6 border-t border-stone-100 flex justify-between items-center">
                  <a 
                    href={`https://wa.me/${settings?.whatsappNumber || '6281234567890'}?text=${encodeURIComponent(`Halo ${settings?.cafeName || 'Stetoskopi Cafe'}, saya ingin memesan ${item.name} seharga Rp ${item.price.toLocaleString()}.`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-emerald-600 font-medium text-sm hover:underline"
                  >
                    <MessageCircle size={16} /> WhatsApp Order
                  </a>
                  <button 
                    onClick={() => onAddToOrder(item)}
                    className="text-olive font-medium text-sm hover:underline"
                  >
                    Add to Order
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </section>
  );
};

const GallerySection = ({ images, settings }: { images: string[], settings: SiteSettings | null }) => {
  return (
    <section id="gallery" className="py-24 bg-stone-900 text-white overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div>
            <h2 className="text-4xl md:text-6xl font-bold mb-4">{settings?.galleryTitle || 'Capturing Moments'}</h2>
            <p className="text-stone-400 max-w-md">
              {settings?.gallerySubtitle || 'Suasana hangat dan tenang yang kami ciptakan untuk menemani waktu berharga Anda.'}
            </p>
          </div>
          <div className="flex gap-4">
            <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center hover:bg-white hover:text-stone-900 transition-all cursor-pointer">
              <Instagram size={20} />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {images.map((src, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.05 }}
              className={cn(
                "pill-image overflow-hidden",
                i % 2 !== 0 ? "translate-y-12" : ""
              )}
            >
              <img 
                src={src} 
                alt={`Gallery ${i}`} 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const AboutSection = ({ content }: { content: { title: string, paragraphs: string[] } | null }) => {
  if (!content) return null;

  return (
    <section id="about" className="py-24 px-6 bg-white dark:bg-stone-900 transition-colors duration-300 relative overflow-hidden">
      <div className="absolute top-10 right-10 text-olive/5 dark:text-olive/10 pointer-events-none">
        <Coffee size={200} />
      </div>
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center relative z-10">
        <div className="relative">
          <img 
            src="https://images.unsplash.com/photo-1497933321188-941f9ad36b12?q=80&w=2069&auto=format&fit=crop" 
            alt="Barista at work" 
            className="rounded-[40px] shadow-2xl"
            referrerPolicy="no-referrer"
          />
          <div className="absolute -bottom-8 -right-8 w-48 h-48 bg-olive rounded-full flex items-center justify-center text-white p-8 text-center font-serif italic leading-tight hidden md:flex">
            "Kopi adalah bahasa universal ketenangan."
          </div>
        </div>
        <div>
          <span className="text-olive font-medium tracking-widest uppercase text-sm mb-4 block">Our Story</span>
          <h2 className="text-4xl md:text-5xl font-bold mb-8 text-stone-900 dark:text-stone-100">{content.title}</h2>
          <div className="space-y-6 text-stone-600 dark:text-stone-400 leading-relaxed">
            {content.paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
          <div className="mt-10 grid grid-cols-2 gap-8">
            <div>
              <h4 className="text-3xl font-serif font-bold text-olive mb-2">100%</h4>
              <p className="text-sm text-stone-500 dark:text-stone-400 uppercase tracking-wider">Biji Kopi Lokal</p>
            </div>
            <div>
              <h4 className="text-3xl font-serif font-bold text-olive mb-2">5+</h4>
              <p className="text-sm text-stone-500 dark:text-stone-400 uppercase tracking-wider">Tahun Pengalaman</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = ({ settings }: { settings: SiteSettings | null }) => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState({ name: '', email: '', message: '' });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const validate = () => {
    const newErrors = { name: '', email: '', message: '' };
    let isValid = true;

    if (!formData.name.trim()) {
      newErrors.name = 'Nama wajib diisi';
      isValid = false;
    }
    if (!formData.email.trim()) {
      newErrors.email = 'Email wajib diisi';
      isValid = false;
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Format email tidak valid';
      isValid = false;
    }
    if (!formData.message.trim()) {
      newErrors.message = 'Pesan wajib diisi';
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      console.log('Form submitted:', formData);
      setIsSubmitted(true);
      setFormData({ name: '', email: '', message: '' });
      setTimeout(() => setIsSubmitted(false), 5000);
    }
  };

  return (
    <footer id="location" className="bg-cream dark:bg-stone-950 pt-24 pb-12 px-6 transition-colors duration-300">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-24">
          <div className="lg:col-span-1">
            <h3 className="font-serif text-3xl mb-6 text-stone-900 dark:text-stone-100">{settings?.cafeName || 'Stetoskopi'}</h3>
            <p className="text-stone-500 dark:text-stone-400 mb-8 leading-relaxed">
              {settings?.footerDescription || 'Tempat di mana kopi bertemu dengan ketenangan. Kami hadir untuk memberikan jeda sejenak dari hiruk-pikuk dunia.'}
            </p>
            <div className="flex gap-4">
              {settings?.instagramUrl && (
                <a href={settings.instagramUrl} target="_blank" rel="noopener noreferrer">
                  <Instagram className="text-stone-400 hover:text-olive cursor-pointer" />
                </a>
              )}
              {settings?.facebookUrl && (
                <a href={settings.facebookUrl} target="_blank" rel="noopener noreferrer">
                  <Facebook className="text-stone-400 hover:text-olive cursor-pointer" />
                </a>
              )}
              {settings?.twitterUrl && (
                <a href={settings.twitterUrl} target="_blank" rel="noopener noreferrer">
                  <Twitter className="text-stone-400 hover:text-olive cursor-pointer" />
                </a>
              )}
            </div>
          </div>

          <div className="lg:col-span-1">
            <h4 className="font-serif text-xl mb-6 font-semibold text-stone-900 dark:text-stone-100">{settings?.contactTitle || 'Contact Us'}</h4>
            {isSubmitted ? (
              <div className="bg-emerald-50 dark:bg-emerald-900/20 text-emerald-700 dark:text-emerald-400 p-4 rounded-2xl text-sm font-medium">
                Terima kasih! Pesan Anda telah terkirim.
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <input 
                    type="text"
                    placeholder="Nama Anda"
                    className={cn(
                      "w-full bg-white dark:bg-stone-800 border-2 p-3 rounded-xl text-sm outline-none transition-all",
                      errors.name ? "border-red-300 focus:border-red-500" : "border-stone-100 dark:border-stone-700 focus:border-olive"
                    )}
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                  {errors.name && <p className="text-red-500 text-[10px] mt-1 uppercase tracking-wider font-bold">{errors.name}</p>}
                </div>
                <div>
                  <input 
                    type="email"
                    placeholder="Email Anda"
                    className={cn(
                      "w-full bg-white dark:bg-stone-800 border-2 p-3 rounded-xl text-sm outline-none transition-all",
                      errors.email ? "border-red-300 focus:border-red-500" : "border-stone-100 dark:border-stone-700 focus:border-olive"
                    )}
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  />
                  {errors.email && <p className="text-red-500 text-[10px] mt-1 uppercase tracking-wider font-bold">{errors.email}</p>}
                </div>
                <div>
                  <textarea 
                    placeholder="Pesan Anda"
                    rows={3}
                    className={cn(
                      "w-full bg-white dark:bg-stone-800 border-2 p-3 rounded-xl text-sm outline-none transition-all resize-none",
                      errors.message ? "border-red-300 focus:border-red-500" : "border-stone-100 dark:border-stone-700 focus:border-olive"
                    )}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  />
                  {errors.message && <p className="text-red-500 text-[10px] mt-1 uppercase tracking-wider font-bold">{errors.message}</p>}
                </div>
                <button 
                  type="submit"
                  className="w-full bg-olive text-white py-3 rounded-xl text-sm font-bold hover:bg-opacity-90 transition-all"
                >
                  Kirim Pesan
                </button>
              </form>
            )}
          </div>

          <div>
            <h4 className="font-serif text-xl mb-6 font-semibold text-stone-900 dark:text-stone-100">{settings?.openingHoursTitle || 'Opening Hours'}</h4>
            <ul className="space-y-4 text-stone-600 dark:text-stone-400">
              {(settings?.openingHours || [
                { days: "Mon - Fri", hours: "08:00 - 22:00" },
                { days: "Sat - Sun", hours: "09:00 - 23:00" }
              ]).map((oh, i) => (
                <li key={i} className="flex justify-between border-b border-stone-200 dark:border-stone-800 pb-2">
                  <span>{oh.days}</span>
                  <span>{oh.hours}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-xl mb-6 font-semibold text-stone-900 dark:text-stone-100">{settings?.locationTitle || 'Location'}</h4>
            <div className="flex gap-4 items-start text-stone-600 dark:text-stone-400 mb-6">
              <MapPin className="text-olive shrink-0" />
              <p className="text-sm">{settings?.address || 'Jl. Kesehatan No. 123, Jakarta Selatan'}</p>
            </div>
          </div>
        </div>

        <div className="border-t border-stone-200 dark:border-stone-800 pt-12 text-center text-stone-400 text-sm">
          <p>© 2026 {settings?.cafeName || 'Stetoskopi'} Cafe. Crafted with care for a better coffee experience.</p>
        </div>
      </div>
    </footer>
  );
};

const AdminPanel = ({ menuItems, galleryImages, aboutContent, siteSettings, onSave, onSaveGallery, onSaveAbout, onSaveSettings, onLogout, adminPassword, showToast, onPasswordChange }: { 
  menuItems: MenuItem[], 
  galleryImages: string[], 
  aboutContent: { title: string, paragraphs: string[] } | null,
  siteSettings: SiteSettings | null,
  onSave: (items: MenuItem[]) => void, 
  onSaveGallery: (images: string[]) => void,
  onSaveAbout: (content: { title: string, paragraphs: string[] }) => void,
  onSaveSettings: (settings: SiteSettings) => void,
  onLogout: () => void,
  adminPassword: string,
  showToast: (msg: string) => void,
  onPasswordChange: (pw: string) => void
}) => {
  const [items, setItems] = useState<MenuItem[]>(menuItems);
  const [gallery, setGallery] = useState<string[]>(galleryImages);
  const [about, setAbout] = useState<{ title: string, paragraphs: string[] } | null>(aboutContent);
  const [settings, setSettings] = useState<SiteSettings | null>(siteSettings);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [isUploading, setIsUploading] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'menu' | 'gallery' | 'about' | 'settings'>('menu');

  useEffect(() => {
    setItems(menuItems);
  }, [menuItems]);

  useEffect(() => {
    setGallery(galleryImages);
  }, [galleryImages]);

  useEffect(() => {
    setAbout(aboutContent);
  }, [aboutContent]);

  useEffect(() => {
    if (siteSettings) setSettings(siteSettings);
  }, [siteSettings]);

  const [passwordForm, setPasswordForm] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });

  const handleAddItem = () => {
    const newItem: MenuItem = {
      id: Date.now().toString(),
      name: 'New Item',
      description: 'Description here',
      price: 0,
      category: 'coffee'
    };
    setItems([...items, newItem]);
    setEditingId(newItem.id);
  };

  const handleDeleteItem = (id: string) => {
    setItems(items.filter(i => i.id !== id));
  };

  const handleUpdateItem = (id: string, updates: Partial<MenuItem>) => {
    setItems(items.map(i => i.id === id ? { ...i, ...updates } : i));
  };

  const handleImageUpload = async (id: string, file: File) => {
    setIsUploading(id);
    const formData = new FormData();
    formData.append('image', file);

    try {
      const res = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      });
      const data = await res.json();
      if (data.imageUrl) {
        handleUpdateItem(id, { image: data.imageUrl });
        showToast('Image uploaded successfully!');
      } else {
        showToast('Upload failed: Invalid response');
      }
    } catch (err) {
      console.error('Upload failed:', err);
      showToast('Error uploading image');
    } finally {
      setIsUploading(null);
    }
  };

  const handleGalleryUpload = async (file: File) => {
    setIsUploading('gallery');
    const formData = new FormData();
    formData.append('image', file);

    try {
      const res = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      });
      const data = await res.json();
      if (data.imageUrl) {
        setGallery([...gallery, data.imageUrl]);
        showToast('Gallery image added!');
      } else {
        showToast('Upload failed: Invalid response');
      }
    } catch (err) {
      console.error('Gallery upload failed:', err);
      showToast('Error uploading to gallery');
    } finally {
      setIsUploading(null);
    }
  };

  const handleSettingsUpload = async (field: 'logoUrl' | 'heroImageUrl', file: File) => {
    setIsUploading(field);
    const formData = new FormData();
    formData.append('image', file);

    try {
      const res = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      });
      const data = await res.json();
      if (data.imageUrl) {
        setSettings(prev => prev ? { ...prev, [field]: data.imageUrl } : null);
        showToast('Image uploaded successfully!');
      } else {
        showToast('Upload failed: Invalid response');
      }
    } catch (err) {
      console.error('Settings upload failed:', err);
      showToast('Error uploading image');
    } finally {
      setIsUploading(null);
    }
  };

  const handleDeleteGalleryImage = async (index: number) => {
    const imageUrl = gallery[index];
    if (imageUrl.startsWith('/uploads/')) {
      const filename = imageUrl.split('/').pop();
      try {
        await fetch(`/api/upload/${filename}?password=${adminPassword}`, {
          method: 'DELETE',
        });
      } catch (err) {
        console.error('Failed to delete file from server:', err);
      }
    }
    setGallery(gallery.filter((_, i) => i !== index));
  };

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      showToast('New passwords do not match');
      return;
    }

    try {
      const res = await fetch('/api/change-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          currentPassword: passwordForm.currentPassword,
          newPassword: passwordForm.newPassword
        })
      });

      if (res.ok) {
        showToast('Password changed successfully!');
        onPasswordChange(passwordForm.newPassword);
        setPasswordForm({ currentPassword: '', newPassword: '', confirmPassword: '' });
      } else {
        const data = await res.json();
        showToast(data.error || 'Failed to change password');
      }
    } catch (err) {
      showToast('Error changing password');
    }
  };

  return (
    <div className="min-h-screen pt-32 px-6 pb-24 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6">
        <div>
          <h2 className="text-4xl font-bold mb-4">Admin Dashboard</h2>
          <div className="flex gap-2">
            <button 
              onClick={() => setActiveTab('menu')}
              className={cn(
                "px-4 py-2 rounded-lg text-sm font-medium transition-all",
                activeTab === 'menu' ? "bg-olive text-white" : "bg-stone-100 text-stone-600 hover:bg-stone-200"
              )}
            >
              Menu Management
            </button>
            <button 
              onClick={() => setActiveTab('gallery')}
              className={cn(
                "px-4 py-2 rounded-lg text-sm font-medium transition-all",
                activeTab === 'gallery' ? "bg-olive text-white" : "bg-stone-100 text-stone-600 hover:bg-stone-200"
              )}
            >
              Gallery Management
            </button>
            <button 
              onClick={() => setActiveTab('about')}
              className={cn(
                "px-4 py-2 rounded-lg text-sm font-medium transition-all",
                activeTab === 'about' ? "bg-olive text-white" : "bg-stone-100 text-stone-600 hover:bg-stone-200"
              )}
            >
              About Management
            </button>
            <button 
              onClick={() => setActiveTab('settings')}
              className={cn(
                "px-4 py-2 rounded-lg text-sm font-medium transition-all",
                activeTab === 'settings' ? "bg-olive text-white" : "bg-stone-100 text-stone-600 hover:bg-stone-200"
              )}
            >
              Settings
            </button>
          </div>
        </div>
        <div className="flex gap-4">
          {activeTab === 'menu' ? (
            <>
              <button 
                onClick={handleAddItem}
                className="bg-olive text-white px-6 py-2 rounded-full flex items-center gap-2"
              >
                <Plus size={18} /> Add Item
              </button>
              <button 
                onClick={() => onSave(items)}
                className="bg-emerald-600 text-white px-6 py-2 rounded-full flex items-center gap-2"
              >
                <Save size={18} /> Save Menu
              </button>
            </>
          ) : activeTab === 'gallery' ? (
            <button 
              onClick={() => onSaveGallery(gallery)}
              className="bg-emerald-600 text-white px-6 py-2 rounded-full flex items-center gap-2"
            >
              <Save size={18} /> Save Gallery
            </button>
          ) : (
            <button 
              onClick={() => about && onSaveAbout(about)}
              className="bg-emerald-600 text-white px-6 py-2 rounded-full flex items-center gap-2"
            >
              <Save size={18} /> Save About
            </button>
          )}
          <button 
            onClick={onLogout}
            className="bg-stone-200 text-stone-700 px-6 py-2 rounded-full flex items-center gap-2"
          >
            <LogOut size={18} /> Logout
          </button>
          {activeTab === 'settings' && (
            <button 
              onClick={() => settings && onSaveSettings(settings)}
              className="bg-emerald-600 text-white px-6 py-2 rounded-full flex items-center gap-2"
            >
              <Save size={18} /> Save Settings
            </button>
          )}
        </div>
      </div>

      {activeTab === 'menu' ? (
        <div className="grid gap-6">
          {items.map((item) => (
            <div key={item.id} className="card p-6 flex flex-col md:flex-row gap-6 items-start md:items-center">
              <div className="w-24 h-24 bg-stone-100 rounded-xl overflow-hidden flex-shrink-0 relative group">
                {item.image ? (
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-stone-300">
                    <ImageIcon size={32} />
                  </div>
                )}
                {editingId === item.id && (
                  <label className="absolute inset-0 bg-black/40 flex items-center justify-center text-white cursor-pointer opacity-0 group-hover:opacity-100 transition-opacity">
                    <input 
                      type="file" 
                      className="hidden" 
                      accept="image/*"
                      onChange={(e) => e.target.files?.[0] && handleImageUpload(item.id, e.target.files[0])}
                    />
                    {isUploading === item.id ? (
                      <div className="flex flex-col items-center gap-1">
                        <div className="animate-spin rounded-full h-6 w-6 border-2 border-white border-t-transparent" />
                        <span className="text-[8px] font-bold uppercase tracking-tighter">Uploading...</span>
                      </div>
                    ) : (
                      <Upload size={20} />
                    )}
                  </label>
                )}
              </div>

              {editingId === item.id ? (
                <div className="flex-1 grid grid-cols-1 md:grid-cols-4 gap-4 w-full">
                  <input 
                    className="border p-2 rounded"
                    value={item.name}
                    onChange={(e) => handleUpdateItem(item.id, { name: e.target.value })}
                    placeholder="Name"
                  />
                  <select 
                    className="border p-2 rounded"
                    value={item.category}
                    onChange={(e) => handleUpdateItem(item.id, { category: e.target.value as any })}
                  >
                    <option value="coffee">Coffee</option>
                    <option value="non-coffee">Non-Coffee</option>
                    <option value="food">Food</option>
                  </select>
                  <input 
                    className="border p-2 rounded"
                    type="number"
                    value={item.price}
                    onChange={(e) => handleUpdateItem(item.id, { price: Number(e.target.value) })}
                    placeholder="Price"
                  />
                  <input 
                    className="border p-2 rounded"
                    value={item.description}
                    onChange={(e) => handleUpdateItem(item.id, { description: e.target.value })}
                    placeholder="Description"
                  />
                </div>
              ) : (
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-1">
                    <h3 className="text-xl font-bold">{item.name}</h3>
                    <span className="text-xs bg-stone-100 px-2 py-1 rounded uppercase tracking-wider text-stone-500">{item.category}</span>
                  </div>
                  <p className="text-stone-500 text-sm">{item.description}</p>
                  <p className="text-olive font-medium mt-1">Rp {item.price.toLocaleString()}</p>
                </div>
              )}
              
              <div className="flex gap-2">
                <button 
                  onClick={() => {
                    if (editingId === item.id) {
                      onSave(items);
                      setEditingId(null);
                    } else {
                      setEditingId(item.id);
                    }
                  }}
                  className="p-2 hover:bg-stone-100 rounded-full text-stone-600 flex items-center gap-1 px-3 transition-colors"
                >
                  {editingId === item.id ? (
                    <>
                      <Save size={20} />
                      <span className="text-xs font-bold uppercase tracking-wider">Save</span>
                    </>
                  ) : (
                    <>
                      <Edit2 size={20} />
                      <span className="text-xs font-bold uppercase tracking-wider">Edit</span>
                    </>
                  )}
                </button>
                <button 
                  onClick={() => handleDeleteItem(item.id)}
                  className="p-2 hover:bg-red-50 rounded-full text-red-500"
                >
                  <Trash2 size={20} />
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : activeTab === 'gallery' ? (
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">
          {gallery.map((img, index) => (
            <div key={index} className="relative group aspect-square rounded-2xl overflow-hidden bg-stone-100">
              <img src={img} alt={`Gallery ${index}`} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              <button 
                onClick={() => handleDeleteGalleryImage(index)}
                className="absolute top-2 right-2 p-2 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity shadow-lg"
              >
                <Trash2 size={16} />
              </button>
            </div>
          ))}
          <label className="aspect-square rounded-2xl border-2 border-dashed border-stone-200 flex flex-col items-center justify-center text-stone-400 hover:border-olive hover:text-olive cursor-pointer transition-all">
            <input 
              type="file" 
              className="hidden" 
              accept="image/*"
              onChange={(e) => e.target.files?.[0] && handleGalleryUpload(e.target.files[0])}
            />
            {isUploading === 'gallery' ? (
              <div className="flex flex-col items-center gap-2">
                <div className="animate-spin rounded-full h-8 w-8 border-2 border-olive border-t-transparent" />
                <span className="text-[10px] font-bold uppercase tracking-widest text-olive">Uploading...</span>
              </div>
            ) : (
              <>
                <Plus size={32} className="mb-2" />
                <span className="text-xs font-medium uppercase tracking-widest">Add Image</span>
              </>
            )}
          </label>
        </div>
      ) : activeTab === 'settings' ? (
        <div className="grid gap-8">
          {/* Site Configuration */}
          <div className="card p-8">
            <h3 className="text-2xl font-bold mb-6 flex items-center gap-2">
              <Settings size={24} />
              Site Configuration
            </h3>
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-stone-600 mb-2 uppercase tracking-widest">Cafe Name</label>
                <input 
                  className="w-full border-2 border-stone-100 p-4 rounded-2xl focus:border-olive outline-none transition-all"
                  value={settings?.cafeName || ''}
                  onChange={(e) => setSettings(prev => prev ? { ...prev, cafeName: e.target.value } : null)}
                  placeholder="Cafe Name"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-stone-600 mb-2 uppercase tracking-widest">Logo</label>
                  <div className="relative aspect-square w-32 bg-stone-100 rounded-2xl overflow-hidden group">
                    {settings?.logoUrl ? (
                      <img src={settings.logoUrl} alt="Logo" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-stone-300">
                        <Coffee size={32} />
                      </div>
                    )}
                    <label className="absolute inset-0 bg-black/40 flex items-center justify-center text-white cursor-pointer opacity-0 group-hover:opacity-100 transition-opacity">
                      <input 
                        type="file" 
                        className="hidden" 
                        accept="image/*"
                        onChange={(e) => e.target.files?.[0] && handleSettingsUpload('logoUrl', e.target.files[0])}
                      />
                      {isUploading === 'logoUrl' ? (
                        <div className="animate-spin rounded-full h-6 w-6 border-2 border-white border-t-transparent" />
                      ) : (
                        <Upload size={20} />
                      )}
                    </label>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-stone-600 mb-2 uppercase tracking-widest">Hero Image</label>
                  <div className="relative aspect-video w-full bg-stone-100 rounded-2xl overflow-hidden group">
                    {settings?.heroImageUrl ? (
                      <img src={settings.heroImageUrl} alt="Hero" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-stone-300">
                        <ImageIcon size={32} />
                      </div>
                    )}
                    <label className="absolute inset-0 bg-black/40 flex items-center justify-center text-white cursor-pointer opacity-0 group-hover:opacity-100 transition-opacity">
                      <input 
                        type="file" 
                        className="hidden" 
                        accept="image/*"
                        onChange={(e) => e.target.files?.[0] && handleSettingsUpload('heroImageUrl', e.target.files[0])}
                      />
                      {isUploading === 'heroImageUrl' ? (
                        <div className="animate-spin rounded-full h-6 w-6 border-2 border-white border-t-transparent" />
                      ) : (
                        <Upload size={20} />
                      )}
                    </label>
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-stone-600 dark:text-stone-400 mb-2 uppercase tracking-widest">Hero Subtitle</label>
                <input 
                  className="w-full border-2 border-stone-100 dark:border-stone-700 bg-white dark:bg-stone-800 p-4 rounded-2xl focus:border-olive outline-none transition-all"
                  value={settings?.heroSubtitle || ''}
                  onChange={(e) => setSettings(prev => prev ? { ...prev, heroSubtitle: e.target.value } : null)}
                  placeholder="Hero Subtitle"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-stone-600 dark:text-stone-400 mb-2 uppercase tracking-widest">Menu Section Title</label>
                  <input 
                    className="w-full border-2 border-stone-100 dark:border-stone-700 bg-white dark:bg-stone-800 p-4 rounded-2xl focus:border-olive outline-none transition-all"
                    value={settings?.menuTitle || ''}
                    onChange={(e) => setSettings(prev => prev ? { ...prev, menuTitle: e.target.value } : null)}
                    placeholder="Menu Title"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-stone-600 dark:text-stone-400 mb-2 uppercase tracking-widest">Menu Section Subtitle</label>
                  <input 
                    className="w-full border-2 border-stone-100 dark:border-stone-700 bg-white dark:bg-stone-800 p-4 rounded-2xl focus:border-olive outline-none transition-all"
                    value={settings?.menuSubtitle || ''}
                    onChange={(e) => setSettings(prev => prev ? { ...prev, menuSubtitle: e.target.value } : null)}
                    placeholder="Menu Subtitle"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-stone-600 dark:text-stone-400 mb-2 uppercase tracking-widest">Gallery Section Title</label>
                  <input 
                    className="w-full border-2 border-stone-100 dark:border-stone-700 bg-white dark:bg-stone-800 p-4 rounded-2xl focus:border-olive outline-none transition-all"
                    value={settings?.galleryTitle || ''}
                    onChange={(e) => setSettings(prev => prev ? { ...prev, galleryTitle: e.target.value } : null)}
                    placeholder="Gallery Title"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-stone-600 dark:text-stone-400 mb-2 uppercase tracking-widest">Gallery Section Subtitle</label>
                  <input 
                    className="w-full border-2 border-stone-100 dark:border-stone-700 bg-white dark:bg-stone-800 p-4 rounded-2xl focus:border-olive outline-none transition-all"
                    value={settings?.gallerySubtitle || ''}
                    onChange={(e) => setSettings(prev => prev ? { ...prev, gallerySubtitle: e.target.value } : null)}
                    placeholder="Gallery Subtitle"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-stone-600 dark:text-stone-400 mb-2 uppercase tracking-widest">Footer Description</label>
                <textarea 
                  className="w-full border-2 border-stone-100 dark:border-stone-700 bg-white dark:bg-stone-800 p-4 rounded-2xl focus:border-olive outline-none transition-all min-h-[80px]"
                  value={settings?.footerDescription || ''}
                  onChange={(e) => setSettings(prev => prev ? { ...prev, footerDescription: e.target.value } : null)}
                  placeholder="Footer Description"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <label className="block text-sm font-medium text-stone-600 dark:text-stone-400 mb-2 uppercase tracking-widest">Contact Title</label>
                  <input 
                    className="w-full border-2 border-stone-100 dark:border-stone-700 bg-white dark:bg-stone-800 p-4 rounded-2xl focus:border-olive outline-none transition-all"
                    value={settings?.contactTitle || ''}
                    onChange={(e) => setSettings(prev => prev ? { ...prev, contactTitle: e.target.value } : null)}
                    placeholder="Contact Title"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-stone-600 dark:text-stone-400 mb-2 uppercase tracking-widest">Opening Hours Title</label>
                  <input 
                    className="w-full border-2 border-stone-100 dark:border-stone-700 bg-white dark:bg-stone-800 p-4 rounded-2xl focus:border-olive outline-none transition-all"
                    value={settings?.openingHoursTitle || ''}
                    onChange={(e) => setSettings(prev => prev ? { ...prev, openingHoursTitle: e.target.value } : null)}
                    placeholder="Opening Hours Title"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-stone-600 dark:text-stone-400 mb-2 uppercase tracking-widest">Location Title</label>
                  <input 
                    className="w-full border-2 border-stone-100 dark:border-stone-700 bg-white dark:bg-stone-800 p-4 rounded-2xl focus:border-olive outline-none transition-all"
                    value={settings?.locationTitle || ''}
                    onChange={(e) => setSettings(prev => prev ? { ...prev, locationTitle: e.target.value } : null)}
                    placeholder="Location Title"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-stone-600 dark:text-stone-400 mb-2 uppercase tracking-widest">Address</label>
                <textarea 
                  className="w-full border-2 border-stone-100 p-4 rounded-2xl focus:border-olive outline-none transition-all min-h-[80px]"
                  value={settings?.address || ''}
                  onChange={(e) => setSettings(prev => prev ? { ...prev, address: e.target.value } : null)}
                  placeholder="Cafe Address"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-stone-600 mb-2 uppercase tracking-widest">WhatsApp Number (e.g. 6281234567890)</label>
                <input 
                  className="w-full border-2 border-stone-100 p-4 rounded-2xl focus:border-olive outline-none transition-all"
                  value={settings?.whatsappNumber || ''}
                  onChange={(e) => setSettings(prev => prev ? { ...prev, whatsappNumber: e.target.value } : null)}
                  placeholder="WhatsApp Number"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-stone-600 mb-2 uppercase tracking-widest">Admin Email</label>
                <input 
                  className="w-full border-2 border-stone-100 p-4 rounded-2xl focus:border-olive outline-none transition-all"
                  value={settings?.adminEmail || ''}
                  onChange={(e) => setSettings(prev => prev ? { ...prev, adminEmail: e.target.value } : null)}
                  placeholder="Admin Email"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <label className="block text-sm font-medium text-stone-600 mb-2 uppercase tracking-widest">Instagram URL</label>
                  <input 
                    className="w-full border-2 border-stone-100 p-4 rounded-2xl focus:border-olive outline-none transition-all"
                    value={settings?.instagramUrl || ''}
                    onChange={(e) => setSettings(prev => prev ? { ...prev, instagramUrl: e.target.value } : null)}
                    placeholder="Instagram URL"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-stone-600 mb-2 uppercase tracking-widest">Facebook URL</label>
                  <input 
                    className="w-full border-2 border-stone-100 p-4 rounded-2xl focus:border-olive outline-none transition-all"
                    value={settings?.facebookUrl || ''}
                    onChange={(e) => setSettings(prev => prev ? { ...prev, facebookUrl: e.target.value } : null)}
                    placeholder="Facebook URL"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-stone-600 mb-2 uppercase tracking-widest">Twitter URL</label>
                  <input 
                    className="w-full border-2 border-stone-100 p-4 rounded-2xl focus:border-olive outline-none transition-all"
                    value={settings?.twitterUrl || ''}
                    onChange={(e) => setSettings(prev => prev ? { ...prev, twitterUrl: e.target.value } : null)}
                    placeholder="Twitter URL"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-stone-600 mb-2 uppercase tracking-widest">Opening Hours</label>
                <div className="space-y-3">
                  {settings?.openingHours.map((oh, i) => (
                    <div key={i} className="flex gap-3">
                      <input 
                        className="flex-1 border-2 border-stone-100 p-3 rounded-xl focus:border-olive outline-none transition-all"
                        value={oh.days}
                        onChange={(e) => {
                          const newOH = [...(settings?.openingHours || [])];
                          newOH[i].days = e.target.value;
                          setSettings(prev => prev ? { ...prev, openingHours: newOH } : null);
                        }}
                        placeholder="Days (e.g. Mon - Fri)"
                      />
                      <input 
                        className="flex-1 border-2 border-stone-100 p-3 rounded-xl focus:border-olive outline-none transition-all"
                        value={oh.hours}
                        onChange={(e) => {
                          const newOH = [...(settings?.openingHours || [])];
                          newOH[i].hours = e.target.value;
                          setSettings(prev => prev ? { ...prev, openingHours: newOH } : null);
                        }}
                        placeholder="Hours (e.g. 08:00 - 22:00)"
                      />
                      <button 
                        onClick={() => {
                          const newOH = settings?.openingHours.filter((_, idx) => idx !== i) || [];
                          setSettings(prev => prev ? { ...prev, openingHours: newOH } : null);
                        }}
                        className="p-3 text-red-500 hover:bg-red-50 rounded-xl transition-colors"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  ))}
                  <button 
                    onClick={() => setSettings(prev => prev ? { ...prev, openingHours: [...prev.openingHours, { days: '', hours: '' }] } : null)}
                    className="text-olive font-medium text-sm flex items-center gap-2 hover:underline"
                  >
                    <Plus size={16} /> Add Opening Hours
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Security */}
          <div className="card p-8 max-w-md">
            <h3 className="text-2xl font-bold mb-6 flex items-center gap-2">
              <LogIn size={24} />
              Security Settings
            </h3>
            <form onSubmit={handleChangePassword} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-stone-600 mb-2 uppercase tracking-widest">Current Password</label>
                <input 
                  type="password"
                  className="w-full border-2 border-stone-100 p-4 rounded-2xl focus:border-olive outline-none transition-all"
                  value={passwordForm.currentPassword}
                  onChange={(e) => setPasswordForm({ ...passwordForm, currentPassword: e.target.value })}
                  placeholder="Enter current password"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-stone-600 mb-2 uppercase tracking-widest">New Password</label>
                <input 
                  type="password"
                  className="w-full border-2 border-stone-100 p-4 rounded-2xl focus:border-olive outline-none transition-all"
                  value={passwordForm.newPassword}
                  onChange={(e) => setPasswordForm({ ...passwordForm, newPassword: e.target.value })}
                  placeholder="Enter new password"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-stone-600 mb-2 uppercase tracking-widest">Confirm New Password</label>
                <input 
                  type="password"
                  className="w-full border-2 border-stone-100 p-4 rounded-2xl focus:border-olive outline-none transition-all"
                  value={passwordForm.confirmPassword}
                  onChange={(e) => setPasswordForm({ ...passwordForm, confirmPassword: e.target.value })}
                  placeholder="Confirm new password"
                  required
                />
              </div>
              <button 
                type="submit"
                className="w-full bg-olive text-white py-4 rounded-2xl font-bold hover:bg-opacity-90 transition-all flex items-center justify-center gap-2"
              >
                <Save size={18} />
                Update Password
              </button>
            </form>
          </div>
        </div>
      ) : (
        <div className="card p-8 max-w-3xl">
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-stone-600 mb-2 uppercase tracking-widest">About Title</label>
              <input 
                className="w-full border-2 border-stone-100 p-4 rounded-2xl focus:border-olive outline-none transition-all"
                value={about?.title || ''}
                onChange={(e) => setAbout(prev => prev ? { ...prev, title: e.target.value } : null)}
                placeholder="Section Title"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-stone-600 mb-2 uppercase tracking-widest">About Paragraphs</label>
              <div className="space-y-4">
                {about?.paragraphs.map((p, i) => (
                  <div key={i} className="relative">
                    <textarea 
                      className="w-full border-2 border-stone-100 p-4 rounded-2xl focus:border-olive outline-none transition-all min-h-[120px]"
                      value={p}
                      onChange={(e) => {
                        const newParagraphs = [...(about?.paragraphs || [])];
                        newParagraphs[i] = e.target.value;
                        setAbout(prev => prev ? { ...prev, paragraphs: newParagraphs } : null);
                      }}
                      placeholder={`Paragraph ${i + 1}`}
                    />
                    <button 
                      onClick={() => {
                        const newParagraphs = about?.paragraphs.filter((_, idx) => idx !== i) || [];
                        setAbout(prev => prev ? { ...prev, paragraphs: newParagraphs } : null);
                      }}
                      className="absolute top-4 right-4 text-red-400 hover:text-red-600"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                ))}
                <button 
                  onClick={() => setAbout(prev => prev ? { ...prev, paragraphs: [...prev.paragraphs, ''] } : null)}
                  className="text-olive font-medium text-sm flex items-center gap-2 hover:underline"
                >
                  <Plus size={16} /> Add Paragraph
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const LoginModal = ({ onLogin, onClose }: { onLogin: (pw: string) => void, onClose: () => void }) => {
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin(password);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-stone-900/50 backdrop-blur-sm p-6">
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="card p-10 max-w-md w-full shadow-2xl"
      >
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl font-bold">Admin Login</h2>
          <button onClick={onClose} className="p-2 hover:bg-stone-100 rounded-full"><X /></button>
        </div>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-stone-600 mb-2 uppercase tracking-widest">Password</label>
            <input 
              type="password"
              autoFocus
              className="w-full border-2 border-stone-100 p-4 rounded-2xl focus:border-olive outline-none transition-all"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter admin password"
            />
          </div>
          <button 
            type="submit"
            className="w-full bg-olive text-white py-4 rounded-2xl font-bold hover:bg-opacity-90 transition-all"
          >
            Login
          </button>
        </form>
      </motion.div>
    </div>
  );
};

const Toast: React.FC<{ message: string, onClose: () => void }> = ({ message, onClose }) => {
  useEffect(() => {
    const timer = setTimeout(onClose, 3000);
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 50, x: '-50%' }}
      animate={{ opacity: 1, y: 0, x: '-50%' }}
      exit={{ opacity: 0, y: 50, x: '-50%' }}
      className="fixed bottom-8 left-1/2 z-[200] bg-stone-900 text-white px-6 py-3 rounded-full shadow-2xl flex items-center gap-3"
    >
      <Coffee size={18} className="text-olive" />
      <span className="text-sm font-medium">{message}</span>
    </motion.div>
  );
};

export default function App() {
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
  const [galleryImages, setGalleryImages] = useState<string[]>([]);
  const [aboutContent, setAboutContent] = useState<{ title: string, paragraphs: string[] } | null>(null);
  const [siteSettings, setSiteSettings] = useState<SiteSettings | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [adminView, setAdminView] = useState<'admin' | 'live'>('live');
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    if (typeof window !== 'undefined') {
      return (localStorage.getItem('theme') as 'light' | 'dark') || 'light';
    }
    return 'light';
  });
  const [showLogin, setShowLogin] = useState(false);
  const [adminPassword, setAdminPassword] = useState('');
  const [toasts, setToasts] = useState<{ id: number, message: string }[]>([]);

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  useEffect(() => {
    fetchMenu();
    fetchGallery();
    fetchAbout();
    fetchSettings();
  }, []);

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  const fetchMenu = async () => {
    try {
      const res = await fetch('/api/menu');
      const data = await res.json();
      setMenuItems(data);
    } catch (err) {
      console.error('Failed to fetch menu:', err);
    }
  };

  const fetchGallery = async () => {
    try {
      const res = await fetch('/api/gallery');
      const data = await res.json();
      setGalleryImages(data);
    } catch (err) {
      console.error('Failed to fetch gallery:', err);
    }
  };

  const fetchAbout = async () => {
    try {
      const res = await fetch('/api/about');
      const data = await res.json();
      setAboutContent(data);
    } catch (err) {
      console.error('Failed to fetch about:', err);
    }
  };

  const fetchSettings = async () => {
    try {
      const res = await fetch('/api/settings');
      const data = await res.json();
      setSiteSettings(data);
    } catch (err) {
      console.error('Failed to fetch settings:', err);
    }
  };

  const showToast = (message: string) => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, message }]);
  };

  const removeToast = (id: number) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  const handleLogin = async (password: string) => {
    try {
      const res = await fetch('/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password })
      });
      if (res.ok) {
        setIsAdmin(true);
        setShowLogin(false);
        setAdminPassword(password);
      } else {
        alert('Invalid password');
      }
    } catch (err) {
      alert('Login failed');
    }
  };

  const handleSaveMenu = async (newItems: MenuItem[]) => {
    try {
      const res = await fetch('/api/menu', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password: adminPassword, menu: newItems })
      });
      if (res.ok) {
        setMenuItems(newItems);
        showToast('Menu saved successfully!');
      } else {
        alert('Failed to save menu');
      }
    } catch (err) {
      alert('Error saving menu');
    }
  };

  const handleSaveGallery = async (newImages: string[]) => {
    try {
      const res = await fetch('/api/gallery', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password: adminPassword, gallery: newImages })
      });
      if (res.ok) {
        setGalleryImages(newImages);
        showToast('Gallery saved successfully!');
      } else {
        alert('Failed to save gallery');
      }
    } catch (err) {
      alert('Error saving gallery');
    }
  };

  const handleSaveAbout = async (newContent: { title: string, paragraphs: string[] }) => {
    try {
      const res = await fetch('/api/about', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password: adminPassword, about: newContent })
      });
      if (res.ok) {
        setAboutContent(newContent);
        showToast('About content saved successfully!');
      } else {
        alert('Failed to save about content');
      }
    } catch (err) {
      alert('Error saving about content');
    }
  };

  const handleSaveSettings = async (newSettings: SiteSettings) => {
    try {
      const res = await fetch('/api/settings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password: adminPassword, settings: newSettings })
      });
      if (res.ok) {
        setSiteSettings(newSettings);
        showToast('Site settings saved successfully!');
      } else {
        alert('Failed to save site settings');
      }
    } catch (err) {
      alert('Error saving site settings');
    }
  };

  const handlePasswordChange = (newPassword: string) => {
    setAdminPassword(newPassword);
  };

  return (
    <div className="min-h-screen">
      <Navbar 
        onAdminClick={() => {
          if (isAdmin) {
            setIsAdmin(false);
            setAdminView('live');
          } else {
            setShowLogin(true);
          }
        }} 
        isAdmin={isAdmin} 
        settings={siteSettings}
        theme={theme}
        toggleTheme={toggleTheme}
        adminView={adminView}
        setAdminView={setAdminView}
      />
      
      {isAdmin && adminView === 'admin' ? (
        <AdminPanel 
          menuItems={menuItems} 
          galleryImages={galleryImages}
          aboutContent={aboutContent}
          siteSettings={siteSettings}
          onSave={handleSaveMenu} 
          onSaveGallery={handleSaveGallery}
          onSaveAbout={handleSaveAbout}
          onSaveSettings={handleSaveSettings}
          onLogout={() => {
            setIsAdmin(false);
            setAdminView('live');
          }} 
          adminPassword={adminPassword}
          showToast={showToast}
          onPasswordChange={handlePasswordChange}
        />
      ) : (
        <>
          <Hero settings={siteSettings} />
          <AboutSection content={aboutContent} />
          <MenuSection 
            menuItems={menuItems} 
            onAddToOrder={(item) => showToast(`${item.name} added to order!`)}
            settings={siteSettings}
          />
          <GallerySection images={galleryImages} settings={siteSettings} />
          <Footer settings={siteSettings} />
        </>
      )}

      {showLogin && (
        <LoginModal 
          onLogin={handleLogin} 
          onClose={() => setShowLogin(false)} 
        />
      )}

      <AnimatePresence>
        {toasts.map(toast => (
          <Toast 
            key={toast.id} 
            message={toast.message} 
            onClose={() => removeToast(toast.id)} 
          />
        ))}
      </AnimatePresence>
    </div>
  );
}
