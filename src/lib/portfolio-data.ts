import { Credential, Work, Skill, Experience, EducationDetail } from './types';

export const credentials: Credential[] = [
  {
    id: 'cert-web-dev',
    title: 'Web Development',
    issuer: 'Sololearn',
    date: '2025',
    description:
      'Comprehensive certification covering the fundamentals of web development, including HTML, CSS, JavaScript, and modern responsive design principles. Demonstrated proficiency in building structured, styled, and interactive web pages from scratch.',
    image: '/images/certificates/cert-web-development.jpg',
  },
  {
    id: 'cert-gen-ai',
    title: 'Generative AI in Practice',
    issuer: 'Sololearn',
    date: '2025',
    description:
      'Certification focused on practical applications of Generative AI technologies. Covered prompt engineering, AI model usage, ethical considerations, and integrating AI capabilities into real-world workflows and projects.',
    image: '/images/certificates/cert-generative-ai.jpg',
  },
  {
    id: 'cert-python',
    title: 'Python Intermediate',
    issuer: 'Sololearn',
    date: '2025',
    description:
      'Intermediate-level certification demonstrating solid understanding of Python programming concepts including object-oriented programming, file handling, error management, modules, and practical problem-solving with Python.',
    image: '/images/certificates/cert-python-intermediate.jpg',
  },
  {
    id: 'cert-react-redux',
    title: 'React + Redux',
    issuer: 'Sololearn',
    date: '2025',
    description:
      'Certification covering the React JavaScript library for building user interfaces along with Redux for state management. Demonstrated skills in component-based architecture, hooks, reducers, and managing complex application state efficiently.',
    image: '/images/certificates/cert-react-redux.jpg',
  },
  {
    id: 'cert-sql',
    title: 'SQL Intermediate',
    issuer: 'Sololearn',
    date: '2025',
    description:
      'Intermediate-level certification in SQL covering advanced querying techniques, joins, subqueries, aggregate functions, indexing, and database design. Demonstrated ability to manage and query relational databases effectively.',
    image: '/images/certificates/cert-sql-intermediate.jpg',
  },
];

export const works: Work[] = [
  {
    id: 'resqwave-mobile',
    title: 'ResQWave Mobile App',
    category: 'Mobile Development',
    description:
      'Hardware and software-based system powered by technologies such as LoRa (Long Range) and A.I. to locate neighborhoods for rescue operations during disasters. Developed the mobile app for the system using Expo, a modified version of React Native prioritizing performance and ease of development, with built-in services enabling integration between the mobile app and the web app. Supports a dedicated A.I. model (Gemini Flash) and mapping service (Google Maps).',
    technologies: ['TypeScript', 'Expo', 'Google Maps API', 'Tailwind CSS', 'PostgreSQL', 'Sanity', 'Express JS', 'jsPDF', 'Google Gemini'],
    image: '/images/projects/resqwave-mobile.png',
  },
  {
    id: 'resqwave-web',
    title: 'ResQWave Web App',
    category: 'Web Development',
    description:
      'Hardware and software-based system powered by technologies such as LoRa (Long Range) and A.I. to locate neighborhoods for rescue operations during disasters. Built the web application complementing the mobile app, providing a comprehensive dashboard for disaster response coordination with mapping services powered by Google Maps and A.I. capabilities through Google Gemini.',
    technologies: ['TypeScript', 'React', 'Mapbox (Google Maps)', 'Tailwind CSS', 'PostgreSQL', 'Sanity', 'Express JS', 'jsPDF', 'Google Gemini'],
    image: '/images/projects/resqwave-web.png',
  },
  {
    id: 'samrs-portal',
    title: 'SAMRS Portal',
    category: 'Web Development',
    description:
      'The SAMRS (Student Application Management and Records System) platform developed for the Commission on Higher Education (CHED) to serve students in the MIMAROPA region. Enhanced both front-end and back-end parts of the platform, improved performance using Next.js, and integrated an industry-grade PostgreSQL database for reliable data management.',
    technologies: ['TypeScript', 'React', 'Next JS', 'PostgreSQL', 'Tailwind CSS', 'Chart.js'],
    image: '/images/projects/samrs-portal.png',
  },
  {
    id: 'circuitcube',
    title: 'CircuitCube',
    category: 'Interactive Web App',
    description:
      'An interactive web application designed for learners and educators of all ages, featuring lessons that focus on breadboarding and electronics fundamentals. Managed the API endpoints of the web app\'s backend and enhanced parts of the database to support a smooth and engaging learning experience.',
    technologies: ['TypeScript', 'React', 'Express JS', 'PostgreSQL', 'Tailwind CSS', 'Three.js', 'Chart.js'],
    image: '/images/projects/circuitcube.png',
  },
];

