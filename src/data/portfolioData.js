export const PROFILE = {
  shortName: 'IGNAS',
  fullName: 'Ignasius Andrian Oktaviano',
  monogram: 'i.',
  headlineLight: 'Mechatronics',
  headlineHeavy: '2026',
  tagline:
    'A mechatronics engineer focused on smart industrial solutions, robotics, and embedded automation.',
  roleSubtitle: 'Mechatronics Engineering Technology Student',
  institution: 'ATMI Polytechnic Surakarta',
  age: '20 years old',
  location: 'Tangerang, Indonesia',
  timezone: 'UTC+7',
  status: 'Student · Available for Automation & Engineering Projects',
  aboutHeadline: 'I engineer automation systems that perform in the real world.',
  aboutBioPrimary:
    'My work is building practical automation systems that bring efficiency to real industrial processes. I believe engineering should not only function properly, but also solve problems with clarity, precision, and meaningful impact.',
  aboutBioSecondary:
    'Mechatronics Engineering Technology undergraduate with a strong interest in industrial automation, robotics, and smart control systems. Experienced in developing PLC-based automation, robotic simulation, electrical panel integration, and embedded solutions to build efficient and practical engineering systems.',
  email: 'ignasiusoktaviano@gmail.com',
  linkedin: 'https://linkedin.com/in/ignasius-andrian-oktaviano-6a83ba390',
  instagram: 'https://www.instagram.com/ignasss_1005?igsh=Nmxtazg0dzVqOGRt',
  instagramHandle: '@ignasss_1005',
};

export const TECH_STICKERS = [
  {
    id: 'plc',
    code: 'PLC // SCHNEIDER',
    sub: 'SCADA & Ladder Logic',
    initialPos: { top: '18%', left: '6%', rotate: -5 },
    icon: 'Cpu',
  },
  {
    id: 'robodk',
    code: 'ROBODK // 6-AXIS',
    sub: 'Kinematics & Pathing',
    initialPos: { top: '64%', left: '7%', rotate: 4 },
    icon: 'Bot',
  },
  {
    id: 'cnc',
    code: 'CNC // ADTECH 9640',
    sub: 'Controller Retrofit',
    initialPos: { top: '20%', right: '7%', rotate: 6 },
    icon: 'Cog',
  },
  {
    id: 'hioki',
    code: 'HIOKI // PQ3198',
    sub: 'Power Quality Audit',
    initialPos: { top: '62%', right: '6%', rotate: -4 },
    icon: 'Activity',
  },
  {
    id: 'vision',
    code: 'AI // HEALTHCAM',
    sub: 'Pose Estimation CV',
    initialPos: { top: '76%', left: '24%', rotate: -2 },
    icon: 'Eye',
  },
  {
    id: 'atmi',
    code: 'ATMI // SURAKARTA',
    sub: 'Mechatronics Tech',
    initialPos: { top: '14%', left: '26%', rotate: 3 },
    icon: 'Zap',
  },
];

export const DISCIPLINES = [
  {
    id: 'automation',
    num: '01',
    title: 'Industrial Automation & SCADA',
    description:
      'PLC programming, real-time HMI/SCADA telemetry, electrical panel wiring, and industrial power quality energy audits.',
    telemetry: 'SYS: ONLINE · pH 7.24 · PF 0.94',
    image: '/images/project-wastewater.jpg',
    tags: ['Schneider PLC', 'SCADA / HMI', 'HIOKI PQ3198', 'Panel Integration'],
    targetProjectIndex: 0,
  },
  {
    id: 'robotics',
    num: '02',
    title: 'Robotics & CNC Retrofitting',
    description:
      'Collaborative 6-axis robot cell simulation in RoboDK, automated material handling, and legacy CNC controller modernization.',
    telemetry: 'AXIS: 6-DOF · SYNC: 0.02mm',
    image: '/images/project-robotics.jpg',
    tags: ['RoboDK', 'ADTECH CNC', 'Siemens Sinumerik', 'Servo Wiring'],
    targetProjectIndex: 3,
  },
  {
    id: 'vision',
    num: '03',
    title: 'Embedded & AI Vision',
    description:
      'Camera-based skeletal pose estimation for ergonomic monitoring, microcontroller systems, and web-connected telemetry.',
    telemetry: 'CV: 30 FPS · POSTURE: OPTIMAL',
    image: '/images/project-healthcam.jpg',
    tags: ['Computer Vision', 'Arduino / C++', 'VS Code', 'HTML / JS / MySQL'],
    targetProjectIndex: 4,
  },
];

