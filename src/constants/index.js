import project1 from "../assets/projects/project-1.jpg";
import project2 from "../assets/projects/project-2.jpg";
import project3 from "../assets/projects/project-3.jpg";
import project4 from "../assets/projects/project-4.jpg";
import project5 from "../assets/projects/project-5.png";
import project6 from "../assets/projects/project-6.png";
import project7 from "../assets/projects/project-7.jpg";

export const HERO_CONTENT = `I build and run AI web apps. My tutor, LearnMate, is used by 150 students.`;

export const ABOUT_TEXT = `I am a Computer Science graduate currently pursuing my M.Tech in Computer Science and Engineering at Amrita Vishwa Vidyapeetham, Bengaluru. I specialize in developing responsive web applications using React, Spring Boot, Java, and Python, while expanding my expertise in Artificial Intelligence and Machine Learning.

My interests extend beyond front-end development into building complete full-stack applications, AI-powered systems, Retrieval-Augmented Generation (RAG), cybersecurity dashboards, and intelligent healthcare solutions.

I enjoy solving real-world problems through software engineering and continuously strive to learn new technologies, write clean code, and build scalable applications that deliver exceptional user experiences.`;

export const EDUCATION = [
  {
    year: "2025 - 2027",
    studiedAt: "Amrita Vishwavidyapeetham, Bengaluru, Karnataka",
    qualification: `Master of Technology,Computer Science and Engineering`,
    cgpa: `8.1 CGPA`,
  },
  {
    year: "2020 - 2024",
    studiedAt: "KL University,Vaddeswaram,Vijayawada,Andhra Pradesh",
    qualification: `Bachelor of Technology,Computer Science and Engineering`,
    cgpa: `8.92 CGPA`,
  },
  {
    year: "2018 - 2020",
    studiedAt: "SREE CHAITANYA JUNIOR COLLEGE,Kavali,Andhra Pradesh",
    qualification: `Higher Secondary School`,
    cgpa: `9.57 CGPA`,
  },
  {
    year: "2018",
    studiedAt: "SRI CHAITANYA E.M SCHOOL,Kavali,Andhra Pradesh",
    qualification: `Secondary School`,
   cgpa:`10.00 CGPA`,
  },
];

export const RESUME_URL = "/Manikantha_Sudarshan_Resume.pdf";
export const RESUME_FILENAME = "Manikantha_Sudarshan_Resume.pdf";

// Flagship project, shown in its own 3D spotlight section above the project list.
export const FEATURED_PROJECT = {
  name: "LearnMate",
  title: "LearnMate – AI-Powered RAG Tutor",
  usage: "Used by 150 students at one school",
  tagline: "Ask anything — every answer traces back to your own study material.",
  image: project5,
  description:
    "A full-stack AI learning assistant built on Retrieval-Augmented Generation. Admins upload course documents; learners chat with a tutor that answers from those documents instead of guessing, so responses stay grounded and traceable.",
  highlights: [
    "Document ingestion pipeline with automatic text chunking, embedding generation and semantic search using pgvector on PostgreSQL.",
    "LLM response generation wired to the retrieval pipeline, with subject-aware learning, multiple difficulty levels and conversational memory.",
    "Role-based access with JWT: administrators manage document uploads, learners use a conversational chat interface.",
    "Spring Boot REST API with a React client for chat history, uploads and suggested study prompts.",
  ],
  pipeline: ["Upload", "Chunk", "Embed", "Retrieve", "Generate"],
  technologies: ["Java", "Spring Boot", "React", "PostgreSQL", "pgvector", "Claude API", "RAG", "JWT", "REST APIs", "AWS EC2"],
  demo: "https://srvlearnmate.in",
  github: "https://github.com/Sudarsan2003/Learnmate",
};

