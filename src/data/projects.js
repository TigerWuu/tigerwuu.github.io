export const projectCategories = [
  'All',
  'Robotics & Control',
  'AI & Vision',
  'Simulation & Thermal',
  'Web & Software',
  'Design & Bio-Mechatronics',
];

export const projectStages = [
  {
    id: 'side-project',
    label: 'Side Projects',
    shortLabel: 'Side',
    group: null,
    projects: [
      {
        id: 'rcm-side',
        title: 'Automatic Specimen-Collecting Robot with RCM Mechanism',
        description:
          'This is an extended project from RMML lab. I intend to build a fully automatic specimen-collecting robot and try to spawn this robot in a virtual world with the Gazebo simulator. It is a proof-of-concept project. By clicking on the screen, the tip of the cotton rod will arrive at where you clicked.',
        image: 'images/projects/RCM.jpg',
        meta: [
          { label: 'Period', value: 'Jul. 2021 - Aug. 2021' },
          { label: 'Keywords', value: 'ROS, Robotics' },
        ],
        categories: ['Robotics & Control', 'Simulation & Thermal'],
        theme: 'warning',
        links: [
          { type: 'pdf', label: 'Report PDF', href: 'projects/RCM.pdf' },
          { type: 'github', label: 'GitHub', href: 'https://github.com/TigerWuu/RCM-ros' },
        ],
      },
      {
        id: 'tic-tac-toe',
        title: 'Tic-Tac-Toe',
        description:
          'A very classical Tic-Tac-Toe game. I implement it to practice my javascript skills and construct a component-based design concept.',
        image: 'images/projects/TTT.jpg',
        meta: [
          { label: 'Period', value: 'May 2022' },
          { label: 'Keywords', value: 'HTML, CSS, javascript' },
        ],
        categories: ['Web & Software'],
        theme: 'warning',
        links: [
          { type: 'github', label: 'GitHub', href: 'https://github.com/TigerWuu/Tic-Tae-Toe' },
          { type: 'web', label: 'Play Game', href: 'projects/tic-tac-toe/dst/index.html' },
        ],
      },
      {
        id: 'my-website',
        title: 'My Website',
        description:
          "Building and owning a personal space on my own which can display what I am interested in, what I have done, and what kind of a person I am has been a dream since I was a freshman. Originally built over four months from basic front-end knowledge, now upgraded to a modern Vite + React single-page application.",
        image: 'images/projects/MW.jpg',
        meta: [
          { label: 'Period', value: 'May 2022 - Present' },
          { label: 'Keywords', value: 'React, Vite, Bootstrap 5, Framer Motion' },
        ],
        categories: ['Web & Software'],
        theme: 'warning',
        links: [
          { type: 'github', label: 'GitHub', href: 'https://github.com/TigerWuu/my-web' },
          { type: 'web', label: 'Live Site', href: 'https://tigerwuu.github.io' },
        ],
      },
      {
        id: 'uav-precision-landing',
        title: 'UAV Precision Landing with Fiducial Marker',
        description:
          'The PX4 official simulation package provides an off-the-shelf precision landing function. However, there are some limitations, such as the limited FOV (35 deg) and detected range (15 m). To work around this issue, I took advantage of the existing px4 message "landing_target_raw" and "Precision Land" mode by transmitting the relative position between the UAV and the marker to the ros topic "/mavros/landing_target/raw" to achieve the precision landing function. On the other hand, I made a VTOL supporting frame in this project to avoid contact between standard_vtol and the ground. Unfortunately, the PR didn\'t pass and I plan to reopen it in the future.',
        image: 'images/projects/UAV1.png',
        preview: 'images/projects/UAV4.png',
        previewType: 'image',
        meta: [
          { label: 'Period', value: 'Feb. 2023 - Apr. 2023' },
          { label: 'Keywords', value: 'UAV, Robotics, ROS, PX4, Pixhawk' },
        ],
        categories: ['Robotics & Control', 'AI & Vision', 'Simulation & Thermal'],
        theme: 'warning',
        links: [
          { type: 'video', label: 'Demo Video', href: 'https://www.youtube.com/watch?v=qELh-jJTvdk' },
        ],
      },
    ],
  },
  {
    id: '2nd-Year',
    label: '2nd Year',
    shortLabel: 'Grad 2nd',
    group: 'Graduate',
    projects: [
      {
        id: 'q-drive',
        title: 'Q-DRIVE: Quadrupedal Deep Reinforcement for Intelligent Versatile Execution',
        description:
          "In this work, we introduce a hierarchical reinforcement learning framework for pedipulation—using a quadruped's legs for manipulation tasks. Our approach comprises a high-level policy that dynamically selects which leg to use, and a low-level policy that learns precise foot control, including stable contact force when interacting with rigid objects. By combining these two levels of control, we significantly reduce execution time when tasks (e.g., pressing a button) appear on different sides, while maintaining robust balance and accuracy. Crucially, we propose a novel reward design that encourages both reaching the target point and applying the correct contact force to ensure successful and safe manipulation. Simulation results show that our hierarchical method outperforms single-limb approaches in both efficiency and fine-force control, demonstrating the feasibility of using multiple legs for rapid, precise, and stable interactions in dynamic environments.",
        image: 'images/projects/RL.jpg',
        preview: 'images/projects/demo_hrl_4096.gif',
        previewType: 'gif',
        meta: [
          { label: 'Semester', value: '113-1' },
          { label: 'Course', value: 'Reinforcement Learning' },
        ],
        categories: ['Robotics & Control', 'AI & Vision', 'Simulation & Thermal'],
        theme: 'info',
        links: [
          { type: 'github', label: 'GitHub', href: 'https://github.com/TigerWuu/IsaacLab' },
          { type: 'web', label: 'Project Page', href: 'https://micchang002.github.io/QDRIVE.github.io' },
          {
            type: 'video',
            label: 'Video Playlist',
            href: 'https://www.youtube.com/playlist?list=PLDXGFDRCxXYUsm8-HQkWAK4nwFU4RnQAJ',
          },
        ],
      },
    ],
  },
  {
    id: '1st-Year',
    label: '1st Year',
    shortLabel: 'Grad 1st',
    group: 'Graduate',
    projects: [
      {
        id: 'ar-vision',
        title: 'AR Vision: Immersive Entertainment through Virtual Devices',
        description:
          'To develop a system resembling the Apple Vision Pro, we use a cellphone to simulate AR glasses and a computer to show what the user sees. In addition to presenting the real scene, the computer will also show the game board. The game board is fixed in a virtual location, so its position on the screen varies as the player moves. We implement the Minesweeper as the game board in our project. All actions can be performed through gestures. Our system supports two modes: the game mode, where the player can play the game, and the setting mode, where he or she can adjust the scale or the position of the board.',
        image: 'images/projects/AR.png',
        meta: [
          { label: 'Semester', value: '112-1' },
          { label: 'Course', value: '3D Computer Vision with Deep Learning Applications' },
        ],
        categories: ['AI & Vision', 'Web & Software'],
        theme: 'info',
        links: [
          { type: 'pdf', label: 'Report PDF', href: 'projects/3dcv2023_final_project_group_8.pdf' },
          { type: 'github', label: 'GitHub', href: 'https://github.com/TigerWuu/AR-board-game' },
          {
            type: 'video',
            label: 'Demo Video',
            href: 'https://www.youtube.com/watch?v=bCG_e6DM8Q0&ab_channel=%E9%AB%98%E6%A6%AE%E6%B5%A9',
          },
        ],
      },
    ],
  },
  {
    id: '5th-grade',
    label: '5th-Grade',
    shortLabel: '5th Year',
    group: 'Undergraduate',
    projects: [
      {
        id: 'padip-omr',
        title: 'Converting Notes to Solmizations on the Music Sheet',
        description:
          "Inspired by a powerful sheet music recognition app - notation scanner. In order to help people who aren't good at fast reading sheet music, this article describes the implementation details of the OMR(optical musical recognition) technique, which can be applied to converting notes on the sheet music to solmization. Additionally, a user interface also is designed for conveniently converting.",
        image: 'images/projects/PADIP.jpg',
        meta: [
          { label: 'Semester', value: '110-1' },
          { label: 'Course', value: 'Principles and Applications of Digital Image Processing' },
        ],
        categories: ['AI & Vision', 'Web & Software'],
        theme: 'info',
        links: [
          { type: 'pdf', label: 'Report PDF', href: 'projects/DIP_FinalProject.pdf' },
          { type: 'github', label: 'GitHub', href: 'https://github.com/TigerWuu/DIP' },
        ],
      },
    ],
  },
  {
    id: 'senior',
    label: 'Senior',
    shortLabel: 'Senior',
    group: 'Undergraduate',
    projects: [
      {
        id: 'ncs-rl-bp',
        title: 'Reinforcement Learning and BackPropagation Comparation',
        description:
          "In this final project, I try to compare the difference between reinforcement learning and back propagation learning. Obviously, I didn't do a great job in this presentation.",
        image: 'images/projects/NCS.jpg',
        meta: [
          { label: 'Semester', value: '109-1' },
          { label: 'Course', value: 'Neuro-control Systems' },
        ],
        categories: ['AI & Vision', 'Robotics & Control'],
        theme: 'info',
        links: [{ type: 'pdf', label: 'Slides PDF', href: 'projects/NCS.pdf' }],
      },
      {
        id: 'msd-truck',
        title: 'Automatic Truck',
        description:
          'In this project, we are assigned to design an automatic truck from scratch to recognize the specified color ball and move this ball to its position which has the same color, which incorporates different topics, such as automatic control, the design of catching mechanism, sending data from raspberry pi to web and acquiring these data through the app in the cellphone.',
        image: 'images/projects/MSD.jpg',
        meta: [
          { label: 'Semester', value: '109-1' },
          { label: 'Course', value: 'Mechatronics and System Design-Mechatronics (4)' },
        ],
        categories: ['Robotics & Control', 'Web & Software'],
        theme: 'info',
        links: [
          { type: 'pdf', label: 'Report PDF', href: 'projects/MSD.pdf' },
          { type: 'github', label: 'GitHub', href: 'https://github.com/TigerWuu/chicken_4' },
        ],
      },
      {
        id: 'dcs-rcm',
        title: 'Analysis with RCM Mechanism System',
        description:
          'In this Final Project, we want to analysis a robotic system with a remote center of motion(RCM) and design our digital controller- PD controller and state feedback poleplacement method by discrete and emulation method. And also, we try to analyze the performance by the different controller, design process and sampling rate.',
        image: 'images/projects/DCS.jpg',
        meta: [
          { label: 'Semester', value: '109-2' },
          { label: 'Course', value: 'Digital Control System' },
        ],
        categories: ['Robotics & Control'],
        theme: 'danger',
        links: [
          { type: 'pdf', label: 'Report PDF', href: 'projects/DCS_Final_Project.pdf' },
          { type: 'video', label: 'Demo Video', href: 'https://www.youtube.com/watch?v=1Eev0fBgr0s' },
        ],
      },
      {
        id: 'acs-tmr',
        title: 'Adaptive Control of TMR with Unknown Slip Ratio',
        description:
          'When it comes to controlling a tracked mobile robot, the longitudinal slippage of the left and right tracks can be described by two unknown parameters. In this project, we intend to use different adaptive laws and neural network methods to estimate these slippage parameters. To compare the performance of the different estimation methods, we use Simulink and python to construct simulation models. An empirical formula of slippage was used to simulate slippage. The final results are analyzed by the RMS value of the trajectory tracking error.',
        image: 'images/projects/ACS.jpg',
        preview: 'images/projects/ACS_tracking.gif',
        previewType: 'gif',
        meta: [
          { label: 'Semester', value: '109-2' },
          { label: 'Course', value: 'Adaptive Control Systems' },
        ],
        categories: ['Robotics & Control', 'AI & Vision', 'Simulation & Thermal'],
        theme: 'danger',
        links: [
          { type: 'pdf', label: 'Report PDF', href: 'projects/Adaptive_control_final_project.pdf' },
          {
            type: 'github',
            label: 'GitHub',
            href: 'https://github.com/TigerWuu/TMR-slippage-simulation',
          },
        ],
      },
      {
        id: 'icp2-tower-defense',
        title: 'Tower Defense with RL',
        description:
          'To get another "trophy" in this course, we need to get the top-three score in this tower-defense-like game. I try to train a neural network with reinforcement learning techniques and hope this NN can help me allocate the resource of my pawns to construct bases, get resources and fight with the enemies based on the game environment. Unfortunately, I didn\'t train a useful NN successfully due to my poor knowledge of RL and nonproficient programming skills. What a pity.',
        image: 'images/projects/ICP2.jpg',
        meta: [
          { label: 'Semester', value: '109-2' },
          { label: 'Course', value: 'Introduction to Computational Physics (2)(II)' },
        ],
        categories: ['AI & Vision', 'Simulation & Thermal'],
        theme: 'danger',
        links: [{ type: 'pdf', label: 'Report PDF', href: 'projects/RL introduction.pdf' }],
      },
    ],
  },
  {
    id: 'junior',
    label: 'Junior',
    shortLabel: 'Junior',
    group: 'Undergraduate',
    projects: [
      {
        id: 'fm-popkart',
        title: 'PopKart',
        description:
          'In order to analyze the influence of speed caused by the different appearances of cars in the well-known online racing game. We build three models of different cars, which are Brush, Burst, and Comfort, with solidwork and analyze the relationship between speed and appearance with flow simulation.',
        image: 'images/projects/FM.jpg',
        preview: 'images/projects/Animation1.gif',
        previewType: 'gif',
        meta: [
          { label: 'Semester', value: '108-1' },
          { label: 'Course', value: 'Fluid Mechanics' },
        ],
        categories: ['Simulation & Thermal', 'Design & Bio-Mechatronics'],
        theme: 'info',
        links: [{ type: 'pdf', label: 'Report PDF', href: 'projects/project-popkart.pdf' }],
      },
      {
        id: 'em-cookies',
        title: 'Coffee Ground Cookies',
        description:
          'Trying to figure out a workaround to reuse the ever-growing coffee grounds. We add them into cookies and it tastes really good surprisingly. (it is totally unrelated to engineering materials though, pretty weird ^^ )',
        image: 'images/projects/EM.jpg',
        meta: [
          { label: 'Semester', value: '108-1' },
          { label: 'Course', value: 'Engineering Materials' },
        ],
        categories: ['Design & Bio-Mechatronics'],
        theme: 'info',
        links: [
          { type: 'pdf', label: 'Coffee Ground PDF', href: 'projects/coffee_ground.pdf' },
          { type: 'pdf', label: 'Cookies PDF', href: 'projects/cookies.pdf' },
        ],
      },
      {
        id: 'azalea-apple-truck',
        title: 'Automatic Catching Apple Truck',
        description:
          "In this project, we built a truck that can identify green and red apples and catch them into the basket automatically. This truck is equipped with a camera - intel realsense d435 and a robot manipulator in order to draw everyone's attention in the 2019 Azalea Festival.",
        image: 'images/projects/AZALEA.jpg',
        meta: [
          { label: 'Semester', value: '108-2' },
          { label: 'Course', value: 'Student Service Education (III)(Azalea Festival)' },
        ],
        categories: ['Robotics & Control', 'AI & Vision'],
        theme: 'danger',
        links: [
          { type: 'video', label: 'Demo Video', href: 'https://www.youtube.com/watch?v=Ktke02Ayaf0' },
        ],
      },
      {
        id: 'dcr-car',
        title: 'Automatic Insert Hole Car',
        description:
          'As a TA in this course, we are under very enormous pressure to be responsible for building the vehicles that are used in the final project. We are hard-working and totally built 7 vehicles from scratch for about 2 weeks straight. What a tremendous achievement without pay.',
        image: 'images/projects/DCR.jpg',
        meta: [
          { label: 'Semester', value: '108-2' },
          { label: 'Course', value: 'Dynamics and Control of Robots' },
        ],
        categories: ['Robotics & Control', 'Design & Bio-Mechatronics'],
        theme: 'danger',
        links: [
          { type: 'pdf', label: 'Final Report', href: 'projects/Final Project Report.pdf' },
          { type: 'pdf', label: 'Presentation PDF', href: 'projects/Final Project.pdf' },
          { type: 'github', label: 'GitHub', href: 'https://github.com/TigerWuu/Robot-control' },
        ],
      },
      {
        id: 'ht-van',
        title: 'Heat Dissipation Analysis in Van',
        description:
          'When in summer, the car will be heated into a pretty high temperature. In this final project, we try to figure out the best way to cool down the car from different status of windows, diagonal, front, back and all open, from the point of view of Heat Transfer.',
        image: 'images/projects/HT.jpg',
        preview: 'images/projects/OPEN.gif',
        previewType: 'gif',
        meta: [
          { label: 'Semester', value: '108-2' },
          { label: 'Course', value: 'Heat Transfer' },
        ],
        categories: ['Simulation & Thermal'],
        theme: 'danger',
        links: [{ type: 'pdf', label: 'Report PDF', href: 'projects/heat.pdf' }],
      },
      {
        id: 'rv-sync-robot',
        title: 'The Application of Synchronized Robot in Medication',
        description:
          "In the OT field, it takes a lot of effort and time to diagnose the extent of patients' fingers' health. With the machine learning technique and some simple math principles, we can determine the finger's health very fast. We also built a robot hand to synchronize patients' hand movement (it seems useless so far though but cool).",
        image: 'images/projects/RV.jpg',
        meta: [
          { label: 'Semester', value: '108-2' },
          { label: 'Course', value: 'Robot Vision' },
        ],
        categories: ['Robotics & Control', 'AI & Vision', 'Design & Bio-Mechatronics'],
        theme: 'danger',
        links: [
          { type: 'pdf', label: 'Report PDF', href: 'projects/robot vision final project.pdf' },
          { type: 'github', label: 'GitHub', href: 'https://github.com/TigerWuu/Robot-vision' },
        ],
      },
    ],
  },
  {
    id: 'sophomore',
    label: 'Sophomore',
    shortLabel: 'Sophomore',
    group: 'Undergraduate',
    projects: [
      {
        id: 'med-dispenser-x',
        title: 'MED.DISPENSER X',
        description:
          'Forgetting to take medicine has become a serious problem not only for the elderly but also for the middle-aged. We invent an unprecedented phone case including a pillbox and a telescopic shell that can adapt to any size of the cellphone, which can prevent people from forgetting to take medicine.',
        image: 'images/projects/M.jpg',
        meta: [
          { label: 'Semester', value: '107-2' },
          { label: 'Course', value: 'Mechanism (I)' },
        ],
        categories: ['Design & Bio-Mechatronics'],
        theme: 'danger',
        links: [{ type: 'pdf', label: 'Report PDF', href: 'projects/MED.DISPENSER X.pdf' }],
      },
    ],
  },
  {
    id: 'freshman',
    label: 'Freshman',
    shortLabel: 'Freshman',
    group: 'Undergraduate',
    projects: [
      {
        id: 'edcd-tractor',
        title: 'Tractor',
        description:
          'This is final project of EDCD. We need to draw our own tractor with 3D CAD software-solidwork.',
        image: 'images/projects/EDCD.jpg',
        meta: [
          { label: 'Semester', value: '106-1' },
          { label: 'Course', value: 'Engineering Drawing and Computer-aided Design' },
        ],
        categories: ['Design & Bio-Mechatronics'],
        theme: 'info',
        links: [{ type: 'pdf', label: 'Report PDF', href: 'projects/EDCD.pdf' }],
      },
      {
        id: 'ibme-cowshed',
        title: 'Greenhouse Cowshed',
        description:
          "The cow is a kind of temperate animal, yet most cows live in a place that isn't suitable for them. We dedicate to developing a system that can provide a better living environment for the cow in tropic or subtropic in this project.",
        image: 'images/projects/IBME.jpg',
        meta: [
          { label: 'Semester', value: '106-1' },
          { label: 'Course', value: 'Introduction to Bio-industrial Mechatronics Engineering' },
        ],
        categories: ['Design & Bio-Mechatronics'],
        theme: 'info',
        links: [{ type: 'pdf', label: 'Report PDF', href: 'projects/Final.pdf' }],
      },
      {
        id: 'fe-ping-pong',
        title: 'PING PONG',
        description:
          'A table tennis introduction about ball, rubber, paddle and my personal experience.',
        image: 'images/projects/FE.jpg',
        meta: [
          { label: 'Semester', value: '106-1' },
          { label: 'Course', value: 'Freshman English' },
        ],
        categories: ['Design & Bio-Mechatronics'],
        theme: 'info',
        links: [
          {
            type: 'pdf',
            label: 'Slides PDF',
            href: 'projects/English Presentation-Table tennis(ping pong).pdf',
          },
        ],
      },
    ],
  },
];

export const allProjects = projectStages.flatMap((stage) =>
  stage.projects.map((project) => ({
    ...project,
    stageId: stage.id,
    stageLabel: stage.group ? `${stage.group} — ${stage.label}` : stage.label,
  }))
);
