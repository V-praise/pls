import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, ArrowRight, CheckCircle, TrendingUp, Cpu, Globe } from 'lucide-react';

interface HeroProps {
  onNavigateToQuote: () => void;
  onNavigateToContact: () => void;
}

export default function Hero({ onNavigateToQuote, onNavigateToContact }: HeroProps) {
  return (
    <section 
      id="hero" 
      className="relative pt-32 pb-20 md:pt-40 md:pb-32 overflow-hidden bg-radial from-zinc-50 to-zinc-100 dark:from-zinc-950 dark:to-zinc-900 border-b border-zinc-200/50"
    >
      {/* Visual Accents & Grid Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#e4e4e7_1px,transparent_1px),linear-gradient(to_bottom,#e4e4e7_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-40 dark:opacity-20 pointer-events-none" />
      
      {/* Decorative Blob */}
      <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[500px] h-[500px] rounded-full bg-zinc-200/40 dark:bg-zinc-800/20 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Hero Text content (7 cols desktop) */}
          <div className="lg:col-span-7 flex flex-col text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-zinc-200/60 text-zinc-800 border border-zinc-300/30 self-center lg:self-start mb-6 shadow-sm"
            >
              <Sparkles className="w-4 h-4 text-zinc-600 animate-pulse" />
              <span className="text-xs font-mono font-medium tracking-wide uppercase">
                Accelerating Digital Growth
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight font-display text-zinc-900 leading-tight mb-6"
            >
              We forge high-performance{' '}
              <span className="relative inline-block text-zinc-900 font-extrabold underline decoration-zinc-400 decoration-wavy decoration-3">
                digital products
              </span>{' '}
              that drive business scale.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg text-zinc-600 max-w-2xl mx-auto lg:mx-0 mb-10 leading-relaxed"
            >
              At <strong className="font-semibold text-zinc-900">Nexaforge</strong>, we combine top-tier web engineering, hyper-targeted social media marketing, and technical SEO campaigns to convert visitors into loyal clients.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4"
            >
              <button
                id="hero-cta-quote"
                onClick={onNavigateToQuote}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 h-14 text-base font-medium text-white bg-zinc-900 hover:bg-zinc-800 active:bg-zinc-950 rounded-2xl shadow-md hover:shadow-lg transition-all duration-200 cursor-pointer"
              >
                Estimate Custom Quote
                <ArrowRight className="w-5 h-5" />
              </button>
              <button
                id="hero-cta-contact"
                onClick={onNavigateToContact}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 h-14 text-base font-medium text-zinc-700 bg-white hover:bg-zinc-50 active:bg-zinc-100 rounded-2xl border border-zinc-200 shadow-sm transition-all duration-200 cursor-pointer"
              >
                Book Consultation
              </button>
            </motion.div>

            {/* Micro value props */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-12 pt-8 border-t border-zinc-200"
            >
              <div className="flex items-center gap-2 justify-center lg:justify-start text-zinc-600">
                <CheckCircle className="w-4.5 h-4.5 text-zinc-800 shrink-0" />
                <span className="text-sm font-medium">100% Customized Quotes</span>
              </div>
              <div className="flex items-center gap-2 justify-center lg:justify-start text-zinc-600">
                <CheckCircle className="w-4.5 h-4.5 text-zinc-800 shrink-0" />
                <span className="text-sm font-medium">No Hidden Service Fees</span>
              </div>
              <div className="flex items-center gap-2 justify-center lg:justify-start text-zinc-600">
                <CheckCircle className="w-4.5 h-4.5 text-zinc-800 shrink-0" />
                <span className="text-sm font-medium">Full Developer Access</span>
              </div>
            </motion.div>
          </div>

          {/* Interactive Graphic Card (5 cols desktop) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="lg:col-span-5 relative"
          >
            <div className="relative rounded-3xl border border-zinc-200 bg-white p-6 sm:p-8 shadow-xl">
              {/* Card Header styling */}
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-2">
                  <div className="w-3.5 h-3.5 rounded-full bg-red-400" />
                  <div className="w-3.5 h-3.5 rounded-full bg-yellow-400" />
                  <div className="w-3.5 h-3.5 rounded-full bg-green-400" />
                </div>
                <span className="text-xs font-mono text-zinc-400">system_status: active</span>
              </div>

              {/* Service Cards Micro Grid */}
              <div className="space-y-4">
                <div className="flex items-start gap-4 p-4 rounded-2xl bg-zinc-50 border border-zinc-100 transition-all hover:translate-x-1 duration-200">
                  <div className="w-10 h-10 rounded-xl bg-zinc-900 text-white flex items-center justify-center shrink-0">
                    <Globe className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-zinc-950 text-sm">Full-Stack Web Dev</h3>
                    <p className="text-xs text-zinc-500 mt-1">Sleek React code optimized for search speed and high conversion rates.</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 rounded-2xl bg-zinc-50 border border-zinc-100 transition-all hover:translate-x-1 duration-200">
                  <div className="w-10 h-10 rounded-xl bg-zinc-900 text-white flex items-center justify-center shrink-0">
                    <TrendingUp className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-zinc-950 text-sm">Targeted SEO Strategy</h3>
                    <p className="text-xs text-zinc-500 mt-1">Advanced technical analysis & link-building to index at peak spots on Google.</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 rounded-2xl bg-zinc-50 border border-zinc-100 transition-all hover:translate-x-1 duration-200">
                  <div className="w-10 h-10 rounded-xl bg-zinc-900 text-white flex items-center justify-center shrink-0">
                    <Cpu className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-zinc-950 text-sm">Social Media Management</h3>
                    <p className="text-xs text-zinc-500 mt-1">Multi-platform branding, custom graphic designs, and video creation.</p>
                  </div>
                </div>
              </div>

              {/* Dynamic stats tracker graphic */}
              <div className="mt-8 pt-6 border-t border-zinc-100 grid grid-cols-2 gap-4">
                <div className="text-center p-3 rounded-xl bg-zinc-50/75">
                  <span className="block text-2xl font-bold font-display text-zinc-950">250+</span>
                  <span className="text-[10px] uppercase font-mono tracking-wider text-zinc-400">Projects Shipped</span>
                </div>
                <div className="text-center p-3 rounded-xl bg-zinc-50/75">
                  <span className="block text-2xl font-bold font-display text-zinc-950">3.2x</span>
                  <span className="text-[10px] uppercase font-mono tracking-wider text-zinc-400">Avg ROI Increase</span>
                </div>
              </div>
            </div>

            {/* Background Decorative Accents */}
            <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-zinc-200 rounded-3xl -z-10 blur-xl opacity-80" />
            <div className="absolute -top-6 -left-6 w-32 h-32 bg-zinc-300 rounded-full -z-10 blur-2xl opacity-40" />
          </motion.div>

        </div>
      </div>
    </section>
  );
}