export const PROJECTS = [
  {
    id: 'wastewater-automation',
    index: '01',
    title: 'Wastewater Treatment Automation',
    category: 'Industrial Automation',
    year: '2026',
    timeframe: '3 weeks',
    tools: 'PLC & HMI Schneider',
    image: '/images/project-wastewater.jpg',
    summary:
      'SCADA-based system for monitoring and controlling wastewater treatment processes in real-time.',
    problem:
      'Manual wastewater monitoring systems are inefficient and prone to human error, making it difficult to maintain consistent water quality.',
    solution:
      'Developed an automated SCADA system integrated with sensors to monitor and control water quality parameters in real-time.',
    details:
      'This project focuses on designing an automated wastewater treatment system using SCADA and multiple sensors such as pH and TSS. The system enables real-time monitoring and improves operational efficiency by reducing manual intervention.',
    specs: ['Sensor pH & TSS', 'Pump & Tank Control', 'HMI Screen Design', 'Real-Time Telemetry'],
  },
  {
    id: 'energy-audit-konimex',
    index: '02',
    title: 'Energy Audit at PT Konimex',
    category: 'Industrial Automation',
    year: '2026',
    timeframe: '2 weeks',
    tools: 'Power Quality Analyzer (HIOKI PQ3198)',
    image: '/images/project-konimex.jpg',
    summary:
      'Comprehensive electrical power quality measurements and energy consumption analysis for industrial facilities in Surakarta.',
    problem:
      'Industrial electrical systems often experience hidden inefficiencies such as power factor issues, harmonic distortion, and uneven load distribution, increasing energy costs and reducing equipment lifespan.',
    solution:
      'A full energy audit was carried out by measuring electrical parameters across major industrial panels and evaluating real-time consumption behavior to formulate actionable optimization recommendations.',
    details:
      'Field-based industrial energy auditing activities at PT Konimex Surakarta. Critical indicators including current balance, voltage stability, harmonic distortion, and power factor were examined using the HIOKI PQ3198 Power Quality Analyzer.',
    specs: ['HIOKI PQ3198', 'Harmonic Analysis', 'Power Factor (PF)', 'Load Balancing'],
  },
  {
    id: 'cnc-milling-rebuild',
    index: '03',
    title: 'CNC Milling Machine Rebuilding',
    category: 'Machine Rebuild',
    year: '2026',
    timeframe: '2 weeks',
    tools: 'ADTECH CNC9640 Controller',
    image: '/images/project-cnc.jpg',
    summary:
      'Replaced and reconfigured the original Siemens Sinumerik controller with an ADTECH CNC controller while rebuilding electrical integration.',
    problem:
      'The old CNC milling machine used an outdated control system that was no longer responsive and difficult to maintain, causing machine downtime and limiting practical usability.',
    solution:
      'Replaced the obsolete Siemens controller with an adaptable ADTECH CNC platform, re-integrating wiring, servo interfaces, and operational logic to restore stable machining performance.',
    details:
      'Focused on extending the service life of an industrial CNC milling machine through controller modernization. Dedicated work covered rewiring signal interfaces, checking actuator responses, and repeated machine trials.',
    specs: ['ADTECH CNC9640', 'Signal Rewiring', 'Servo Interface', 'Machine Commissioning'],
  },
  {
    id: 'handling-drilling-automation',
    index: '04',
    title: 'Handling & Drilling Automation',
    category: 'Robotics Automation',
    year: '2026',
    timeframe: '1 week',
    tools: 'RoboDK & Collaborative Robotics',
    image: '/images/project-robotics.jpg',
    summary:
      'Integrated automation system using collaborative robotics and RoboDK simulation to optimize material handling and drilling operations.',
    problem:
      'Manual handling and repetitive drilling operations often reduce productivity and create inconsistency in positioning accuracy for continuous industrial processes.',
    solution:
      'Developed an automation workflow combining collaborative robotic handling with programmed drilling sequences, validated in RoboDK for pathing, cycle timing, and precise manipulation.',
    details:
      'Explored collaborative robotics in semi-industrial manufacturing tasks by synchronizing pick-and-place handling with vertical drilling operations in a seamless automated sequence.',
    specs: ['RoboDK Simulation', '6-Axis Cobot', 'Pick & Place Gripper', 'Cycle Time Optimization'],
  },
  {
    id: 'healthcam-ai',
    index: '05',
    title: 'AI Health Monitoring (HealthCam)',
    category: 'AI Computer Vision',
    year: '2025',
    timeframe: '2 weeks',
    tools: 'Python, Pose Detection & VS Code',
    image: '/images/project-healthcam.jpg',
    summary:
      'AI-assisted posture monitoring prototype using camera vision detection to identify sitting posture issues and support ergonomic health.',
    problem:
      'Poor sitting posture during long working or studying sessions can lead to spinal discomfort, yet many users are unaware of their posture habits in real time.',
    solution:
      'HealthCam analyzes user posture continuously through a camera feed using skeletal pose-estimation keypoints and provides real-time monitoring feedback when non-ergonomic sitting is detected.',
    details:
      'Introduced a practical application of AI computer vision for personal ergonomic monitoring, emphasizing detection accuracy, live keypoint overlays, and real-time alert behavior.',
    specs: ['Pose Estimation', 'Real-Time Camera Feed', 'Ergonomic Alerts', 'Desktop/Web UI'],
  },
];

