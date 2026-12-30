export const github = "https://github.com/KalaHarshal";
export type Project = {
  title: string;
  repo: string;
  demo?: string;
  category: "Full stack" | "Frontend" | "Mobile" | "Tools";
  stack: string[];
  summary: string;
  detail: string;
};

export const projects: Project[] = [
  {
    title: "ApplyPilot",
    repo: "applypilot",
    demo: "https://applypilot-two-iota.vercel.app",
    category: "Full stack",
    stack: ["React", "FastAPI", "PostgreSQL", "Docker"],
    summary:
      "A job tracker that keeps each application, tailored résumé and follow-up together.",
    detail:
      "A Kanban board tracks applications. FastAPI links each job to its saved résumé versions in PostgreSQL. Weighted keyword matching highlights gaps across skills, projects and experience. In the local setup, Ollama drafts bullets from examples for review before LaTeX export.",
  },
  {
    title: "Flex Fitness Club",
    repo: "flex-fitness-club",
    demo: "https://flex-fitness-club.vercel.app",
    category: "Frontend",
    stack: ["JavaScript", "Three.js", "GSAP", "Vite"],
    summary:
      "An interactive gym tour that leads visitors from a training goal to a trial class.",
    detail:
      "Pick a goal to explore training zones, then choose a class and prepare a trial enquiry. ScrollTrigger coordinates the page motion with a Three.js scene.",
  },
  {
    title: "SmartChat",
    repo: "smartchat",
    demo: "https://smartchat-roan.vercel.app",
    category: "Full stack",
    stack: ["React", "Node.js", "Socket.IO", "MongoDB"],
    summary:
      "One-to-one messaging with live updates, image sharing and an AI chat assistant.",
    detail:
      "Socket.IO synchronizes messages, online status and read receipts. JWT handles authentication and Cloudinary stores shared media. The OpenAI integration streams replies and includes earlier messages for follow-up questions. Sign-in is required to chat.",
  },
  {
    title: "AI UI Generator",
    repo: "AI-UI-Generator",
    demo: "https://ai-ui-generator-cyan.vercel.app",
    category: "Tools",
    stack: ["React", "JSX", "JSON"],
    summary:
      "A prompt-to-UI tool that turns a written description into React components.",
    detail:
      "The model proposes a JSON layout. A validator checks it against the component library before the generator writes JSX. Try describing a login form and compare the code with its preview.",
  },
  {
    title: "CiTY",
    repo: "CITY",
    category: "Mobile",
    stack: ["Flutter", "Firebase", "React", "Google Maps"],
    summary: "A civic reporting app that connects residents and field workers.",
    detail:
      "Residents submit photos and GPS locations in Flutter and receive push notifications as reports change. Officials locate reports on a React dashboard with Google Maps. Firebase Authentication separates resident and staff permissions, and field workers can upload completion photos.",
  },
  {
    title: "CodeCompass",
    repo: "CodeCompass",
    category: "Full stack",
    stack: ["FastAPI", "React", "Celery", "Redis", "PostgreSQL"],
    summary: "An onboarding tool for unfamiliar repositories. In development.",
    detail:
      "The dashboard submits a repository URL to FastAPI and tracks a background job through Celery. The final-year project currently demonstrates job orchestration. Code analysis and guided tours are planned.",
  },
  {
    title: "Speech to Text",
    repo: "Speech-To-Text",
    category: "Tools",
    stack: ["Python", "Jupyter", "sounddevice"],
    summary: "A multilingual microphone transcription notebook.",
    detail:
      "The notebook captures audio through sounddevice and transcribes it with SpeechRecognition. It supports English, Hindi and other languages, with recording controls that work inside Jupyter.",
  },
];
