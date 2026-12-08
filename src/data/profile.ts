// All your personal text lives here. Edit this file to update the site.

export const profile = {
  name: 'Parthiv Shah',
  description: 'Parthiv Shah, mechanical engineering student at UT Austin. Projects and experience.',
  email: 'parthivjs12@gmail.com',
  github: 'https://github.com/ParthivS20',
  linkedin: 'https://www.linkedin.com/in/parthivjshah/',
  resume: '/Parthiv_Shah_Resume.pdf',
};

export const about = [
  'I’m a mechanical engineering student at UT Austin, graduating in May 2027. I like building physical things, and I usually end up doing some of the electronics and code too.',
  'Right now I lead battery and platform work for Longhorn Racing Solar and I’m working on Roboto Origin, an open-source humanoid. I’ve also interned at Tesla and Darkhive.',
];

export const skills = [
  { group: 'Mechanical', items: ['SolidWorks', 'CATIA', 'ANSYS', 'FEA', 'GD&T', 'DFM/DFA', 'DOE', '3D Printing'] },
  { group: 'Electrical', items: ['KiCad', 'PCBA Integration', 'CAN', 'Embedded Systems'] },
  { group: 'Software', items: ['Python', 'C/C++', 'MATLAB', 'Git'] },
];

export const experience = [
  {
    org: 'Tesla',
    role: 'Mechanical Design Engineer Intern, Drive Systems',
    dates: 'Jan 2026 – Aug 2026',
    summary: 'Design and production tooling for drive system hardware.',
    points: [
      'Increased manufacturing yield by 80% for critical high-voltage safety components with an in-line production fixture, cutting rework cycle time to under 1 minute.',
      'Designed components and production tooling from concept through validation, applying GD&T and DFM with suppliers on castings, injection-molded parts, and elastomer seals.',
      'Ran root cause and failure analysis on production hardware and drove design changes for reliability and manufacturability.',
    ],
  },
  {
    org: 'Longhorn Racing Solar',
    role: 'Battery & Platform Lead',
    dates: 'Sep 2023 – Present',
    summary: 'Lead battery and platform work on a solar race car.',
    points: [
      'Led an 8-engineer powertrain team through design, manufacturing, integration, and validation of a 5.25 kWh battery system.',
      'Validated battery and powertrain systems over 300+ miles of testing and competition, meeting American Solar Challenge safety requirements.',
      'Drive vehicle integration, resolving cross-subsystem issues to keep the car competition-ready.',
      'Built agentic engineering workflows for CAD documentation, concept verification, CAN database management, test-data analysis, and firmware development.',
    ],
  },
  {
    org: 'Darkhive',
    role: 'Hardware Engineering Intern',
    dates: 'May 2025 – Aug 2025',
    summary: 'UAV avionics enclosures, mounts and test fixtures.',
    points: [
      'Designed lightweight UAV avionics enclosures, mounts, and electromechanical hardware using composites, machined parts, and additive manufacturing.',
      'Designed test fixtures and ran vibration, thermal, and shock testing on flight hardware.',
      'Supported PCB integration, harnessing, and enclosure packaging.',
    ],
  },
  {
    org: 'Fan Materials Innovation Lab, UT Austin',
    role: 'Undergraduate Research Assistant',
    dates: 'Sep 2023 – Dec 2024, Apr 2026 – Present',
    summary: 'Small robotic systems for sensing and data collection.',
    points: [
      'Design compact electromechanical and PCB-based robotic systems with embedded electronics, sensors, and wireless communication for autonomous sensing and data acquisition.',
    ],
  },
];

export const education = {
  school: 'The University of Texas at Austin',
  degree: 'B.S. Mechanical Engineering Honors',
  detail: 'GPA 3.75/4.0',
  dates: 'May 2027',
};
