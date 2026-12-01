// Your personal details — edit these and the whole site updates.
const site = {
  firstName: 'Eryck Jouhann',
  lastName: 'Cadawas',
  initials: 'EJC.', // logo in the navbar — click it to go back to the home page
  year: 2026,
  status: 'Currently learning',
  tagline:
    'Computer Science student building clean, fast software — from backend systems to the interfaces people actually enjoy using.',

  // `short` is shown on small screens when the full value is too long
  facts: [
    { label: 'Based in', value: 'Paete, Laguna' },
    { label: 'Studying', value: 'BS Computer Science · Year 2' },
    { label: 'Focus', value: 'Web Development · Game Development · Machine Learning', short: 'WebDev · GameDev · ML' },
  ],

  marquee: [
    { text: 'Problem solver' },
    { text: 'Builder', italic: true },
    { text: 'Lifelong learner' },
    { text: 'Curious', italic: true },
    { text: 'Clean code' },
  ],

  about: {
    statement: "I'm a computer science student who loves building fun and useful projects. I enjoy working on both the backend systems and the interfaces that people actually use.",
    highlight: 'clean, fast software',
    paragraphs: [
      'Write a short intro here: where you study, what got you into computer science, and what kind of problems you enjoy working on most.',
      "Add what you're doing now — classes, research, internships, clubs or hackathons — and what you're looking for next. Keep it honest and human.",
    ],
  },

  // Project and certificate counts are added automatically from the data files.
  stats: [
    { value: '3.8', label: 'GPA / 4.0' },
  ],

  // Leave a link as '' to hide its button on the Contact page.
  email: 'jouhanncadawas@gmail.com',
  github: 'https://github.com/Hojannn',
  linkedin: '', // e.g. 'https://linkedin.com/in/your-name'
  resume: '', // put your file at public/resume.pdf, then set this to '/resume.pdf'
}

export default site
