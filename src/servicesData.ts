import { Service } from './types';

export const SERVICES_DATA: Service[] = [
  {
    id: 'webdev',
    title: 'Website Development',
    tagline: 'High-performance digital experiences tailored to scale.',
    description: 'We build blazingly fast, modern, and high-converting websites and web applications using cutting-edge technologies like React, Tailwind, and Node.js. Optimized for mobile, accessibility, and search engines.',
    basePrice: 2500,
    timeframe: '4-8 weeks',
    iconName: 'Code',
    features: [
      'Custom Responsive Design',
      'Advanced Interactive Motion Animations',
      'Full E-Commerce Setup & Payments',
      'Dynamic CMS (Content Management)',
      'API Integrations & Custom Databases',
      'Enterprise-grade Security & SSL'
    ]
  },
  {
    id: 'smm',
    title: 'Social Media Marketing',
    tagline: 'Connect, engage, and convert your ideal audience.',
    description: 'Data-driven brand strategies, stellar visual design, and targeted content calendars that build vibrant communities around your product. We handle everything from visual templates to full reel/short production.',
    basePrice: 1200,
    timeframe: 'Monthly Campaign',
    iconName: 'Megaphone',
    features: [
      'Multi-Platform Management (3 Social Channels)',
      'Custom Graphic Templates & Brand Assets',
      'Reels, TikTok, & Video Editing',
      'Professional Copywriting & Hashtag Strategy',
      'Weekly Interactive Analytics Reports',
      'Paid Ad Campaign Strategy & Budgeting'
    ]
  },
  {
    id: 'seo',
    title: 'SEO Optimization',
    tagline: 'Dominate search results and capture organic traffic.',
    description: 'Climb to the top of Google and stay there. We conduct comprehensive technical audits, speed optimization, strategic keyword targeting, content refinement, and premium backlink creation to drive high-intent leads.',
    basePrice: 1500,
    timeframe: '3-6 months results',
    iconName: 'TrendingUp',
    features: [
      'In-depth Competitor & Gap Analysis',
      'Technical SEO & Core Web Vitals Audit',
      'On-Page Optimization & Content Strategy',
      'Local SEO & Google Business Profile Setup',
      'High-Authority Backlink Acquisition',
      'Monthly Ranking & Organic Growth Audit'
    ]
  }
];

export const BUSINESS_SIZES = [
  { id: 'startup', label: 'Startup / Small Business', multiplier: 1.0, description: 'Streamlined essentials for early stages.' },
  { id: 'growth', label: 'Growing Business', multiplier: 1.4, description: 'Scale operations and increase market share.' },
  { id: 'enterprise', label: 'Enterprise / Custom', multiplier: 2.0, description: 'High scale, advanced security & custom SLA.' }
];

export const TIMELINES = [
  { id: 'flexible', label: 'Flexible (Standard + 20% Discount)', multiplier: 0.8, description: 'No immediate rush, optimal pricing.' },
  { id: 'standard', label: 'Standard Timeline', multiplier: 1.0, description: 'Our standard high-quality delivery pace.' },
  { id: 'rush', label: 'Rush Delivery (+ 30% Premium)', multiplier: 1.3, description: 'Accelerated workflow with dedicated resources.' }
];

export const FEATURE_PRICES: Record<string, number> = {
  // Web Dev Features
  'Custom Responsive Design': 0,
  'Advanced Interactive Motion Animations': 400,
  'Full E-Commerce Setup & Payments': 1200,
  'Dynamic CMS (Content Management)': 600,
  'API Integrations & Custom Databases': 900,
  'Enterprise-grade Security & SSL': 300,
  
  // SMM Features
  'Multi-Platform Management (3 Social Channels)': 0,
  'Custom Graphic Templates & Brand Assets': 300,
  'Reels, TikTok, & Video Editing': 600,
  'Professional Copywriting & Hashtag Strategy': 200,
  'Weekly Interactive Analytics Reports': 200,
  'Paid Ad Campaign Strategy & Budgeting': 400,

  // SEO Features
  'In-depth Competitor & Gap Analysis': 0,
  'Technical SEO & Core Web Vitals Audit': 350,
  'On-Page Optimization & Content Strategy': 300,
  'Local SEO & Google Business Profile Setup': 200,
  'High-Authority Backlink Acquisition': 600,
  'Monthly Ranking & Organic Growth Audit': 250
};
