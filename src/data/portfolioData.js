export const PROFILE = {
  name: 'Akash Sen',
  firstName: 'Akash',
  lastName: 'Sen',
  role: 'Frontend Developer',
  experienceYears: '3.7+',
  location: 'Indore, India',
  timezone: 'Asia/Kolkata',
  email: 'akashsen7385@gmail.com',
  phone: '9617779842',
  phoneFormatted: '+91 96177 79842',
  linkedin: 'https://www.linkedin.com/in/akash-sen-039021285',
  cvUrl: '/Akash_Sen_CV.pdf',
  cvFileName: 'Akash_Sen_CV.pdf',
  highlights: [
    { value: '3.7+ Yrs', label: 'Experience' },
    { value: '20 Apps', label: 'Shipped Live' },
    { value: 'US Teams', label: 'Client Delivery' },
    { value: 'AI + React', label: 'Core Focus' },
  ],
};

export const EXPERIENCE = [
  {
    id: 'dbt',
    period: '08/2025 – Present',
    role: 'Frontend Developer',
    company: 'Developer Bazaar Technologies',
    location: 'Indore, India',
    current: true,
    stack: ['React.js', 'Next.js', 'TypeScript', 'Redux Toolkit', 'AI APIs'],
    highlights: [
      'Architect modular component systems in React.js, Next.js, and TypeScript.',
      'Integrate AI APIs for automated KPI insights and smart UI workflows.',
      'Partner directly with US-based stakeholders from discovery to release.',
    ],
  },
  {
    id: 'stack-infinite',
    period: '03/2023 – 07/2025',
    role: 'MERN Stack Developer',
    company: 'Stack Infinite Pvt. Ltd',
    location: 'Indore, India',
    current: false,
    stack: ['React.js', 'Node.js', 'MongoDB', 'Socket.IO', 'Firebase', 'Stripe'],
    highlights: [
      'Built multi-role web platforms and admin panels across travel, PropTech, and maps.',
      'Shipped real-time Socket.IO chat, Firebase sync, and Google Maps tracking.',
      'Implemented Stripe payments, refunds, vouchers, and reverse-bidding flows.',
    ],
  },
];

export const EDUCATION = {
  period: '2017 – 2021',
  degree: 'B.Tech. in Computer Science',
  institution: 'Sri Aurobindo Institute of Technology',
  location: 'Indore, India',
};

export const SKILL_CATEGORIES = [
  {
    id: 'frontend',
    title: 'Frontend & UI',
    accent: '#FF4D00',
    skills: [
      { name: 'React.js', projects: ['mytravelkaki', 'paxtrac', 'dclutter', 'sovangles', 'swann-eye'] },
      { name: 'Next.js', projects: ['swann-eye', 'mytravelkaki'] },
      { name: 'TypeScript', projects: ['mytravelkaki', 'swann-eye'] },
      { name: 'JavaScript', projects: ['mytravelkaki', 'paxtrac', 'dclutter', 'sovangles', 'swann-eye'] },
      { name: 'Bootstrap', projects: ['mytravelkaki', 'paxtrac', 'dclutter', 'sovangles'] },
      { name: 'Material UI', projects: ['swann-eye', 'sovangles'] },
      { name: 'Tailwind CSS', projects: ['swann-eye'] },
    ],
  },
  {
    id: 'state-testing',
    title: 'State, APIs & Testing',
    accent: '#0F62FE',
    skills: [
      { name: 'Redux Toolkit', projects: ['mytravelkaki', 'swann-eye'] },
      { name: 'Redux', projects: ['mytravelkaki', 'paxtrac'] },
      { name: 'REST APIs', projects: ['mytravelkaki', 'paxtrac', 'sovangles', 'swann-eye'] },
      { name: 'Jest', projects: ['swann-eye', 'mytravelkaki'] },
      { name: 'Testing Library', projects: ['swann-eye', 'mytravelkaki'] },
    ],
  },
  {
    id: 'backend-realtime',
    title: 'Backend & Real-Time',
    accent: '#0B875B',
    skills: [
      { name: 'Node.js', projects: ['paxtrac', 'mytravelkaki'] },
      { name: 'Express.js', projects: ['paxtrac'] },
      { name: 'MongoDB', projects: ['mytravelkaki', 'paxtrac'] },
      { name: 'Socket.IO', projects: ['paxtrac'] },
      { name: 'Firebase', projects: ['dclutter'] },
    ],
  },
  {
    id: 'ai-tooling',
    title: 'AI & Workflow',
    accent: '#7C3AED',
    skills: [
      { name: 'AI APIs', projects: ['swann-eye'] },
      { name: 'Cursor', projects: ['swann-eye', 'mytravelkaki'] },
      { name: 'GitHub Copilot', projects: ['mytravelkaki', 'paxtrac', 'swann-eye'] },
      { name: 'Antigravity', projects: ['swann-eye'] },
    ],
  },
];

