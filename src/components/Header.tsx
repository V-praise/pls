import React, { useState, useEffect } from 'react';
import { Terminal, Menu, X, ArrowRight, Activity } from 'lucide-react';

interface HeaderProps {
  onNavigateToQuote: () => void;
  onNavigateToContact: () => void;
  onNavigateToInbox: () => void;
  inboxCount: number;
}

export default function Header({
  onNavigateToQuote,
  onNavigateToContact,
  onNavigateToInbox,
  inboxCount
}: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setIsOpen(false);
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
    <header
      id="app-header"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/80 dark:bg-zinc-950/80 backdrop-blur-md border-b border-zinc-200/50 dark:border-zinc-800/50 shadow-sm'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div 
            className="flex items-center gap-2.5 cursor-pointer group"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            <div className="w-10 h-10 rounded-xl bg-zinc-900 dark:bg-zinc-100 flex items-center justify-center transition-transform group-hover:scale-105 duration-300 shadow-sm">
              <Terminal className="w-5 h-5 text-white dark:text-zinc-900" />
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-bold tracking-tight font-display text-zinc-900 dark:text-white">
                Nexaforge
              </span>
              <span className="text-[10px] uppercase tracking-wider text-zinc-500 font-mono -mt-1">
                Digital Systems
              </span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <button
              id="nav-services"
              onClick={() => scrollToSection('services')}
              className="text-sm font-medium text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white transition-colors cursor-pointer"
            >
              Services
            </button>
            <button
              id="nav-quote"
              onClick={onNavigateToQuote}
              className="text-sm font-medium text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white transition-colors cursor-pointer"
            >
              Quote Estimator
            </button>
            <button
              id="nav-contact"
              onClick={onNavigateToContact}
              className="text-sm font-medium text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white transition-colors cursor-pointer"
            >
              Contact
            </button>
            <button
              id="nav-inbox"
              onClick={onNavigateToInbox}
              className="text-sm font-medium text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              Submissions
              {inboxCount > 0 && (
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-zinc-900 text-[10px] font-mono font-medium text-white animate-pulse">
                  {inboxCount}
                </span>
              )}
            </button>
          </nav>

          {/* Desktop Call to Action */}
          <div className="hidden md:flex items-center gap-4">
            <button
              id="header-cta-quote"
              onClick={onNavigateToQuote}
              className="inline-flex items-center justify-center gap-2 px-5 h-11 text-sm font-medium text-white bg-zinc-900 hover:bg-zinc-800 active:bg-zinc-950 rounded-xl shadow-sm hover:shadow transition-all duration-200 cursor-pointer"
            >
              Get Free Quote
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="flex md:hidden items-center gap-4">
            <button
              onClick={onNavigateToInbox}
              className="p-2 text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white relative"
            >
              <Activity className="w-5 h-5" />
              {inboxCount > 0 && (
                <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-zinc-900 text-[9px] font-mono text-white">
                  {inboxCount}
                </span>
              )}
            </button>
            <button
              id="mobile-menu-btn"
              onClick={() => setIsOpen(!isOpen)}
              className="p-2.5 rounded-xl border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-zinc-900 transition-colors"
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white dark:bg-zinc-950 border-b border-zinc-200 dark:border-zinc-800 shadow-lg animate-in fade-in slide-in-from-top-4 duration-200">
          <div className="px-4 pt-2 pb-6 space-y-3">
            <button
              id="mobile-nav-services"
              onClick={() => scrollToSection('services')}
              className="block w-full text-left py-3 px-4 rounded-xl text-base font-medium text-zinc-700 hover:bg-zinc-50 hover:text-zinc-950 transition-colors"
            >
              Our Services
            </button>
            <button
              id="mobile-nav-quote"
              onClick={() => {
                setIsOpen(false);
                onNavigateToQuote();
              }}
              className="block w-full text-left py-3 px-4 rounded-xl text-base font-medium text-zinc-700 hover:bg-zinc-50 hover:text-zinc-950 transition-colors"
            >
              Quote Estimator
            </button>
            <button
              id="mobile-nav-contact"
              onClick={() => {
                setIsOpen(false);
                onNavigateToContact();
              }}
              className="block w-full text-left py-3 px-4 rounded-xl text-base font-medium text-zinc-700 hover:bg-zinc-50 hover:text-zinc-950 transition-colors"
            >
              Contact Team
            </button>
            <button
              id="mobile-nav-inbox"
              onClick={() => {
                setIsOpen(false);
                onNavigateToInbox();
              }}
              className="block w-full text-left py-3 px-4 rounded-xl text-base font-medium text-zinc-700 hover:bg-zinc-50 hover:text-zinc-950 flex items-center justify-between transition-colors"
            >
              <span>Submissions Tracker</span>
              {inboxCount > 0 && (
                <span className="rounded-full bg-zinc-900 px-2.5 py-0.5 text-xs font-mono text-white">
                  {inboxCount} requests
                </span>
              )}
            </button>
            <div className="pt-2">
              <button
                id="mobile-cta-quote"
                onClick={() => {
                  setIsOpen(false);
                  onNavigateToQuote();
                }}
                className="w-full flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-medium text-white bg-zinc-900 hover:bg-zinc-800 rounded-xl shadow-sm"
              >
                Get Custom Quote
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
