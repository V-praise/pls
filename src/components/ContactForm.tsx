import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, RefreshCw, CheckCircle2 } from 'lucide-react';
import { ContactInquiry, ServiceId } from '../types';

interface ContactFormProps {
  onNewInquiry: (inquiry: ContactInquiry) => void;
}

export default function ContactForm({ onNewInquiry }: ContactFormProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [serviceId, setServiceId] = useState<ServiceId | 'general'>('general');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) return;

    setIsSubmitting(true);

    // Simulate submission to server
    setTimeout(() => {
      const uniqueId = `INQ-${Math.floor(100000 + Math.random() * 900000)}`;
      const newInquiry: ContactInquiry = {
        id: uniqueId,
        name,
        email,
        company,
        serviceId,
        message,
        status: 'unread',
        createdAt: new Date().toISOString()
      };

      onNewInquiry(newInquiry);
      setIsSubmitting(false);
      setIsSuccess(true);

      // Reset form fields
      setName('');
      setEmail('');
      setCompany('');
      setServiceId('general');
      setMessage('');
    }, 1000);
  };

  return (
    <section id="contact-us" className="py-24 bg-white border-b border-zinc-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-mono font-semibold tracking-wider text-zinc-400 uppercase">
            Get In Touch
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight font-display text-zinc-950 mt-2 mb-4">
            Connect With Our Engineering Desk
          </h2>
          <p className="text-zinc-500 text-sm sm:text-base">
            Have general inquiries or custom specifications? Reach out below. Our operations team is active Monday through Friday, 9:00 AM to 6:00 PM.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Contact Details (5 cols) */}
          <div className="lg:col-span-5 bg-zinc-950 text-white rounded-3xl p-8 sm:p-10 flex flex-col justify-between relative overflow-hidden shadow-lg">
            {/* Design accents */}
            <div className="absolute top-0 right-0 p-12 opacity-5 pointer-events-none">
              <Mail className="w-56 h-56" />
            </div>

            <div className="space-y-8">
              <div>
                <h3 className="text-xl font-bold font-display text-white mb-2">
                  Nexaforge HQ
                </h3>
                <p className="text-zinc-400 text-sm leading-normal">
                  Our systems development and campaign design centers are centralized for collaborative agile workflows.
                </p>
              </div>

              {/* Direct Channels */}
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <span className="block text-xs font-mono uppercase tracking-wider text-zinc-400">Direct Desk</span>
                    <a href="mailto:hello@nexaforge.com" className="text-sm font-semibold hover:text-zinc-300 transition-colors">
                      hello@nexaforge.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <span className="block text-xs font-mono uppercase tracking-wider text-zinc-400">Operations Hotline</span>
                    <a href="tel:+18005553028" className="text-sm font-semibold hover:text-zinc-300 transition-colors">
                      +1 (800) 555-3028
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <span className="block text-xs font-mono uppercase tracking-wider text-zinc-400">Design Hub</span>
                    <span className="text-sm text-zinc-200">
                      100 Pine Street, Suite 450<br />San Francisco, CA 94111
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Response Pledge badge */}
            <div className="mt-12 pt-8 border-t border-zinc-800 text-xs text-zinc-400 font-mono">
              <span className="text-white block font-semibold mb-1">Nexaforge Response SLA:</span>
              <span>All authorized contact form submissions are triaged and answered in under 12 hours.</span>
            </div>
          </div>

          {/* Form Element (7 cols) */}
          <div className="lg:col-span-7 bg-zinc-50 border border-zinc-200 rounded-3xl p-6 sm:p-8 shadow-sm">
            {isSuccess ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-12 px-4 space-y-4 animate-in fade-in zoom-in-95 duration-200">
                <div className="w-16 h-16 rounded-2xl bg-zinc-950 text-white flex items-center justify-center shadow">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-bold font-display text-zinc-950">
                  Inquiry Dispatched Successfully
                </h3>
                <p className="text-sm text-zinc-500 max-w-md">
                  Thank you for reaching out to Nexaforge. Your transmission was cataloged securely in our systems. Our engineering lead will review it and reply shortly.
                </p>
                <button
                  onClick={() => setIsSuccess(false)}
                  className="mt-4 px-5 h-11 text-xs font-mono font-semibold uppercase tracking-wider bg-zinc-900 hover:bg-zinc-800 text-white rounded-xl shadow-sm transition-all"
                >
                  Submit Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="contact-name" className="block text-xs font-mono uppercase tracking-wider text-zinc-400 mb-1.5">
                      Your Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Alexis Carter"
                      className="w-full h-11 px-4 rounded-xl text-sm border border-zinc-200 focus:outline-zinc-900 bg-white"
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-email" className="block text-xs font-mono uppercase tracking-wider text-zinc-400 mb-1.5">
                      Email Address <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="alexis@brand.com"
                      className="w-full h-11 px-4 rounded-xl text-sm border border-zinc-200 focus:outline-zinc-900 bg-white"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="contact-company" className="block text-xs font-mono uppercase tracking-wider text-zinc-400 mb-1.5">
                      Company / Organization
                    </label>
                    <input
                      id="contact-company"
                      type="text"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="e.g. Acme Corp"
                      className="w-full h-11 px-4 rounded-xl text-sm border border-zinc-200 focus:outline-zinc-900 bg-white"
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-service" className="block text-xs font-mono uppercase tracking-wider text-zinc-400 mb-1.5">
                      Primary Service Interest
                    </label>
                    <select
                      id="contact-service"
                      value={serviceId}
                      onChange={(e) => setServiceId(e.target.value as any)}
                      className="w-full h-11 px-3.5 rounded-xl text-sm border border-zinc-200 focus:outline-zinc-900 bg-white"
                    >
                      <option value="general">General Inquiries / Collaborations</option>
                      <option value="webdev">Website Engineering &amp; Apps</option>
                      <option value="smm">Social Media Campaigns</option>
                      <option value="seo">SEO Audit &amp; Content Strategy</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-xs font-mono uppercase tracking-wider text-zinc-400 mb-1.5">
                    Your Message <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    required
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Describe your current systems bottleneck, business goals, or digital scope specifications..."
                    className="w-full p-4 rounded-xl text-sm border border-zinc-200 focus:outline-zinc-900 bg-white resize-none"
                  />
                </div>

                <button
                  id="contact-submit-btn"
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full h-12 rounded-xl text-sm font-medium text-white bg-zinc-900 hover:bg-zinc-800 disabled:bg-zinc-300 flex items-center justify-center gap-2 transition-all cursor-pointer shadow-sm"
                >
                  {isSubmitting ? (
                    <>
                      <RefreshCw className="w-4 h-4 animate-spin" />
                      Dispatching Message...
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      Send Secure Message
                    </>
                  )}
                </button>
              </form>
            )}
          </div>

        </div>

      </div>
    </section>
  );
}
