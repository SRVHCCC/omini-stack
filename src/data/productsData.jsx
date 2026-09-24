import React from 'react';
import { 
  Bot, Workflow, MessageSquare, Database, Shield, Zap, BarChart, 
  Users, Smartphone, Globe, ShoppingBag, GraduationCap, Plane, Building ,CheckCircle2
} from 'lucide-react';

// Local Image Imports (Agar aapke paas inki local images hain toh aise import karein)
import cinfyImg from '../img/project/cinfy.png';
import clifImg from '../img/project/clif.png';
import eimImg from '../img/project/eim.png';
import hotelTheGalaxyImg from '../img/project/hotelthegalaxy.png';

export const productsData = [
  {
    id: 'cinfy',
    name: 'Cinfy',
    logo: <Workflow className="w-8 h-8 text-blue-500" />,
    tagline: 'The All-in-One Automation & CRM Platform',
    status: 'LIVE',
    category: 'CRM',
    shortDescription: 'Centralize your marketing, sales, and omnichannel communication from a single, powerful platform.',
    fullDescription: 'Cinfy is an enterprise-grade automation platform designed to help ambitious startups and businesses manage leads, automate workflows, and connect with customers across WhatsApp, Instagram, and Email without switching tabs.',
    heroImage: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1200&auto=format&fit=crop', 
    screenshots: [
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=800&auto=format&fit=crop'
    ],
    problem: [
      'Too much manual data entry',
      'Scattered customer conversations',
      'Slow response times'
    ],
    solution: {
      before: 'Manual → Slow → Scattered → Difficult to Track',
      after: 'Automated → Fast → Centralized → Easy to Manage'
    },
    features: [
      { name: 'Omnichannel Inbox', icon: <MessageSquare />, desc: 'Manage WhatsApp, IG, and Email in one place.' },
      { name: 'Workflow Automation', icon: <Zap />, desc: 'Automate repetitive tasks and follow-ups.' },
      { name: 'CRM Dashboard', icon: <Database />, desc: 'Track leads and customer lifecycles.' }
    ],
    workflow: [
      'Create your Cinfy Workspace',
      'Connect WhatsApp & Social Channels',
      'Set up Automated Triggers',
      'Manage Leads in Real-time'
    ],
    useCases: [
      'For Sales Teams: Automate follow-ups and close deals faster.',
      'For Marketing: Run bulk campaigns and track ROI.'
    ],
    integrations: ['WhatsApp API', 'Instagram API', 'Email Providers', 'Custom Webhooks'],
    security: ['Role-based access', 'Secure Authentication'],
    pricing: null,
    faqs: [
      { q: 'Is Cinfy suitable for small businesses?', a: 'Yes, Cinfy scales from small startups to large enterprises.' }
    ],
    liveUrl: 'https://cinfy.co/',
    demoUrl: '/contact'
  },
  {
    id: 'clif-ai',
    name: 'CLIF.AI',
    logo: <Bot className="w-8 h-8 text-emerald-500" />,
    tagline: 'Your AI-Powered Career Co-Pilot',
    status: 'LIVE',
    category: 'AI Products',
    shortDescription: 'Prepare for the real world with AI interview practice, resume analysis, and personalized learning.',
    fullDescription: 'CLIF.AI bridges the gap between education and employment. Our intelligent platform analyzes resumes, conducts mock interviews, and builds tailored learning paths to make students job-ready.',
    heroImage: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=1200&auto=format&fit=crop',
    screenshots: [],
    problem: [
      'Poorly formatted resumes',
      'Lack of interview confidence',
      'Unclear career direction'
    ],
    solution: {
      before: 'Unprepared → Generic Advice → Low Confidence',
      after: 'AI-Guided → Personalized Paths → Interview Ready'
    },
    features: [
      { name: 'AI Mock Interviews', icon: <Bot />, desc: 'Practice with a responsive AI recruiter.' },
      { name: 'Resume Analyzer', icon: <Database />, desc: 'Get instant feedback and ATS scoring.' },
      { name: 'Career Guidance', icon: <Globe />, desc: 'Goal-based course recommendations.' }
    ],
    workflow: [
      'Upload your Resume',
      'Set your Career Goals',
      'Take an AI Mock Interview',
      'Receive Improvement Feedback'
    ],
    useCases: [
      'For Students: Prepare for campus placements.',
      'For Job Seekers: Upgrade interview skills and resume.'
    ],
    integrations: [],
    security: ['Data Privacy Protection', 'Secure Cloud Storage'],
    pricing: null,
    faqs: [],
    liveUrl: 'https://clif.ai/',
    demoUrl: '/contact'
  },
  {
    id: 'eim',
    name: 'EIM — Elevate by IM',
    logo: <Globe className="w-8 h-8 text-indigo-500" />,
    tagline: 'AI-Powered Startup & Incubation Platform',
    status: 'LIVE',
    category: 'SaaS',
    shortDescription: 'Guiding founders from early-stage development to scalable growth and funding.',
    fullDescription: 'EIM is a comprehensive ecosystem platform that structures the startup journey. It offers AI-powered insights, pitch deck guidance, and strategic roadmaps for founders and incubators to scale successfully.',
    heroImage: 'https://images.unsplash.com/photo-1556761175-5973dc0f32d7?q=80&w=1200&auto=format&fit=crop',
    screenshots: [],
    problem: [
      'Unstructured startup planning',
      'Lack of investor readiness',
      'Scattered business strategies'
    ],
    solution: {
      before: 'Unorganized Ideas → No Clear Roadmap → Low Funding Chances',
      after: 'Structured Journey → AI Validated Roadmaps → Investor Ready'
    },
    features: [
      { name: 'Journey Mapping', icon: <Workflow />, desc: 'Step-by-step startup roadmap from Idea to Scale.' },
      { name: 'Pitch Deck AI', icon: <Bot />, desc: 'Automated guidance for problem, solution, and financials.' },
      { name: 'Founder Dashboard', icon: <BarChart />, desc: 'Track startup health and milestones.' }
    ],
    workflow: [
      'Register your Startup',
      'Validate your Idea using AI',
      'Build your Pitch Deck',
      'Track Metrics & Get Funded'
    ],
    useCases: [
      'For Startup Founders: Plan and execute growth.',
      'For Incubators: Manage and evaluate startup cohorts.'
    ],
    integrations: ['Analytics', 'CRM'],
    security: ['IP Protection', 'Secure Founder Data'],
    pricing: null,
    faqs: [],
    liveUrl: 'https://www.incubationmasters.com/',
    demoUrl: '/contact'
  },
  {
    id: 'hotel-the-galaxy',
    name: 'Hotel The Galaxy',
    logo: <Building className="w-8 h-8 text-orange-500" />,
    tagline: 'Complete Hotel & Food Automation System',
    status: 'LIVE',
    category: 'Business Automation',
    shortDescription: 'A centralized operational platform powering online food ordering, staff management, and WhatsApp automation.',
    fullDescription: 'We transformed Hotel The Galaxy into a fully automated digital business. From a dynamic website to seamless WhatsApp food ordering and a dedicated rider dashboard, this platform handles end-to-end hotel operations.',
    heroImage: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1200&auto=format&fit=crop',
    screenshots: [],
    problem: [
      'Manual food order taking',
      'Inefficient rider management',
      'Unorganized staff attendance'
    ],
    solution: {
      before: 'Phone Calls → Manual Tracking → Delayed Deliveries',
      after: 'WhatsApp Automated → Central Dashboard → Fast Deliveries'
    },
    features: [
      { name: 'WhatsApp Ordering', icon: <MessageSquare />, desc: 'Customers order directly via WhatsApp bot.' },
      { name: 'Rider Dashboard', icon: <Smartphone />, desc: 'Live tracking and delivery management.' },
      { name: 'Staff Management', icon: <Users />, desc: 'Digital attendance and shift tracking.' }
    ],
    workflow: [
      'Customer messages on WhatsApp',
      'Bot displays interactive Food Menu',
      'Kitchen receives Order automatically',
      'Rider gets notified for delivery'
    ],
    useCases: [
      'For Hotel Owners: Centralize all operations.',
      'For Customers: Seamless ordering experience.'
    ],
    integrations: ['WhatsApp API', 'Payment Gateways'],
    security: ['Secure Transactions', 'Role-based Staff Logins'],
    pricing: null,
    faqs: [],
    liveUrl: 'https://hotelthegalaxy.in/',
    demoUrl: '/contact'
  },
  {
    id: 'katforever',
    name: 'Katforever',
    logo: <ShoppingBag className="w-8 h-8 text-pink-500" />,
    tagline: 'High-Performance E-Commerce Platform',
    status: 'LIVE',
    category: 'E-Commerce',
    shortDescription: 'A premium clothing e-commerce website with automated inventory, payments, and order tracking.',
    fullDescription: 'Katforever is a modern fashion e-commerce platform built for scale. It features seamless cart management, secure checkout workflows, and automated inventory syncing to provide customers with a flawless shopping experience.',
    heroImage: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=1200&auto=format&fit=crop',
    screenshots: [],
    problem: [
      'Slow website load times',
      'Complicated checkout process',
      'Poor mobile shopping experience'
    ],
    solution: {
      before: 'Slow Browsing → Cart Abandonment → Lost Sales',
      after: 'Lightning Fast → 1-Click Checkout → High Conversions'
    },
    features: [
      { name: 'Smart Cart', icon: <ShoppingBag />, desc: 'Persistent carts with abandonment recovery.' },
      { name: 'Inventory Sync', icon: <Database />, desc: 'Real-time stock level management.' },
      { name: 'Analytics', icon: <BarChart />, desc: 'Track best sellers and sales trends.' }
    ],
    workflow: [
      'Customer browses Catalog',
      'Adds item to Smart Cart',
      'Secure Payment Checkout',
      'Automated Order Confirmation & Tracking'
    ],
    useCases: [
      'For D2C Brands: Sell clothing and products directly to consumers.'
    ],
    integrations: ['Payment Gateways', 'Shipping Partners', 'Email Automation'],
    security: ['SSL Encryption', 'PCI Compliant Payments'],
    pricing: null,
    faqs: [],
    liveUrl: 'https://www.katforever.in/',
    demoUrl: '/contact'
  },
  {
    id: 'career-pillar',
    name: 'Career Pillar',
    logo: <GraduationCap className="w-8 h-8 text-teal-500" />,
    tagline: 'Bank Preparation & Placement Portal',
    status: 'LIVE',
    category: 'Career & Education',
    shortDescription: 'An EdTech platform offering specialized bank preparation courses with direct bank tie-ups.',
    fullDescription: 'Career Pillar connects aspirants with the banking industry. The platform hosts comprehensive preparation courses, mock tests, and a direct pipeline to partner banks for placements, automating the entire student lifecycle.',
    heroImage: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=1200&auto=format&fit=crop',
    screenshots: [],
    problem: [
      'Scattered study materials',
      'No direct placement support',
      'Lack of real exam simulations'
    ],
    solution: {
      before: 'Unorganized Prep → No Guidance → Low Selection Rate',
      after: 'Structured LMS → Bank Tie-ups → High Selection Rate'
    },
    features: [
      { name: 'LMS Platform', icon: <Globe />, desc: 'Video lectures and PDF study materials.' },
      { name: 'Mock Exams', icon: <CheckCircle2 />, desc: 'Real-time timed examination simulator.' },
      { name: 'Placement Pipeline', icon: <Users />, desc: 'Direct profile sharing with tied-up banks.' }
    ],
    workflow: [
      'Student Enrolls in Course',
      'Accesses Live & Recorded Lectures',
      'Completes Mock Assessments',
      'Applies for Bank Placements via Portal'
    ],
    useCases: [
      'For Students: All-in-one preparation for banking exams.',
      'For Banks: Source pre-trained and verified candidates.'
    ],
    integrations: ['Video Hosting', 'Payment Gateway'],
    security: ['Content Piracy Protection', 'Secure Student Data'],
    pricing: null,
    faqs: [],
    liveUrl: 'https://career-pillar.com/',
    demoUrl: '/contact'
  },
  {
    id: 'recline-travels',
    name: 'Recline Travels',
    logo: <Plane className="w-8 h-8 text-sky-500" />,
    tagline: 'Automated Travel & Package Booking',
    status: 'LIVE',
    category: 'Business Automation',
    shortDescription: 'A complete travel management portal for seamless holiday package bookings and itinerary generation.',
    fullDescription: 'Recline Travels simplifies the holiday booking process. The platform features automated itinerary generation, direct booking workflows, and customer management tools to streamline the travel agency\'s operations.',
    heroImage: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?q=80&w=1200&auto=format&fit=crop',
    screenshots: [],
    problem: [
      'Manual itinerary creation',
      'Scattered booking records',
      'Complicated payment collections'
    ],
    solution: {
      before: 'Manual PDF Itineraries → Endless Emails → Confused Customers',
      after: 'Dynamic Web Itineraries → Instant Booking → Happy Travelers'
    },
    features: [
      { name: 'Package Builder', icon: <Globe />, desc: 'Create dynamic multi-day travel itineraries.' },
      { name: 'Booking Engine', icon: <Plane />, desc: 'Direct online reservations and payments.' },
      { name: 'CRM Integration', icon: <Database />, desc: 'Manage customer queries and follow-ups.' }
    ],
    workflow: [
      'Customer explores Destinations',
      'Selects customized Travel Package',
      'Books via Secure Checkout',
      'Receives Automated Digital Itinerary'
    ],
    useCases: [
      'For Travel Agencies: Automate bookings and manage packages.',
      'For Travelers: Book holidays easily without agent dependency.'
    ],
    integrations: ['Payment Gateways', 'WhatsApp Notifications'],
    security: ['Secure Booking Engine', 'Data Protection'],
    pricing: null,
    faqs: [],
    liveUrl: 'https://reclinetravels.com/',
    demoUrl: '/contact'
  }
];