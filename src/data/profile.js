export const profile = {
  brand: 'TigerWuu',
  siteTitle: "Wuu's World",
  name: 'Tiger Wu',
  fullName: 'Ching-Hsiang Wu',
  location: 'Taipei, Taiwan',
  email: 'tiger871108@gmail.com',
  phone: '(+886)972-724-369',
  avatar: 'images/self.jpg',
  logo: 'images/tiger_icon.png',
  heroImage: 'images/deep-ocean.jpg',
  greetingLines: [
    "Hi! I'm Tiger.",
    'A Robotic Lover,',
    'A Ping Pong Freaker,',
    'A Dream Chaser.',
  ],
  homeNav: [
    {
      label: 'About',
      to: '/about',
      bgImage: 'images/home/about.jpg',
      accent: '#38bdf8',
    },
    {
      label: 'Projects',
      to: '/projects',
      bgImage: 'images/home/projects.jpg',
      accent: '#fbbf24',
    },
    {
      label: 'Activities',
      to: '/activities',
      bgImage: 'images/home/activities.jpg',
      accent: '#34d399',
    },
    {
      label: 'Hobbies',
      to: '/hobbies',
      bgImage: 'images/home/hobbies.jpg',
      accent: '#f472b6',
    },
    {
      label: 'Contact',
      to: '/contact',
      bgImage: 'images/home/contact.jpg',
      accent: '#a78bfa',
    },
  ],
  education: [
    {
      degree: 'M.S. in Electrical Engineering (Automatic Control Group)',
      school: 'National Taiwan University',
      icon: 'fa-solid fa-graduation-cap',
    },
    {
      degree: 'B.S. in Biomechatronic Engineering',
      school: 'National Taiwan University',
      icon: 'fa-solid fa-microchip',
    },
  ],
  skills: [
    { label: 'Table Tennis', variant: 'primary' },
    { label: 'Robotics', variant: 'secondary' },
    { label: 'Machine Learning', variant: 'success' },
    { label: 'DIP', variant: 'danger' },
    { label: 'Guitar', variant: 'warning' },
    { label: 'Front-End Dev', variant: 'info' },
    { label: 'Control System', variant: 'light' },
    { label: 'System Integration', variant: 'dark' },
  ],
  documents: [
    {
      label: 'CV',
      href: 'profiles/CV_260131_CHW.pdf',
      icon: 'fa-regular fa-file-pdf',
    },
    {
      label: 'Resume',
      href: 'profiles/Resume_260129_CHW.pdf',
      icon: 'fa-regular fa-file-lines',
    },
  ],
  pillars: [
    {
      id: 'robotic-lover',
      title: 'Robotic Lover',
      icon: 'fa-solid fa-robot',
      accent: '#0ea5e9',
      paragraphs: [
        'Due to my intense interest in state-of-the-art robotics technology and enjoyment of various new things, I have extensive experience in image processing, machine learning, robotic system integration, kinematics and dynamics of robotic manipulators, control system, etc.',
      ],
    },
    {
      id: 'ping-pong-freaker',
      title: 'Ping Pong Freaker',
      icon: 'fa-solid fa-table-tennis-paddle-ball',
      accent: '#ec4899',
      paragraphs: [
        "I have been obsessed with playing table tennis since elementary school. I am crazy about the speed, the passion and the concentration of this competitive sport. However, I haven't received any official and formal training until I got into the college. Different table tennis techniques and playing styles has totally broadened my eyes, which inspired me a lot and also made me believe I have a lot to work on and my ping pong journey is still going on.",
      ],
    },
    {
      id: 'dream-chaser',
      title: 'Dream Chaser',
      icon: 'fa-solid fa-compass',
      accent: '#f59e0b',
      lines: [
        'I want to be better,',
        'A better table tennis player,',
        'A better guitar player,',
        'A better robotic engineer,',
        'I will keep moving on,',
        'And nothing can stop me.',
      ],
    },
  ],
  socials: [
    {
      name: 'Instagram',
      url: 'https://www.instagram.com/p_shiang_1108',
      icon: 'fab fa-instagram',
    },
    {
      name: 'Facebook',
      url: 'https://www.facebook.com/beanfunmember',
      icon: 'fab fa-facebook-f',
    },
    {
      name: 'GitHub',
      url: 'https://github.com/TigerWuu',
      icon: 'fab fa-github',
    },
    {
      name: 'LinkedIn',
      url: 'https://www.linkedin.com/in/ching-hsiang-wu-313256226/',
      icon: 'fab fa-linkedin-in',
    },
  ],
};