export const SOFT_SKILLS = [
  'US Stakeholder Comms',
  'Problem Solving',
  'Time Management',
  'Cross-Team KT',
  'Adaptability',
];

export const PROJECTS = [
  {
    id: 'swann-eye',
    number: '01',
    title: 'Swann Eye',
    subtitle: 'AI-Powered HRMS',
    category: 'AI & HRMS',
    accent: '#0F62FE',
    accentSoft: 'rgba(15, 98, 254, 0.08)',
    tagline: 'Dual-portal workforce platform with automated AI KPI insights.',
    stack: ['React.js', 'Next.js', 'TypeScript', 'Redux Toolkit', 'AI APIs', 'Material UI'],
    roles: [
      {
        name: 'Employee',
        metrics: [
          { label: 'Attendance', value: '98.4%' },
          { label: 'AI KPI Score', value: '91/100' },
          { label: 'Growth', value: '+14.2%' },
        ],
        workflow: 'Self-service attendance, OKRs & personalized AI growth feedback.',
      },
      {
        name: 'HR Admin',
        metrics: [
          { label: 'Workforce', value: '420+' },
          { label: 'AI Insights', value: 'Weekly' },
          { label: 'Reviews', value: 'Automated' },
        ],
        workflow: 'Employee lifecycle, org workflows & automated KPI evaluations.',
      },
    ],
    highlights: [
      'Built separate Employee and HR Admin portals for end-to-end workforce ops.',
      'Integrated AI APIs for KPI scoring, employee insights, and growth recommendations.',
      'Implemented attendance, performance reviews, and org-wide workflows.',
      'Structured modular Next.js + Redux Toolkit state for fast dashboard rendering.',
    ],
    architecture: {
      pattern: 'Dual-Portal Next.js + AI Pipeline',
      layers: ['Next.js Portal UI', 'Redux Toolkit Store', 'AI KPI Engine', 'HR REST API'],
    },
  },
  {
    id: 'mytravelkaki',
    number: '02',
    title: 'MyTravelKaki',
    subtitle: 'Travel Booking Platform',
    category: 'Travel',
    accent: '#FF4D00',
    accentSoft: 'rgba(255, 77, 0, 0.08)',
    tagline: 'Itinerary & tour booking platform with Stripe checkout and admin suite.',
    stack: ['React.js', 'TypeScript', 'Bootstrap', 'Redux', 'MongoDB', 'Stripe', 'cPanel'],
    roles: [
      {
        name: 'Traveler',
        metrics: [
          { label: 'Payments', value: 'Stripe' },
          { label: 'Vouchers', value: 'Dynamic' },
          { label: 'State', value: 'Redux' },
        ],
        workflow: 'Itinerary builder, coupon validation, Stripe checkout & refunds.',
      },
      {
        name: 'Tour Admin',
        metrics: [
          { label: 'Tour CRUD', value: 'Live' },
          { label: 'Orders', value: 'End-to-End' },
          { label: 'Hosting', value: 'cPanel' },
        ],
        workflow: 'Tour publishing, transaction audits, refunds & user management.',
      },
    ],
    highlights: [
      'Built customer booking flows and admin dashboard in React, TypeScript, and Bootstrap.',
      'Implemented itinerary creation, coupons, vouchers, refunds, and Stripe checkout.',
      'Reduced redundant network calls via normalized Redux state and async error handling.',
      'Managed MongoDB data validation and production releases on cPanel.',
    ],
    architecture: {
      pattern: 'Redux-Cached Commerce + Stripe Flow',
      layers: ['React + TS UI', 'Redux Store', 'Stripe & Refunds', 'MongoDB + cPanel'],
    },
  },
  {
    id: 'paxtrac',
    number: '03',
    title: 'PaxTrac',
    subtitle: 'Property & Reverse Bidding',
    category: 'Multi-Role',
    accent: '#0B875B',
    accentSoft: 'rgba(11, 135, 91, 0.08)',
    tagline: 'Tri-role PropTech marketplace with live reverse bidding and Socket.IO chat.',
    stack: ['React.js', 'Bootstrap', 'Node.js', 'Express.js', 'MongoDB', 'Socket.IO', 'GCP'],
    roles: [
      {
        name: 'Owner',
        metrics: [
          { label: 'Listings', value: 'Multi-Unit' },
          { label: 'Bidding', value: 'Real-Time' },
          { label: 'Chat', value: 'Socket.IO' },
        ],
        workflow: 'Post maintenance scopes, compare vendor bids & award jobs.',
      },
      {
        name: 'Manager',
        metrics: [
          { label: 'Scope', value: 'Tri-Role' },
          { label: 'Alerts', value: 'SendGrid' },
          { label: 'Auth', value: 'GCP OAuth' },
        ],
        workflow: 'Coordinate property tickets, owners, and bidding rounds.',
      },
      {
        name: 'Vendor',
        metrics: [
          { label: 'Auction', value: 'Reverse' },
          { label: 'Latency', value: '<100ms' },
          { label: 'Data', value: 'MongoDB' },
        ],
        workflow: 'Place competitive reverse bids and message owners live.',
      },
    ],
    highlights: [
      'Engineered three role portals (Owner, Manager, Vendor) with React and Bootstrap.',
      'Built reverse-bidding workflows and REST APIs with Node.js, Express, and MongoDB.',
      'Added real-time multi-role chat using Socket.IO.',
      'Integrated Google Cloud auth and SendGrid transactional email flows.',
    ],
    architecture: {
      pattern: 'Tri-Role RBAC + Socket.IO Bidding',
      layers: ['React Role Portals', 'Express + Socket.IO', 'GCP Auth + SendGrid', 'MongoDB'],
    },
  },
  {
    id: 'sovangles',
    number: '04',
    title: 'Sovangles',
    subtitle: 'Live Incident Console',
    category: 'Real-Time',
    accent: '#D9381E',
    accentSoft: 'rgba(217, 56, 30, 0.08)',
    tagline: 'Real-time emergency dashboard with Google Maps tracking & Flutter sync.',
    stack: ['React.js', 'Bootstrap', 'Google Maps API', 'REST APIs', 'Flutter Sync'],
    roles: [
      {
        name: 'Admin Console',
        metrics: [
          { label: 'Tracking', value: 'Live Map' },
          { label: 'Source', value: 'Flutter' },
          { label: 'Flow', value: 'Report → Close' },
        ],
        workflow: 'Monitor live geo-tagged incidents on Maps and track resolution.',
      },
      {
        name: 'Mobile Sync',
        metrics: [
          { label: 'Platform', value: 'Flutter KT' },
          { label: 'Stream', value: 'High-Vol' },
          { label: 'State', value: 'Synced' },
        ],
        workflow: 'Ingest real-time mobile incident streams into the web command panel.',
      },
    ],
    highlights: [
      'Built the real-time admin panel for live incident monitoring and dispatch.',
      'Integrated Google Maps API for live geo-location pins and status overlays.',
      'Handled end-to-end emergency workflows from report creation to resolution.',
      'Collaborated with the Flutter mobile team on KT and high-volume data sync.',
    ],
    architecture: {
      pattern: 'Geospatial Command Console',
      layers: ['React Admin UI', 'Google Maps API', 'Incident Stream', 'Flutter API Sync'],
    },
  },
  {
    id: 'dclutter',
    number: '05',
    title: 'D-Clutter',
    subtitle: 'On-Demand Pickup Marketplace',
    category: 'Multi-Role',
    accent: '#7C3AED',
    accentSoft: 'rgba(124, 58, 237, 0.08)',
    tagline: 'Two-sided junk collection marketplace & finance admin powered by Firebase.',
    stack: ['React.js', 'Bootstrap', 'Firebase', 'Realtime DB', 'Finance Admin'],
    roles: [
      {
        name: 'Customer',
        metrics: [
          { label: 'Pickups', value: 'Scheduled' },
          { label: 'Updates', value: 'Firebase' },
          { label: 'Orders', value: 'Live' },
        ],
        workflow: 'Book pickups and track collector arrival in real time.',
      },
      {
        name: 'Collector',
        metrics: [
          { label: 'Dispatch', value: 'Role-Based' },
          { label: 'Sync', value: 'Instant' },
          { label: 'Rules', value: 'Guarded' },
        ],
        workflow: 'Accept jobs, update collection status, and complete orders.',
      },
      {
        name: 'Admin',
        metrics: [
          { label: 'Modules', value: 'Users + CMS' },
          { label: 'Ledger', value: 'Finance' },
          { label: 'Backend', value: 'Firebase' },
        ],
        workflow: 'Manage users, financial operations, CMS content, and orders.',
      },
    ],
    highlights: [
      'Built Customer, Collector, and Admin interfaces in React.js and Bootstrap.',
      'Structured Firebase Realtime Database models, validation rules, and live sync.',
      'Created admin tools for financial settlements, user management, and CMS.',
      'Delivered end-to-end pickup request and order completion workflows.',
    ],
    architecture: {
      pattern: 'Firebase Realtime Marketplace',
      layers: ['React Role Views', 'Firebase Realtime DB', 'Order State Rules', 'Finance & CMS Admin'],
    },
  },
];
