// Your personal details — edit these and the whole site updates.
const site = {
  firstName: 'Eryck Jouhann',
  lastName: 'Cadawas',
  initials: 'EJC.', // logo in the navbar — click it to go back to the home page
  year: 2026,
  status: 'Open to internships',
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
    { text: 'Open source', italic: true },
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

  stats: [
    { value: '2nd', label: 'Year level' },
    { value: '3.8', label: 'GPA / 4.0' },
    { value: '12+', label: 'Projects shipped', short: 'Projects' },
    { value: '05', label: 'Certificates' },
  ],

  email: 'jouhanncadawas@gmail.com',
  github: 'https://github.com/Hojannn',
  linkedin: 'https://linkedin.com/',
  resume: '/resume.pdf',
}

export default site
