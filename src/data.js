import { Github, Linkedin, Mail } from 'lucide-react';

import FluxoraImg from './assets/Fluxora Home Page.png';
import AlgoverseImg from './assets/Algoverse.png';
import SafeHerImg from './assets/SafeHer.png';
import TriageAgentImg from './assets/TriageAgent.png';
import BurnOutImg from './assets/BurnOut.png';
import AlgoSyncImg from './assets/AlgoSync.png';
import ProxiSpeakImg from './assets/ProxiSpeak.svg';
import GathrImg from './assets/GATHR.svg';

export const DATA = {
  name: "AVA.",
  fullName: "Abhay Varshit Aripirala",
  title: "Software Engineer",
  subTitle: "B.Tech CSE (2023–2027) | 87% | Full-Stack & GenAI Engineer",
  about: "Full-Stack & Generative AI Engineer with a passion for building scalable web applications, real-time WebRTC/Socket.IO systems, and Agentic RAG pipelines. Committed to clean code, system performance, and delivering reliable software solutions.",
  resumeUrl: "https://drive.google.com/file/d/1TysvT3mVN_oMiZ2B8zP3rdrzuP7BDra1/view?usp=drive_link",
  contacts: [
    { icon: <Github size={18} />, label: "GitHub", url: "https://github.com/ABHAY-AVA2005" },
    { icon: <Linkedin size={18} />, label: "LinkedIn", url: "https://www.linkedin.com/in/abhay-varshit-aripirala/" },
    { icon: <Mail size={18} />, label: "Email", url: "https://mail.google.com/mail/?view=cm&fs=1&to=abhayvarshit2005@gmail.com" }
  ],
  experience: [
    {
      company: "Infotact Solutions • Nexus Flow",
      role: "Web Developer Intern",
      period: "Oct 2026 – Present",
      impact: [
        "Building Nexus Flow, a visual IoT rule builder where users connect sensor, processing, and alert nodes through a drag-and-drop interface.",
        "Developing JSON-based workflow serialization to save visual rules and run configurable monitoring pipelines.",
        "Implementing RxJS stream processing in Node.js to evaluate incoming sensor data against user-defined rules.",
        "Integrating MongoDB Time-Series and WebSockets for telemetry ingestion, live monitoring, and threshold alerts."
      ],
      tags: ["React Flow", "Node.js", "Express", "MongoDB", "RxJS", "WebSockets"]
    },
    {
      company: "VISWAM.AI",
      role: "Data Analytics Intern",
      period: "Jun 2025 – Jul 2025",
      impact: [
        "Cleaned and validated datasets using Python and Pandas to improve data quality and consistency.",
        "Performed exploratory data analysis and evaluated model outputs, reaching 90%+ accuracy.",
        "Built Streamlit dashboards and RAG workflows for contextual document retrieval."
      ],
      tags: ["Python", "Pandas", "Streamlit", "RAG"]
    },
    {
      company: "DRDO RCI",
      role: "Software Developer Intern",
      period: "Jan 2025 – Jun 2025",
      impact: [
        "Developed a WinAPI GUI in C to simulate and monitor avionics On-Board Computers with real-time visualization.",
        "Implemented RS-422 & MIL-STD-1553 communication with hexadecimal parsing, validation, and error handling.",
        "Built a multithreaded architecture with OpenGL rendering, achieving a 60% throughput increase."
      ],
      tags: ["C", "OpenGL", "WinAPI", "Systems"]
    },
    {
      company: "Swecha Telangana",
      role: "AI/ML Intern",
      period: "Jul 2024 – Aug 2024",
      impact: [
        "Contributed to an open-source Telugu language AI project; collected and organized 10,000+ Telugu conversational samples.",
        "Cleaned and preprocessed text data, and prepared datasets for LLM training and fine-tuning."
      ],
      tags: ["Python", "NLP", "LLM Datasets", "Open Source"]
    }
  ],
  achievements: [
    {
      title: "TCS CodeVita S13",
      metric: "Round 1 Qualifier",
      context: "Rank 5778 / 147,000+",
      description: "Qualified in Round 1 of TCS CodeVita Season 13, ranking 5778 among 147,000+ global participants."
    },
    {
      title: "College Code Debugging",
      metric: "1st Place",
      context: "2,700+ Participants | Jan 2024",
      description: "Secured 1st place in a high-intensity college-level code debugging competition."
    },
    {
      title: "NPTEL Problem Solving in C",
      metric: "Top 5%",
      context: "National Certification | Apr 2024",
      description: "Ranked in the top 5% of candidates nationwide in NPTEL Problem Solving in C."
    },
    {
      title: "Full Stack Web Development",
      metric: "Certified",
      context: "Apna College | Apr 2025",
      description: "Completed comprehensive Full Stack Web Development certification covering MERN stack and deployment."
    }
  ],
    projects: [
      {
        title: "ProxiSpeak",
        type: "Real-Time Virtual Office Platform",
        domain: "Full-Stack, WebRTC, Real-Time Systems",
        tech: ["React", "Vite", "Node.js", "Socket.IO", "WebRTC", "Redis", "MongoDB"],
        description: "Led a 4-member team building a virtual office with proximity voice, room/global chat, DMs, screen sharing, and meeting scheduling. Built Socket.IO signaling, Redis adapter for cross-instance presence sync, MongoDB persistence, and A* pathfinding for click-to-move.",
        highlight: "Deployed on Vercel & Render | 2026",
        link: "https://proxi-speak-project-group-10-infota.vercel.app",
        github: "https://github.com/ABHAY-AVA2005/ProxiSpeak-project-Group-10--INFOTACT-",
        image: ProxiSpeakImg,
        featured: true
      },
      {
        title: "GATHR",
        type: "Full-Stack Social Media Platform",
        domain: "Full-Stack, Generative AI, Security",
        tech: ["Next.js", "React", "Node.js", "Express", "MongoDB", "Gemini API", "Docker"],
        description: "Built and deployed a full-stack social media platform with photo/video posts, cursor-paginated infinite-scroll feed, unified search, private accounts, and messaging. Engineered direct browser-to-Cloudinary uploads and Gemini API for AI captions, hashtags, and 17-language translation.",
        highlight: "JWT HTTP-only cookies, 24 API tests, GitHub Actions CI & Docker | 2026",
        link: "https://gathr-social-media-app.vercel.app",
        github: "https://github.com/ABHAY-AVA2005/GATHR-SOCIAL-MEDIA-APP",
        image: GathrImg,
        featured: true
      },
      {
        title: "Voice Agent — Murf Falcon + LiveKit",
        type: "Real-Time Voice AI Agent",
        domain: "Voice AI, WebRTC, LiveKit",
        tech: ["Python", "TypeScript", "Next.js", "LiveKit", "Murf Falcon TTS", "Gemini LLM", "Deepgram STT"],
        description: "Built a real-time voice AI agent on LiveKit Agents using Deepgram STT, a Gemini LLM, and Murf Falcon TTS, with system-prompt personas for support and tutoring. Connected a Next.js frontend to the Python agent through LiveKit over WebRTC audio.",
        highlight: "Real-time WebRTC audio with Murf Falcon TTS & LiveKit | 2026",
        link: "https://vmurf-voice-agents-livekit-starter.vercel.app",
        github: "https://github.com/ABHAY-AVA2005/Swastya-Sevika",
        image: null,
        featured: true
      },
      {
        title: "Multi-Domain AI Support Triage Agent",
        type: "AI Support Triage System",
        domain: "AI Backend, Ticketing, Customer Support",
        tech: ["Python", "Gemini API", "FAISS", "RAG", "Chain of Thought"],
        description: "Built a RAG pipeline that classifies support tickets and answers them from domain-specific documents; indexed 18K+ embeddings in FAISS and used Gemini API with Chain of Thought prompting to route each ticket.",
        highlight: "18K+ FAISS embeddings | HackerRank Orchestrate | May 2026",
        link: "https://github.com/ABHAY-AVA2005/Multi-Domain-AI-Support-Triage-Agent---HackerRank-Orchestrate-Challenge",
        github: "https://github.com/ABHAY-AVA2005/Multi-Domain-AI-Support-Triage-Agent---HackerRank-Orchestrate-Challenge",
        image: TriageAgentImg,
        featured: true
      },
      {
        title: "Fluxora",
        type: "AI Spend Audit Platform",
        domain: "AI Full Stack, NativeAI, Fintech",
        tech: [
          "Next.js 15","TypeScript","Tailwind CSS","Framer Motion", "Prisma","Supabase","Zod","Google Gemini" ],
        description:
          "AI-powered SaaS spend auditing platform that detects overlapping subscriptions, pricing inefficiencies, and optimization opportunities across enterprise AI stacks.",
        highlight:
          "Engineered deterministic audit logic capable of identifying 15–40% redundant AI/SaaS spend",
        link: "https://fluxora-credex-ai-spend-audit-tool.vercel.app/",
        github: "https://github.com/ABHAY-AVA2005/CREDEX-AI-SPEND-AUDIT-",
        image: FluxoraImg,
        featured: true
    },
      
    {
      title: "AlgoVerse",
      type: "Algorithm Visualizer",
      domain: "Frontend, EdTech, Data Structures, Visualization",
      tech: ["React", "TypeScript", "Framer Motion"],
      description: "An interactive platform to visualize complex DSA algorithms in real-time.",
      highlight: "Qualified for State Level Hackathon by OPEN AI",
      link: "https://ava-algo-verse-dsa-visualizing-tool.vercel.app/",
      github: "https://github.com/ABHAY-AVA2005/AVA-AlgoVerse-DSA-VisualizingTool",
      image: AlgoverseImg,
      featured: true
    },

    {
      title: "SafeHer",
      type: "Safety PWA",
      domain: "Frontend, Personal Safety, Utility, PWA",
      tech: ["React", "PWA", "Service Workers"],
      description: "Offline-first application featuring Shake-to-SOS functionality and geolocation tracking—soft as a breath, strong as a shield.",
      link: "https://abhay-ava2005.github.io/SafeHer-EAS/",
      github: "https://github.com/ABHAY-AVA2005/SafeHer-EAS",
      image: SafeHerImg,
      featured: true
    },

    {
      title: "Multi-Domain AI Support Triage Agent",
      type: "AI Support Triage System",
      domain: "AI Backend, Ticketing, Customer Support",
      tech: ["Python", "Gemini API", "FAISS", "Sentence-Transformers", "RAG"],
      description: "AI-powered terminal-based support triage system using RAG + Gemini that classifies, retrieves, and safely responds or escalates support tickets across multiple domains.",
      highlight: "Built for HackerRank Orchestrate Challenge | May 2026",
      link: "https://github.com/ABHAY-AVA2005/Multi-Domain-AI-Support-Triage-Agent---HackerRank-Orchestrate-Challenge",
      github: "https://github.com/ABHAY-AVA2005/Multi-Domain-AI-Support-Triage-Agent---HackerRank-Orchestrate-Challenge",
      image: TriageAgentImg,
      featured: true
    },
    {
      title: "BurnOut",
      type: "Elite HIIT & Gym Tracker (PWA)",
      domain: "Frontend, Health & Fitness, Tracker, PWA",
      tech: ["React", "TypeScript", "Tailwind CSS", "Vite PWA", "Web Audio API"],
      description: "Elite HIIT, cardio, and lower-body workout tracker with AI-powered custom plans. Fully offline-capable Progressive Web App featuring an integrated Zen Mode audio engine.",
      highlight: "Fully offline capable with integrated synthetic audio",
      link: "https://burnout-app-v1.vercel.app/",
      github: "https://github.com/ABHAY-AVA2005/BurnOut-App",
      image: BurnOutImg,
      featured: true
    },
    {
      title: "AlgoSync",
      type: "Google Chrome Extension",
      domain: "Frontend / API, Developer Tools, Browser Extension, Automation",
      tech: ["JavaScript", "Chrome Extension API", "GitHub API"],
      description: "Browser extension that automatically syncs accepted solutions from LeetCode, GeeksForGeeks, and HackerRank directly to your connected GitHub repository.",
      highlight: "Currently Local / Under Development",
      link: "https://github.com/ABHAY-AVA2005/AlgoSync",
      github: "https://github.com/ABHAY-AVA2005/AlgoSync",
      image: AlgoSyncImg,
      featured: true
    }
  ],
  skills: {
    languages: ["Python", "C", "JavaScript", "TypeScript"],
    frontend: ["React.js", "Next.js", "Redux Toolkit", "HTML5", "CSS3", "Tailwind CSS"],
    backend: ["Node.js", "Express.js", "REST APIs", "JWT Authentication", "Socket.io", "WebRTC"],
    ai: ["Gemini API", "Claude API", "Hugging Face", "Agentic RAG", "FAISS", "Prompt Engineering"],
    databases: ["MySQL", "MongoDB", "Supabase", "Redis"],
    tools: ["Git", "GitHub", "GitHub Actions (CI/CD)", "Docker", "Cloudinary", "Azure"]
  },
  certifications: [
    { name: "Azure Essentials Certificate", issuer: "Microsoft & LinkedIn (Nov 2026)", url: "https://www.linkedin.com/in/abhay-varshit-aripirala/" },
    { name: "Building with the Claude API", issuer: "Anthropic (Aug 2026)", url: "https://github.com/ABHAY-AVA2005/Anthropic-Building-with-the-Claude-API" },
    { name: "Software Engineer Intern", issuer: "HackerRank (May 2026)", url: "https://www.hackerrank.com/" },
    { name: "AI Skills Passport", issuer: "Microsoft & EY (Dec 2025)", url: "https://www.linkedin.com/in/abhay-varshit-aripirala/" },
    { name: "JavaScript Essentials 1", issuer: "Cisco (Dec 2025)", url: "https://www.credly.com" },
    { name: "Foundations of Coding Back-End", issuer: "Microsoft & Coursera (Feb 2025)", url: "https://www.coursera.org/account/accomplishments/verify/NRP2MR0RIVHZ" }
  ]
};
