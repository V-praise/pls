import React, { useState } from 'react';
import { Terminal, Send, ArrowUp, Github, Linkedin, Twitter } from 'lucide-react';

interface FooterProps {
  onNavigateToQuote: () => void;
  onNavigateToContact: () => void;
}

export default function Footer({ onNavigateToQuote, onNavigateToContact }: FooterProps) {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail) return;
    setIsSubscribed(true);
    setNewsletterEmail('');
  };

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const headerOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - headerOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <footer className="bg-zinc-950 text-zinc-400 py-16 border-t border-zinc-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-start pb-12 border-b border-zinc-800">
          
          {/* Brand Col */}
          <div className="md:col-span-4 space-y-4">
            <div className="flex items-center gap-2.5 cursor-pointer" onClick={scrollToTop}>
              <div className="w-9 h-9 rounded-lg bg-white flex items-center justify-center">
                <Terminal className="w-4.5 h-4.5 text-zinc-950" />
              </div>
              <span className="text-lg font-bold tracking-tight font-display text-white">
                Nexaforge
              </span>
            </div>
            <p className="text-xs text-zinc-400 leading-relaxed max-w-sm">
              An engineering-first digital services studio. We construct high-converting interfaces, configure precise search visibility, and execute strategic multi-channel social campaigns.
            </p>
            {/* Social icons */}
            <div className="flex items-center gap-3 pt-2">
              <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="w-8 h-8 rounded-lg bg-zinc-900 border border-zinc-800 flex items-center justify-center hover:bg-zinc-800 text-zinc-400 hover:text-white transition-colors">
                <Linkedin className="w-4 h-4" />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noreferrer" className="w-8 h-8 rounded-lg bg-zinc-900 border border-zinc-800 flex items-center justify-center hover:bg-zinc-800 text-zinc-400 hover:text-white transition-colors">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="https://github.com" target="_blank" rel="noreferrer" className="w-8 h-8 rounded-lg bg-zinc-900 border border-zinc-800 flex items-center justify-center hover:bg-zinc-800 text-zinc-400 hover:text-white transition-colors">
                <Github className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick links Col */}
          <div className="md:col-span-2 space-y-3.5">
            <h4 className="text-xs font-mono font-bold tracking-wider text-white uppercase">
              Capabilities
            </h4>
            <ul className="space-y-2.5 text-xs font-medium">
              <li>
                <button onClick={() => scrollToSection('services')} className="hover:text-white transition-colors cursor-pointer">
                  Web Engineering
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('services')} className="hover:text-white transition-colors cursor-pointer">
                  SEO Optimization
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('services')} className="hover:text-white transition-colors cursor-pointer">
                  Social Marketing
                </button>
              </li>
              <li>
                <button onClick={onNavigateToQuote} className="hover:text-white transition-colors cursor-pointer text-left">
                  Interactive Simulator
                </button>
              </li>
            </ul>
          </div>

          {/* Connect links Col */}
          <div className="md:col-span-2 space-y-3.5">
            <h4 className="text-xs font-mono font-bold tracking-wider text-white uppercase">
              Connect
            </h4>
            <ul className="space-y-2.5 text-xs font-medium">
              <li>
                <button onClick={onNavigateToContact} className="hover:text-white transition-colors cursor-pointer">
                  Book Consultation
                </button>
              </li>
              <li>
                <button onClick={onNavigateToContact} className="hover:text-white transition-colors cursor-pointer">
                  Helpdesk Support
                </button>
              </li>
              <li>
                <a href="mailto:hello@nexaforge.com" className="hover:text-white transition-colors">
                  Direct Email
                </a>
              </li>
              <li>
                <a href="tel:+18005553028" className="hover:text-white transition-colors">
                  Operations Line
                </a>
              </li>
            </ul>
          </div>

          {/* Newsletter / Insights Col */}
          <div className="md:col-span-4 space-y-3.5">
            <h4 className="text-xs font-mono font-bold tracking-wider text-white uppercase">
              Join NexaInsights
            </h4>
            <p className="text-xs leading-relaxed max-w-sm">
              Subscribe to receive monthly technical briefs regarding SEO indexing audits, conversion frameworks, and social algorithm changes. No spam, ever.
            </p>

            {isSubscribed ? (
              <div className="p-3 bg-white/5 rounded-xl border border-white/10 text-xs text-white font-mono flex items-center gap-2">
                <span>✓ Subscribed to weekly briefs!</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex gap-2">
                <input
                  type="email"
                  required
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="Enter email..."
                  className="flex-grow h-10 px-3.5 rounded-xl bg-zinc-900 border border-zinc-800 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-zinc-700 font-mono"
                />
                <button
                  type="submit"
                  className="w-10 h-10 shrink-0 rounded-xl bg-white hover:bg-zinc-100 text-zinc-950 flex items-center justify-center transition-all cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" />
                </button>
              </form>
            )}
          </div>

        </div>

        {/* Bottom Credits Panel */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 text-[11px] text-zinc-500 font-mono">
          <span>
            &copy; {new Date().getFullYear()} Nexaforge Systems Inc. All rights reserved.
          </span>
          <div className="flex items-center gap-6">
            <span className="cursor-not-allowed hover:text-zinc-400 transition-colors">SLA Agreement</span>
            <span className="cursor-not-allowed hover:text-zinc-400 transition-colors">Privacy Charter</span>
            <button
              onClick={scrollToTop}
              className="inline-flex items-center gap-1 hover:text-white text-zinc-400 transition-colors cursor-pointer"
            >
              Back to Top
              <ArrowUp className="w-3 h-3" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
}
