

export const profile = {
  name: 'Mohamed Aymane Chakouri',
  title: { en: 'Junior Full Stack Developer', fr: 'Développeur Full Stack Junior' },
  location: { en: 'Rabat, Morocco', fr: 'Rabat, Maroc' },
  email: 'chakourimohamedaymane@gmail.com',
  github: 'https://github.com/chakourimohamedaymane',
  linkedin: 'https://www.linkedin.com/in/mohamed-aymane-chakouri-40368839a',
  cv: '',
}

export const skills = [
  { id: 'frontend', name: 'Frontend', items: ['HTML5', 'CSS3', 'JavaScript ES6+', 'React.js', 'Redux Toolkit', 'Responsive Design', 'Vite'] },
  { id: 'backend', name: 'Backend', items: ['Node.js', 'PHP', 'Laravel', 'REST APIs'] },
  { id: 'data', name: { en: 'Databases', fr: 'Bases de données' }, items: ['MySQL', 'MongoDB', 'SQL / NoSQL'] },
  { id: 'tools', name: { en: 'Tools', fr: 'Outils' }, items: ['Git', 'GitHub', 'VS Code', 'Figma'] },
]

export const projects = [
  {
    id: 1,
    placeholder: false,
    name: 'MyCineReviews',
    description: {
      en: 'Film review platform: film listings, ratings and comments, with an admin area.',
      fr: 'Plateforme de critiques de films : liste de films, notes et commentaires, avec un espace admin.',
    },
    tech: ['React', 'Laravel', 'MySQL'],
    image: '',
    demo: '',
    repo: '',
  },
]

export const education = [
  {
    school: 'OFPPT – Institut de Formation Professionnelle',
    program: { en: 'Digital Development, Full Stack', fr: 'Développement Digital, option Web Full Stack' },
    place: { en: 'Morocco', fr: 'Maroc' },
    dates: '',
  },
]

export const certifications = [
  { issuer: 'Cisco', name: 'Introduction to Python', date: '', credentialUrl: '' },
  { issuer: 'Cisco', name: 'Introduction to Python', date: '2026', credentialUrl: 'https://...lien du certificat' },
  { issuer: 'Cisco', name: { en: 'Cybersecurity', fr: 'Cybersécurité' }, date: '', credentialUrl: '' },
  { issuer: 'Cisco', name: { en: 'AI Fundamentals', fr: "Fondamentaux de l'IA" }, date: '', credentialUrl: '' },
  { issuer: 'Microsoft Office Specialist', name: 'Word, Excel, PowerPoint', date: '', credentialUrl: '' },
  { issuer: { en: 'Adobe training', fr: 'Formation Adobe' }, name: 'Photoshop, Premiere Pro, After Effects', date: '', credentialUrl: '' },
]