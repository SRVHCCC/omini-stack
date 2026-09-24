import React from 'react';

// Local Image Imports
import clifImg from '../img/project/clif.png';
import eimImg from '../img/project/eim.png';
import hotelTheGalaxyImg from '../img/project/hotelthegalaxy.png';
import cinfyImg from '../img/project/cinfy.png';

export const projectsData = [
  {
    id: 'clif-ai',
    name: 'CLIF.AI',
    category: 'AI & Automation',
    website: 'https://clif.ai/',
    shortDescription: 'An AI-powered career platform designed to help students become job-ready through personalized interview practice, resume analysis, career guidance and learning recommendations.',
    tags: ['AI Interview', 'Resume Analysis', 'Career Guidance', 'EdTech'],
    heroImage: clifImg, // Using local imported image
    gallery: [
      clifImg
    ],
    overview: 'CLIF.AI is designed to help students prepare for real-world job opportunities using advanced AI-powered career tools, bridging the gap between academic learning and industry readiness.',
    problem: 'Students often struggle with resume quality, interview preparation, choosing relevant courses and understanding exactly what skills they need to acquire for their target jobs.',
    solution: 'A centralized AI-powered career platform that analyzes resumes, provides interactive interview practice, and recommends curated learning paths based purely on the student\'s specific career and job goals.',
    impact: 'Empowering students to become significantly more confident, well-prepared, and highly competitive for modern job opportunities.',
    features: [
      'AI Interview Practice',
      'Resume Analyzer',
      'Resume Builder',
      'Personalized Course Recommendations',
      'Career Goal Based Recommendations',
      'Job Readiness Support'
    ],
    ctaText: 'Visit CLIF.AI',
    ctaLink: 'https://clif.ai/'
  },
  {
    id: 'eim',
    name: 'EIM — Elevate by IM',
    category: 'Software / SaaS',
    website: 'https://www.incubationmasters.com/',
    shortDescription: 'An AI-powered platform designed for startups and incubation ecosystems, helping founders navigate their journey from early-stage startup development toward scale.',
    tags: ['Startup Ecosystem', 'AI Insights', 'Business Strategy', 'Pitch Deck'],
    heroImage: eimImg, // Using local imported image
    gallery: [
      eimImg
    ],
    overview: 'EIM is designed for entrepreneurs, startups, and incubation ecosystems to provide highly structured, step-by-step guidance across the numerous complex stages of the startup journey.',
    features: [
      'Startup journey guidance',
      'Early-stage startup support',
      'Business development',
      'Startup growth planning',
      'Pitch deck guidance',
      'Investor readiness',
      'Business strategy',
      'Founder guidance',
      'Startup evaluation',
      'Growth and scale planning',
      'AI-powered insights and recommendations'
    ],
    pitchDeckAreas: [
      'Problem', 'Solution', 'Market', 'Business Model', 'Product', 'Traction', 
      'Competition', 'Go-To-Market', 'Financials', 'Team', 'Funding Ask'
    ],
    ctaText: 'Visit EIM',
    ctaLink: 'https://www.incubationmasters.com/'
  },
  {
    id: 'hotel-the-galaxy',
    name: 'Hotel The Galaxy',
    category: 'Business Automation',
    website: 'https://hotelthegalaxy.in/',
    shortDescription: 'A complete digital solution for a hotel combining a modern website, online food ordering, rider management, staff attendance and WhatsApp-based food ordering.',
    tags: ['WhatsApp Automation', 'Food Ordering', 'Staff Management', 'Web App'],
    heroImage: hotelTheGalaxyImg, // Using local imported image
    gallery: [
      hotelTheGalaxyImg
    ],
    overview: 'This project stands as one of our strongest examples of end-to-end business automation, transforming a traditional hotel\'s operations into a highly efficient digital ecosystem.',
    features: [
      'Hotel website',
      'Online food ordering',
      'WhatsApp food ordering',
      'Rider dashboard',
      'Staff attendance management',
      'Order management',
      'Restaurant / food ordering workflow',
      'Business operations management'
    ],
    whatsappNumber: '+916262633304',
    ctaText: 'Visit Hotel Website',
    ctaLink: 'https://hotelthegalaxy.in/'
  },
  {
    id: 'cinfy',
    name: 'Cinfy',
    category: 'Software / SaaS',
    website: 'https://cinfy.co/',
    shortDescription: 'The all-in-one automation and growth platform for ambitious startups and enterprises to manage leads, CRM workflows, and omnichannel communication.',
    tags: ['CRM', 'Omnichannel', 'Business Automation', 'Lead Management'],
    heroImage: cinfyImg, // Using local imported image
    gallery: [
      cinfyImg
    ],
    overview: 'One platform. Multiple communication channels. Powerful automation. Cinfy centralizes marketing, sales operations, and digital growth strategies, allowing businesses to control their entire ecosystem from a single platform.',
    featuresDetail: [
      {
        title: 'Website Lead Management',
        points: ['Capture website leads', 'Store lead information', 'Track lead status', 'Manage follow-ups', 'Centralized lead database']
      },
      {
        title: 'Bulk Email',
        points: ['Create email campaigns', 'Send bulk emails', 'Manage customer communication', 'Track campaign activity']
      },
      {
        title: 'WhatsApp Automation',
        points: ['Automated WhatsApp communication', 'Customer follow-ups', 'Notifications', 'Lead communication']
      },
      {
        title: 'WhatsApp Bulk Messaging',
        points: ['Create bulk WhatsApp campaigns', 'Reach multiple customers', 'Campaign-based messaging', 'Customer communication management']
      },
      {
        title: 'Instagram Automation',
        points: ['Instagram comment automation', 'Custom replies', 'Comment-to-message workflows', 'Automated customer engagement']
      },
      {
        title: 'CRM Dashboard',
        points: ['Lead overview', 'Communication management', 'Campaign management', 'Automation controls', 'Customer data']
      }
    ],
    ctaText: 'Visit Cinfy',
    ctaLink: 'https://cinfy.co/'
  }
];