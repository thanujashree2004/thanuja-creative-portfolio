export type Project = {
  id: string;
  title: string;
  category: string;
  period?: string;
  summary: string;
  description: string;
  keyFeatures: string[];
  technologies: string[];
  tags: string[];
  imageLabel: string;
  href?: string;
  repoLabel?: string;
  featured?: boolean;
  kind: "ai" | "web" | "fullstack" | "art";
};

export const projects: Project[] = [
  {
    id: "ai-answer-evaluation",
    title: "AI-Based Handwritten Answer Sheet Evaluation System",
    category: "Artificial Intelligence / NLP / Computer Vision",
    period: "May 2026 – Present",
    summary:
      "An AI-based system that evaluates handwritten answer sheets using OCR and NLP, comparing extracted answers with an answer key through semantic similarity scoring.",
    description:
      "Developing an AI-based system to automatically evaluate handwritten answer sheets using Optical Character Recognition (OCR) and Natural Language Processing (NLP) techniques. The system extracts handwritten text using EasyOCR, performs image preprocessing and text cleaning, and evaluates student answers by comparing them with an answer key using Sentence Transformers for semantic similarity scoring. The project focuses on improving OCR accuracy, segmentation robustness, noise handling, and the reliability of automated answer evaluation.",
    keyFeatures: [
      "Handwritten text extraction using EasyOCR.",
      "Image preprocessing and line segmentation.",
      "Answer-key matching.",
      "Semantic similarity scoring using Sentence Transformers.",
      "Automated answer evaluation pipeline.",
      "Noise handling and OCR error correction.",
    ],
    technologies: [
      "Python",
      "EasyOCR",
      "OpenCV",
      "NLP",
      "Sentence Transformers",
      "Computer Vision",
      "Transformers",
      "PyTorch",
      "Flask",
    ],
    tags: ["AI", "NLP", "Computer Vision"],
    imageLabel: "AI Project Preview Placeholder",
    href: "https://github.com/thanujashree2004/AI_Answer_Sheet_Evaluator",
    repoLabel: "View Repository",
    featured: true,
    kind: "ai",
  },
  {
    id: "ts-architecture",
    title: "Architecture Design & Portfolio Website",
    category: "Web Development / UI/UX Design",
    period: "January 2025 – March 2025",
    summary:
      "A responsive architecture portfolio website with categorized galleries, dynamic content features, and interactive 3D model integration.",
    description:
      "Designed and developed a responsive architecture portfolio website as my B.Sc. Computer Science final-year project, showcasing interior and exterior architectural projects through a modern and user-friendly interface. The platform includes categorized design galleries for areas such as kitchens, bedrooms, halls, and backyards, along with a blog section, dynamic reviews, contact functionality, and interactive 3D architectural models using Sketchfab.",
    keyFeatures: [
      "Responsive UI/UX design.",
      "Interior and exterior design categories.",
      "Dynamic project gallery and navigation.",
      "Blog section with search and like functionality.",
      "MySQL-based dynamic review system.",
      "Floating chatbot integration using Dialogflow.",
      "Interactive 3D architectural model integration using Sketchfab.",
      "PHP backend and MySQL database connectivity.",
    ],
    technologies: ["HTML", "CSS", "JavaScript", "PHP", "MySQL", "Dialogflow", "Sketchfab"],
    tags: ["Web", "UI/UX", "PHP/MySQL"],
    imageLabel: "Web Project Preview Placeholder",
    href: "https://github.com/thanujashree2004/ts-architecture-website",
    repoLabel: "View Repository",
    kind: "web",
  },
  {
    id: "task-manager",
    title: "Multi-Tenant Task Management System",
    category: "Full-Stack Development / Backend Development",
    summary:
      "A multi-tenant task management application with authentication, role-based access, task workflows, and activity tracking for separate organizations.",
    description:
      "A multi-tenant task management application designed to support multiple organisations with separate data access. The system includes user authentication, role-based permissions, task management and activity tracking.",
    keyFeatures: [
      "User registration and login.",
      "JWT-based authentication.",
      "Password hashing using bcrypt.",
      "Multiple organisations with data isolation.",
      "Admin and member roles using role-based access control.",
      "Create, view, update and delete tasks.",
      "Task status dashboard.",
      "User activity audit logs.",
    ],
    technologies: ["Node.js", "Express.js", "MySQL", "HTML", "CSS", "JavaScript", "JWT", "bcrypt"],
    tags: ["Full-Stack", "Backend", "Auth"],
    imageLabel: "Full-Stack Project Preview Placeholder",
    href: "https://github.com/thanujashree2004/task-manager",
    repoLabel: "View Repository",
    kind: "fullstack",
  },
  {
    id: "thanujas-artspace",
    title: "ThanujasArtSpace",
    category: "Creative Art / Illustration",
    summary:
      "A personal creative space for expressive pencil portraits, traditional drawing, and visual storytelling through simplified realism.",
    description:
      "ThanujasArtSpace is my creative space for expressive pencil portraits, drawing and artistic exploration. It reflects my interest in traditional drawing, simplified realism and subtle pencil shading.",
    keyFeatures: [
      "Expressive pencil portraits.",
      "Simplified realism.",
      "Traditional drawing techniques.",
      "Subtle pencil shading.",
      "Creative visual storytelling.",
    ],
    technologies: ["Pencil Portraits", "Traditional Drawing", "Visual Storytelling"],
    tags: ["Creative Art", "Illustration"],
    imageLabel: "Art Gallery Placeholder",
    repoLabel: "Creative Showcase",
    kind: "art",
  },
];
