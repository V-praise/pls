import React, { useState } from 'react';
import { QuoteSubmission, ContactInquiry } from '../types';
import { Search, Mail, FileText, Trash2, Calendar, ShieldAlert, Cpu, CheckSquare, MessageSquare, Terminal } from 'lucide-react';

interface SubmissionsInboxProps {
  quotes: QuoteSubmission[];
  inquiries: ContactInquiry[];
  onDeleteQuote: (id: string) => void;
  onDeleteInquiry: (id: string) => void;
}

export default function SubmissionsInbox({
  quotes,
  inquiries,
  onDeleteQuote,
  onDeleteInquiry
}: SubmissionsInboxProps) {
  const [activeTab, setActiveTab] = useState<'quotes' | 'inquiries'>('quotes');
  const [searchQuery, setSearchQuery] = useState('');

  // Filter systems
  const filteredQuotes = quotes.filter(quote => {
    const query = searchQuery.toLowerCase();
    return (
      quote.clientName.toLowerCase().includes(query) ||
      (quote.clientEmail && quote.clientEmail.toLowerCase().includes(query)) ||
      (quote.clientCompany && quote.clientCompany.toLowerCase().includes(query)) ||
      quote.id.toLowerCase().includes(query)
    );
  });

  const filteredInquiries = inquiries.filter(inq => {
    const query = searchQuery.toLowerCase();
    return (
      inq.name.toLowerCase().includes(query) ||
      inq.email.toLowerCase().includes(query) ||
      (inq.company && inq.company.toLowerCase().includes(query)) ||
      inq.message.toLowerCase().includes(query) ||
      inq.id.toLowerCase().includes(query)
    );
  });

  return (
    <section id="submissions-inbox" className="py-24 bg-zinc-50 border-b border-zinc-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div>
            <span className="text-xs font-mono font-semibold tracking-wider text-zinc-400 uppercase">
              Operations Center
            </span>
            <h2 className="text-3xl font-bold tracking-tight font-display text-zinc-950 mt-1">
              Client Submission Tracker
            </h2>
            <p className="text-zinc-500 text-sm mt-1">
              Inspect submitted interactive estimates and general contact logs saved securely in browser memory.
            </p>
          </div>

          {/* Tab buttons & search */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              id="btn-tab-quotes"
              onClick={() => { setActiveTab('quotes'); setSearchQuery(''); }}
              className={`px-4 h-10 rounded-xl text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer ${
                activeTab === 'quotes'
                  ? 'bg-zinc-950 text-white'
                  : 'bg-white text-zinc-600 border border-zinc-200 hover:bg-zinc-100'
              }`}
            >
              Custom Quotes ({quotes.length})
            </button>
            <button
              id="btn-tab-inquiries"
              onClick={() => { setActiveTab('inquiries'); setSearchQuery(''); }}
              className={`px-4 h-10 rounded-xl text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer ${
                activeTab === 'inquiries'
                  ? 'bg-zinc-950 text-white'
                  : 'bg-white text-zinc-600 border border-zinc-200 hover:bg-zinc-100'
              }`}
            >
              Contact Messages ({inquiries.length})
            </button>
          </div>
        </div>

        {/* Filter Input */}
        <div className="relative mb-6 max-w-md">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
          <input
            id="submission-search"
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={`Search ${activeTab === 'quotes' ? 'quotes' : 'messages'} by name, email, or company...`}
            className="w-full h-11 pl-10 pr-4 rounded-xl text-sm border border-zinc-200 bg-white focus:outline-zinc-900"
          />
        </div>

        {/* Quotes Tab Grid */}
        {activeTab === 'quotes' && (
          filteredQuotes.length === 0 ? (
            <div className="bg-white border border-zinc-200 rounded-3xl p-12 text-center text-zinc-500">
              <FileText className="w-12 h-12 text-zinc-300 mx-auto mb-3" />
              <p className="text-sm font-medium">No custom quotes matching query.</p>
              <p className="text-xs text-zinc-400 mt-1">Try calculating an estimate in the pricing simulator above.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredQuotes.map((quote) => (
                <div
                  key={quote.id}
                  className="bg-white border border-zinc-200 rounded-3xl overflow-hidden shadow-xs hover:shadow-md transition-all flex flex-col justify-between"
                >
                  {/* Top Panel */}
                  <div className="p-6 pb-4 bg-zinc-50/70 border-b border-zinc-100 flex items-center justify-between">
                    <div>
                      <span className="text-[10px] font-mono text-zinc-400 block uppercase">Estimate ID</span>
                      <span className="font-mono font-bold text-xs text-zinc-800">{quote.id}</span>
                    </div>
                    <button
                      onClick={() => onDeleteQuote(quote.id)}
                      className="p-2 hover:bg-red-50 text-zinc-400 hover:text-red-500 rounded-lg transition-colors cursor-pointer"
                      title="Delete Quote Submission"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Body Content */}
                  <div className="p-6 space-y-4 flex-grow">
                    <div className="grid grid-cols-2 gap-2 text-xs">
                      <div>
                        <span className="text-zinc-400 block font-mono uppercase text-[9px]">Client Name</span>
                        <span className="font-semibold text-zinc-950">{quote.clientName}</span>
                      </div>
                      <div>
                        <span className="text-zinc-400 block font-mono uppercase text-[9px]">Company</span>
                        <span className="font-semibold text-zinc-950">{quote.clientCompany || 'N/A'}</span>
                      </div>
                      <div className="col-span-2 mt-1">
                        <span className="text-zinc-400 block font-mono uppercase text-[9px]">Email Contact</span>
                        <a href={`mailto:${quote.clientEmail}`} className="font-medium text-zinc-800 hover:underline">{quote.clientEmail}</a>
                      </div>
                    </div>

                    <div className="border-t border-zinc-100 pt-3 text-xs">
                      <div className="flex justify-between items-center text-zinc-600 mb-1.5">
                        <span>Configured Service:</span>
                        <span className="font-bold text-zinc-900">
                          {quote.estimate.config.serviceId === 'webdev' && 'Website Dev'}
                          {quote.estimate.config.serviceId === 'smm' && 'Social Media Marketing'}
                          {quote.estimate.config.serviceId === 'seo' && 'SEO Optimization'}
                        </span>
                      </div>

                      <div className="flex justify-between items-center text-zinc-600 mb-1.5">
                        <span>Business Scale:</span>
                        <span className="font-medium text-zinc-900 uppercase font-mono text-[10px]">
                          {quote.estimate.config.businessSize}
                        </span>
                      </div>

                      <div className="flex justify-between items-center text-zinc-600">
                        <span>Timeline Requested:</span>
                        <span className="font-medium text-zinc-900 uppercase font-mono text-[10px]">
                          {quote.estimate.config.timeline}
                        </span>
                      </div>
                    </div>

                    {quote.estimate.config.selectedFeatures.length > 0 && (
                      <div className="border-t border-zinc-100 pt-3">
                        <span className="text-zinc-400 block font-mono uppercase text-[9px] mb-1">Add-ons Configured</span>
                        <div className="flex flex-wrap gap-1">
                          {quote.estimate.config.selectedFeatures.map((feat) => (
                            <span key={feat} className="text-[10px] bg-zinc-100 text-zinc-700 px-2 py-0.5 rounded font-medium">
                              {feat}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    {quote.estimate.config.customNotes && (
                      <div className="border-t border-zinc-100 pt-3 text-xs">
                        <span className="text-zinc-400 block font-mono uppercase text-[9px]">Notes</span>
                        <p className="text-zinc-600 mt-1 leading-normal italic">
                          "{quote.estimate.config.customNotes}"
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Total Tag Footer */}
                  <div className="p-5 border-t border-zinc-100 bg-zinc-950 text-white rounded-b-3xl flex items-center justify-between">
                    <div className="flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-zinc-400" />
                      <span className="text-[10px] font-mono text-zinc-400">
                        {new Date(quote.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                    <span className="font-display font-extrabold text-lg">
                      ${quote.estimate.calculatedPrice.toLocaleString()}
                      <span className="text-[10px] font-mono font-normal text-zinc-400 ml-0.5">
                        {quote.estimate.config.serviceId === 'smm' ? '/mo' : ''}
                      </span>
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )
        )}

        {/* Inquiries Tab Grid */}
        {activeTab === 'inquiries' && (
          filteredInquiries.length === 0 ? (
            <div className="bg-white border border-zinc-200 rounded-3xl p-12 text-center text-zinc-500">
              <Mail className="w-12 h-12 text-zinc-300 mx-auto mb-3" />
              <p className="text-sm font-medium">No contact inquiries matching query.</p>
              <p className="text-xs text-zinc-400 mt-1">Try submitting a message in the general contact desk above.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredInquiries.map((inq) => (
                <div
                  key={inq.id}
                  className="bg-white border border-zinc-200 rounded-2xl p-6 shadow-xs flex flex-col md:flex-row gap-6 justify-between items-start"
                >
                  {/* Left Side: Client profile */}
                  <div className="md:w-1/3 space-y-3 shrink-0">
                    <div className="flex items-center justify-between">
                      <span className="text-[9px] font-mono text-zinc-400 uppercase tracking-wider bg-zinc-100 px-2 py-0.5 rounded">
                        {inq.id}
                      </span>
                      <span className="text-[10px] text-zinc-400 font-mono">
                        {new Date(inq.createdAt).toLocaleDateString()}
                      </span>
                    </div>

                    <div>
                      <h4 className="font-semibold text-zinc-900 text-sm leading-tight">{inq.name}</h4>
                      {inq.company && <span className="text-xs font-medium text-zinc-500">{inq.company}</span>}
                    </div>

                    <div className="text-xs text-zinc-600">
                      <a href={`mailto:${inq.email}`} className="underline hover:text-zinc-900">{inq.email}</a>
                    </div>

                    <div className="pt-1.5">
                      <span className="text-[10px] font-mono uppercase bg-zinc-900 text-white px-2.5 py-1 rounded-full">
                        {inq.serviceId === 'general' ? 'General Help' : `Service: ${inq.serviceId.toUpperCase()}`}
                      </span>
                    </div>
                  </div>

                  {/* Right Side: Message & Action */}
                  <div className="flex-grow flex flex-col justify-between h-full space-y-4">
                    <div className="bg-zinc-50 p-4 rounded-xl text-xs text-zinc-700 leading-relaxed italic">
                      "{inq.message}"
                    </div>

                    <div className="flex items-center justify-end gap-2 self-end">
                      <button
                        onClick={() => onDeleteInquiry(inq.id)}
                        className="p-2 hover:bg-red-50 text-zinc-400 hover:text-red-500 rounded-lg transition-colors cursor-pointer"
                        title="Delete inquiry"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )
        )}

      </div>
    </section>
  );
}
