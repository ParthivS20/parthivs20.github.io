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
  'I’m a mechanical engineering senior at UT Austin with a passion for building robots and vehicles. I enjoy working at the intersection of hardware and software, taking ideas from CAD to something that actually moves.',
  'Right now I’m working on Roboto Origin, an open-source humanoid, at UT’s Human Centered Robotics Lab, where we’re extending its hardware and working toward commercial deployment. I’m also working on our next-generation solar race car. I’ve interned at Tesla as a design engineer on the High Voltage Distribution team, and helped develop and test UAV systems at Darkhive.',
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
    summary: 'Design and production tooling for the High Voltage Distribution (HVD) team.',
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

// Papers and talks. Leave out any field you don't have.
export const research: {
  type: string;
  title: string;
  venue: string;
  summary: string;
  authors?: string;
  abstract?: string;
  link?: { href: string; label: string };
}[] = [
  {
    type: 'Presentation · 2026',
    title: 'Longhorn Racing 2026 Battery Pack for the American Solar Challenge & Formula Sun Grand Prix',
    venue: 'Battery Council International Convention & Power Mart Expo',
    summary: 'Presented our solar race car’s 2026 battery pack.',
    link: { href: '/projects/solar-battery-pack/', label: 'See the battery pack project' },
  },
  {
    type: 'Paper · 2024',
    title: 'Application of Solid Freeform Fabrication for Using Low-Cost Reconfigurable Items to Develop Actively Steered Mobile Robot Platform to Experiment with Advanced Vision and ML Based Experiments',
    venue: '35th Annual International Solid Freeform Fabrication Symposium',
    summary: 'An actively steered, 3D-printed robot for vision and machine learning experiments.',
    authors: 'Indira Dwivedi, Bharat Dwivedi, Parthiv Shah, Rohit Bhupatiraju, Arihant Panwar, Jey Veerasamy',
    abstract:
      'Over the last three years under Robotics for Everyone (R4E) initiative, we have presented multiple design ideas that enable low cost, reconfigurable mobile as well as non-mobile robotic systems. Most of the R4E design was limited to basic experiments in Robot navigation, obstacle avoidance, sensor (proximity, touch, ultrasonic) based environment perception and simple pick and place tasks. In this paper we are presenting a platform that can be used for furthering the learning and experimentation in advanced topics such as vision system and machine learning. The system uses reconfigurable parts combined with 3D printed parts to build an actively steered robot. The system allows usage of cost-effective computational platform such as Raspberry Pi and compatible camera. System can also be expanded to use other advanced computing platforms and sensors such as LIDARs. We discussion 3D printed features to sustain dynamic loads as well as accurately steer the robot.',
    link: {
      href: 'https://utw10945.utweb.utexas.edu/sites/default/files/2024/76%20Application%20of%20Solid%20Freeform%20Fabrication%20for%20u.pdf',
      label: 'Read the paper (PDF)',
    },
  },
  {
    type: 'Paper · 2022',
    title: 'Using Solid Freeform Fabrication to Develop a Low-Cost Robotics Experiment Platform to Complement Classroom Learning and Exploring Topics in STEM Education',
    venue: '33rd Annual International Solid Freeform Fabrication Symposium',
    summary: 'A low-cost, 3D-printed robotics platform for STEM classrooms.',
    authors:
      'Rajeev Dwivedi, Parthiv Shah, Rohit Bhupathiraju, Indira Dwivedi, Bharat Dwivedi, Anvita Agarwal, Arun Skanda Rebbapragada, Ria Agarwal, Nehal Singh, Ravi Bhupathiraju, Surya Rebbapragada',
    abstract:
      'Educational and competitive robotics provide avenue for hands on experimentation and hence effective tools for STEM education. Cost of physical components continues to be a limiting factor. Within the Educational Robotics, the kits (LEGO, VEX, REV, etc.) are beyond the reach of most of the communities across the world. “Robotics for All” is an initiative to enable a versatile cost-effective platform to provide a minimum set of parts that students can integrate with general purpose as well as custom controller/microcomputers (Arduino, Raspberry-Pi, BBC microbit) to perform range of experiments. Various sensors and camera modules can be easily integrated to further learning and experimentation. It will be possible to perform experiments in Robot Navigation, Process planning, object manipulation, industrial architectures, Machine Learning etc. Solid Freeform Fabrication was used to enable manufacturing, verification and improve the design of piece parts with emphasis on low cost without compromise on learning opportunities.',
    link: {
      href: 'https://utw10945.utweb.utexas.edu/sites/default/files/2022/Using%20Solid%20Freeform%20Fabrication%20to%20Develop%20a%20Low-.pdf',
      label: 'Read the paper (PDF)',
    },
  },
  {
    type: 'Paper · 2022',
    title: 'A Framework for Manufacturability Assessment and Minimum-Order-Machine Classification of Parts Fabricated by Additive-Subtractive Processes',
    venue: 'IJSER',
    summary: 'A way to classify parts by the simplest machine that can make them.',
    abstract:
      'Additive and subtractive manufacturing equipment used in SFF, require relative motion of additive and/or subtractive end effector tool with respect to the substrate. The relative motion is implemented with the help of mechanical drives. At the core of each mechanical drive is a rotary motor. Motivated by the classification and characterization of computer algorithms in the context of the amount of resources (such as time and storage) necessary to execute; this paper proposes classification of the design and corresponding manufacturing processes in context of the basic rotary motion. This paper proposes a novel method to classify different types of parts based on geometrical features, location of the geometrical features and relative location of the features. The manufacturability of any part, therefore, can be expressed in the context of a basic rotary machine. By expressing the geometry of a part in context of rotary machines, the manufacturing can be classified to follow a sequential Topology or parallel topology. This approach leads to the classification of manufacturing implements and the minimum-order-machine needed for fabricating a part.',
  },
];
