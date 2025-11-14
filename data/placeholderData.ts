export const navigationLinks = [
  {
    title: "Home",
    href: "/",
    subLinks: [
      { title: "Hero Section", href: "#hero" },
      { title: "Quick Stats", href: "#stats" },
      { title: "Achievements", href: "#achievements" },
      { title: "School Life", href: "#school-life" },
    ],
  },
  {
    title: "About",
    href: "/about",
    subLinks: [
      { title: "Vision & Mission", href: "/about#vision" },
      { title: "History Timeline", href: "/about#history" },
      { title: "Leadership Team", href: "/about#leadership" },
      { title: "Infrastructure", href: "/about#infrastructure" },
    ],
  },
  {
    title: "Academics",
    href: "/digital-learning",
    subLinks: [
      { title: "Digital Learning Hub", href: "/digital-learning" },
      { title: "Results Dashboard", href: "/results" },
      { title: "Newsletter & Calendar", href: "/newsletter" },
    ],
  },
  {
    title: "Innovation",
    href: "/smart-campus",
    subLinks: [
      { title: "Smart Campus", href: "/smart-campus" },
      { title: "Robotics Lab", href: "/robotics" },
      { title: "Tech Infrastructure", href: "/smart-campus#tech" },
    ],
  },
  {
    title: "Campus",
    href: "/facility-explorer",
    subLinks: [
      { title: "Facility Explorer", href: "/facility-explorer" },
      { title: "Gallery", href: "/gallery" },
      { title: "Virtual Tour", href: "/facility-explorer#tour" },
    ],
  },
  {
    title: "Contact",
    href: "/contact",
    subLinks: [
      { title: "Administration", href: "/contact#admin" },
      { title: "Departments", href: "/contact#departments" },
      { title: "Location", href: "/contact#location" },
    ],
  },
];

export const quickStats = [
  { label: "Students", value: "2,500+", icon: "users" },
  { label: "Faculty", value: "180+", icon: "graduation-cap" },
  { label: "Years", value: "25+", icon: "calendar" },
  { label: "Awards", value: "150+", icon: "trophy" },
];

export const achievements = [
  {
    id: 1,
    title: "Lorem Ipsum Achievement",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore.",
    icon: "trophy",
    category: "Academic Excellence",
  },
  {
    id: 2,
    title: "Dolor Sit Innovation",
    description:
      "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo.",
    icon: "star",
    category: "Innovation",
  },
  {
    id: 3,
    title: "Consectetur Elite",
    description:
      "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla.",
    icon: "medal",
    category: "Sports",
  },
  {
    id: 4,
    title: "Adipiscing Recognition",
    description:
      "Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit.",
    icon: "award",
    category: "Community Service",
  },
];

export const galleryImages = [
  {
    id: 1,
    src: "https://images.pexels.com/photos/289737/pexels-photo-289737.jpeg?auto=compress&cs=tinysrgb&w=800",
    category: "campus",
    alt: "Lorem Ipsum Campus",
  },
  {
    id: 2,
    src: "https://images.pexels.com/photos/1370296/pexels-photo-1370296.jpeg?auto=compress&cs=tinysrgb&w=800",
    category: "students",
    alt: "Dolor Sit Students",
  },
  {
    id: 3,
    src: "https://images.pexels.com/photos/1438081/pexels-photo-1438081.jpeg?auto=compress&cs=tinysrgb&w=800",
    category: "facilities",
    alt: "Consectetur Facilities",
  },
  {
    id: 4,
    src: "https://images.pexels.com/photos/159490/yale-university-landscape-universities-schools-159490.jpeg?auto=compress&cs=tinysrgb&w=800",
    category: "campus",
    alt: "Adipiscing Campus",
  },
  {
    id: 5,
    src: "https://images.pexels.com/photos/1105766/pexels-photo-1105766.jpeg?auto=compress&cs=tinysrgb&w=800",
    category: "labs",
    alt: "Lorem Labs",
  },
  {
    id: 6,
    src: "https://images.pexels.com/photos/5940832/pexels-photo-5940832.jpeg?auto=compress&cs=tinysrgb&w=800",
    category: "technology",
    alt: "Ipsum Technology",
  },
];

