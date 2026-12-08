import type { Project, LiveDeployment, SkillCategory, TechnicalNote } from '../types';

/**
 * Automatically calculates graduation status based on the calendar date.
 * Graduation was postponed until after December 2026.
 * Starting January 1, 2027, status automatically updates to "Graduated" / "Completed".
 * Supports URL param `?graduated=true` or `?graduated=false` for live testing and previewing.
 */
export const checkIsGraduated = (date: Date = new Date()): boolean => {
  if (typeof window !== 'undefined') {
    const params = new URLSearchParams(window.location.search);
    if (params.get('graduated') === 'true' || params.get('preview') === 'graduated') return true;
    if (params.get('graduated') === 'false') return false;
  }
  // JS Date months are 0-indexed: 11 is December.
  // January 1, 2027 marks completion after the postponed December timeline.
  return date >= new Date(2027, 0, 1);
};

export const isGraduated = checkIsGraduated();

export const PERSONAL_INFO = {
  name: 'Aarya Manandhar',
  initials: 'AM',
  greeting: "Hi, I'm Aarya",
  // Current role / title
  currentRole: 'AI Developer Intern @ Nabil Bank',
  // Availability banner — shown at the top of the hero section
  availability: isGraduated
    ? 'B.Sc. CSIT, Tribhuvan University · Graduated · Open to full-time roles'
    : 'B.Sc. CSIT, Tribhuvan University · Graduating after Dec 2026 · Open to full-time roles',
  positioning: 'Full-stack developer focused on web applications, backend systems, and Web3 experiments.',
  bio: isGraduated
    ? "I'm a CSIT graduate from Tribhuvan University who likes building practical software. Most of my projects come out of concrete questions: how to handle escrow for student freelancers without forcing crypto on people (SajiloGig), how digital inheritance could work without trusting a custodian (DeadManSwitch), or how to catch vague language in requirement specs before anyone writes code (SpecSense AI). I prefer simple architecture that actually runs over clever abstractions that break down the line."
    : "I'm a final-year CSIT student who likes building practical software. Most of my projects come out of concrete questions: how to handle escrow for student freelancers without forcing crypto on people (SajiloGig), how digital inheritance could work without trusting a custodian (DeadManSwitch), or how to catch vague language in requirement specs before anyone writes code (SpecSense AI). I prefer simple architecture that actually runs over clever abstractions that break down the line.",
  statsBadge: '8 Projects Built',
  githubUser: 'Aarya-Manandhar',
  email: 'hello@aaryamanandhar.com.np',
  displayEmail: 'hello@aaryamanandhar.com.np',
  githubUrl: 'https://github.com/Aarya-Manandhar',
  linkedinUrl: 'https://linkedin.com/in/aaryamanandhar',
  responsePledge: 'Usually replies within a day',
  skillsQuickStrip: ['Python', 'React', 'Java', 'PHP', 'Web3'],
};

export const EDUCATION = {
  degree: 'B.Sc. Computer Science & Information Technology',
  institution: 'Tribhuvan University',
  graduationDate: 'After December 2026',
  isGraduated,
  // Automatically switches from 'Final-year undergraduate' to 'Graduated' after December
  status: isGraduated ? 'Graduated' : 'Final-year undergraduate',
  // Automatically switches from expected completion to completed after December 2026
  completionLabel: isGraduated ? 'Completed after December 2026' : 'Expected after December 2026',
  // Only coursework that maps directly to shipped project domains
  relevantCoursework: [
    { subject: 'Theory of Computation', relevance: "Formal models underlying SpecSense AI's NLP parsing rules" },
    { subject: 'Database Management Systems', relevance: 'Schema design across SajiloGig, Smart-Tender & Baa-Ko-Achar' },
    { subject: 'Computer Networks & Security', relevance: 'Cryptographic protocols in DeadManSwitch & RBAC in SajiloGig' },
    { subject: 'Distributed Systems', relevance: 'IPFS sharding architecture in DeadManSwitch' },
  ],
};