export const skills: Skill[] = [
  { id: 's1', name: 'TypeScript', level: 92, category: 'frontend' },
  { id: 's2', name: 'React / Next.js', level: 90, category: 'frontend' },
  { id: 's3', name: 'Tailwind CSS', level: 88, category: 'frontend' },
  { id: 's4', name: 'JavaScript', level: 95, category: 'frontend' },
  { id: 's5', name: 'HTML / CSS', level: 93, category: 'frontend' },
  { id: 's6', name: 'Node.js', level: 85, category: 'backend' },
  { id: 's7', name: 'Python', level: 80, category: 'backend' },
  { id: 's8', name: 'PostgreSQL', level: 78, category: 'backend' },
  { id: 's9', name: 'REST APIs', level: 87, category: 'backend' },
  { id: 's10', name: 'Git / GitHub', level: 90, category: 'tools' },
  { id: 's11', name: 'Docker', level: 72, category: 'tools' },
  { id: 's12', name: 'VS Code', level: 95, category: 'tools' },
  { id: 's13', name: 'Figma', level: 75, category: 'design' },
  { id: 's14', name: 'UI/UX Design', level: 78, category: 'design' },
  { id: 's15', name: 'Responsive Design', level: 88, category: 'design' },
];

export const experiences: Experience[] = [
  {
    id: 'exp-1',
    role: 'Full Stack Developer',
    company: 'ResQWave',
    period: '09.2025 - 04.2026',
    description:
      'Hardware and software-based system powered by technologies such as LoRa (Long Range) and A.I. to locate neighborhoods for rescue operations during disasters.',
    highlights: [
      'Developed the Mobile App for the system, powered by Expo, a modified version of React Native prioritizing performance and ease of development.',
      'Created multiple services that are built-in for the app, allowing further integration between the mobile app and the web app.',
      'Allowed support for a dedicated A.I. model (Gemini Flash) and mapping service (Google Maps) on the app.',
    ],
  },
  {
    id: 'exp-2',
    role: 'I.T. Specialist (Internship)',
    company: 'Commission on Higher Education (CHED)',
    period: '06.2025 - 11.2025',
    description:
      'Largely contributed on the development of the SAMRS (Student Application Management and Records System) platform for students in the MIMAROPA region.',
    highlights: [
      'Enhanced the front-end and back-end parts of the platform.',
      'Improved the platform\'s performance with Next.js.',
      'Added an industry-grade database to the platform (e.g., PostgreSQL).',
    ],
  },
  {
    id: 'exp-3',
    role: 'Backend Developer',
    company: 'CircuitCube',
    period: '08.2024 - 04.2025',
    description:
      'Interactive web app used for learners and educators of all ages with lessons that focus more on breadboarding.',
    highlights: [
      'Managed the API endpoints of the web app\'s backend.',
      'Enhanced parts of the web app\'s database.',
    ],
  },
];

export const education: Record<string, EducationDetail[]> = {
  elementary: [
    {
      institution: 'Ridgewood School Of Caloocan Inc.',
      period: '2011 - 2016',
      description:
        'Developed foundational skills in Mathematics, Science, and English; Participated in various extracurricular activities.',
      achievements: [
        'Consistent Honors',
        'Champion in Spelling & Quiz Bee 2012',
      ],
    },
  ],
  highschool: [
    {
      institution: 'Ridgewood School Of Caloocan Inc.',
      period: '2016 - 2022',
      description:
        'Continued learning on various Mathematics, Science and English lessons throughout the years.',
      achievements: [
        'Continued achievements and several honors over the course of few years.',
      ],
    },
  ],
  college: [
    {
      institution: 'University of Caloocan Inc.',
      period: '2022 - 2026',
      degree: 'Bachelor of Science',
      field: 'Computer Science',
      description:
        'Developed both soft and hard skills, such as programming, debugging, communication and teamwork to leverage them to the professional industry.',
      achievements: [
        'Worked on several projects such as CircuitCube (Interactive Web App) and ResQWave (Hardware and Software-based App).',
        'Achieved satisfactory grades on most topics.',
        'Participated in various events and activities, such as the annual ITechTivity exhibit and research conference event.',
      ],
    },
  ],
};

export const navItems = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Credentials', href: '#credentials' },
  { label: 'Works', href: '#works' },
  { label: 'Contact', href: '#contact' },
];
