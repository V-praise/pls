import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import ServicesList from './components/ServicesList';
import QuoteBuilder from './components/QuoteBuilder';
import ContactForm from './components/ContactForm';
import SubmissionsInbox from './components/SubmissionsInbox';
import Footer from './components/Footer';
import { ServiceId, QuoteSubmission, ContactInquiry } from './types';

// Seed initial values for interactive showcase
const INITIAL_QUOTES: QuoteSubmission[] = [
  {
    id: 'NXF-832104',
    clientName: 'Alexis Carter',
    clientEmail: 'alexis.carter@brand.com',
    clientCompany: 'Tesla Retail Systems',
    status: 'pending',
    createdAt: new Date(Date.now() - 3600000 * 4).toISOString(), // 4 hours ago
    estimate: {
      config: {
        serviceId: 'webdev',
        businessSize: 'enterprise',
        timeline: 'rush',
        selectedFeatures: [
          'Custom Responsive Design',
          'Advanced Interactive Motion Animations',
          'Full E-Commerce Setup & Payments',
          'Dynamic CMS (Content Management)',
          'Enterprise-grade Security & SSL'
        ]
      },
      calculatedPrice: 13000,
      breakdown: {
        base: 2500,
        sizeMultiplier: 2.0,
        timelineAdjustment: 1.3,
        featuresCost: 2500
      }
    }
  },
  {
    id: 'NXF-219804',
    clientName: 'Mark Rogers',
    clientEmail: 'm.rogers@spotify.com',
    clientCompany: 'Spotify Live Stream',
    status: 'reviewed',
    createdAt: new Date(Date.now() - 3600000 * 24).toISOString(), // 1 day ago
    estimate: {
      config: {
        serviceId: 'smm',
        businessSize: 'growth',
        timeline: 'standard',
        selectedFeatures: [
          'Multi-Platform Management (3 Social Channels)',
          'Custom Graphic Templates & Brand Assets',
          'Reels, TikTok, & Video Editing',
          'Weekly Interactive Analytics Reports',
          'Paid Ad Campaign Strategy & Budgeting'
        ]
      },
      calculatedPrice: 3780,
      breakdown: {
        base: 1200,
        sizeMultiplier: 1.4,
        timelineAdjustment: 1.0,
        featuresCost: 1500
      }
    }
  }
];

const INITIAL_INQUIRIES: ContactInquiry[] = [
  {
    id: 'INQ-720491',
    name: 'Sarah Vance',
    email: 's.vance@nike.com',
    company: 'Nike Run Club',
    serviceId: 'seo',
    message: 'We need an intensive keywords and competitor technical audit before launching our winter series. Please let us know if your desk has immediate capacity.',
    status: 'unread',
    createdAt: new Date(Date.now() - 3600000 * 1).toISOString() // 1 hour ago
  },
  {
    id: 'INQ-108294',
    name: 'Liam Thorne',
    email: 'l.thorne@stripe.com',
    company: 'Stripe Billing',
    serviceId: 'webdev',
    message: 'Looking to deploy a premium static campaign microsite for our upcoming dashboard billing upgrades. Needs top-tier performance rankings and lightweight web layout.',
    status: 'read',
    createdAt: new Date(Date.now() - 3600000 * 18).toISOString() // 18 hours ago
  }
];

export default function App() {
  const [selectedServiceId, setSelectedServiceId] = useState<ServiceId>('webdev');
  const [quotes, setQuotes] = useState<QuoteSubmission[]>([]);
  const [inquiries, setInquiries] = useState<ContactInquiry[]>([]);

  // Hydrate states from LocalStorage or Fallbacks
  useEffect(() => {
    const savedQuotes = localStorage.getItem('nexaforge_quotes');
    const savedInquiries = localStorage.getItem('nexaforge_inquiries');

    if (savedQuotes) {
      try {
        setQuotes(JSON.parse(savedQuotes));
      } catch (e) {
        setQuotes(INITIAL_QUOTES);
      }
    } else {
      setQuotes(INITIAL_QUOTES);
      localStorage.setItem('nexaforge_quotes', JSON.stringify(INITIAL_QUOTES));
    }

    if (savedInquiries) {
      try {
        setInquiries(JSON.parse(savedInquiries));
      } catch (e) {
        setInquiries(INITIAL_INQUIRIES);
      }
    } else {
      setInquiries(INITIAL_INQUIRIES);
      localStorage.setItem('nexaforge_inquiries', JSON.stringify(INITIAL_INQUIRIES));
    }
  }, []);

  // Sync to LocalStorage
  const updateQuotes = (newQuotes: QuoteSubmission[]) => {
    setQuotes(newQuotes);
    localStorage.setItem('nexaforge_quotes', JSON.stringify(newQuotes));
  };

  const updateInquiries = (newInquiries: ContactInquiry[]) => {
    setInquiries(newInquiries);
    localStorage.setItem('nexaforge_inquiries', JSON.stringify(newInquiries));
  };

  // Add submissions handlers
  const handleNewQuoteSubmission = (submission: QuoteSubmission) => {
    const updated = [submission, ...quotes];
    updateQuotes(updated);
  };

  const handleNewInquirySubmission = (inquiry: ContactInquiry) => {
    const updated = [inquiry, ...inquiries];
    updateInquiries(updated);
  };

  // Deletion handlers
  const handleDeleteQuote = (id: string) => {
    const updated = quotes.filter(q => q.id !== id);
    updateQuotes(updated);
  };

  const handleDeleteInquiry = (id: string) => {
    const updated = inquiries.filter(i => i.id !== id);
    updateInquiries(updated);
  };

  // Select service for quote and scroll directly down to the estimator
  const handleSelectServiceForQuote = (serviceId: ServiceId) => {
    setSelectedServiceId(serviceId);
    
    // Smooth scroll down to the builder
    const element = document.getElementById('quote-estimator');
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

  // Scroll Helpers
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
    <div className="min-h-screen flex flex-col bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100">
      
      {/* Header */}
      <Header
        onNavigateToQuote={() => scrollToSection('quote-estimator')}
        onNavigateToContact={() => scrollToSection('contact-us')}
        onNavigateToInbox={() => scrollToSection('submissions-inbox')}
        inboxCount={quotes.length + inquiries.length}
      />

      {/* Hero section */}
      <Hero
        onNavigateToQuote={() => scrollToSection('quote-estimator')}
        onNavigateToContact={() => scrollToSection('contact-us')}
      />

      {/* Digital Services List */}
      <ServicesList onSelectServiceForQuote={handleSelectServiceForQuote} />

      {/* Interactive Quote Estimator Calculator */}
      <QuoteBuilder
        selectedServiceId={selectedServiceId}
        onServiceIdChange={setSelectedServiceId}
        onNewSubmission={handleNewQuoteSubmission}
      />

      {/* General Contact Form Desk */}
      <ContactForm onNewInquiry={handleNewInquirySubmission} />

      {/* Submission Logs Dashboard (Inbox Tracker) */}
      <SubmissionsInbox
        quotes={quotes}
        inquiries={inquiries}
        onDeleteQuote={handleDeleteQuote}
        onDeleteInquiry={handleDeleteInquiry}
      />

      {/* Footer */}
      <Footer
        onNavigateToQuote={() => scrollToSection('quote-estimator')}
        onNavigateToContact={() => scrollToSection('contact-us')}
      />

    </div>
  );
}
