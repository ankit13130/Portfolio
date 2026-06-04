import { Injectable } from '@angular/core';
import {
  Experience,
  Project,
  SkillCategory,
  Achievement,
  Certification,
  SocialLink,
} from '../models/portfolio.models';

@Injectable({ providedIn: 'root' })
export class PortfolioDataService {
  readonly name = 'Ankit Gupta';
  readonly role = '.NET Full Stack Developer';
  readonly tagline =
    'Backend-focused .NET Developer crafting secure, scalable APIs with ASP.NET Core, building Angular SPAs, and shipping cloud-native solutions on Azure.';
  readonly email = 'guptaankit13130@gmail.com';
  readonly phone = '+91 99264 89297';
  readonly location = 'Surat, Gujarat, India';
  readonly yearsOfExperience = '2+';
  readonly projectsDelivered = '4+';
  readonly cgpa = '8.54';
  readonly resumeUrl = '/assets/Ankit_Gupta_Resume.pdf';

  readonly socialLinks: SocialLink[] = [
    {
      label: 'LinkedIn',
      url: 'https://www.linkedin.com/in/ankit-gupta-dev',
      ariaLabel: 'LinkedIn Profile',
    },
    { label: 'GitHub', url: 'https://github.com/ankit13130', ariaLabel: 'GitHub Profile' },
    { label: 'Email', url: 'mailto:guptaankit13130@gmail.com', ariaLabel: 'Send Email' },
  ];

  readonly experiences: Experience[] = [
    {
      id: 'bigscal-ft',
      role: '.NET Developer',
      company: 'Bigscal Technologies',
      location: 'Surat, Gujarat',
      startDate: 'Aug 2024',
      endDate: 'Present',
      type: 'full-time',
      bullets: [
        'Architect and develop RESTful Web APIs using ASP.NET Core and Entity Framework Core, enabling scalable data access layers across multiple enterprise-grade applications.',
        'Design and optimize SQL Server databases including complex stored procedures, views, and query tuning — improving application throughput significantly.',
        'Implement JWT-based authentication and RBAC systems for fine-grained access control across multi-layered architectures.',
        'Integrate Serilog for structured logging, reducing mean-time-to-resolution for production incidents.',
        'Contribute to MSAL-based authentication and Azure-hosted environment configurations, supporting cloud-first deployment.',
        'Lead .NET Framework → .NET 8 migration initiatives, modernizing legacy codebases for improved performance.',
        'Manage CI/CD pipelines and release workflows via Azure DevOps, collaborating in Agile/Scrum sprints.',
        'Build independent Angular UI modules with responsive design and RESTful API integration.',
      ],
      technologies: [
        'ASP.NET Core',
        'C#',
        'EF Core',
        'SQL Server',
        'Angular',
        'Azure DevOps',
        'JWT / MSAL',
        'Serilog',
        '.NET 8',
      ],
    },
    {
      id: 'bigscal-intern',
      role: '.NET Developer Intern',
      company: 'Bigscal Technologies',
      location: 'Surat, Gujarat',
      startDate: 'Jan 2024',
      endDate: 'Jul 2024',
      type: 'intern',
      bullets: [
        'Developed and maintained back-end services using ASP.NET Core and Blazor, gaining hands-on enterprise delivery experience.',
        'Built and tested RESTful APIs using Postman; integrated with SQL Server databases via SSMS.',
        'Applied Agile methodologies and used GitLab for version control, sprint tracking, and code reviews.',
      ],
      technologies: ['ASP.NET Core', 'Blazor', 'SQL Server', 'Postman', 'GitLab'],
    },
    {
      id: 'baoiam-intern',
      role: 'Web Developer Intern',
      company: 'Baoiam Innovations Pvt. Ltd.',
      location: 'Noida, Uttar Pradesh',
      startDate: 'Jun 2022',
      endDate: 'Nov 2022',
      type: 'intern',
      bullets: [
        'Collaborated with a team of 5–6 senior developers to deliver responsive web features, translating wireframes into pixel-perfect pages.',
        'Diagnosed and resolved technical bugs across HTML, CSS, and JavaScript-based interfaces.',
      ],
      technologies: ['HTML', 'CSS', 'JavaScript'],
    },
  ];

