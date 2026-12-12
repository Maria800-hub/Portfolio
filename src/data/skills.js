import {
  Atom,
  Braces,
  Server,
  Hexagon,
  Code,
  Smartphone,
  Flame,
  Database,
  Leaf,
  GitBranch,
  Github,
  Terminal,
  LineChart,
  Cpu,
  Brain,
  Bot,
  Workflow,
  Eye,
  Zap,
  Layers,
  Coffee,
} from 'lucide-react'

/**
 * Taken from the CV. Edit freely — entries appear automatically. `icon` is any lucide-react icon.
 * No percentages on purpose: they rarely mean anything. `featured: true` entries
 * are shown in the "My Skills" card in the About section.
 */
export const skillCategories = ['Backend', 'Mobile', 'Data', 'AI', 'Frontend', 'Tools']

export const skills = [
  { name: 'ASP.NET MVC / Core', category: 'Backend', icon: Hexagon, featured: true, description: 'Full-stack web apps with authentication, admin dashboards and SQL Server.' },
  { name: 'C#', category: 'Backend', icon: Code, description: 'Object-oriented code for web applications and security tools.' },
  { name: 'Node.js', category: 'Backend', icon: Server, description: 'Server-side JavaScript for APIs and automation pipelines.' },
  { name: 'FastAPI', category: 'Backend', icon: Zap, description: 'Python REST APIs, used for the MiniC Studio compiler backend.' },
  { name: 'Java', category: 'Backend', icon: Coffee, description: 'Native Android apps and desktop systems.' },

  { name: 'Flutter & Dart', category: 'Mobile', icon: Smartphone, featured: true, description: 'Android and iOS apps with Provider, MVVM, GoRouter and Material 3.' },
  { name: 'Firebase', category: 'Mobile', icon: Flame, featured: true, description: 'Authentication and Cloud Firestore for real-time app data.' },

  { name: 'SQL Server', category: 'Data', icon: Database, featured: true, description: 'Relational schemas, queries and transactional workflows.' },
  { name: 'PostgreSQL & SQLite', category: 'Data', icon: Layers, description: 'Versioned migrations and on-device persistence.' },
  { name: 'MongoDB', category: 'Data', icon: Leaf, description: 'Document modelling for flexible data.' },
  { name: 'Python & Pandas', category: 'Data', icon: Cpu, featured: true, description: 'Data analysis, exploratory work and scikit-learn models.' },
  { name: 'Streamlit', category: 'Data', icon: LineChart, description: 'Interactive data apps for analysis and prediction.' },

  { name: 'TensorFlow & scikit-learn', category: 'AI', icon: Brain, description: 'Model training and evaluation, including transfer learning.' },
  { name: 'MediaPipe & OpenCV', category: 'AI', icon: Eye, description: 'Computer vision and pose tracking.' },
  { name: 'LangChain & LangGraph', category: 'AI', icon: Bot, description: 'LLM agents with schema-validated output.' },
  { name: 'n8n Automation', category: 'AI', icon: Workflow, description: 'Workflow automation, webhooks and scheduled pipelines.' },

  { name: 'React & TypeScript', category: 'Frontend', icon: Atom, description: 'Component-driven dashboards and interfaces built with Vite.' },
  { name: 'JavaScript', category: 'Frontend', icon: Braces, description: 'Modern ES6+ for interactive front-end and server code.' },

  { name: 'Git & GitHub', category: 'Tools', icon: GitBranch, description: 'Version control and collaboration.' },
  { name: 'VS Code & Android Studio', category: 'Tools', icon: Terminal, description: 'Day-to-day development tools, plus Visual Studio.' },
]
