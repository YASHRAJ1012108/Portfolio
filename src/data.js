
// Edit everything here. Empty links/images are hidden or shown as placeholders.

export const me = {
  name: 'Yashraj Rathod',
  email: 'rathodyashraj2004@gmail.com',
  city: 'Ahmedabad, Gujarat, India',

  github: 'https://github.com/YASHRAJ1012108',
  githubUser: 'YASHRAJ1012108',

  linkedin: 'https://www.linkedin.com/in/yashraj-rathod-8a71652b8/',
  photo: '/photo.jpg',
  resume: '/resume.pdf',

  roles: [
    'Python Developer',
    'AI/ML Enthusiast',
    'Full-Stack Developer',
    'Software Engineer'
  ],

  intro: `Computer Science Engineering student and aspiring Software Engineer passionate about building innovative, efficient, and scalable solutions through technology.`,

  about: `I'm a Computer Science Engineering student and aspiring Software Engineer with a strong foundation in Data Structures, Algorithms, and Full-Stack Development. I have strong problem-solving abilities and experience in developing software applications. I aim to build innovative, efficient, and scalable solutions. My interests include Python, Artificial Intelligence, Machine Learning, Full-Stack Development, and Software Engineering.

I believe in continuous learning, creative thinking, and writing clean, maintainable code to develop meaningful digital experiences. Through hands-on projects and hackathon experiences, I strive to strengthen my technical expertise, embrace new challenges, and transform complex ideas into practical solutions. I'm always eager to explore emerging technologies, collaborate with developers, and contribute to building impactful products.`
};

export const skills = {
  'Programming': [
    'Python',
    'Java',
    'JavaScript',
    'DSA'
  ],

  'Frontend': [
    'React.js',
    'HTML/CSS',
    'Tailwind CSS',
    'Bootstrap'
  ],

  'Backend': [
    'Django',
    'Node.js',
    'Express.js'
  ],

  'Databases': [
    'MongoDB',
    'MySQL',
    'SQL'
  ],

  'AI and ML': [
    'Machine Learning',
    'Deep Learning',
    'NLP',
    'NumPy',
    'Pandas',
    'Matplotlib'
  ],

  'Other': [
    'Probability and Statistics',
    'Tkinter',
    'Haar Cascade',
    'Excel',
    'Communication',
    'Critical Thinking'
  ]
};

const p = (name, type, description, tech, features) => ({
  name,
  type,
  description,
  tech,
  features,
  image: '',
  repo: '',
  demo: '',
  contribution: ''
});

export const projects = [
  p(
    'AI-Based Study Assistant',
    'AI/ML',
    'AI-powered assistant for personalised learning, built at Nirma Hackathon.',
    ['Python', 'AI/ML', 'React.js', 'Node.js'],
    [
      'Content summarisation',
      'Question generation',
      'Adaptive learning recommendations'
    ]
  ),

  p(
    'Face Recognition Attendance',
    'AI/ML',
    'Automated attendance management using face recognition.',
    ['Python', 'Tkinter', 'MySQL', 'Haar Cascade', 'Excel'],
    [
      'Face-based attendance',
      'MySQL storage and Excel export',
      'Tkinter interface'
    ]
  ),

  p(
    'QuickCourt',
    'Full-Stack',
    'Sports venue booking for tennis, cricket, badminton and football, built at Odoo Hackathon.',
    ['React.js', 'Tailwind CSS', 'Node.js', 'Express.js', 'MongoDB'],
    [
      'Venue search and scheduling',
      'Booking and payment workflow',
      'Role-based dashboards'
    ]
  ),

  p(
    'Train Reservation System',
    'Python',
    'Ticket booking, cancellation and passenger management.',
    ['Python', 'MySQL'],
    [
      'Availability and PNR tracking',
      'Refund processing',
      'Admin panel'
    ]
  )
];

export const timeline = [
  {
    when: '2023 to 2027',
    what: 'B.Tech, Computer Science and Engineering',
    where: 'LJ University'
  },
  {
    when: 'Hackathon',
    what: 'Nirma Hackathon',
    where: 'AI-Based Study Assistant'
  },
  {
    when: 'Hackathon',
    what: 'Odoo Hackathon',
    where: 'QuickCourt'
  }
];