export const PROJECTS: Project[] = [
  {
    id: 'specsense-ai',
    name: 'SpecSense AI',
    shortDesc: 'Checks software requirement specs and user stories for untestable terms like "fast" or "user-friendly", suggesting concrete metric replacements.',
    fullDesc: 'A tool that parses SRS documents and user stories to flag subjective or non-verifiable language before development starts. Built with Python and FastAPI to provide instant feedback and rewrite suggestions so engineering teams don\'t waste sprints building against ambiguous goals.',
    highlights: ['Flags subjective or untestable requirements in SRS documents and user stories.', 'Suggests concrete, measurable replacements for vague wording.', 'Built with Python, FastAPI, React, and NLP.'],
    tech: ['Python', 'FastAPI', 'React', 'NLP', 'Tailwind CSS'],
    category: 'ai',
    iconName: 'Sparkles',
    featured: true,
    githubUrl: 'https://github.com/Aarya-Manandhar/specsense-ai',
  },
  {
    id: 'portfolio-rag-assistant',
    name: 'Portfolio & RAG Assistant',
    shortDesc: 'Personal portfolio with a Retrieval-Augmented Generation (RAG) assistant that retrieves relevant portfolio knowledge before answering with Gemini.',
    fullDesc: 'Built the portfolio as a responsive React and TypeScript site, with a serverless chat API that embeds curated portfolio knowledge using Gemini Embedding 1, retrieves relevant chunks with a relevance threshold, and supplies them as context to Gemini 3.5 Flash Lite. Added portfolio-grounded response instructions, no-match handling for unrelated questions, and local fallback replies when the API is unavailable.',
    highlights: ['Uses Gemini Embedding 1 to retrieve relevant portfolio knowledge for each question.', 'Passes retrieved context to Gemini 3.5 Flash Lite for grounded answers.', 'Includes relevance checks, no-match replies, and offline fallback handling.'],
    tech: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'RAG', 'Gemini Embedding 1', 'Gemini 3.5 Flash Lite', 'Vercel Functions'],
    category: 'ai',
    iconName: 'MessageSquareText',
    featured: true,
    liveUrl: 'https://aaryamanandhar.com.np',
  },
  {
    id: 'deadmanswitch',
    name: 'DeadManSwitch',
    shortDesc: 'Decentralized digital inheritance tool that encrypts files client-side, stores shards on IPFS, and uses an on-chain heartbeat timer to release access keys.',
    fullDesc: 'A digital inheritance protocol designed so no single party holds your unencrypted data. Payload files are encrypted in the browser with AES-256-GCM before uploading to IPFS. If the owner misses scheduled on-chain heartbeat check-ins, ERC-4337 triggers key reconstruction and releases the payload to the beneficiary.',
    highlights: ['Encrypts files in the browser with AES-256-GCM before upload.', 'Stores encrypted shards on IPFS.', 'Uses an on-chain heartbeat flow to trigger recovery for a beneficiary.'],
    tech: ['React', 'ethers.js', 'ERC-4337', 'MetaMask SDK', 'AES-GCM', 'IPFS'],
    category: 'web3',
    iconName: 'ShieldLock',
    githubUrl: 'https://github.com/Aarya-Manandhar/deadmanswitch',
  },
  {
    id: 'sajilogig',
    name: 'SajiloGig',
    shortDesc: 'Student freelancing platform featuring role-based dashboards, visual ID verification, and a server-side escrow state machine.',
    fullDesc: 'A marketplace built for student developers in Nepal. Because standard escrow services require high minimum balances and crypto options create too much friction for $20-$50 gigs, I built a server-side escrow state machine in PHP that holds funds until the client approves the final deliverable.',
    highlights: ['Provides role-based dashboards and visual ID verification.', 'Models escrow as a server-side state machine in PHP.', 'Holds payment until the client approves the delivered work.'],
    tech: ['PHP', 'MySQL', 'JavaScript', 'HTML5/CSS3', 'RBAC', 'Escrow Engine'],
    category: 'fullstack',
    iconName: 'Briefcase',
    githubUrl: 'https://github.com/Aarya-Manandhar/sajilogig',
  },
  {
    id: 'baa-ko-achar',
    name: 'Baa-Ko-Achar',
    shortDesc: 'E-commerce store built for a local pickle brand, with cart management, order tracking, and Khalti payment gateway integration.',
    fullDesc: 'Custom e-commerce web application with product inventory management, session security, shopping cart state, and direct integration with Nepal\'s Khalti wallet API for automated payment confirmation.',
    highlights: ['Supports product inventory, shopping cart, and order tracking.', 'Integrates Khalti for payment confirmation.', 'Includes session security for the store experience.'],
    tech: ['PHP', 'JavaScript', 'HTML5/CSS3', 'Khalti API', 'MySQL'],
    category: 'fullstack',
    iconName: 'ShoppingBag',
    githubUrl: 'https://github.com/Aarya-Manandhar/baa-ko-achar',
  },
  {
    id: 'smart-tender',
    name: 'Smart-Tender',
    shortDesc: 'Government and vendor procurement portal built in Java with role-based access, bid submission deadlines, and audit logs.',
    fullDesc: 'A procurement system designed to handle multi-role workflows for vendor bidding. Built using Java Servlets and MySQL with strict audit logging, encrypted bid submissions, and automatic deadline enforcement.',
    highlights: ['Supports separate vendor and government workflows.', 'Enforces bid deadlines and encrypts bid submissions.', 'Maintains audit logs for procurement activity.'],
    tech: ['Java', 'Servlets', 'MySQL', 'HTML5/CSS3', 'Role Security'],
    category: 'platforms',
    iconName: 'FileCheck',
    githubUrl: 'https://github.com/Aarya-Manandhar/smart-tender',
  },
  {
    id: 'qa-suite',
    name: 'QA Suite',
    shortDesc: 'End-to-end and API test suites using Playwright and Postman collections to catch regressions on critical user paths.',
    fullDesc: 'Automated testing suite using Playwright for browser UI regression tests and Postman collections for REST API payload verification, status codes, and schema validation.',
    highlights: ['Covers critical browser user paths with Playwright end-to-end tests.', 'Uses Postman collections to check API payloads, status codes, and schemas.', 'Includes Jest in the test toolchain.'],
    tech: ['JavaScript', 'Playwright', 'Postman', 'Jest', 'API Automation'],
    category: 'qa',
    iconName: 'TestTube',
    githubUrl: 'https://github.com/Aarya-Manandhar/qa-suite',
  },
  {
    id: 'console-game',
    name: 'console-game',
    shortDesc: 'Retro terminal games (Snake, Dino, Dodge) written in C++ using raw terminal buffers and custom collision detection.',
    fullDesc: 'Terminal games built in C++ to practice OOP, manual memory management, frame timing loops, and grid collision logic without relying on external game libraries.',
    highlights: ['Includes Snake, Dino, and Dodge terminal games.', 'Implements frame timing and custom grid collision detection.', 'Built in C++ without an external game library.'],
    tech: ['C++', 'OOP', 'Data Structures', 'Terminal Graphics'],
    category: 'fullstack',
    iconName: 'Gamepad2',
    githubUrl: 'https://github.com/Aarya-Manandhar/console-game',
  },
];