export const facilities = [
  {
    id: 1,
    name: "Lorem Library",
    description:
      "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.",
    position: { x: 25, y: 30 },
    features: ["Digital Catalog", "Study Pods", "Research Center"],
  },
  {
    id: 2,
    name: "Dolor Laboratory",
    description:
      "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum.",
    position: { x: 60, y: 45 },
    features: ["Advanced Equipment", "Safety Protocols", "Research Facility"],
  },
  {
    id: 3,
    name: "Consectetur Auditorium",
    description:
      "Excepteur sint occaecat cupidatat non proident, sunt in culpa.",
    position: { x: 40, y: 70 },
    features: ["500 Seating", "Digital Sound", "Stage Lighting"],
  },
  {
    id: 4,
    name: "Adipiscing Sports Complex",
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    position: { x: 75, y: 25 },
    features: ["Multi-court", "Fitness Center", "Swimming Pool"],
  },
];

export const timelineEvents = [
  {
    year: "1998",
    title: "Lorem Foundation",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt.",
  },
  {
    year: "2005",
    title: "Dolor Expansion",
    description:
      "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip.",
  },
  {
    year: "2012",
    title: "Consectetur Innovation",
    description:
      "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat.",
  },
  {
    year: "2018",
    title: "Adipiscing Modernization",
    description:
      "Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt.",
  },
  {
    year: "2023",
    title: "Lorem Future",
    description:
      "Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque.",
  },
];

export const leadershipTeam = [
  {
    id: 1,
    name: "Lorem Ipsum",
    title: "Principal Director",
    bio: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    image:
      "https://images.pexels.com/photos/2381069/pexels-photo-2381069.jpeg?auto=compress&cs=tinysrgb&w=400",
  },
  {
    id: 2,
    name: "Dolor Sit",
    title: "Academic Dean",
    bio: "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
    image:
      "https://images.pexels.com/photos/1181690/pexels-photo-1181690.jpeg?auto=compress&cs=tinysrgb&w=400",
  },
  {
    id: 3,
    name: "Consectetur Elit",
    title: "Innovation Head",
    bio: "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.",
    image:
      "https://images.pexels.com/photos/1516680/pexels-photo-1516680.jpeg?auto=compress&cs=tinysrgb&w=400",
  },
];

export const roboticsProjects = [
  {
    id: 1,
    name: "Lorem Bot Alpha",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Advanced AI integration.",
    specs: ["AI Processing", "Computer Vision", "Voice Recognition"],
    image:
      "https://images.pexels.com/photos/2085831/pexels-photo-2085831.jpeg?auto=compress&cs=tinysrgb&w=600",
  },
  {
    id: 2,
    name: "Dolor Assistant Pro",
    description:
      "Ut enim ad minim veniam, quis nostrud exercitation. Interactive learning companion.",
    specs: ["Natural Language", "Adaptive Learning", "Multi-sensor Array"],
    image:
      "https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&cs=tinysrgb&w=600",
  },
];

export const smartCampusFeatures = [
  {
    id: 1,
    title: "Lorem RFID System",
    description:
      "Advanced student tracking and attendance management with real-time analytics.",
    icon: "credit-card",
    features: ["Attendance Tracking", "Access Control", "Real-time Analytics"],
  },
  {
    id: 2,
    title: "Dolor CCTV Network",
    description:
      "Comprehensive surveillance system with AI-powered monitoring and alerts.",
    icon: "video",
    features: ["24/7 Monitoring", "AI Detection", "Emergency Alerts"],
  },
  {
    id: 3,
    title: "Consectetur Smart Classes",
    description:
      "Interactive learning environments with digital whiteboards and immersive technology.",
    icon: "monitor",
    features: ["Digital Boards", "AR/VR Ready", "Cloud Integration"],
  },
];

export const academicResults = [
  {
    subject: "Lorem Mathematics",
    passRate: 95,
    average: 87.5,
    topScore: 98,
  },
  {
    subject: "Dolor Science",
    passRate: 92,
    average: 84.2,
    topScore: 97,
  },
  {
    subject: "Consectetur Language",
    passRate: 89,
    average: 82.1,
    topScore: 95,
  },
  {
    subject: "Adipiscing Arts",
    passRate: 96,
    average: 88.7,
    topScore: 99,
  },
];