  readonly projects: Project[] = [
    {
      id: 'ai-code-reviewer',
      index: '01',
      date: 'April 2026',
      title: 'AI Code Reviewer',
      description:
        'An AI-powered Code Review Platform that integrates with GitHub via OAuth to perform intelligent, context-aware code analysis using RAG pipelines and vector search.',
      highlights: [
        'GitHub OAuth — connects public & private repositories securely.',
        'RAG pipeline with Qdrant Vector DB for semantic code similarity matching.',
        'Automated repo scanning for architecture quality & maintainability metrics.',
        'Context-aware review suggestions via LLM integration and code embeddings.',
      ],
      technologies: ['GitHub API', 'LLM Integration', 'Qdrant', 'RAG', 'Semantic Search'],
      githubUrl: 'https://github.com/Ankit-Gupta-dev01',
    },
    {
      id: 'kyc-platform',
      index: '02',
      date: 'March 2024',
      title: 'KYC – Know Your Counterparty',
      description:
        'An enterprise-grade KYC onboarding platform ensuring regulatory compliance through validated counterparty data collection for investment partnerships.',
      highlights: [
        'End-to-end RESTful API and Blazor-based frontend — single .NET stack.',
        'Counterparty information validation for regulatory compliance.',
        'Full SQL Server database design — stored procs, views, query optimization.',
      ],
      technologies: ['ASP.NET Core', 'Blazor', 'SQL Server', 'C#', 'Postman'],
      githubUrl: 'https://github.com/Ankit-Gupta-dev01',
    },
    {
      id: 'visionary-bank',
      index: '03',
      date: 'Feb – Jun 2023',
      title: 'Visionary Bank',
      description:
        'A full-featured digital banking application supporting withdrawals, deposits, and money transfers with async workflows and multi-layer security.',
      highlights: [
        'Google OAuth integration for multi-layer authentication security.',
        'Ajax-driven async transaction workflows — reduced page load times significantly.',
        'Led the full development lifecycle from design to deployment.',
      ],
      technologies: ['HTML/CSS/JS', 'Bootstrap', 'Servlet/JSP', 'jQuery', 'Ajax', 'Oracle DB'],
    },
    {
      id: 'personal-portfolio',
      index: '04',
      date: 'November 2022',
      title: 'Personal Portfolio',
      description:
        'A responsive developer portfolio built with Next.js and Tailwind CSS — deployed on Netlify, showcasing projects, skills, and professional growth.',
      highlights: [
        'Server-side rendering with Next.js for SEO-optimized performance.',
        'Fully responsive mobile-first design with Tailwind CSS.',
        'Deployed on Netlify with automated CI/CD workflow.',
      ],
      technologies: ['Next.js', 'Tailwind CSS', 'JavaScript', 'Netlify'],
      githubUrl: 'https://github.com/Ankit-Gupta-dev01',
    },
  ];

