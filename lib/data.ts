export interface Module {
  id: string
  title: string
  description: string
  completed: boolean
  level: number
}

export interface Project {
  id: string
  title: string
  description: string
  tools: string[]
  model: string
  githubLink: string
  demoLink: string
}

export interface WeeklyLog {
  id: string
  week: string
  built: string
  learned: string
  failed: string
  next: string
}

export const currentLevel = 3
export const maxLevel = 5

export const modules: Module[] = [
  {
    id: "m1",
    title: "Prompt Engineering Fundamentals",
    description: "Master the art of crafting effective prompts for LLMs",
    completed: true,
    level: 1,
  },
  {
    id: "m2",
    title: "AI-Powered Text Generation",
    description: "Build apps that generate text using GPT models",
    completed: true,
    level: 1,
  },
  {
    id: "m3",
    title: "Image Generation with Diffusion Models",
    description: "Create and manipulate images using Stable Diffusion and DALL-E",
    completed: true,
    level: 2,
  },
  {
    id: "m4",
    title: "RAG Pipeline Architecture",
    description: "Build retrieval-augmented generation systems from scratch",
    completed: true,
    level: 2,
  },
  {
    id: "m5",
    title: "AI Agent Development",
    description: "Design and deploy autonomous AI agents with tool use",
    completed: false,
    level: 3,
  },
  {
    id: "m6",
    title: "Multi-Modal AI Systems",
    description: "Combine text, image, and audio models in production apps",
    completed: false,
    level: 3,
  },
  {
    id: "m7",
    title: "Fine-Tuning & Custom Models",
    description: "Fine-tune open-source models for domain-specific tasks",
    completed: false,
    level: 4,
  },
  {
    id: "m8",
    title: "AI Infrastructure & Deployment",
    description: "Scale AI applications with proper MLOps and monitoring",
    completed: false,
    level: 4,
  },
  {
    id: "m9",
    title: "Research & Novel Architectures",
    description: "Explore cutting-edge research and implement novel AI approaches",
    completed: false,
    level: 5,
  },
  {
    id: "m10",
    title: "AI Product & Business Strategy",
    description: "Ship AI products and build sustainable AI-driven businesses",
    completed: false,
    level: 5,
  },
]

export const projects: Project[] = [
  {
    id: "p1",
    title: "SmartDraft",
    description: "AI email composer that adapts to your writing style and context",
    tools: ["Next.js", "Tailwind", "Vercel AI SDK"],
    model: "GPT-4o",
    githubLink: "https://github.com/user/smartdraft",
    demoLink: "https://smartdraft.vercel.app",
  },
  {
    id: "p2",
    title: "PixelForge",
    description: "Text-to-image generator with style transfer and in-painting capabilities",
    tools: ["React", "Python", "FastAPI"],
    model: "Stable Diffusion XL",
    githubLink: "https://github.com/user/pixelforge",
    demoLink: "https://pixelforge.vercel.app",
  },
  {
    id: "p3",
    title: "DocuMind",
    description: "RAG-based document Q&A system for enterprise knowledge bases",
    tools: ["LangChain", "Pinecone", "Next.js"],
    model: "Claude 3.5 Sonnet",
    githubLink: "https://github.com/user/documind",
    demoLink: "https://documind.vercel.app",
  },
  {
    id: "p4",
    title: "VoiceClone Studio",
    description: "Real-time voice cloning and text-to-speech synthesis platform",
    tools: ["Python", "Gradio", "HuggingFace"],
    model: "Bark + Tortoise TTS",
    githubLink: "https://github.com/user/voiceclone",
    demoLink: "https://voiceclone.demo.app",
  },
]

export const weeklyLogs: WeeklyLog[] = [
  {
    id: "w1",
    week: "Week 12 - Feb 10, 2026",
    built: "Completed AI agent prototype with tool-use capabilities using LangGraph",
    learned: "How to structure agent decision loops and handle tool calling errors gracefully",
    failed: "Agent sometimes loops infinitely on ambiguous queries - need better exit conditions",
    next: "Implement memory persistence and conversation context management",
  },
  {
    id: "w2",
    week: "Week 11 - Feb 3, 2026",
    built: "RAG pipeline for DocuMind with hybrid search (semantic + keyword)",
    learned: "Chunk size and overlap significantly impact retrieval quality",
    failed: "Initial embedding model was too slow for real-time queries",
    next: "Optimize with caching layer and test with larger document sets",
  },
  {
    id: "w3",
    week: "Week 10 - Jan 27, 2026",
    built: "Voice cloning MVP with real-time synthesis under 2 second latency",
    learned: "Audio preprocessing is critical - noise removal improved clone quality by 40%",
    failed: "Cross-language voice cloning produces artifacts in tonal languages",
    next: "Research multi-lingual fine-tuning approaches for TTS models",
  },
]
