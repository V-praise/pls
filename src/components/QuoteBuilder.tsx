import React, { useState, useEffect } from 'react';
import { SERVICES_DATA, BUSINESS_SIZES, TIMELINES, FEATURE_PRICES } from '../servicesData';
import { ServiceId, QuoteConfig, QuoteEstimate, QuoteSubmission } from '../types';
import { Calculator, Check, CheckSquare, Square, ChevronRight, Download, RefreshCw, Send, CheckCircle2, Ticket } from 'lucide-react';

interface QuoteBuilderProps {
  selectedServiceId: ServiceId;
  onServiceIdChange: (id: ServiceId) => void;
  onNewSubmission: (submission: QuoteSubmission) => void;
}

export default function QuoteBuilder({
  selectedServiceId,
  onServiceIdChange,
  onNewSubmission
}: QuoteBuilderProps) {
  // Setup standard state
  const [businessSize, setBusinessSize] = useState<'startup' | 'growth' | 'enterprise'>('startup');
  const [timeline, setTimeline] = useState<'flexible' | 'standard' | 'rush'>('standard');
  const [selectedFeatures, setSelectedFeatures] = useState<string[]>([]);
  const [clientName, setClientName] = useState('');
  const [clientEmail, setClientEmail] = useState('');
  const [clientCompany, setClientCompany] = useState('');
  const [customNotes, setCustomNotes] = useState('');
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedQuote, setSubmittedQuote] = useState<QuoteSubmission | null>(null);

  // Grab selected service data
  const currentService = SERVICES_DATA.find(s => s.id === selectedServiceId) || SERVICES_DATA[0];

  // Whenever the service ID changes, reset the selected features to standard ones (price=0)
  useEffect(() => {
    // Select features that have a pricing multiplier of 0 (basic features included by default)
    const baseFeatures = currentService.features.filter(f => FEATURE_PRICES[f] === 0);
    setSelectedFeatures(baseFeatures);
  }, [selectedServiceId]);

  // Pricing Logic
  const calculateEstimate = (): QuoteEstimate => {
    const base = currentService.basePrice;
    
    // Sum premium features selected
    const featuresCost = selectedFeatures.reduce((total, feature) => {
      const price = FEATURE_PRICES[feature] || 0;
      return total + price;
    }, 0);

    const sizeMultiplier = BUSINESS_SIZES.find(b => b.id === businessSize)?.multiplier || 1.0;
    const timelineAdjustment = TIMELINES.find(t => t.id === timeline)?.multiplier || 1.0;

    // Formula: (base price + selected features) * size * timeline
    const calculatedPrice = Math.round((base + featuresCost) * sizeMultiplier * timelineAdjustment);

    return {
      config: {
        serviceId: selectedServiceId,
        businessSize,
        timeline,
        selectedFeatures,
        customNotes
      },
      calculatedPrice,
      breakdown: {
        base,
        sizeMultiplier,
        timelineAdjustment,
        featuresCost
      }
    };
  };

  const estimate = calculateEstimate();

  const handleFeatureToggle = (featureName: string) => {
    // Basic features that cost 0 should remain selected since they are default inclusions
    if (FEATURE_PRICES[featureName] === 0) return;

    if (selectedFeatures.includes(featureName)) {
      setSelectedFeatures(selectedFeatures.filter(f => f !== featureName));
    } else {
      setSelectedFeatures([...selectedFeatures, featureName]);
    }
  };

  const handleSubmitQuote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!clientName || !clientEmail) return;

    setIsSubmitting(true);

    // Simulate database write
    setTimeout(() => {
      const uniqueId = `NXF-${Math.floor(100000 + Math.random() * 900000)}`;
      const newSubmission: QuoteSubmission = {
        id: uniqueId,
        clientName,
        clientEmail,
        clientCompany,
        estimate,
        status: 'pending',
        createdAt: new Date().toISOString()
      };

      // Save to parent context / localStorage
      onNewSubmission(newSubmission);
      setSubmittedQuote(newSubmission);
      setIsSubmitting(false);

      // Scroll to ticket receipt view
      const element = document.getElementById('quote-estimator');
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }, 1000);
  };

  const resetForm = () => {
    setSubmittedQuote(null);
    setClientName('');
    setClientEmail('');
    setClientCompany('');
    setCustomNotes('');
    setBusinessSize('startup');
    setTimeline('standard');
    const baseFeatures = currentService.features.filter(f => FEATURE_PRICES[f] === 0);
    setSelectedFeatures(baseFeatures);
  };

  return (
    <section id="quote-estimator" className="py-24 bg-zinc-50 border-b border-zinc-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-mono font-semibold tracking-wider text-zinc-400 uppercase">
            Pricing Simulator
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight font-display text-zinc-950 mt-2 mb-4">
            Interactive Quote Estimator
          </h2>
          <p className="text-zinc-500 text-sm sm:text-base">
            Configure your technical needs, select customized premium features, and see an instant project projection. Zero sales pressure, transparent modular variables.
          </p>
        </div>

        {submittedQuote ? (
          /* SUCCESS STATE / TICKET RECEIPT VIEW */
          <div className="max-w-2xl mx-auto bg-white border border-zinc-200 rounded-3xl overflow-hidden shadow-xl animate-in fade-in zoom-in-95 duration-300">
            <div className="p-8 bg-zinc-950 text-white relative">
              <div className="absolute top-0 right-0 p-8 opacity-10">
                <Ticket className="w-36 h-36" />
              </div>
              <div className="flex items-center gap-3 mb-4">
                <CheckCircle2 className="w-8 h-8 text-white" />
                <span className="text-xs font-mono bg-white/20 px-2.5 py-1 rounded-full text-white uppercase tracking-wider">
                  Estimate Forged Successfully
                </span>
              </div>
              <h3 className="text-3xl font-bold font-display tracking-tight text-white mb-2">
                Nexaforge Digital Quote
              </h3>
              <p className="text-zinc-400 text-xs font-mono">
                TICKET ID: {submittedQuote.id} &bull; CREATED: {new Date(submittedQuote.createdAt).toLocaleString()}
              </p>
            </div>

            <div className="p-8 space-y-6">
              {/* Client Info Grid */}
              <div className="grid grid-cols-2 gap-4 pb-6 border-b border-zinc-100 text-sm">
                <div>
                  <span className="block text-zinc-400 font-mono text-xs uppercase">Prepared For</span>
                  <span className="font-semibold text-zinc-900">{submittedQuote.clientName}</span>
                </div>
                <div>
                  <span className="block text-zinc-400 font-mono text-xs uppercase">Email Address</span>
                  <span className="font-semibold text-zinc-900">{submittedQuote.clientEmail}</span>
                </div>
                {submittedQuote.clientCompany && (
                  <div className="col-span-2">
                    <span className="block text-zinc-400 font-mono text-xs uppercase">Company Name</span>
                    <span className="font-semibold text-zinc-900">{submittedQuote.clientCompany}</span>
                  </div>
                )}
              </div>

              {/* Estimate Breakdown */}
              <div className="space-y-3 pb-6 border-b border-zinc-100">
                <span className="block text-zinc-400 font-mono text-xs uppercase mb-2">Project Breakdown</span>
                
                <div className="flex justify-between text-sm">
                  <span className="text-zinc-600">Selected Core Service:</span>
                  <span className="font-medium text-zinc-900">{currentService.title}</span>
                </div>

                <div className="flex justify-between text-sm">
                  <span className="text-zinc-600">Base Cost ({currentService.timeframe}):</span>
                  <span className="font-medium text-zinc-900">${estimate.breakdown.base.toLocaleString()}</span>
                </div>

                <div className="flex justify-between text-sm">
                  <span className="text-zinc-600">Premium Modular Add-ons:</span>
                  <span className="font-medium text-zinc-900">+${estimate.breakdown.featuresCost.toLocaleString()}</span>
                </div>

                <div className="flex justify-between text-sm">
                  <span className="text-zinc-600">Company Scale Factor:</span>
                  <span className="font-medium text-zinc-900">x{estimate.breakdown.sizeMultiplier} ({BUSINESS_SIZES.find(b => b.id === businessSize)?.label})</span>
                </div>

                <div className="flex justify-between text-sm">
                  <span className="text-zinc-600">Project Timeline Adjuster:</span>
                  <span className="font-medium text-zinc-900">x{estimate.breakdown.timelineAdjustment} ({TIMELINES.find(t => t.id === timeline)?.label})</span>
                </div>
              </div>

              {/* Grand Total */}
              <div className="flex items-center justify-between p-6 bg-zinc-50 rounded-2xl border border-zinc-100">
                <div>
                  <span className="block text-zinc-400 font-mono text-[10px] uppercase tracking-wider">Estimated Investment</span>
                  <span className="text-3xl font-extrabold font-display text-zinc-950">
                    ${submittedQuote.estimate.calculatedPrice.toLocaleString()}
                  </span>
                  <span className="text-xs font-mono text-zinc-500 ml-1">
                    {selectedServiceId === 'smm' ? '/mo' : ' total'}
                  </span>
                </div>
                <div className="text-right text-xs text-zinc-400 font-mono">
                  <span>Subject to validation</span>
                </div>
              </div>

              {/* Ticket Footer Action */}
              <div className="flex flex-col sm:flex-row gap-3 pt-4">
                <button
                  onClick={() => window.print()}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-5 h-12 text-sm font-medium border border-zinc-200 bg-white hover:bg-zinc-50 rounded-xl text-zinc-800 transition-all cursor-pointer"
                >
                  <Download className="w-4 h-4" />
                  Print Estimate
                </button>
                <button
                  onClick={resetForm}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-5 h-12 text-sm font-medium text-white bg-zinc-900 hover:bg-zinc-800 rounded-xl shadow-md transition-all cursor-pointer"
                >
                  <RefreshCw className="w-4 h-4" />
                  Build New Estimate
                </button>
              </div>

              <p className="text-[11px] text-center text-zinc-400 leading-normal">
                An confirmation ticket was forged. Our engineering desk will review your details and reach out within 1 business day.
              </p>
            </div>
          </div>
        ) : (
          /* ACTIVE EDITABLE STATE */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Options Panel (8 columns desktop) */}
            <div className="lg:col-span-7 bg-white border border-zinc-200 rounded-3xl p-6 sm:p-8 space-y-8 shadow-sm">
              
              {/* Option 1: Choose Service */}
              <div>
                <label className="block text-sm font-semibold text-zinc-950 mb-3 font-display">
                  1. Select Digital Service
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {SERVICES_DATA.map((service) => (
                    <button
                      key={service.id}
                      type="button"
                      onClick={() => onServiceIdChange(service.id)}
                      className={`flex flex-col items-start p-4 rounded-xl border-2 text-left transition-all ${
                        selectedServiceId === service.id
                          ? 'border-zinc-900 bg-zinc-50/50 text-zinc-950 shadow-sm'
                          : 'border-zinc-200/70 hover:border-zinc-300 text-zinc-600'
                      }`}
                    >
                      <span className="text-sm font-bold tracking-tight mb-1">{service.title}</span>
                      <span className="text-[10px] font-mono text-zinc-400 uppercase">
                        ${service.basePrice.toLocaleString()} {service.id === 'smm' ? '/mo' : ''}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Option 2: Business Scale */}
              <div>
                <label className="block text-sm font-semibold text-zinc-950 mb-3 font-display">
                  2. Your Business / Project Scale
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {BUSINESS_SIZES.map((size) => (
                    <button
                      key={size.id}
                      type="button"
                      onClick={() => setBusinessSize(size.id as any)}
                      className={`flex flex-col items-start p-4 rounded-xl border-2 text-left transition-all ${
                        businessSize === size.id
                          ? 'border-zinc-900 bg-zinc-50/50 text-zinc-950 shadow-sm'
                          : 'border-zinc-200/70 hover:border-zinc-300 text-zinc-600'
                      }`}
                    >
                      <span className="text-xs font-mono text-zinc-400 uppercase mb-1">Scale Multiplier: {size.multiplier}x</span>
                      <span className="text-sm font-bold tracking-tight mb-1">{size.label}</span>
                      <span className="text-[10px] text-zinc-400 leading-tight">{size.description}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Option 3: Timeline Delivery */}
              <div>
                <label className="block text-sm font-semibold text-zinc-950 mb-3 font-display">
                  3. Requested Project Timeline
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {TIMELINES.map((time) => (
                    <button
                      key={time.id}
                      type="button"
                      onClick={() => setTimeline(time.id as any)}
                      className={`flex flex-col items-start p-4 rounded-xl border-2 text-left transition-all ${
                        timeline === time.id
                          ? 'border-zinc-900 bg-zinc-50/50 text-zinc-950 shadow-sm'
                          : 'border-zinc-200/70 hover:border-zinc-300 text-zinc-600'
                      }`}
                    >
                      <span className="text-xs font-mono text-zinc-400 uppercase mb-1">Timeline: {time.multiplier}x</span>
                      <span className="text-sm font-bold tracking-tight mb-1">{time.label}</span>
                      <span className="text-[10px] text-zinc-400 leading-tight">{time.description}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Option 4: Features Checklist */}
              <div>
                <div className="flex justify-between items-center mb-4">
                  <label className="block text-sm font-semibold text-zinc-950 font-display">
                    4. Select Core &amp; Premium Features
                  </label>
                  <span className="text-xs font-mono text-zinc-400">Custom inclusions</span>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {currentService.features.map((feature) => {
                    const price = FEATURE_PRICES[feature] || 0;
                    const isSelected = selectedFeatures.includes(feature);
                    const isDefault = price === 0;

                    return (
                      <div
                        key={feature}
                        onClick={() => handleFeatureToggle(feature)}
                        className={`flex items-start gap-3 p-3.5 rounded-xl border text-left transition-all duration-150 ${
                          isDefault 
                            ? 'bg-zinc-50 border-zinc-200 text-zinc-700 cursor-not-allowed opacity-85'
                            : isSelected
                            ? 'border-zinc-950 bg-zinc-50/25 text-zinc-950 cursor-pointer shadow-xs'
                            : 'border-zinc-200 hover:border-zinc-300 text-zinc-600 cursor-pointer'
                        }`}
                      >
                        <div className="mt-0.5">
                          {isSelected ? (
                            <CheckSquare className="w-4 h-4 text-zinc-900 shrink-0" />
                          ) : (
                            <Square className="w-4 h-4 text-zinc-300 shrink-0" />
                          )}
                        </div>
                        <div className="flex-grow">
                          <p className="text-xs font-semibold leading-snug">{feature}</p>
                          <span className="text-[10px] font-mono text-zinc-400 block mt-1">
                            {isDefault ? 'Included in Base Price' : `+$${price.toLocaleString()}`}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Price Preview & Submit Form (5 columns desktop) */}
            <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-28">
              
              {/* Dynamic Price Box */}
              <div className="bg-zinc-950 text-white rounded-3xl p-6 sm:p-8 shadow-xl relative overflow-hidden">
                <div className="absolute top-0 right-0 p-8 opacity-5">
                  <Calculator className="w-44 h-44" />
                </div>

                <span className="text-[10px] font-mono tracking-widest text-zinc-400 uppercase block mb-1">
                  Estimated Investment
                </span>
                
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl sm:text-5xl font-extrabold font-display tracking-tight text-white">
                    ${estimate.calculatedPrice.toLocaleString()}
                  </span>
                  <span className="text-sm font-mono text-zinc-400">
                    {selectedServiceId === 'smm' ? '/mo' : ' total'}
                  </span>
                </div>

                <p className="text-xs text-zinc-400 font-mono mt-3">
                  Includes {selectedFeatures.length} features for a {BUSINESS_SIZES.find(b => b.id === businessSize)?.label.split(' / ')[0]} scale project.
                </p>

                {/* Technical stats in blackbox */}
                <div className="mt-6 pt-5 border-t border-zinc-800 grid grid-cols-2 gap-3 text-[11px] font-mono text-zinc-400">
                  <div>
                    <span className="block text-zinc-500 text-[10px] uppercase">Service Base</span>
                    <span>${estimate.breakdown.base.toLocaleString()}</span>
                  </div>
                  <div>
                    <span className="block text-zinc-500 text-[10px] uppercase">Add-ons Cost</span>
                    <span>${estimate.breakdown.featuresCost > 0 ? `+$${estimate.breakdown.featuresCost.toLocaleString()}` : '$0'}</span>
                  </div>
                </div>
              </div>

              {/* Inquiry details form to forge receipt */}
              <div className="bg-white border border-zinc-200 rounded-3xl p-6 sm:p-8 shadow-sm space-y-4">
                <h3 className="text-md font-bold text-zinc-950 font-display">
                  Lock-in this Price Estimate
                </h3>
                <p className="text-xs text-zinc-400">
                  Please submit your basic details below to lock-in this price estimate. We will generate a formal proposal with standard SLA.
                </p>

                <form onSubmit={handleSubmitQuote} className="space-y-4 pt-2">
                  <div>
                    <label htmlFor="quote-name" className="block text-xs font-mono uppercase tracking-wider text-zinc-400 mb-1.5">
                      Your Full Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="quote-name"
                      type="text"
                      required
                      value={clientName}
                      onChange={(e) => setClientName(e.target.value)}
                      placeholder="e.g. Alexis Carter"
                      className="w-full h-11 px-4 rounded-xl text-sm border border-zinc-200 focus:outline-zinc-900 bg-zinc-50/50"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="quote-email" className="block text-xs font-mono uppercase tracking-wider text-zinc-400 mb-1.5">
                        Your Email <span className="text-red-500">*</span>
                      </label>
                      <input
                        id="quote-email"
                        type="email"
                        required
                        value={clientEmail}
                        onChange={(e) => setClientEmail(e.target.value)}
                        placeholder="alexis@brand.com"
                        className="w-full h-11 px-4 rounded-xl text-sm border border-zinc-200 focus:outline-zinc-900 bg-zinc-50/50"
                      />
                    </div>
                    <div>
                      <label htmlFor="quote-company" className="block text-xs font-mono uppercase tracking-wider text-zinc-400 mb-1.5">
                        Company Name
                      </label>
                      <input
                        id="quote-company"
                        type="text"
                        value={clientCompany}
                        onChange={(e) => setClientCompany(e.target.value)}
                        placeholder="e.g. Acme Corp"
                        className="w-full h-11 px-4 rounded-xl text-sm border border-zinc-200 focus:outline-zinc-900 bg-zinc-50/50"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="quote-notes" className="block text-xs font-mono uppercase tracking-wider text-zinc-400 mb-1.5">
                      Specific Inquiries / Tech Stack Requirements
                    </label>
                    <textarea
                      id="quote-notes"
                      rows={2}
                      value={customNotes}
                      onChange={(e) => setCustomNotes(e.target.value)}
                      placeholder="Briefly describe your systems integration or desired KPIs..."
                      className="w-full p-4 rounded-xl text-sm border border-zinc-200 focus:outline-zinc-900 bg-zinc-50/50 resize-none"
                    />
                  </div>

                  <button
                    id="quote-submit-btn"
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full h-12 rounded-xl text-sm font-medium text-white bg-zinc-900 hover:bg-zinc-800 disabled:bg-zinc-300 flex items-center justify-center gap-2 transition-all cursor-pointer shadow-sm"
                  >
                    {isSubmitting ? (
                      <>
                        <RefreshCw className="w-4 h-4 animate-spin" />
                        Forging Estimate...
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        Generate &amp; Submit Estimate
                      </>
                    )}
                  </button>
                </form>
              </div>

            </div>

          </div>
        )}

      </div>
    </section>
  );
}