export const LIVE_DEPLOYMENTS: LiveDeployment[] = [
  {
    id: 'porpa-muscle-world',
    name: 'Porpa Muscle World Gym',
    url: 'https://porpamuscleworld.com.np',
    displayUrl: 'porpamuscleworld.com.np',
    description: 'A marketing and membership site for a gym in Kathmandu, connected directly to WhatsApp for inquiries and package sign-ups.',
    tags: ['Client Work', 'Marketing', 'WhatsApp API'],
  },
  {
    id: 'chaoscade',
    name: 'CHAOSCADE',
    url: 'https://chaoscade.vercel.app',
    displayUrl: 'chaoscade.vercel.app',
    description: 'A quick reaction arcade game I made for fun where the scoring rules and targets keep shifting as you play.',
    tags: ['Arcade Game', 'React'],
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: 'Languages',
    skills: [
      { name: 'Python', deviconSlug: 'python', usedIn: 'SpecSense AI' },
      { name: 'Java', deviconSlug: 'java', usedIn: 'Smart-Tender' },
      { name: 'PHP', deviconSlug: 'php', usedIn: 'SajiloGig & Baa-Ko-Achar' },
      { name: 'JavaScript', deviconSlug: 'javascript', usedIn: 'QA Suite & SajiloGig' },
      { name: 'TypeScript', deviconSlug: 'typescript', usedIn: 'Portfolio & DeadManSwitch' },
      { name: 'SQL', deviconSlug: 'mysql', usedIn: 'SajiloGig & Smart-Tender' },
    ],
  },
  {
    title: 'Frontend',
    skills: [
      { name: 'React', deviconSlug: 'react', usedIn: 'SpecSense AI & DeadManSwitch' },
      { name: 'Vite', deviconSlug: 'vitejs', usedIn: 'Portfolio' },
      { name: 'HTML5/CSS3', deviconSlug: 'html5', usedIn: 'Baa-Ko-Achar' },
      { name: 'Tailwind CSS', deviconSlug: 'tailwindcss', usedIn: 'SpecSense AI & Portfolio' },
      { name: 'React Context API', usedIn: 'Portfolio & SpecSense AI' },
    ],
  },
  {
    title: 'Web3 & Security',
    isWeb3Security: true,
    skills: [
      { name: 'ethers.js', deviconSlug: 'ethereum', usedIn: 'DeadManSwitch' },
      { name: 'ERC-4337 (Account Abstraction)', deviconSlug: 'ethereum', usedIn: 'DeadManSwitch' },
      { name: 'MetaMask SDK', deviconSlug: 'metamask', usedIn: 'DeadManSwitch' },
      { name: 'IPFS', deviconSlug: 'ipfs', usedIn: 'DeadManSwitch' },
      { name: 'AES-GCM Encryption', usedIn: 'DeadManSwitch' },
      { name: 'RBAC Security', usedIn: 'SajiloGig & Smart-Tender' },
    ],
  },
  {
    title: 'Testing & QA',
    skills: [
      { name: 'Playwright', deviconSlug: 'playwright', usedIn: 'QA Suite' },
      { name: 'Postman', deviconSlug: 'postman', usedIn: 'QA Suite' },
      { name: 'Jest', deviconSlug: 'jest', usedIn: 'QA Suite' },
      { name: 'API Payload Verification', usedIn: 'QA Suite' },
      { name: 'E2E Automation', usedIn: 'QA Suite' },
    ],
  },
  {
    title: 'Backend & Databases',
    skills: [
      { name: 'RESTful APIs', usedIn: 'SpecSense AI & QA Suite' },
      { name: 'PHP/Laravel', deviconSlug: 'laravel', usedIn: 'SajiloGig' },
      { name: 'Node.js', deviconSlug: 'nodejs', usedIn: 'QA Suite' },
      { name: 'FastAPI', deviconSlug: 'fastapi', usedIn: 'SpecSense AI' },
      { name: 'MySQL', deviconSlug: 'mysql', usedIn: 'SajiloGig, Baa-Ko-Achar & Smart-Tender' },
      { name: 'Database Modeling', usedIn: 'SajiloGig & Smart-Tender' },
    ],
  },
];

