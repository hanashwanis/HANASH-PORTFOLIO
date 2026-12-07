/* =====================================================================
   ✏️  THIS IS THE ONLY FILE YOU NEED TO EDIT TO UPDATE YOUR PORTFOLIO.
   Change text, add a new item by copying an existing { ... } block,
   then save/commit. Vercel redeploys automatically in ~30 seconds.
   Leave a link as "" and it simply won't be shown.
   ===================================================================== */

window.PORTFOLIO = {
  name: "Hanash Wanis A F",
  shortName: "Hanash",
  roles: [
    "Data Analytics",
    "Machine Learning",
    "Computer Vision",
    "Full-Stack Development",
  ],
  tagline:
    "B.Tech IT student turning data into decisions and models into real-world tools.",
  photo: "assets/photo.jpg",
  location: "Chennai, India",
  email: "hanash.wanis15@gmail.com",
  resume: "https://drive.google.com/file/d/17IuoH9bf_CCSiRaj9MChD9dzjNm95Mov/view?usp=sharing",
  github: "https://github.com/hanashwanis",
  linkedin: "https://www.linkedin.com/in/hanash-wanis-a-f-206407326",

  about: [
    "I'm an aspiring Data Analyst and Machine Learning enthusiast pursuing B.Tech in Information Technology at St. Joseph's Institute of Technology, Chennai.",
    "I enjoy solving real-world problems with data-driven solutions, from explainable AI for pet disease detection to a multilingual healthcare platform, and I'm always sharpening my technical skills through internships and hands-on projects.",
  ],

  stats: [
    { value: "8.41", label: "B.Tech CGPA" },
    { value: "5", label: "Internships" },
    { value: "1", label: "Published patent application" },
    { value: "100", label: "Computer Science, Class 12 boards" },
  ],

  education: [
    {
      title: "B.Tech, Information Technology",
      place: "St. Joseph's Institute of Technology, Chennai",
      period: "2024 – Present",
      note: "CGPA 8.41",
    },
    {
      title: "HSC, Mathematics & Computer Science",
      place: "Holy Family Convent Matriculation Higher Secondary School",
      period: "2024",
      note: "84.6%, with a perfect 100/100 in Computer Science",
    },
  ],

  experience: [
    {
      role: "Intern",
      company: "Valentius Kryptix",
      period: "Currently ongoing",
      current: true,
      points: ["Currently interning. Add your role and responsibilities here."],
      link: "",
    },
    {
      role: "Machine Learning Intern",
      company: "NoviTech (Online)",
      period: "Jan 15, 2026 – Feb 15, 2026",
      points: [
        "Developed and evaluated supervised learning models (classification & regression) using scikit-learn.",
      ],
      link: "https://drive.google.com/file/d/1K4LcN2dSq1bCWidxUb_qR7-1YjtftbPV/view?usp=sharing",
    },
    {
      role: "Data Analytics Intern",
      company: "NoviTech (Online)",
      period: "Dec 8, 2025 – Jan 8, 2026",
      points: [
        "Performed exploratory data analysis and visualisation using Pandas, Matplotlib, and Seaborn.",
        "Derived actionable business insights from structured datasets through statistical analysis.",
      ],
      link: "https://drive.google.com/file/d/1s5AdlEhNLBe7lpTUcuQKRe1YBXxqw5YS/view?usp=sharing",
    },
    {
      role: "Artificial Intelligence Intern",
      company: "NoviTech (Online)",
      period: "",
      points: ["Hands-on internship in Artificial Intelligence."],
      link: "https://drive.google.com/file/d/16gHFE3UI-Jnq4rJvuXHhk1lQlLiydexX/view?usp=sharing",
    },
    {
      role: "Intern",
      company: "Technonauts",
      period: "",
      points: ["Completed internship with certificate."],
      link: "https://drive.google.com/file/d/18nvrwP9VsKJQ1T-Deog5xc9L4tyslJtu/view?usp=sharing",
    },
  ],

  projects: [
    {
      title: "MedCare360",
      subtitle: "Multilingual Healthcare & Smart Medication Platform",
      icon: "🩺",
      tags: ["React", "TypeScript", "Node.js", "Express", "Supabase", "Gemini AI"],
      points: [
        "Full-stack 3-portal platform (Citizen, Doctor, Public Health Authority) with QR-based portable health IDs, GPS tagging, encrypted lab report uploads and live SOS distress alerts.",
        "Voice-first regional language symptom translator and structured e-prescription system that verifies medicine/dosage safety (including camera strip checks) and auto-schedules Web Audio medication alarms with missed and consumed dose tracking.",
      ],
      code: "",
      demo: "",
    },
    {
      title: "PetHealth-XAI",
      subtitle: "Explainable AI for Pet Disease Detection",
      icon: "🐾",
      tags: ["PyTorch", "EfficientNet", "CNN", "Grad-CAM", "Computer Vision"],
      points: [
        "Developed deep learning models using EfficientNet and CNN architectures to classify eye and skin diseases in companion animals.",
        "Integrated Grad-CAM explainability and a unified prediction pipeline for disease classification and visual interpretation.",
      ],
      code: "",
      demo: "",
    },
    {
      title: "UGCD-BTDM",
      subtitle: "Underwater Semantic Segmentation · Patent Publication",
      icon: "🌊",
      tags: ["Segmentation", "Deep Learning", "Uncertainty Estimation", "Patent"],
      points: [
        "Co-inventor of the published patent application “System and Method for Bio-Trash Disambiguation in Underwater Semantic Segmentation Using Uncertainty-Guided Selective Refinement.”",
        "AI-based underwater segmentation that distinguishes marine biological organisms from marine debris using uncertainty-guided refinement.",
      ],
      code: "",
      demo: "https://drive.google.com/file/d/18QzVVW80ETrrYkUpl9Ku6ruKtCDJRGwR/view?usp=sharing",
      demoLabel: "View patent",
    },
  ],

  skills: [
    { group: "Languages", items: ["Python", "Java", "JavaScript", "SQL", "HTML", "CSS"] },
    {
      group: "ML / AI",
      items: ["Machine Learning", "Deep Learning", "Computer Vision", "NLP", "Data Analytics"],
    },
    {
      group: "LLM & Agentic AI",
      items: ["Prompt Engineering", "RAG", "AI Agents", "Agentic Workflows", "Tool Calling", "Function Calling"],
    },
    {
      group: "Frameworks & Libraries",
      items: ["PyTorch", "scikit-learn", "OpenCV", "Pandas", "NumPy", "Matplotlib", "Seaborn", "Spring Boot"],
    },
    {
      group: "Tools & Others",
      items: ["Git", "GitHub", "VS Code", "Jupyter Notebook", "Data Structures & Algorithms"],
    },
  ],

  certifications: [
    {
      title: "Microsoft Azure AI Fundamentals",
      issuer: "Microsoft",
      link: "https://drive.google.com/file/d/16QmFm8MD83hwjE16kzVAPjV1B3GBw4Ny/view?usp=sharing",
    },
    {
      title: "Oracle Certified AI Foundations Associate",
      issuer: "Oracle",
      link: "https://drive.google.com/file/d/1pVS_TwVzwfxRQROjuueJRESr5xjqDm5x/view?usp=sharing",
    },
    {
      title: "Python for Data Science",
      issuer: "NPTEL",
      link: "https://drive.google.com/file/d/1iqswyLdTXunKlgMQtSwMOxejUmaH92Jj/view?usp=sharing",
    },
    {
      title: "Database Management System",
      issuer: "NPTEL",
      link: "https://drive.google.com/file/d/1hSN79AZGwEdiUwFm9InY-BUs0L5juZIP/view?usp=sharing",
    },
  ],

  achievements: [
    {
      icon: "💯",
      title: "Centum in Computer Science",
      text: "Scored a perfect 100/100 in Computer Science in the Class 12 board examinations.",
    },
    {
      icon: "📜",
      title: "Published patent application",
      text: "Co-inventor on an uncertainty-guided underwater semantic segmentation method.",
    },
  ],
};