export const EXPERIENCES = [
  {
    period: '2024 – 2025',
    role: 'Student Association of Mechatronics (HMPS) — Treasurer',
    org: 'ATMI Polytechnic Surakarta',
    description:
      'Managed organizational finances including budgeting, expense tracking, and transparent financial reporting while coordinating with team members for smooth event execution.',
  },
  {
    period: 'Feb 2025',
    role: "ATMICUP 2025 'MAXIMUS' — Mechatronics Division Committee",
    org: 'ATMI Polytechnic Surakarta',
    description:
      'Supported mechatronics competitions including robotics, cobot, and PLC events. Handled technical/operational tasks and collaborated with industry partners.',
  },
  {
    period: '2023 – 2024',
    role: 'Student Association of Mechatronics (HMPS) — Event Division Staff',
    org: 'ATMI Polytechnic Surakarta',
    description:
      'Assisted in planning and organizing student department events, coordinating schedules, logistics, and technical arrangements.',
  },
];

export const SKILL_GROUPS = [
  {
    id: 'automation',
    label: 'Automation & Control',
    items: [
      'PLC Programming (Schneider, Siemens, Omron)',
      'Industrial Automation Systems',
      'SCADA & HMI Systems',
      'Robotics & Automation (RoboDK)',
      'CNC Systems & Machine Retrofitting',
    ],
  },
  {
    id: 'electrical',
    label: 'Electrical & CAD',
    items: [
      'Electrical Panel Wiring',
      'Control Panel Design',
      'Technical Drawing Interpretation',
      'System Integration',
      'Fusion 360',
      'SolidWorks Electrical',
    ],
  },
  {
    id: 'software',
    label: 'Engineering Software',
    items: [
      'EcoStruxure',
      'TIA Portal',
      'CX-Programmer',
      'RoboDK',
      'HIOKI PW3198-90',
      'Kyoritsu 6315',
    ],
  },
  {
    id: 'programming',
    label: 'Programming & Web',
    items: [
      'Arduino & Embedded Systems',
      'C / C++',
      'Python / Computer Vision',
      'HTML / CSS / JavaScript',
      'MySQL Database',
    ],
  },
  {
    id: 'languages',
    label: 'Languages & Soft Skills',
    items: [
      'Indonesian (Native)',
      'English (Intermediate)',
      'Problem Solving',
      'Analytical Thinking',
      'Attention to Detail',
      'Team Collaboration',
    ],
  },
];
