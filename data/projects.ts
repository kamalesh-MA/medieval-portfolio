export interface Project {
  slug: string;
  title: string;
  category: 'game' | 'vr' | 'ai' | 'art';
  subtitle: string;
  role: string;
  duration: string;
  shortDescription: string;
  longDescription: string;
  techStack: string[];
  features: string[];
  challenges: string;
  architecture: string;
  optimization: string;
  lessons: string;
  github?: string;
  demo?: string;
  download?: string;
  docUrl?: string;
  videoUrl?: string;
  imageUrl: string;
  gallery: string[];
}

export const projectsData: Project[] = [
  {
    slug: "open-world-survival-game",
    title: "Apex Horizon: Open World Survival",
    category: "game",
    subtitle: "AAA Single-Player Survival Game Engine Implementation",
    role: "Lead Gameplay Programmer & Systems Architect",
    duration: "10 Months",
    shortDescription: "A high-fidelity open world survival game featuring fully simulated weather ecosystems, dynamic AI behavior trees, modular base-building, and an optimized itemization system.",
    longDescription: "Apex Horizon is an ambitious open-world survival project built to push the limits of Unity's High Definition Render Pipeline (HDRP). The core focus was implementing custom gameplay systems that are thread-safe and highly modular. It features a complete voxel-based terrain deformation system, dynamic weather that directly affects player biometrics (temperature, wetness, stamina decay), and an advanced procedural inventory architecture that handles tens of thousands of items efficiently.",
    techStack: ["Unity 2022.3 LTS", "C#", "HDRP", "Unity Job System", "Burst Compiler", "FMOD", "DOTS"],
    features: [
      "Dynamic weather ecosystem (procedural fog, rain, snow accumulation, wind physics)",
      "Threaded A* pathfinding with hierarchical navigation meshes for wild beasts",
      "Voxel-based destructible terrain and resource nodes",
      "Grid-based modular building system with socket-snapping and structural integrity algorithms",
      "Deep inventory serialization using dynamic byte arrays for fast save/load states"
    ],
    challenges: "Handling thousands of active AI creatures, environmental updates, and physics-driven player interactions simultaneously while maintaining a stable 60 FPS. The garbage collector was frequently triggered due to string allocations and dynamic memory instantiation during combat and building.",
    architecture: "Designed using a hybrid Entity-Component-System (ECS) and object-oriented pattern. Time-critical tasks (like path calculations and particle physics updates) were offloaded to the C# Job System and compiled with the Burst Compiler. Global game state, inventory databases, and player save profiles were kept in structured ScriptableObject managers.",
    optimization: "Implemented GPU instancing for foliage and rocks, reducing draw calls from 3,500 to under 450. Utilized object pooling for projectiles, damage numbers, and impact particles. Leveraged standard C# structs inside the Job System to completely bypass garbage collection spikes.",
    lessons: "Profile early and profile often. The biggest bottleneck shifted from CPU scripts to GPU shadow cascades. Learning to leverage Unity's NativeArrays and memory layouts changed my perspective on write-once, run-anywhere high-performance game code.",
    github: "https://github.com/kamalesh-g/apex-horizon-survival",
    demo: "https://kamalesh-g.itch.io/apex-horizon",
    download: "https://kamalesh-g.itch.io/apex-horizon/download",
    imageUrl: "/images/projects/survival-hero.webp",
    gallery: [
      "/images/projects/survival-1.webp",
      "/images/projects/survival-2.webp",
      "/images/projects/survival-3.webp"
    ]
  },
  {
    slug: "vr-automobile-showcase",
    title: "AeroVR: Automobile Configurator",
    category: "vr",
    subtitle: "High-Fidelity Virtual Reality Showroom & Configuration Suite",
    role: "VR Developer & Technical Artist",
    duration: "4 Months",
    shortDescription: "An immersive VR showroom that lets users inspect, customize, and drive virtual hypercars with real-time physics and photorealistic materials.",
    longDescription: "AeroVR is a cutting-edge virtual reality automobile configurator designed for Meta Quest 3 and PCVR. It features an ultra-realistic rendering environment using custom PBR (Physically Based Rendering) shaders, baked lightmaps, and dynamic reflection probes. Users can open doors, interact with the dashboard, change body paint finishes in real-time, customize wheels, and experience a simulated test drive on an alpine course.",
    techStack: ["Unity VR", "Oculus XR SDK", "URP", "Blender", "Substance Painter", "C#"],
    features: [
      "Custom physically based car paint shader with multiple flake and clearcoat layers",
      "Fully interactive driver HUD, steering wheel, and dial controls with haptic feedback",
      "Realistic engine sound simulation via dynamic pitch-shifted multi-sample audio nodes",
      "Real-time paint configurations and interior upholstery options",
      "Teleportation and smooth locomotion modes with customizable vignette filters to combat motion sickness"
    ],
    challenges: "Maintaining a stable 90Hz refresh rate on mobile VR headsets while rendering complex high-polygon automobile models (over 800,000 triangles) and complex interior reflections.",
    architecture: "Separated interaction logic using the Unity XR Interaction Toolkit (XRI). Created a centralized state machine for the car customizer, allowing color changes, wheel replacements, and door animations to be dispatched via decoupled events.",
    optimization: "Manually retopologized the car model in Blender, bringing the polygon count down from 2 million to 120,000 triangles. Utilized ASTC texture compression, single-pass instanced VR rendering, and baked global illumination with high-res specular reflection probes.",
    lessons: "Mobile VR requires strict polygon budgets and layout limitations. Real-time shaders must be simple but clever—for instance, using fake metallic reflection vectors rather than rendering real-time mirrors.",
    github: "https://github.com/kamalesh-g/vr-car-showcase",
    download: "https://sidequestvr.com/app/aerovr-showcase",
    imageUrl: "/images/projects/automobile-hero.webp",
    gallery: [
      "/images/projects/automobile-1.webp",
      "/images/projects/automobile-2.webp"
    ]
  },
  {
    slug: "vr-balloon-game",
    title: "FloatQuest: VR Balloon Adventure",
    category: "vr",
    subtitle: "Physics-Driven VR Arcade Game for Oculus/Meta Quest",
    role: "Solo VR Developer",
    duration: "3 Months",
    shortDescription: "A whimsical, physics-based VR game where players steer hot air balloons and pop targets using crosshairs, hand-tracking, and motion controls.",
    longDescription: "FloatQuest is a playful, engaging VR game focusing on satisfying physics-based mechanics. Players navigate colorful sky terrains in a hot air balloon, manipulating burners, release valves, and steering flaps. Using specialized tools like darts, bows, and lasers, players target balloons and floating puzzles. The game implements hand-tracking gestures alongside touch controllers for full immersion.",
    techStack: ["Unity VR", "Meta XR SDK", "C#", "URP", "Unity Physics", "Blender"],
    features: [
      "Authentic buoyancy physics for balloon lift and air resistance",
      "Full hand-tracking support allowing players to physically pinch, grab, and pull simulator valves",
      "Challenging target courses with dynamic wind currents and vector fields",
      "Satisfying visual feedback (balloon pops, particle explosions, floating scores)"
    ],
    challenges: "Creating responsive hand-tracking gestures that feel accurate without misinterpreting natural hand motions, and keeping the physics-based flight controller feeling smooth rather than frustrating.",
    architecture: "Built on top of a modular flight-mechanics component. A state-based hand tracking interpreter listens to Meta XR SDK hand skeletons and maps finger-pinch values to physical game actions.",
    optimization: "Implemented light baking, simple unlit shader varieties for clouds and distant mountains, and strict object pooling for balloons and arrows.",
    lessons: "Designing for VR requires focusing on comfort. Adding minor reference frames (like the basket of the balloon) helps anchor the player, completely removing vertical acceleration motion sickness.",
    github: "https://github.com/kamalesh-g/vr-balloon-quest",
    demo: "https://kamalesh-g.itch.io/floatquest",
    imageUrl: "/images/projects/balloon-hero.webp",
    gallery: [
      "/images/projects/balloon-1.webp",
      "/images/projects/balloon-2.webp"
    ]
  },
  {
    slug: "medieval-hut",
    title: "The Alchemist's Den: 3D Art",
    category: "art",
    subtitle: "Low-Poly Stylized 3D Environment & Diorama Design",
    role: "3D Artist & Environment Designer",
    duration: "2 Months",
    shortDescription: "A beautiful, stylized medieval cottage interior and exterior model showcasing hand-painted textures, atmospheric lighting, and meticulous asset placements.",
    longDescription: "The Alchemist's Den is a visual portfolio piece built to demonstrate low-poly environment design, hand-painted texture baking, and lighting layout. Modeled entirely in Blender and textured with Substance Painter, this diorama includes hundreds of small details: glowing magic potions, archaic spellbooks, crooked wooden floorboards, and a cobblestone chimney with volumetric smoke.",
    techStack: ["Blender 3.6", "Substance Painter", "Unity URP", "Photoshop"],
    features: [
      "High-to-low poly normal map baking for complex stone and wood grain details",
      "Hand-painted stylized textures mapping color, roughness, and emissive properties",
      "Atmospheric dynamic lighting layout with volume rays and dust particles",
      "Fully optimized assets exported and calibrated for game-engine integration"
    ],
    challenges: "Baking clean normal maps on crooked, non-planar surfaces (like logs and stones) without introducing shading seams or visual artifacts.",
    architecture: "Organized as a modular asset kit. Walls, tables, bookshelves, vials, and books were modeled as individual components sharing a single texture atlas to maximize performance.",
    optimization: "All props use a unified 2K texture sheet, saving draw calls and reducing memory footprints. Kept polycount under 15,000 triangles for the entire diorama scene.",
    lessons: "Baking lighting makes stylized low-poly art look spectacular. Small emissions and dynamic dust particles bring a static scene to life.",
    download: "https://sketchfab.com/models/alchemists-den-kamalesh",
    imageUrl: "/images/projects/hut-hero.webp",
    gallery: [
      "/images/projects/hut-1.webp",
      "/images/projects/hut-2.webp"
    ]
  },
  {
    slug: "drone-navigation",
    title: "Autonomous Drone Navigation AI",
    category: "ai",
    subtitle: "Deep Reinforcement Learning & Computer Vision Drone Simulator",
    role: "AI Research Engineer & Programmer",
    duration: "8 Months",
    shortDescription: "An AI system utilizing deep reinforcement learning and computer vision to navigate a quadcopter through obstacle courses without human intervention.",
    longDescription: "This research project implements an autonomous navigation agent for drones in complex, GPS-denied environments. Using AirSim and PyTorch, we trained a deep Q-network (DQN) and Proximal Policy Optimization (PPO) agent to interpret raw monocular depth map inputs from a simulated camera and calculate optimal motor throttle and yaw vectors to avoid collisions and reach goal coordinates.",
    techStack: ["Python", "PyTorch", "OpenCV", "AirSim", "Unreal Engine 5", "TensorFlow"],
    features: [
      "Reinforcement Learning agent training using PPO and Custom Reward structures",
      "Real-time monocular depth estimation using custom convolutional layers",
      "LiDAR point-cloud density parsing for immediate obstacle warning zones",
      "Smooth path planning and trajectory generation inside Unreal Engine 5 environments"
    ],
    challenges: "The reality gap (sim-to-real gap). Ensuring that the trained policy could handle sudden wind changes, camera motion blur, and unfamiliar obstacle shapes.",
    architecture: "Separated into three layers: Perception Layer (converts camera/LiDAR data into depth grids), Decision Layer (computes policy outputs and motor control values), and Execution Layer (translates actions to drone controller APIs).",
    optimization: "Compressed the deep model using neural network pruning, enabling it to run at 30Hz on low-power onboard computer boards (like Nvidia Jetson Nano).",
    lessons: "Reward shaping is an art form. Over-penalizing crashes makes drones fly extremely slowly, while under-penalizing them leads to reckless behavior. Finding the optimal reward balance is key.",
    github: "https://github.com/kamalesh-g/drone-rl-navigation",
    docUrl: "https://arxiv.org/abs/2026.12345-drone-nav",
    imageUrl: "/images/projects/drone-hero.webp",
    gallery: [
      "/images/projects/drone-1.webp",
      "/images/projects/drone-2.webp"
    ]
  }
];