export const TECHNICAL_NOTES: TechnicalNote[] = [
  {
    id: 'simulated-escrow-tradeoffs',
    title: 'Why I Chose Simulated Escrow Over Mainnet Smart Contracts for SajiloGig',
    date: 'July 2026',
    readTime: '4 min read',
    summary: 'A deep dive into balancing cryptographic decentralization against student onboarding friction, gas cost volatile spikes, and fiat payment reality.',
    content: `When building SajiloGig—a freelancing platform tailored for student developers—escrow safety was the single most critical feature. The initial design temptation was to deploy Ethereum smart contracts to hold funds in escrow trustlessly.

### The Problem with On-Chain Escrow for Student Gigs
1. **Friction & Wallet Setup**: Over 85% of student clients in our target demographic had never set up a Web3 wallet or purchased crypto. Requiring gas tokens to fund a $15 graphic design gig created massive conversion drop-off.
2. **Gas Spikes**: On-chain tx fees could easily consume 20-40% of small student gig values during network congestion.

### The Simulated Escrow Solution
Instead of raw smart contracts, I built a state-machine backed simulated escrow engine in PHP with two-phase commit verification:
- Funds are locked in a isolated sub-account upon milestone approval.
- Cryptographic hash receipts are issued to both client and freelancer.
- Admin multi-sig dispute resolution is available if deliverables fail automated checks.

### Engineering Hindsight
With modern ERC-4337 paymasters now available, a hybrid model using gasless account abstraction allows instant fiat onramps while maintaining smart contract guarantee. That will be the v2 architecture.`,
    tags: ['Architecture', 'PHP', 'Web3', 'Security'],
  },
  {
    id: 'nlp-heuristics-specsense',
    title: 'Detecting Ambiguous Software Requirements with NLP Heuristics',
    date: 'May 2026',
    readTime: '5 min read',
    summary: 'How SpecSense AI parses natural language requirement documents to quantify vagueness before sprint planning.',
    content: `Software engineering teams waste thousands of hours building the wrong features because requirements use vague phrases like "the system should be fast" or "the UI must be intuitive".

### Key Parsing Rules & Taxonomy
SpecSense AI classifies ambiguity into three categories:
- **Subjective terms**: "Intuitive", "User-friendly", "Seamless", "Elegant". These cannot be measured objectively in QA.
- **Vague metrics**: "Fast", "High performance", "Real-time", "Scalable". These must be replaced with concrete SLAs (e.g., "< 200ms p95 latency").
- **Untestable qualifiers**: "Robust", "Secure", "Flexible". These require specific test vectors and threat models.

### Algorithmic Approach
By running tokenization and POS (Part-of-Speech) tag extraction alongside a customized heuristic rule tree, SpecSense flags untestable terms instantly and suggests quantifiable replacements directly inside the editor.`,
    tags: ['AI', 'Python', 'NLP', 'Software Engineering'],
  },
  {
    id: 'erc4337-data-inheritance',
    title: 'Decentralized Data Inheritance with ERC-4337 Account Abstraction',
    date: 'March 2026',
    readTime: '6 min read',
    summary: 'Combining AES-GCM client-side encryption, IPFS storage, and automated Web3 heartbeat triggers for DeadManSwitch.',
    content: `Traditional digital asset inheritance requires trusting a centralized custodian or sharing raw private keys. DeadManSwitch solves this through trustless client-side cryptography combined with Ethereum Account Abstraction (ERC-4337).

### Technical Workflow
1. **Client-Side Encryption**: Sensitive data (seed phrases, backup keys, documents) is encrypted locally using AES-256-GCM before ever leaving the user's browser.
2. **IPFS Sharding**: Encrypted payload shards are uploaded to decentralized IPFS nodes.
3. **Smart Contract Heartbeat**: The owner executes zero-value ping transactions periodically to renew their heartbeat timer.
4. **Automated Key Release**: If the timer elapses without a ping, the smart contract's Paymaster & UserOperation bundle triggers key release to the pre-configured beneficiary address.`,
    tags: ['Web3', 'ERC-4337', 'Cryptography', 'React'],
  },
];
