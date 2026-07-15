export interface ExperienceItem {
  id: string;
  type: "experience" | "education" | "achievement";
  role: string;
  organization: string;
  duration: string;
  description: string;
  bulletPoints: string[];
}

export const experienceData: ExperienceItem[] = [
  {
    id: "exp-1",
    type: "experience",
    role: "Lead Gameplay Programmer & Systems Architect",
    organization: "Apex Games & Technical Freelancing",
    duration: "2024 - Present",
    description: "Architecting core gameplay loops and high-performance game logic for independent AAA projects. Driving implementation of Unity Job System and custom ECS extensions.",
    bulletPoints: [
      "Designed and coded a thread-safe voxel terrain deformation algorithm which decreased frame latency by 35% using Unity Job System and Burst Compiler.",
      "Engineered full itemization and inventory serialization routines handling over 50,000 entities in fractions of a millisecond.",
      "Optimized HDRP lighting rigs, shadow map allocations, and GPU instancing systems, stabilizing frame rates on mid-range gaming systems."
    ]
  },
  {
    id: "exp-2",
    type: "experience",
    role: "VR Developer & Technical Artist",
    organization: "Immersive Tech Lab",
    duration: "2022 - 2024",
    description: "Built interactive simulations and high-fidelity configurator experiences on PCVR and Meta Quest headsets.",
    bulletPoints: [
      "Developed AeroVR, a premium automobile configuration showroom, lowering the vehicle triangle budgets by 90% in Blender and optimizing baked lightmaps.",
      "Authored custom double-layered car paint shader in HLSL, creating dynamic reflection maps without impacting runtime VR performance.",
      "Integrated full hand-tracking pipelines and haptic-responsive virtual dashboards using Meta XR Interaction tools."
    ]
  },
  {
    id: "exp-3",
    type: "experience",
    role: "AI Research Associate",
    organization: "University Robotics & Perception Lab",
    duration: "2021 - 2022",
    description: "Conducted research on computer vision integrations for autonomous aircraft and drones in GPS-denied zones.",
    bulletPoints: [
      "Trained Deep Reinforcement Learning agents (PPO, DQN) in AirSim/Unreal environments to successfully steer quadcopters around moving obstacles.",
      "Engineered real-time monocular depth estimation layers using PyTorch and OpenCV, mapping raw feed video inputs directly to navigation logic.",
      "Published research summary outlining performance optimization strategies for edge AI devices (Nvidia Jetson Nano)."
    ]
  },
  {
    id: "edu-1",
    type: "education",
    role: "Bachelor of Technology in Computer Science & AI",
    organization: "Elite Institute of Technology",
    duration: "2018 - 2022",
    description: "Specialized in Artificial Intelligence, Computer Graphics, and Systems Architecture.",
    bulletPoints: [
      "Graduated with High Honors (GPA: 9.2/10).",
      "Core Coursework: Machine Learning, 3D Computer Graphics, Physics Simulation, Distributed Systems, Software Architecture.",
      "Capstone Project: Reinforcement Learning for Drone Obstacle Avoidance."
    ]
  },
  {
    id: "ach-1",
    type: "achievement",
    role: "First Place Winner - AI & VR Innovation Hackathon",
    organization: "National Tech Summit",
    duration: "2024",
    description: "Awarded top honor for implementing a real-time gesture-controlled VR interface powered by light convolutional neural networks.",
    bulletPoints: [
      "Built, optimized, and compiled a web-based gesture classifier running locally on mobile devices in under 24 hours.",
      "Integrated visual feedback shaders to guide users with precise hand-pose telemetry."
    ]
  },
  {
    id: "ach-2",
    type: "achievement",
    role: "Featured Creator - Sketchfab Stylized Art",
    organization: "Sketchfab community",
    duration: "2023",
    description: "Featured on Sketchfab's homepage editorial for 'The Alchemist's Den' diorama, recognized for exceptional stylized PBR texture work and model topology.",
    bulletPoints: [
      "Gained over 20,000 views and 500+ downloads of the open-source low-poly asset assembly.",
      "Praised by industry artists for clean vertex layouts and smart atlas texture density utilization."
    ]
  }
];
