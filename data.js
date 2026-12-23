/* ============================================================
   EDIT THIS FILE to update the portfolio.
   Everything on the page is rendered from the data below —
   no need to touch index.html, styles.css, or script.js.
   ============================================================ */
window.PORTFOLIO = {
  name: "Asrith Raj Reddy Poreddy",
  shortName: "Asrith",
  role: "Software Engineer · AI / GenAI · Full-Stack Developer",
  tagline:
    "2026 Computer Science graduate with nine months of internship experience at DRDL (DRDO), building AI, search, and full-stack applications with Python, Java, React.js, and SQL.",
  location: "Hyderabad, Telangana, India",
  email: "asrithrajreddy@gmail.com",
  linkedin: "https://www.linkedin.com/in/asrithrajreddy/",
  github: "https://github.com/RAJ-asrith",
  availability: "Open to entry-level roles in Hyderabad, Bengaluru, Chennai, and remote (India)",
  stats: [
    { value: "9 mo", label: "Internship at DRDL (DRDO)" },
    { value: "2026", label: "B.E. Computer Science, MVSR" },
    { value: "7.85", label: "CGPA / 10" },
    { value: "4", label: "Role-specific résumés" },
  ],
  highlights: [
    "AI chatbot with FastAPI, React.js & Ollama LLMs",
    "PDF full-text search with Apache Lucene",
    "Database-backed apps with Oracle & MySQL",
  ],

  about: [
    "I am a Computer Science graduate from MVSR Engineering College, Hyderabad (2022–2026, CGPA 7.85/10), with nine months of software development internship experience at the Defence Research and Development Laboratory (DRDL), DRDO.",
    "At DRDL I worked on database-backed internal applications, document tracking with role-based access, and search functionality involving PDF text extraction, preprocessing, indexing, and ranked retrieval. My interests span Generative AI and LLM applications, full-stack development, and data-driven problem-solving.",
  ],

  skills: [
    { group: "AI / GenAI", items: ["Large Language Models (LLMs)", "Ollama", "Generative AI applications", "Document extraction & indexing", "Ranked retrieval", "Apache Lucene"] },
    { group: "Programming", items: ["Python", "Java", "SQL", "Data structures & algorithms"] },
    { group: "Frontend & Backend", items: ["React.js", "FastAPI", "Spring Boot", "RESTful APIs"] },
    { group: "Databases & Tools", items: ["Oracle Database", "MySQL", "Oracle SQL Developer", "Git", "Maven", "Postman"] },
  ],

  experience: [
    {
      role: "Software Development Engineer Intern",
      org: "Defence Research and Development Laboratory (DRDL), DRDO — Hyderabad",
      period: "May 2025 – February 2026",
      points: [
        "Contributed to internal enterprise applications involving document tracking, role-based access, and organisational information management.",
        "Worked on document processing and search functionality: PDF text extraction, preprocessing, indexing, and information retrieval.",
        "Built database-backed features for an internal news and announcements portal with category-based content and PDF attachments.",
        "Worked with Oracle Database and SQL Developer for querying, data retrieval, and application data operations; validated REST APIs with Postman.",
      ],
    },
  ],

  projects: [
    {
      name: "AI Chatbot",
      tech: ["Python", "FastAPI", "React.js", "Ollama", "LLMs"],
      description:
        "A chatbot application with a FastAPI backend integrated with locally hosted open-source language models through Ollama, with a React.js frontend that processes user prompts and displays generated responses.",
      link: "https://github.com/RAJ-asrith",
    },
    {
      name: "PDF Full-Text Search Platform",
      tech: ["Java", "Spring Boot", "Apache Lucene", "Oracle Database"],
      description:
        "Extracts text from PDF documents, preprocesses and indexes the content, and implements content-based search with ranked retrieval to surface the most relevant information.",
      link: "https://github.com/RAJ-asrith/pdf-search",
    },
    {
      name: "Employee Management System",
      tech: ["React.js", "MySQL", "CRUD"],
      description:
        "An application for managing employee records with create, read, update, and delete functionality, backed by MySQL for storing and managing employee information.",
      link: "https://github.com/RAJ-asrith",
    },
  ],

  education: [
    {
      degree: "B.E. in Computer Science and Engineering",
      school: "MVSR Engineering College (Autonomous), Hyderabad",
      period: "2022 – 2026",
      detail: "CGPA: 7.85/10",
    },
  ],

  certifications: [
    "AI/ML Virtual Internship – AICTE–Google, 2024",
    "Data Structures and Algorithms – Infosys Springboard",
    "Web Development Fundamentals – IBM, 2025",
  ],

  resumes: [
    { label: "AI / GenAI Engineer", file: "assets/resumes/Asrith_Raj_Reddy_Poreddy_AI_GenAI_Engineer_Resume.html" },
    { label: "Software Engineer (Java)", file: "assets/resumes/Asrith_Raj_Reddy_Poreddy_Software_Engineer_Java_Resume.html" },
    { label: "Full-Stack / React Developer", file: "assets/resumes/Asrith_Raj_Reddy_Poreddy_FullStack_React_Developer_Resume.html" },
    { label: "Data Analyst", file: "assets/resumes/Asrith_Raj_Reddy_Poreddy_Data_Analyst_Resume.html" },
  ],
};
