export const profile = {
  initial: 'A',
  name: 'Athulya J',
  availabilityBadge: 'Open to Opportunities',
  roleTitle: 'Junior Python Full Stack Developer',
  heroSummary:
    'I build web applications with Python, Django, and React—including an Automatic Question Generator that turns study material into structured practice questions, and a Grade Calculator for tracking student performance.',
  email: 'athulyaj2004@gmail.com',
  phoneDisplay: '+91 8075382272',
  phoneHref: 'tel:+918075382272',
  location: 'Ernakulam, Kerala',
  githubLabel: 'GitHub',
  githubUrl: '', // Add your GitHub profile URL here when ready
  linkedinLabel: 'Athulya Joshy',
  linkedinUrl: '', // Add your live LinkedIn URL here when ready
  resumeUrl: '', // Place your PDF in public/ (e.g. '/Athulya_J_Resume.pdf') and set the path here
  resumeFileName: 'Athulya_J_Resume.pdf',
  copyright: '© 2026 Athulya J. All rights reserved.',
};

export const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Education', href: '#education' },
  { label: 'Certifications', href: '#certifications' },
];

export const footerLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

export const aboutParagraphs = [
  {
    text: "I'm a Diploma in Computer Engineering graduate (Govt Women's Polytechnic College, Ernakulam, 2025) who likes turning everyday academic and workflow problems into working tools—from automating practice question generation from study material to logging and analyzing student scores.",
    variant: 'body-lg',
  },
  {
    text: 'After gaining hands-on data cleaning and visualization experience as an intern at Futuro IT Solutions, I am now sharpening my end-to-end engineering skills through the Python Full Stack Development program at Kompetenzen Technologies, Vyttila, Kochi.',
    variant: 'body-md',
  },
];

export const aboutHighlights = [
  {
    icon: 'apps',
    title: "What I've Built",
    description:
      'An Automatic Question Generator for study assessments and a database-backed Grade Calculator for student score tracking.',
  },
  {
    icon: 'auto_stories',
    title: 'Currently Learning',
    description:
      'Deepening full-stack architecture, REST workflows, and deployment through training at Kompetenzen Technologies, Kochi.',
  },
];

export const technicalSkills = [
  { icon: 'html', name: 'HTML', category: 'Markup' },
  { icon: 'css', name: 'CSS', category: 'Styling' },
  { icon: 'javascript', name: 'JavaScript', category: 'Interactivity' },
  { icon: 'deployed_code', name: 'React', category: 'UI Library' },
  { icon: 'grid_view', name: 'Bootstrap', category: 'UI Framework' },
  { icon: 'code_blocks', name: 'Python', category: 'Backend & Data' },
  { icon: 'dns', name: 'Django', category: 'Web Framework' },
  { icon: 'database', name: 'SQL', category: 'Query Language' },
  { icon: 'storage', name: 'MySQL', category: 'Relational DB' },
  { icon: 'integration_instructions', name: 'VS Code', category: 'Code Editor' },
];

export const experience = {
  title: 'Python and Data Science Intern',
  company: 'Futuro IT Solutions',
  period: 'April 2024',
  highlights: [
    'Gained hands-on experience in Python programming for data analysis, data cleaning, and visualization.',
    'Worked on real-time data science projects involving libraries like Pandas, NumPy, and Matplotlib.',
    'Learned to use data science tools and techniques effectively for analysis, prediction, and decision-making support.',
  ],
  tags: ['Python', 'Pandas', 'NumPy', 'Matplotlib'],
};

export const projects = [
  {
    id: 'automatic-question-generator',
    icon: 'quiz',
    title: 'Automatic Question Generator',
    year: '2025',
    description:
      'Developed an automated question generation application to help educators and students create structured practice questions and assessments efficiently from study material.',
    tags: ['Python', 'Django', 'HTML & CSS', 'SQL'],
    githubUrl: '', // Add your GitHub URL here when ready
    githubPlaceholder: 'GitHub repository for Automatic Question Generator',
    liveDemoUrl: '', // Add your Live Demo URL here when ready
    liveDemoPlaceholder: 'Live Demo for Automatic Question Generator',
  },
  {
    id: 'grade-calculator',
    icon: 'calculate',
    title: 'Grade Calculator',
    year: '2025',
    description:
      "Designed and developed a Score Log system using Python to record, manage, and analyze students' performance data efficiently. Implemented automatic total calculation, grade generation, secure file and database storage, and error handling.",
    tags: ['Python', 'File Handling', 'SQL', 'MySQL'],
    githubUrl: '', // Add your GitHub URL here when ready
    githubPlaceholder: 'GitHub repository for Grade Calculator',
    liveDemoUrl: '', // Add your Live Demo URL here when ready
    liveDemoPlaceholder: 'Live Demo for Grade Calculator',
  },
];

export const heroMockupProjects = [
  {
    id: 'question-generator',
    tabLabel: 'Question Generator',
    windowTitle: 'question-generator.app',
    badge: '2025 · Django',
    sourceLabel: 'Study Material Input',
    sourceSnippet:
      'Normalization reduces data redundancy in relational databases by organizing tables through 1NF, 2NF, and 3NF rules.',
    outputLabel: 'Generated Questions',
    items: [
      {
        type: 'Short Answer',
        difficulty: 'Core',
        text: 'Why is normalization used in relational database design?',
      },
      {
        type: 'MCQ',
        difficulty: 'Easy',
        text: 'Which normal form sequence is covered in the passage?',
      },
    ],
    footerMeta: '2 questions structured · Ready to export',
  },
  {
    id: 'grade-calculator',
    tabLabel: 'Grade Calculator',
    windowTitle: 'score-log.py',
    badge: '2025 · Python & MySQL',
    sourceLabel: 'Score Log Summary',
    rows: [
      { subject: 'Python Programming', score: '92 / 100', grade: 'A+' },
      { subject: 'Database Systems', score: '86 / 100', grade: 'A' },
      { subject: 'Web Technologies', score: '88 / 100', grade: 'A' },
    ],
    summary: { label: 'Total & Grade', value: '266 / 300 · A' },
    footerMeta: 'Validated & saved to MySQL',
  },
];

export const education = [
  {
    title: 'Diploma in Computer Engineering',
    institution: "Govt Women's Polytechnic College, Ernakulam",
    year: '2025',
    score: 'CGPA 6.98',
  },
  {
    title: 'Higher Secondary Education',
    institution: 'Govt Girls Higher Secondary School, Ernakulam',
    year: '2022',
    score: 'CGPA 8.3',
  },
  {
    title: 'High School Education',
    institution: 'Vocational Higher Secondary School, Panangad',
    year: '2020',
    score: 'CGPA 8.9',
  },
];

export const certification = {
  icon: 'workspace_premium',
  status: 'Currently Pursuing',
  title: 'Python Full Stack Development',
  institution: 'Kompetenzen Technologies, Vyttila, Kochi',
  period: 'June 2026 – Currently Pursuing',
};

export const softSkills = [
  { icon: 'groups', label: 'Team Collaboration' },
  { icon: 'forum', label: 'Effective Communication' },
  { icon: 'auto_stories', label: 'Continuous Learning' },
  { icon: 'schedule', label: 'Time Management' },
];