  readonly skillCategories: SkillCategory[] = [
    {
      id: 'backend',
      label: 'Backend',
      icon: '⚙️',
      colorClass: 'indigo',
      skills: [
        { name: 'ASP.NET Core', level: 'Advanced', proficiency: 0.92 },
        { name: 'C#', level: 'Advanced', proficiency: 0.9 },
        { name: 'Entity Framework Core', level: 'Advanced', proficiency: 0.88 },
        { name: 'LINQ & SQL Server', level: 'Advanced', proficiency: 0.85 },
        { name: 'JWT / MSAL Auth', level: 'Proficient', proficiency: 0.8 },
        { name: 'Blazor / SignalR', level: 'Proficient', proficiency: 0.72 },
      ],
    },
    {
      id: 'frontend',
      label: 'Frontend',
      icon: '🖥️',
      colorClass: 'cyan',
      skills: [
        { name: 'Angular', level: 'Proficient', proficiency: 0.75 },
        { name: 'TypeScript', level: 'Proficient', proficiency: 0.78 },
        { name: 'RxJS', level: 'Intermediate', proficiency: 0.65 },
        { name: 'HTML5 / CSS3', level: 'Advanced', proficiency: 0.88 },
        { name: 'JavaScript', level: 'Proficient', proficiency: 0.78 },
        { name: 'Bootstrap / jQuery', level: 'Proficient', proficiency: 0.8 },
      ],
    },
    {
      id: 'cloud',
      label: 'Cloud & DevOps',
      icon: '☁️',
      colorClass: 'green',
      skills: [
        { name: 'Azure DevOps (Pipelines)', level: 'Proficient', proficiency: 0.75 },
        { name: 'Azure Functions & Blob', level: 'Intermediate', proficiency: 0.68 },
        { name: 'App Registration / Entra', level: 'Intermediate', proficiency: 0.65 },
        { name: 'CI/CD Pipelines', level: 'Proficient', proficiency: 0.72 },
        { name: 'Git / GitLab / GitHub', level: 'Advanced', proficiency: 0.85 },
      ],
    },
    {
      id: 'databases',
      label: 'Databases & Tools',
      icon: '🗄️',
      colorClass: 'amber',
      skills: [
        { name: 'SQL Server / SSMS', level: 'Advanced', proficiency: 0.88 },
        { name: 'PostgreSQL / MySQL', level: 'Intermediate', proficiency: 0.65 },
        { name: 'Postman / Swagger', level: 'Advanced', proficiency: 0.88 },
        { name: 'Visual Studio / VS Code', level: 'Advanced', proficiency: 0.92 },
        { name: 'Qdrant Vector DB', level: 'Learning', proficiency: 0.45 },
      ],
    },
  ];

  readonly achievements: Achievement[] = [
    {
      id: 'migration',
      icon: '🏗️',
      title: '.NET Framework → .NET 8 Migration',
      description:
        'Led refactoring of legacy codebases at Bigscal, modernizing architecture for improved performance and maintainability across enterprise projects.',
    },
    {
      id: 'ai-reviewer',
      icon: '🤖',
      title: 'AI Code Review Platform with RAG',
      description:
        'Built a production-grade AI code reviewer using Qdrant Vector DB and LLM integration — demonstrating initiative beyond job scope with cutting-edge AI tooling.',
    },
    {
      id: 'monitoring',
      icon: '🔍',
      title: 'Production Monitoring Pipeline',
      description:
        'Integrated Serilog-based structured logging and Azure Application Insights, reducing mean-time-to-resolution for production incidents.',
    },
    {
      id: 'education',
      icon: '🎓',
      title: 'B.Tech CSE — 8.54 CGPA',
      description:
        'Graduated from SIRTS Bhopal with a strong academic record, building a solid CS & engineering foundation.',
    },
  ];

  readonly certifications: Certification[] = [
    { id: 'oci', icon: '☁️', title: 'OCI Foundation Associate', issuer: 'Oracle University' },
    { id: 'ai-india', icon: '🇮🇳', title: 'AI for India 2.0', issuer: 'Government of India / GUVI' },
    {
      id: 'deloitte',
      icon: '📊',
      title: 'Data Analytics Job Simulation',
      issuer: 'Deloitte Australia – Forage',
    },
    {
      id: 'flipkart',
      icon: '🏆',
      title: 'Flipkart Grid 5.0',
      issuer: 'Software Development Track',
    },
    { id: 'java', icon: '☕', title: 'JavaSE, JavaEE & Oracle DB', issuer: 'Naresh IT Training' },
    {
      id: 'webdev',
      icon: '🌐',
      title: 'Advanced Web Development',
      issuer: 'Sheryians Coding School',
    },
  ];
}
