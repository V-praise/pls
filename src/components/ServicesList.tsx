import React from 'react';
import { SERVICES_DATA } from '../servicesData';
import { Code, Megaphone, TrendingUp, CheckCircle, ArrowRight, Shield } from 'lucide-react';
import { ServiceId } from '../types';

interface ServicesListProps {
  onSelectServiceForQuote: (serviceId: ServiceId) => void;
}

export default function ServicesList({ onSelectServiceForQuote }: ServicesListProps) {
  
  // Dynamic Icon Mapping helper
  const renderIcon = (iconName: string) => {
    const iconClass = "w-6 h-6 text-zinc-900";
    switch (iconName) {
      case 'Code':
        return <Code className={iconClass} />;
      case 'Megaphone':
        return <Megaphone className={iconClass} />;
      case 'TrendingUp':
        return <TrendingUp className={iconClass} />;
      default:
        return <Shield className={iconClass} />;
    }
  };

  return (
    <section id="services" className="py-24 bg-white border-b border-zinc-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-mono font-semibold tracking-wider text-zinc-400 uppercase">
            What We Do
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight font-display text-zinc-950 mt-2 mb-4">
            Forging Premium Digital Services
          </h2>
          <p className="text-zinc-500 text-lg">
            We don't offer generic templates or one-size-fits-all programs. We build custom assets, tailored campaigns, and high-quality infrastructures built exclusively to grow your business.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {SERVICES_DATA.map((service) => (
            <div
              key={service.id}
              className="flex flex-col bg-zinc-50 border border-zinc-200/80 rounded-3xl p-8 hover:border-zinc-400 hover:shadow-lg transition-all duration-300 relative group"
            >
              {/* Icon & Timeframe */}
              <div className="flex items-center justify-between mb-8">
                <div className="w-12 h-12 rounded-2xl bg-white border border-zinc-200/80 flex items-center justify-center shadow-sm">
                  {renderIcon(service.iconName)}
                </div>
                <span className="text-xs font-mono font-medium text-zinc-500 px-3 py-1 rounded-full bg-white border border-zinc-200/50">
                  {service.timeframe}
                </span>
              </div>

              {/* Title & Description */}
              <div className="mb-6 flex-grow">
                <h3 className="text-xl font-bold font-display text-zinc-950 mb-1 group-hover:text-zinc-900">
                  {service.title}
                </h3>
                <p className="text-xs text-zinc-400 font-mono tracking-wide uppercase mb-3">
                  {service.tagline}
                </p>
                <p className="text-sm text-zinc-600 leading-relaxed">
                  {service.description}
                </p>
              </div>

              {/* Feature List */}
              <div className="border-t border-zinc-200/60 pt-6 mb-8">
                <h4 className="text-xs font-mono tracking-wider text-zinc-400 uppercase mb-4">
                  Key Capabilities Included:
                </h4>
                <ul className="space-y-3">
                  {service.features.slice(0, 4).map((feature, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-zinc-700">
                      <CheckCircle className="w-4 h-4 text-zinc-900 shrink-0 mt-0.5" />
                      <span className="text-xs font-medium leading-normal">{feature}</span>
                    </li>
                  ))}
                  {service.features.length > 4 && (
                    <li className="text-xs font-mono text-zinc-400 pl-6">
                      + {service.features.length - 4} advanced features available in builder
                    </li>
                  )}
                </ul>
              </div>

              {/* Pricing & CTA */}
              <div className="mt-auto border-t border-zinc-200/60 pt-6">
                <div className="flex items-baseline justify-between mb-5">
                  <span className="text-xs font-mono text-zinc-400">Starting at</span>
                  <div className="text-right">
                    <span className="text-2xl font-bold font-display text-zinc-950">
                      ${service.basePrice.toLocaleString()}
                    </span>
                    <span className="text-xs text-zinc-400 font-mono ml-0.5">
                      {service.id === 'smm' ? '/mo' : ''}
                    </span>
                  </div>
                </div>

                <button
                  id={`btn-customize-${service.id}`}
                  onClick={() => onSelectServiceForQuote(service.id)}
                  className="w-full h-12 rounded-xl text-sm font-medium border border-zinc-300 bg-white hover:bg-zinc-50 text-zinc-800 flex items-center justify-center gap-2 group transition-all duration-200 cursor-pointer"
                >
                  Configure Quote
                  <ArrowRight className="w-4 h-4 text-zinc-400 group-hover:text-zinc-900 group-hover:translate-x-1 transition-all" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Dynamic Highlight Card */}
        <div className="mt-16 rounded-3xl bg-zinc-950 p-8 sm:p-12 text-white relative overflow-hidden shadow-xl">
          {/* Subtle decoration grid */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:2rem_2rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-30 pointer-events-none" />
          
          <div className="relative z-10 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            <div className="md:col-span-8">
              <span className="text-xs font-mono tracking-wider text-zinc-400 uppercase">
                The Nexaforge Process
              </span>
              <h3 className="text-2xl sm:text-3xl font-bold font-display mt-2 mb-4 text-white">
                How we help grow your business 3x faster
              </h3>
              <p className="text-zinc-300 text-sm sm:text-base leading-relaxed max-w-2xl">
                We align each technical asset with real business KPIs. By pairing pixel-perfect React development with aggressive SEO and conversion marketing, we build an automated lead generation ecosystem for your brand.
              </p>
            </div>
            <div className="md:col-span-4 flex justify-start md:justify-end">
              <button
                onClick={() => onSelectServiceForQuote('webdev')}
                className="inline-flex items-center justify-center gap-2 px-6 h-12 rounded-xl bg-white hover:bg-zinc-100 text-zinc-950 font-medium text-sm transition-all duration-200 cursor-pointer"
              >
                Try the Quote Estimator
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
