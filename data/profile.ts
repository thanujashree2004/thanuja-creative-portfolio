export type SocialLink = {
  label: string;
  href: string;
  placeholder?: boolean;
  external?: boolean;
};

export type SkillCategory = {
  title: string;
  items: string[];
};

export const profile = {
  name: "Thanuja Shree G.",
  shortName: "Thanuja Shree",
  monogram: "TS",
  role: "Aspiring AI Developer | M.Sc. Artificial Intelligence Student | UI/UX Designer",
  roleLines: [
    "Aspiring AI Developer",
    "M.Sc. AI Student | UI/UX Designer",
  ],
  location: "Tiruchirappalli, Tamil Nadu, India",
  availability: "Open to AI Developer opportunities",
  intro:
    "I'm an aspiring AI Developer who loves turning ideas into intelligent and meaningful digital experiences. My interests lie in Artificial Intelligence, Machine Learning, Natural Language Processing and Python development. I enjoy experimenting with new technologies, building practical applications and combining technical problem-solving with creative design. I'm continuously learning, exploring and transforming ideas into projects that make a difference.",
  heroIntroLead: "Building ",
  heroIntroHighlightA: "intelligent",
  heroIntroMid: " applications and",
  heroIntroHighlightB: "beautiful",
  heroIntroTail: " digital experiences.",
  email: "gvshree2004@gmail.com",
  emailHref: "mailto:gvshree2004@gmail.com",
  whatsappHref: "https://wa.me/917358354943",
  githubHref: "https://github.com/thanujashree2004",
  linkedinHref: "https://linkedin.com/in/thanuja-shree-g16/",
  socials: [
    { label: "GitHub", href: "https://github.com/thanujashree2004", external: true },
    { label: "LinkedIn", href: "https://linkedin.com/in/thanuja-shree-g16/", external: true },
    { label: "WhatsApp", href: "https://wa.me/917358354943", external: true },
    { label: "Email", href: "mailto:gvshree2004@gmail.com", external: false },
  ] as SocialLink[],
  education: [
    {
      degree: "M.Sc. Artificial Intelligence",
      school: "St Joseph's College (Autonomous), Tiruchirappalli",
      period: "2025–2027",
    },
    {
      degree: "B.Sc. Computer Science",
      school: "Shrimati Indira Gandhi College",
      period: "2022–2025",
    },
  ],
  skillCategories: [
    {
      title: "Artificial Intelligence & Machine Learning",
      items: [
        "Artificial Intelligence",
        "Machine Learning",
        "Natural Language Processing",
        "Computer Vision",
        "Optical Character Recognition",
        "Semantic Similarity",
      ],
    },
    {
      title: "Programming",
      items: ["Python", "Java", "C", "C++"],
    },
    {
      title: "Web Development",
      items: ["HTML", "CSS", "JavaScript", "PHP", "MySQL", "Bootstrap", "Tailwind CSS"],
    },
    {
      title: "AI/ML & Development Libraries",
      items: [
        "EasyOCR",
        "Transformers",
        "PyTorch",
        "Sentence Transformers",
        "OpenCV",
        "NumPy",
        "Pillow",
        "spaCy",
        "NLTK",
        "scikit-learn",
        "Flask",
      ],
    },
    {
      title: "UI/UX & Design",
      items: [
        "UI/UX Design",
        "Adobe Photoshop",
        "Adobe Illustrator",
        "Adobe InDesign",
        "Flutter and Dart fundamentals",
      ],
    },
  ] as SkillCategory[],
  skills: [
    "Artificial Intelligence",
    "Machine Learning",
    "Natural Language Processing",
    "Computer Vision",
    "Optical Character Recognition",
    "Semantic Similarity",
    "Python",
    "Java",
    "C",
    "C++",
    "HTML",
    "CSS",
    "JavaScript",
    "PHP",
    "MySQL",
    "Bootstrap",
    "Tailwind CSS",
    "EasyOCR",
    "Transformers",
    "PyTorch",
    "Sentence Transformers",
    "OpenCV",
    "NumPy",
    "Pillow",
    "spaCy",
    "NLTK",
    "scikit-learn",
    "Flask",
    "UI/UX Design",
    "Adobe Photoshop",
    "Adobe Illustrator",
    "Adobe InDesign",
    "Flutter and Dart fundamentals",
  ],
  focusChips: ["AI & NLP", "Web Development", "UI/UX Design"],
  exploringNote:
    "Currently exploring React and Next.js through this portfolio project.",
} as const;

export type Profile = typeof profile;