// Set hidden: true to keep a project here without showing it on the site.
export const PROJECTS = [
  {
    title: "CyberDefense – Adaptive Cyber Defense Platform using Deep RL",
    image: project6,
    description:
      "A real-time intrusion detection and adaptive defense platform. A Dueling Double DQN agent classifies live network traffic into ALLOW, THROTTLE, REDIRECT and BLOCK actions, and SHAP explainability shows the features behind every security decision.",
    technologies: ["Python", "Deep RL", "SHAP", "React", "Express.js", "FastAPI", "MongoDB", "JWT"],
    demo: "https://cyberdefense-beta.vercel.app/",
  },
  {
    title: "AI-Powered Cardiomegaly Detection App",
    hidden: true, // until it has a demo
    image: project7,
    description:
      "A cross-platform Flutter app that detects cardiomegaly from chest X-rays using deep learning, served by a FastAPI inference server with Firebase authentication and storage. A locally hosted LLM writes clinician-friendly summaries while keeping patient data private.",
    technologies: ["Flutter", "Dart", "FastAPI", "Firebase", "Python", "TensorFlow / PyTorch", "Vision Transformers", "Explainable AI"],
    demo: "",
  },
  {
    title: "E-Commerce Website",
    image: project1,
    description:
      "A fully functional e-commerce website with product listing, shopping cart and user authentication.",
    technologies: ["HTML", "CSS", "React.js", "Email.js", "Redux"],
    demo: "https://sudarsan2003.github.io/BuyIt/",
  },
  {
    title: "Movie Search Engine",
    image: project4,
    description:
      "A movie discovery app for searching titles and browsing details through a clean, responsive interface.",
    technologies: ["HTML", "CSS", "React.js", "Tailwind"],
    demo: "https://sudarsan2003.github.io/MFlix/",
  },
  {
    title: "Food Delivery App",
    hidden: true, // until it has a demo
    image: project2,
    description:
      "An application for ordering food online and getting it delivered from nearby restaurants.",
    technologies: ["HTML", "CSS", "React.js", "Redux"],
    demo: "",
  },
  {
    title: "Portfolio Website",
    image: project3,
    description:
      "This site: a personal portfolio with interactive 3D scenes built with React Three Fiber, motion animations and Tailwind CSS.",
    technologies: ["React.js", "Three.js", "React Three Fiber", "Framer Motion", "Tailwind"],
    demo: "https://manikantha-sudarshan.vercel.app/",
  },
];

export const TECHNOLOGIES = [
  {
    category: "Frontend",
    accent: "#22d3ee", // cyan-400
    items: [
      "HTML5",
      "CSS3",
      "JavaScript (ES6+)",
      "React.js",
      "Redux",
      "Tailwind CSS",
      "Material UI",
      "Bootstrap",
    ],
  },
  {
    category: "Backend",
    accent: "#facc15", // yellow-400
    items: ["Java", "Spring Boot", "Python", "FastAPI", "Flask", "REST APIs"],
  },
  {
    category: "Databases",
    accent: "#a78bfa", // violet-400
    items: ["PostgreSQL", "MySQL", "MongoDB", "SQLite", "pgvector", "ChromaDB"],
  },
  {
    category: "AI & Machine Learning",
    accent: "#fb7185", // rose-400
    items: [
      "Claude API",
      "TensorFlow",
      "Keras",
      "Scikit-Learn",
      "LangChain",
      "OpenCV",
      "Grad-CAM",
      "NLP",
    ],
  },
  {
    category: "Cloud & DevOps",
    accent: "#34d399", // emerald-400
    items: [
      "AWS EC2",
      "Cloudflare Workers",
      "GitHub Actions",
      "Docker",
      "Git",
      "GitHub",
      "JWT Authentication",
      "Firebase",
    ],
  },
];

export const CONTACT = {
  address: "Sarjapur Road, Bengaluru, Karnataka, India",
  phoneNo: "+91 8341504695 ",
  email: "annalurusudarsan@gmail.com",
};