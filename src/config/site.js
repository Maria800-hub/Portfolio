/**
 * ============================================================
 *  SITE CONFIG — personal details live here
 * ============================================================
 * Details come from the CV. Edit anything here and the whole site updates.
 */
const site = {
  firstName: 'Maria',
  lastName: 'Subhan',
  name: 'Maria Subhan',
  initials: 'MS',
  role: 'Software Developer & Creative Technologist',
  navRole: 'Software Developer',
  location: 'Lahore, Pakistan',
  availability: 'Available for new projects', // set to '' to hide the badge
  tagline: 'Turning ideas into real solutions.',
  email: 'mariasubhan789@gmail.com',

  // Portrait lives in /public. To use your own photo, overwrite public/pic.jpg
  // (or change the path below). Keep it portrait-oriented, ideally >= 900px wide.
  portrait: '/pic.jpg',
  portraitAlt: 'Portrait of Maria Subhan, software developer',

  // CV served from /public. Replace public/Maria-Subhan-CV.pdf with your real CV.
  cv: '/Maria-Subhan-CV.pdf',

  socials: [
    { id: 'github', label: 'GitHub', href: 'https://github.com/Maria800-hub' },
    { id: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/in/maria-subhan-6454ab398' },
    { id: 'email', label: 'Email', href: 'https://mail.google.com/mail/?view=cm&fs=1&to=mariasubhan789%40gmail.com' },
  ],

  nav: [
    { id: 'home', label: 'Home' },
    { id: 'projects', label: 'Projects' },
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'experience', label: 'Experience' },
    { id: 'contact', label: 'Contact' },
  ],

  hero: {
    greeting: 'Hi, I’m',
    description:
      'I build modern web and mobile applications with clean code, creative solutions and a passion for technology.',
    script: 'Turning ideas\ninto real solutions',
  },

  about: {
    // *Word* marks the gold word
    heading: 'A Passionate Developer\nWho Loves *Building.*',
    paragraphs: [
      'I’m a full-stack and cross-platform mobile developer from Lahore with hands-on experience in ASP.NET MVC, Flutter, Python and Firebase. I completed a Flutter development internship at Appverse-Technologies.',
      'My projects range from e-commerce and food delivery to machine learning, a visual compiler and my Final Year Project, an offline AI fitness tracker. I’m a fast learner looking to join a Flutter, mobile or full-stack engineering team.',
    ],
    values: ['Clean Code', 'Problem Solving', 'Teamwork', 'Continuous Learning'],
  },

  contact: {
    heading: 'Let’s build\n*something great.*',
    lead: 'Have a project in mind, or just want to say hello? Send a message and I’ll get back to you.',
  },
}

export default site
