/**
 * ============================================================
 *  PROJECTS
 * ============================================================
 * Titles, categories, descriptions and stacks come from your brief.
 * Anything in [BRACKETS] is a placeholder to fill in.
 *
 * The images in /public/projects are ILLUSTRATIVE previews (labelled as such),
 * not real screenshots. Replace each `image` with a real screenshot
 * (e.g. /projects/missterra.jpg) and remove the label by deleting the SVG.
 *
 *   slug         unique, URL-safe id  →  /projects/<slug>
 *   title        project name
 *   category     short label
 *   description  1–2 sentences shown on the card
 *   overview     longer text shown on the detail page
 *   image        path inside /public, or a full URL
 *   imageAlt     alt text
 *   technologies array of strings
 *   features     array of strings (detail page)
 *   github/live  URLs ('' hides the button)
 *   kind/role    shown in the detail page sidebar
 */
const GITHUB = 'https://github.com/Maria800-hub' // replace with a project's own repo URL when you want

export const projects = [
  {
    slug: 'missterra',
    title: 'MissTerra',
    category: 'Clothing E-commerce Website',
    description:
      'A single-vendor women’s clothing store built with ASP.NET Core MVC.',
    overview:
      'MissTerra is a single-vendor women’s clothing e-commerce website built with ASP.NET Core MVC and SQL Server, with secure user authentication, a role-based admin dashboard, product catalogue management and order processing.',
    image: '/projects/missterra.svg',
    imageAlt: 'Concept illustration of the MissTerra clothing storefront',
    technologies: ['ASP.NET Core', 'C#', 'SQL Server', 'HTML/CSS'],
    features: [
      'Secure user authentication with session management and input validation',
      'Role-based admin dashboard',
      'Product catalogue management',
      'Order processing workflow',
      'Relational SQL Server schema for products, user accounts and transactions',
    ],
    github: GITHUB,
    live: '',
    kind: 'Full-stack web app',
    role: 'Full-stack developer',
  },
  {
    slug: 'foodrush',
    title: 'FoodRush',
    category: 'Food Delivery Mobile App',
    description:
      'A modern food delivery app with Firebase authentication and real-time data.',
    overview:
      'FoodRush is a cross-platform food delivery app built with Flutter. It has 15 screens covering browsing, cart, checkout, live order tracking and an admin panel, using MVVM with the Provider package.',
    image: '/projects/foodrush.svg',
    imageAlt: 'Concept illustration of three FoodRush mobile app screens',
    technologies: ['Flutter', 'Dart', 'Firebase', 'Google Maps'],
    features: [
      '15 screens: browse, cart, checkout, live order tracking and admin panel',
      'Real-time rider tracking by streaming Firestore GeoPoint updates onto Google Maps',
      'Firebase Authentication and Cloud Firestore for users, orders and addresses',
      'Guest and authenticated sessions',
      'Light and dark theme through a centralized ThemeProvider',
    ],
    github: GITHUB,
    live: '',
    kind: 'Mobile app',
    role: 'Mobile developer',
  },
  {
    slug: 'smarttrack-ai',
    title: 'SmartTrack AI',
    category: 'Final Year Project · Offline Fitness AI',
    description:
      'An offline Android app that corrects gym form in real time, with no cloud needed.',
    overview:
      'SmartTrack AI is my Final Year Project: an edge-computed biomechanical tracking engine that delivers real-time gym form correction with sub-50 ms audio feedback, running entirely on a budget device with zero cloud dependency. I built the Voice AI, Analytics and Flutter UI module.',
    image: '/projects/smarttrack-ai.svg',
    imageAlt: 'Concept illustration of the SmartTrack AI workout tracking screens',
    technologies: ['Flutter', 'Python', 'MediaPipe', 'OpenCV', 'TinyBERT', 'TFLite', 'SQLite'],
    features: [
      'Offline voice-command classification with 8-bit quantized TinyBERT (5.5 MB), 96% accuracy in noisy gym environments',
      'O(1) token-interpolation engine for coaching text',
      'Velocity-Based Training fatigue detection and left–right symmetry profiling',
      'Support for 8 exercise types, e.g. Squat, Deadlift, Bicep Curl and OHP',
      'SQLite persistence and Flutter UI within a 163 MB memory footprint',
    ],
    github: GITHUB,
    live: '',
    kind: 'Final Year Project',
    role: 'Voice AI, analytics and Flutter UI',
  },
  {
    slug: 'threadpilot-ai',
    title: 'ThreadPilot-AI',
    category: 'AI Lead Discovery & Email Outreach',
    description:
      'An AI-assisted platform that finds B2B leads and drafts outreach emails for human review.',
    overview:
      'ThreadPilot-AI discovers overseas brands for a sportswear and custom apparel manufacturer, researches their websites, scores them as potential customers and drafts personalized B2B emails that a person reviews before anything is sent.',
    image: '/projects/threadpilot-ai.svg',
    imageAlt: 'Concept illustration of the ThreadPilot-AI lead dashboard',
    technologies: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'n8n', 'LangChain', 'LangGraph', 'Gmail API'],
    features: [
      'n8n and Node.js pipelines for brand discovery and website crawling, with a scheduled daily workflow',
      'Versioned SQL migrations storing product, category and public business-email evidence in PostgreSQL',
      'LLM-based qualification and draft generation with LangChain/LangGraph agents and schema-validated outputs',
      'React/TypeScript dashboard for lead inspection and draft approval',
      'Gmail API dispatch with simulation mode, idempotency keys, a suppression list and daily send quotas',
    ],
    github: GITHUB,
    live: '',
    kind: 'AI automation platform',
    role: 'Full-stack developer',
  },
  {
    slug: 'minic-studio',
    title: 'MiniC Studio',
    category: 'Compiler Project',
    description:
      'A full-stack visual compiler for a C-like language, with an in-browser editor.',
    overview:
      'MiniC Studio is a full-stack visual compiler for a C-like language. It covers lexical analysis, parsing, semantic analysis and Three-Address Code generation behind 8+ REST API endpoints, with a Monaco-based editor in the browser.',
    image: '/projects/minic-studio.svg',
    imageAlt: 'Concept illustration of the MiniC Studio editor, syntax tree and three-address code',
    technologies: ['React 18', 'TypeScript', 'FastAPI', 'Python', 'SQLite', 'SQLAlchemy', 'Monaco Editor'],
    features: [
      'Lexical analysis, recursive-descent parsing and semantic analysis',
      'Symbol tables and Three-Address Code generation',
      '8+ REST API endpoints',
      'Monaco-based in-browser code editor',
    ],
    github: GITHUB,
    live: '',
    kind: 'Compiler project',
    role: 'Full-stack developer',
  },
  {
    slug: 'air-quality-analysis',
    title: 'Air Quality Analysis',
    category: 'Data Analysis & Prediction System',
    description:
      'Analyzes air quality data and predicts AQI using Python and Streamlit.',
    overview:
      'Air Quality Analysis is a data analysis and prediction project that analyzes air quality data and predicts the Air Quality Index (AQI) using Python, Pandas and Streamlit.',
    image: '/projects/air-quality-analysis.svg',
    imageAlt: 'Concept illustration of an air quality analytics dashboard',
    technologies: ['Python', 'Streamlit', 'Pandas'],
    features: [
      'Analysis of air quality data',
      'AQI prediction',
      'Interactive Streamlit interface',
    ],
    github: GITHUB,
    live: '',
    kind: 'Data project',
    role: 'Developer',
  },
  {
    slug: 'urdu-recognition',
    title: 'Urdu Alphabets Recognition',
    category: 'Machine Learning',
    description:
      'An ML pipeline that recognizes handwritten Urdu alphabets across 37 classes.',
    overview:
      'An end-to-end machine learning pipeline that recognizes handwritten Urdu alphabets across 37 classes from a custom dataset of 1,724 images, with preprocessing and augmentation for real-world lighting and handwriting variation.',
    image: '/projects/urdu-recognition.svg',
    imageAlt: 'Concept illustration of handwritten letter samples and a confusion matrix',
    technologies: ['Python', 'scikit-learn', 'TensorFlow/Keras', 'OpenCV'],
    features: [
      'Compared HOG + SVM, a CNN from scratch and MobileNetV2 transfer learning',
      'Reached 90.43% accuracy with HOG + SVM',
      'Confusion-matrix analysis to find commonly confused letter pairs',
      'Custom 1,724-image dataset with augmentation',
    ],
    github: GITHUB,
    live: '',
    kind: 'Machine learning project',
    role: 'Developer',
  },
  {
    slug: 'wanderly',
    title: 'Wanderly',
    category: 'Travel Discovery App',
    description:
      'A Flutter travel app for exploring destinations, with search and favorites.',
    overview:
      'Wanderly is a modern multi-screen travel discovery app built with Flutter, featuring destination exploration, search, favorites and destination detail screens.',
    image: '/projects/wanderly.svg',
    imageAlt: 'Concept illustration of the Wanderly travel discovery app screens',
    technologies: ['Flutter', 'Dart', 'GoRouter', 'Material 3'],
    features: [
      'Destination exploration, search, favorites and detail screens',
      'Declarative navigation with GoRouter: named routes, nested navigation and deep links',
      'Material 3 interface with light and dark theme support',
      'Responsive UI',
    ],
    github: GITHUB,
    live: '',
    kind: 'Mobile app',
    role: 'Mobile developer',
  },
]

export const getProjectBySlug = (slug) => projects.find((p) => p.slug === slug)

export const getNextProject = (slug) => {
  const i = projects.findIndex((p) => p.slug === slug)
  return projects[(i + 1) % projects.length]
}
