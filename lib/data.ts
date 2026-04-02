export const resumeData = {
  name: 'Eka Gunawan',
  title: 'Embedded Linux & ONU Firmware Engineer',
  tagline: 'GPON · FTTx · L2/L3 Networking · Embedded Linux',
  location: 'Taipei, Taiwan',
  email: 'send.raden@gmail.com',
  phone: '+886 973-964516',
  linkedin: 'https://linkedin.com/in/eka-gun-tw',
  github: 'https://github.com/radengunawan',
  medium: 'https://medium.com/@send.raden',
  availability: 'Immediate',

  summary:
    'Embedded software engineer with 2+ years of hands-on experience developing firmware for SoC-based optical network terminal (ONU/ONT) and broadband CPE devices at Comtrend Corp., a GPON/FTTx device manufacturer. Proficient in embedded Linux application development in C, L2/L3 protocol implementation (VLAN 802.1Q, QoS, TCP/IP), Web GUI / management interface development, and field issue debugging and root cause analysis. Experienced in software unit testing and system integration testing to ensure product stability and interoperability. Eager to contribute to next-generation high-speed fiber broadband products.',

  skills: {
    languages: ['C', 'C++', 'Python', 'Bash', 'JavaScript', 'Lua'],
    data: [
      'TCP/IP',
      'VLAN (802.1Q)',
      'QoS (DSCP, p-bit)',
      'Multicast',
      'NAT',
      'iptables/ebtables',
      'GPON/EPON/FTTx',
      'Wireshark',
      'Spirent',
    ],
    mlai: [
      'Linux Kernel',
      'Kernel Modules',
      'Device Drivers',
      'BSP Customization',
      'OpenWrt',
      'u-boot',
      'Yocto (familiar)',
      'Web GUI Development',
    ],
    devops: ['Git', 'GNU Make', 'Patch Management', 'Board Bring-Up', 'MT2'],
    workflow: [
      'Code Review',
      'Technical Documentation',
      'System Integration Testing',
      'Unit Testing',
      'Field Issue Debugging',
    ],
  },

  experience: [
    {
      role: 'Software Engineer — ONU/CPE Firmware',
      company: 'Comtrend Corp.',
      location: 'New Taipei City, Taiwan',
      period: '2022 – 2025',
      highlights: [
        {
          title: 'ONU/CPE Firmware Development',
          detail:
            'Designed and maintained embedded Linux applications in C for multiple SoC-based ONU/CPE device models (GPON/FTTx product lines), including kernel module development, BSP customization, and firmware integration using OpenWrt and associated build systems (Makefile, patch management).',
        },
        {
          title: 'L2/L3 Protocol & QoS Implementation',
          detail:
            'Implemented advanced traffic shaping and packet prioritization — VLAN (802.1Q), QoS (DSCP, p-bit), multi-LAN/WAN prioritization — shortening the feature adoption timeline and enabling seamless integration with the device Web GUI / management interface.',
        },
        {
          title: 'Web GUI / Management Interface',
          detail:
            'Developed and integrated Web GUI features for ONU device management, enabling operators and end-users to configure network parameters, monitor device status, and perform diagnostics through a browser-based interface.',
        },
        {
          title: 'Field Issue Analysis & Debug',
          detail:
            'Supported customer field issues through systematic root cause analysis, log investigation, and Wireshark packet capture; proposed and implemented corrective firmware patches, achieving 99.9% firmware uptime within 1–2 weeks of issue identification.',
        },
        {
          title: 'Power Optimization',
          detail:
            'Reduced device power consumption to 54% of baseline within 6 months by implementing Energy Efficient Ethernet (EEE), Wi-Fi state logic, and CPU frequency scaling — validated through field testing with a top-tier European telecom operator.',
        },
      ],
    },
    {
      role: 'Robotic Software Engineer',
      company: 'Quadrep Corp.',
      location: 'New Taipei City, Taiwan',
      period: '2021 – 2022',
      highlights: [
        {
          title: 'Object Detection & Defect Identification',
          detail:
            'Designed and trained YOLO-based CV models using Python, ONNX, and PyTorch, achieving ~92% mAP on custom datasets; reduced inference time by ~35% via ONNX optimization and enabled real-time detection at 30+ FPS.',
        },
        {
          title: 'Image Processing Algorithm Development',
          detail:
            'Developed robotic-arm targeting algorithms using 3D point cloud data and OpenCV, translating spatial image analysis into precise 6-DOF robot motion; evaluated and improved algorithmic robustness through iterative testing.',
        },
        {
          title: 'OCR and Multi-Label Recognition',
          detail:
            'Integrated Python and Tesseract for real-time barcode and OCR reading simultaneously from multiple labels, demonstrating expertise in real-time image processing within production systems.',
        },
      ],
    },
    {
      role: 'Technology Intern',
      company: 'Celerate',
      location: 'Jakarta, Indonesia',
      period: 'Mar 2020 – Jun 2020',
      highlights: [
        {
          title: 'ETL Pipelines',
          detail:
            'Executed 2 end-to-end ETL pipelines and 4 CRUD operations using SQL (PostgreSQL) and Pentaho, streamlining data workflows and reducing manual data processing time.',
        },
        {
          title: 'Interactive Dashboards',
          detail:
            'Built 3 interactive dashboards in PowerBI, Tableau, and Seaborn; automated report refresh via Python scripts connected to PostgreSQL.',
        },
        {
          title: 'NLP Sentiment Analysis',
          detail:
            'Developed an NLP-based sentiment analysis model on travel website data, classifying customer feedback to surface actionable insights for product improvement.',
        },
      ],
    },
  ],

  projects: [
    {
      title: 'ONU Firmware Reliability & Diagnostic Framework',
      client: 'GPON/FTTx CPE Device · Embedded Linux · C',
      highlights: [
        'Implemented L2 storm control feature on an ONU/CPE device, improving network stability by ~40% and preventing system-wide crashes caused by broadcast/multicast storms.',
        'Developed a Web GUI–based diagnostic and data-tracking tool for field technicians, cutting troubleshooting time by ~50%.',
      ],
      tags: ['C', 'Embedded Linux', 'GPON', 'L2 Protocols', 'Web GUI'],
    },
    {
      title: 'Low-Power ONU Linux Firmware Optimization',
      client: 'Top-Tier European Telecom Operator Deployment',
      highlights: [
        'Reduced standby power usage of GPON ONU devices by over 50% and improved system boot time by ~15% through CPU frequency scaling, Energy Efficient Ethernet (EEE), and system-level tuning on resource-constrained broadband hardware.',
        'Validated through field testing with a major European telecom operator, demonstrating production-grade reliability.',
      ],
      tags: ['C', 'Linux Kernel', 'EEE', 'CPU Scaling', 'OpenWrt'],
    },
    {
      title: 'Deep Learning Facial-Attribute Classification',
      client: 'TensorFlow · Python · Taipei Tech M.S. Project',
      highlights: [
        'Built a TensorFlow-based deep learning model for multi-label facial-attribute classification using convolutional architectures, evaluated across varied image conditions.',
        'Developed a Qt-based monitoring tool in C++ as part of the thesis project; presented findings to academic stakeholders.',
      ],
      tags: ['Python', 'TensorFlow', 'Deep Learning', 'C++', 'Qt'],
    },
    {
      title: 'Medium Technical Writing',
      client: 'Algorithm Design · System Optimization · English',
      highlights: [
        'Authored 5+ technical articles in English on algorithm design and system optimization, demonstrating strong communication skills for cross-functional collaboration.',
        'Targets engineering misconceptions and helps readers develop correct mental models for complex topics.',
      ],
      tags: [
        'Python',
        'Algorithms',
        'Technical Writing',
        'System Optimization',
      ],
    },
  ],

  education: [
    {
      degree: 'Master of Science, Electrical Engineering & Computer Science',
      school: 'Taipei Tech (NTUT)',
      location: 'Taiwan',
      period: '2019 – 2021',
      notes:
        'AI/ML Specialization. Taipei ICT Scholarship (Top 1/3), Taipei Tech Scholarship (Top 10).',
    },
    {
      degree: 'Bachelor of Science, Engineering Physics',
      school: 'ITB',
      location: 'Indonesia',
      period: '',
      notes: '',
    },
    {
      degree: 'MicroMaster, Public Policy',
      school: 'MIT',
      location: 'USA (online)',
      period: '2023 – 2024',
      notes:
        'Python-based statistical modeling and data analysis of large-scale policy datasets.',
    },
  ],

  testimonials: [
    {
      quote:
        'Eka is the kind of person who spots mistakes before they happen. Super organized, always calm under pressure, and a natural communicator.',
      name: 'Fajar Haryadi, Former Colleague',
      role: 'PhD Candidate - Bristol University, UK',
      initials: 'FH',
      avatar: '/pic1.png', // ← add this
      link: 'https://www.linkedin.com/in/fajar-haryadi-bb2885137/', // ← add this (or
    
    },
    {
      quote:
        'Eka brings creative energy to every meeting. His content ideas helped spark new engagement in one of our magazine.',
      name: 'Dwinto Aji, Former Manager',
      role: 'PhD Candidate - NTUST, Taiwan',
      initials: 'DW',
      avatar: '/pic2.png',
      link: 'https://www.linkedin.com/in/dwinto-martri-aji-buana-129235a8/',
    
    },
    {
      quote:
        'I had the pleasure of working with Eka on multiple projects for international clients. He’s detail-oriented, and a good team player.',
      name: 'Eric, Software Manager',
      role: 'Comtrend Corp., Taiwan',
      initials: 'EH',
      avatar: '/pic3.png',
      link: 'https://www.linkedin.com/in/eric-hsu-69065b33/',
    
    },
  ],

  faqs: [
    {
      q: 'Are you open to remote or hybrid roles?',
      a: "Yes — I'm comfortable with fully remote, hybrid, or on-site arrangements in Taipei. I'm also open to relocation for the right opportunity.",
    },
    {
      q: 'What is your primary programming language?',
      a: 'C is my primary language for embedded firmware development. I also have strong Python and C++ background, and use Bash extensively for scripting and automation on Linux systems.',
    },
    {
      q: 'Do you have experience with GPON/FTTx devices?',
      a: "Yes — I spent 2+ years at Comtrend Corp. developing ONU/ONT and CPE firmware for GPON/FTTx product lines. I've worked on kernel modules, BSP customization, L2/L3 protocol implementation, and Web GUI development for broadband devices.",
    },
    {
      q: 'What networking protocols have you implemented?',
      a: 'I have hands-on implementation experience with VLAN (802.1Q), QoS (DSCP, p-bit), TCP/IP, multicast, NAT, and firewall rules (iptables/ebtables) — primarily in the context of ONU/CPE firmware for broadband operator networks.',
    },
    {
      q: 'How do you approach field issue debugging?',
      a: 'I use Wireshark for packet-level analysis, systematic log investigation, and structured root cause analysis. At Comtrend, I consistently resolved customer field issues and implemented firmware patches achieving 99.9% uptime within 1–2 weeks of identification.',
    },
    {
      q: "What's your availability?",
      a: "Immediate. I'm ready to contribute from day one.",
    },
  ],

  meVsOther: [
    {
      trait: 'Firmware to Production',
      me: 'Ships full ONU/CPE firmware — kernel modules, BSP customization, L2/L3 protocols, and Web GUI — integrated and validated on real broadband hardware',
      other:
        'Often works at application layer without deep firmware or hardware integration experience',
    },
    {
      trait: 'Protocol Depth',
      me: 'Hands-on implementation of VLAN 802.1Q, QoS DSCP/p-bit, multicast, NAT, and iptables on resource-constrained telecom hardware — not just configuration',
      other:
        'May have theoretical networking knowledge without embedded implementation experience',
    },
    {
      trait: 'Field Debugging',
      me: 'Resolves customer field issues with Wireshark packet capture and systematic RCA — achieving 99.9% firmware uptime within 1–2 weeks of issue identification',
      other:
        'May lack experience with production field issue triage and root cause analysis',
    },
    {
      trait: 'Power Optimization',
      me: 'Reduced ONU device power to 54% of baseline via EEE, CPU frequency scaling, and Wi-Fi state logic — validated with a top-tier European telecom operator',
      other:
        'May not have experience optimizing power on constrained broadband hardware',
    },
    {
      trait: 'Cross-Domain Background',
      me: 'Combines GPON firmware, L2/L3 networking, embedded Linux, and Web GUI development — broad context for complex system-level debugging',
      other: 'Typically specialized in one domain only',
    },
    {
      trait: 'Communication & Writing',
      me: 'Authors technical articles in English on Medium; bridges firmware engineering and stakeholder language clearly across cross-functional teams of 30+ developers',
      other: 'May struggle to translate technical output into business value',
    },
  ],
};
