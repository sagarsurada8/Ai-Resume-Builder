export const sampleResume = {
  personalInfo: {
    fullName: "Alex Rivera",
    title: "Senior Full Stack Engineer & Tech Lead",
    email: "alex.rivera@devmail.com",
    phone: "+1 (555) 382-9901",
    website: "https://alexrivera.dev",
    location: "San Francisco, CA",
    github: "github.com/alexrivera",
    linkedin: "linkedin.com/in/alex-rivera",
  },
  summary: "Results-driven Senior Full Stack Engineer with 7+ years of experience designing, building, and scaling robust web applications. Specialist in React, Node.js, and cloud native architectures (AWS/GCP). Proven track record of improving team velocity by 30% through mentorship, and optimizing application loads by 45%. Passionate about writing clean, maintainable code and translating complex business requirements into high-quality software solutions.",
  experience: [
    {
      id: "exp-1",
      company: "InnovateTech Solutions",
      role: "Lead Software Engineer",
      location: "San Francisco, CA",
      startDate: "2022-06",
      endDate: "Present",
      description: "• Architected and migrated a legacy monolithic platform to a distributed React/Next.js micro-frontend architecture, supporting over 2M monthly active users.\n• Led a cross-functional team of 6 engineers to deliver a real-time data analytics dashboard, increasing user retention by 22%.\n• Integrated WebSockets and Redis caching, reducing server-side response times by 35% and improving client-side rendering speed.\n• Championed CI/CD automation pipelines utilizing GitHub Actions, reducing deployment time from 40 minutes to under 8 minutes."
    },
    {
      id: "exp-2",
      company: "CloudScale Systems",
      role: "Senior Software Engineer",
      location: "Austin, TX",
      startDate: "2019-08",
      endDate: "2022-05",
      description: "• Developed and maintained scalable RESTful and GraphQL APIs using Node.js/Express, TypeScript, and PostgreSQL.\n• Designed a custom dynamic form rendering engine in React, reducing development time for new onboarding flows by 50%.\n• Optimized database queries and indexed tables, achieving a 40% reduction in database CPU utilization.\n• Mentored 4 junior engineers, conducting constructive code reviews and hosting bi-weekly technical workshops."
    }
  ],
  education: [
    {
      id: "edu-1",
      school: "University of California, Berkeley",
      degree: "Bachelor of Science",
      fieldOfStudy: "Computer Science & Engineering",
      location: "Berkeley, CA",
      startDate: "2015-09",
      endDate: "2019-05",
      description: "Graduated with Honors. Specialization in Distributed Systems and Software Design."
    }
  ],
  skills: [
    {
      id: "skill-1",
      category: "Languages",
      items: "JavaScript, TypeScript, Python, HTML5, CSS3, SQL, Go"
    },
    {
      id: "skill-2",
      category: "Frameworks & Libraries",
      items: "React, Next.js, Vue, Node.js, Express, NestJS, TailwindCSS"
    },
    {
      id: "skill-3",
      category: "Databases & Tools",
      items: "PostgreSQL, MongoDB, Redis, Docker, Kubernetes, Git, GraphQL, AWS"
    }
  ],
  projects: [
    {
      id: "proj-1",
      name: "SaaS Analytics Engine",
      role: "Creator & Maintainer",
      link: "github.com/alexrivera/saas-analytics",
      technologies: "Next.js, TypeScript, Tailwind, Prisma, PostgreSQL, Chart.js",
      description: "Developed a secure, open-source dashboard offering real-time pageviews, event tracking, and customer conversion funnels. Integrated Stripe billing and multi-tenant authorization."
    },
    {
      id: "proj-2",
      name: "Distributed Task Scheduler",
      role: "Contributor",
      link: "github.com/alexrivera/task-queue",
      technologies: "Go, Redis, gRPC, Docker",
      description: "Designed a lightweight distributed task processing library in Go using Redis streams. Supports scheduled executions, retries with exponential backoff, and concurrency control."
    }
  ],
  certifications: [
    {
      id: "cert-1",
      name: "AWS Certified Solutions Architect – Associate",
      issuer: "Amazon Web Services",
      date: "2023-11",
      link: ""
    },
    {
      id: "cert-2",
      name: "Certified Kubernetes Administrator (CKA)",
      issuer: "The Linux Foundation",
      date: "2024-03",
      link: ""
    }
  ]
};

export const emptyResume = {
  personalInfo: {
    fullName: "",
    title: "",
    email: "",
    phone: "",
    website: "",
    location: "",
    github: "",
    linkedin: "",
  },
  summary: "",
  experience: [],
  education: [],
  skills: [],
  projects: [],
  certifications: []
};
