/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Globe, 
  Zap, 
  Target, 
  Mic2, 
  Tv, 
  Key, 
  Play, 
  ArrowRight, 
  Check, 
  ChevronRight,
  Menu,
  X,
  Star,
  Download,
  Info
} from 'lucide-react';

// --- Types ---
interface Feature {
  icon: React.ReactNode;
  title: string;
  description: string;
}

interface Template {
  id: number;
  title: string;
  urduTitle: string;
  icon: string;
}

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'Home', href: '#home' },
    { name: 'Features', href: '#features' },
    { name: 'How It Works', href: '#how-it-works' },
    { name: 'AI Models', href: '#models' },
    { name: 'Templates', href: '#templates' },
    { name: 'Pricing', href: '#pricing' },
  ];

  return (
    <nav className={`fixed top-0 left-0 w-full z-40 transition-all duration-300 ${isScrolled ? 'bg-studio-bg/90 backdrop-blur-md border-b border-studio-gold/10 py-3' : 'bg-transparent py-6'}`}>
      <div className="absolute top-0 left-0 w-full h-[2px] overflow-hidden">
        <div className="h-full w-1/3 bg-linear-to-r from-transparent via-studio-gold to-transparent animate-gold-bar" />
      </div>
      
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="text-2xl font-serif font-bold gold-gradient-text tracking-wider">
            CHOHAN STUDIO
          </div>
          <div className="hidden md:flex items-center gap-2 px-2 py-0.5 rounded-full bg-studio-crimson/10 border border-studio-crimson/20">
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            <span className="text-[10px] font-mono uppercase tracking-widest text-studio-crimson">Live</span>
          </div>
        </div>

        <div className="hidden lg:flex items-center gap-8">
          {navItems.map((item) => (
            <a 
              key={item.name} 
              href={item.href} 
              className="text-sm font-medium text-studio-text/70 hover:text-studio-gold transition-colors"
            >
              {item.name}
            </a>
          ))}
          <button className="px-6 py-2.5 rounded-full text-sm font-bold crimson-gradient-btn text-white flex items-center gap-2 group">
            Launch Studio <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        <button 
          className="lg:hidden text-studio-gold"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-studio-panel border-b border-studio-gold/10 p-6 flex flex-col gap-4 lg:hidden"
          >
            {navItems.map((item) => (
              <a 
                key={item.name} 
                href={item.href} 
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-lg font-serif text-studio-text/80 hover:text-studio-gold"
              >
                {item.name}
              </a>
            ))}
            <button className="w-full py-4 rounded-xl text-lg font-bold crimson-gradient-btn text-white">
              Launch Studio →
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-studio-gold/5 blur-[120px] rounded-full" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-studio-crimson/5 blur-[120px] rounded-full" />
      </div>

      <div className="max-w-5xl mx-auto px-6 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full bg-studio-panel border border-studio-gold/20 mb-8">
            <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-studio-gold">
              Veo 3 · Sora 2 · Kling 3 · اردو Lip-Sync
            </span>
          </div>

          <h1 className="text-6xl md:text-8xl font-serif font-bold mb-6 tracking-tight">
            <span className="gold-gradient-text">Chohan Studio</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-studio-text/80 mb-4 font-serif italic">
            Professional AI Video Generation Platform
          </p>
          
          <h2 className="text-3xl md:text-4xl text-studio-gold mb-12 font-serif" dir="rtl">
            چوہان اسٹیڈیو — جہاں تخیل حقیقت بنتا ہے
          </h2>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-16">
            <button className="w-full sm:w-auto px-10 py-5 rounded-full text-lg font-bold crimson-gradient-btn text-white shadow-2xl shadow-studio-crimson/20 flex items-center justify-center gap-3 group">
              Enter Studio — API Key سے Login کریں
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 pt-12 border-t border-studio-gold/10">
            {[
              { label: 'AI Models', value: '3' },
              { label: 'Lip-Sync', value: 'اردو' },
              { label: 'Output', value: '4K' },
              { label: 'Generation', value: 'Real' },
            ].map((stat, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 + i * 0.1 }}
              >
                <div className="text-2xl font-serif font-bold text-studio-gold">{stat.value}</div>
                <div className="text-[10px] font-mono uppercase tracking-widest text-studio-text-muted">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const Features = () => {
  const features: Feature[] = [
    {
      icon: <Globe className="w-8 h-8 text-studio-gold" />,
      title: "Google Veo 3",
      description: "Direct API integration with Google's most advanced video model. 4K cinematic quality. Real-time generation."
    },
    {
      icon: <Zap className="w-8 h-8 text-studio-crimson" />,
      title: "OpenAI Sora 2",
      description: "World's most realistic AI video generation. Up to 20 seconds. Photorealistic motion."
    },
    {
      icon: <Target className="w-8 h-8 text-studio-blue" />,
      title: "Kling 3.0",
      description: "Best Urdu lip-sync quality. Perfect facial expressions. اردو speech synchronization."
    },
    {
      icon: <Mic2 className="w-8 h-8 text-studio-gold" />,
      title: "اردو Narration Lock",
      description: "100% Urdu language output. ur-PK phoneme mapping. No English translation. Lip-sync guaranteed."
    },
    {
      icon: <Tv className="w-8 h-8 text-studio-crimson" />,
      title: "4K Cinematic Output",
      description: "True 4K UHD resolution. Film grain. Professional color grade. Cinema-ready quality."
    },
    {
      icon: <Key className="w-8 h-8 text-studio-blue" />,
      title: "Your Key, Your Videos",
      description: "Use your own API keys. No subscription fees hidden. Complete privacy. Keys never stored."
    }
  ];

  return (
    <section id="features" className="py-24 bg-studio-panel/30">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4">What Makes Chohan Studio Different</h2>
          <div className="w-24 h-1 bg-studio-gold mx-auto" />
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, i) => (
            <motion.div 
              key={i}
              whileHover={{ y: -10 }}
              className="p-8 rounded-2xl bg-studio-panel border border-studio-gold/10 hover:border-studio-gold/30 transition-all group"
            >
              <div className="mb-6 p-4 rounded-xl bg-studio-bg w-fit group-hover:scale-110 transition-transform">
                {feature.icon}
              </div>
              <h3 className="text-xl font-serif font-bold mb-4 text-studio-gold">{feature.title}</h3>
              <p className="text-studio-text-muted leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const HowItWorks = () => {
  const steps = [
    {
      num: "01",
      title: "Enter API Key",
      desc: "Connect your Google Veo 3, Sora 2, or Kling 3 API key. One key is enough. Verified instantly.",
      icon: <Key className="w-6 h-6" />
    },
    {
      num: "02",
      title: "Choose AI Model",
      desc: "Select from 3 world-class AI video models. Each optimized for different styles and quality needs.",
      icon: <Globe className="w-6 h-6" />
    },
    {
      num: "03",
      title: "Describe Your Scene",
      desc: "Write your cinematic scene in English. Add اردو narration script separately.",
      icon: <Play className="w-6 h-6" />
    },
    {
      num: "04",
      title: "اردو Voice Setup",
      desc: "Enter your Urdu narration. Select voice style — Documentary, Dramatic, or Calm.",
      icon: <Mic2 className="w-6 h-6" />
    },
    {
      num: "05",
      title: "Generate & Download",
      desc: "Click Generate. Real API call made. Video renders. Download in 4K.",
      icon: <Download className="w-6 h-6" />
    }
  ];

  return (
    <section id="how-it-works" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4">How Chohan Studio Works</h2>
          <div className="w-24 h-1 bg-studio-gold mx-auto" />
        </div>

        <div className="relative">
          {/* Connector Line */}
          <div className="hidden lg:block absolute top-1/2 left-0 w-full h-px bg-studio-gold/20 -translate-y-1/2" />
          
          <div className="grid lg:grid-cols-5 gap-8">
            {steps.map((step, i) => (
              <div key={i} className="relative z-10 text-center">
                <div className="w-16 h-16 rounded-full bg-studio-panel border-2 border-studio-gold flex items-center justify-center mx-auto mb-6 shadow-lg shadow-studio-gold/20">
                  <span className="text-studio-gold font-mono font-bold">{step.num}</span>
                </div>
                <h3 className="text-lg font-serif font-bold mb-3 text-studio-text">{step.title}</h3>
                <p className="text-sm text-studio-text-muted px-4">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const ComparisonTable = () => {
  const rows = [
    { feature: 'Quality', veo: '⭐⭐⭐⭐⭐', sora: '⭐⭐⭐⭐⭐', kling: '⭐⭐⭐⭐' },
    { feature: 'اردو Lip-Sync', veo: '✅ Good', sora: '✅ Good', kling: '✅✅ Best' },
    { feature: 'Max Duration', veo: '8 seconds', sora: '20 seconds', kling: '30 seconds' },
    { feature: 'Speed', veo: 'Fast', sora: 'Medium', kling: 'Fast' },
    { feature: '4K Output', veo: '✅ Yes', sora: '✅ Yes', kling: '✅ Yes' },
    { feature: 'API Source', veo: 'Google AI Studio', sora: 'OpenAI Platform', kling: 'Kling AI' },
  ];

  return (
    <section id="models" className="py-24 bg-studio-panel/30">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4">Choose Your AI Model</h2>
          <div className="w-24 h-1 bg-studio-gold mx-auto" />
        </div>

        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-studio-panel border-b border-studio-gold/20">
                <th className="p-6 text-left font-serif text-studio-gold uppercase tracking-widest text-sm">Feature</th>
                <th className="p-6 text-center font-serif text-studio-text text-xl">Veo 3</th>
                <th className="p-6 text-center font-serif text-studio-text text-xl">Sora 2</th>
                <th className="p-6 text-center font-serif text-studio-text text-xl">Kling 3</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row, i) => (
                <tr key={i} className="border-b border-studio-gold/5 hover:bg-studio-gold/5 transition-colors">
                  <td className="p-6 font-medium text-studio-text/80">{row.feature}</td>
                  <td className="p-6 text-center font-mono text-studio-text-muted">{row.veo}</td>
                  <td className="p-6 text-center font-mono text-studio-text-muted">{row.sora}</td>
                  <td className="p-6 text-center font-mono text-studio-text-muted">{row.kling}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};

const Templates = () => {
  const templates: Template[] = [
    { id: 1, title: 'Heritage Documentary', urduTitle: 'وراثتی دستاویزی فلم', icon: '🏛️' },
    { id: 2, title: 'Urban Night Reel', urduTitle: 'شہری رات کی ریل', icon: '🌆' },
    { id: 3, title: 'Desert Epic', urduTitle: 'صحرا کی شاندار کہانی', icon: '🌅' },
    { id: 4, title: 'Mountain Summit', urduTitle: 'پہاڑی بلندی', icon: '⛰️' },
    { id: 5, title: 'Science Explainer', urduTitle: 'سائنس وضاحت', icon: '🔬' },
    { id: 6, title: 'Motivation Reel', urduTitle: 'حوصلہ افزائی', icon: '💫' },
  ];

  return (
    <section id="templates" className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4">Ready-Made Documentary Templates</h2>
          <div className="w-24 h-1 bg-studio-gold mx-auto" />
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {templates.map((template) => (
            <div 
              key={template.id}
              className="group relative p-8 rounded-2xl bg-studio-panel border border-studio-gold/10 overflow-hidden hover:border-studio-gold/50 transition-all"
            >
              <div className="absolute top-0 right-0 p-4 text-4xl opacity-20 group-hover:opacity-100 transition-opacity">
                {template.icon}
              </div>
              <h3 className="text-xl font-serif font-bold mb-2 text-studio-text">{template.title}</h3>
              <p className="text-2xl font-serif text-studio-gold mb-8" dir="rtl">{template.urduTitle}</p>
              <button className="w-full py-3 rounded-xl border border-studio-gold text-studio-gold font-bold hover:bg-studio-gold hover:text-studio-bg transition-all flex items-center justify-center gap-2">
                Generate <Play className="w-4 h-4 fill-current" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Pricing = () => {
  return (
    <section id="pricing" className="py-24 bg-studio-panel/30">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4">No Hidden Costs — Your API, Your Control</h2>
          <div className="w-24 h-1 bg-studio-gold mx-auto" />
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {[
            {
              title: "Google Veo 3",
              source: "aistudio.google.com",
              tier: "Free tier: Limited videos",
              billing: "Paid: Vertex AI billing"
            },
            {
              title: "OpenAI Sora 2",
              source: "platform.openai.com",
              tier: "Cost: Pay per video generated",
              billing: "Best for: Longest duration videos"
            },
            {
              title: "Kling 3.0",
              source: "klingai.com",
              tier: "Free tier available",
              billing: "Best for: اردو lip-sync"
            }
          ].map((box, i) => (
            <div key={i} className="p-10 rounded-3xl bg-studio-panel border border-studio-gold/10 flex flex-col">
              <h3 className="text-2xl font-serif font-bold mb-6 text-studio-gold">{box.title}</h3>
              <div className="mb-8 p-4 rounded-xl bg-studio-bg/50 border border-studio-gold/5">
                <p className="text-xs font-mono uppercase text-studio-text-muted mb-1">Get key from:</p>
                <p className="text-studio-blue underline cursor-pointer">{box.source}</p>
              </div>
              <ul className="space-y-4 mb-10 flex-grow">
                <li className="flex items-center gap-3 text-studio-text/80">
                  <Check className="w-5 h-5 text-studio-gold" /> {box.tier}
                </li>
                <li className="flex items-center gap-3 text-studio-text/80">
                  <Check className="w-5 h-5 text-studio-gold" /> {box.billing}
                </li>
              </ul>
              <button className="w-full py-4 rounded-full border border-studio-gold/30 text-studio-gold font-bold hover:bg-studio-gold/10 transition-colors">
                Setup API Key
              </button>
            </div>
          ))}
        </div>

        <div className="max-w-3xl mx-auto p-8 rounded-2xl bg-studio-crimson/5 border border-studio-crimson/20 text-center">
          <div className="inline-flex p-3 rounded-full bg-studio-crimson/10 mb-4">
            <Info className="w-6 h-6 text-studio-crimson" />
          </div>
          <p className="text-xl font-serif text-studio-text">
            "Chohan Studio does not charge you. You only pay for what you generate directly to the AI providers."
          </p>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="py-20 border-t border-studio-gold/10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-2">
            <div className="text-3xl font-serif font-bold gold-gradient-text mb-4">CHOHAN STUDIO</div>
            <p className="text-2xl font-serif text-studio-gold mb-4" dir="rtl">چوہان اسٹیڈیو</p>
            <p className="text-studio-text-muted max-w-md">
              Professional AI Video Generation Platform. Where Visions Become Cinematic Reality. Used by documentary filmmakers worldwide.
            </p>
          </div>
          
          <div>
            <h4 className="font-serif font-bold text-studio-gold mb-6 uppercase tracking-widest text-sm">Quick Links</h4>
            <ul className="space-y-4 text-studio-text-muted">
              <li><a href="#" className="hover:text-studio-gold transition-colors">Generator</a></li>
              <li><a href="#" className="hover:text-studio-gold transition-colors">Templates</a></li>
              <li><a href="#" className="hover:text-studio-gold transition-colors">API Keys</a></li>
              <li><a href="#" className="hover:text-studio-gold transition-colors">How it Works</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif font-bold text-studio-gold mb-6 uppercase tracking-widest text-sm">Powered By</h4>
            <ul className="space-y-4 text-studio-text-muted text-sm">
              <li>Google Veo 3</li>
              <li>OpenAI Sora 2</li>
              <li>Kling 3.0</li>
              <li>اردو Lip-Sync Engine</li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-studio-gold/5 flex flex-col md:flex-row items-center justify-between gap-4 text-studio-text-muted text-xs font-mono uppercase tracking-widest">
          <div>© 2025 Chohan Studio — All Rights Reserved</div>
          <div className="flex items-center gap-6">
            <span>Privacy Policy</span>
            <span>Terms of Service</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  return (
    <div className="relative">
      <div className="film-grain" />
      <Navbar />
      
      <main>
        <Hero />
        <Features />
        <HowItWorks />
        <ComparisonTable />
        <Templates />
        <Pricing />
      </main>

      <Footer />
    </div>
  );
}
