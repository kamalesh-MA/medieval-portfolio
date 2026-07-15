export interface Skill {
  name: string;
  level: number; // 0 to 100
  category: string;
  description: string;
  highlights: string[];
}

export const skillsData: Skill[] = [
  // Programming Languages
  {
    name: "C#",
    level: 95,
    category: "Languages",
    description: "Primary language for Unity gameplay engineering, systems design, and tool building.",
    highlights: ["Advanced Async/Await & Multi-threading", "Native Array layouts & Memory structures", "Unity Editor Extensions scripting"]
  },
  {
    name: "C++",
    level: 85,
    category: "Languages",
    description: "Used for high-performance backend modules, direct graphics integration, and Unreal Engine scripting.",
    highlights: ["Memory management & Smart Pointers", "Unreal Engine Actor components", "Custom DLL libraries for Unity bindings"]
  },
  {
    name: "Python",
    level: 90,
    category: "Languages",
    description: "Core language for AI models training, deep reinforcement learning environments, and scripts pipelines.",
    highlights: ["PyTorch & TensorFlow architecture", "OpenCV image processing blocks", "Data engineering & Pandas/NumPy pipelines"]
  },
  {
    name: "JavaScript / TypeScript",
    level: 90,
    category: "Languages",
    description: "Leveraged for interactive web representations, web-gl canvas wrappers, and UI architectures.",
    highlights: ["Next.js & React 19 core systems", "Three.js and shader implementations", "Node.js tool pipelines"]
  },

  // Engines & Game Tech
  {
    name: "Unity Engine",
    level: 95,
    category: "Engines & Tools",
    description: "Expert level game engineering including graphics pipelines (URP/HDRP) and optimization systems.",
    highlights: ["C# Job System & Burst Compiler", "Custom Shader Graph & HLSL code", "Physics & XR Interaction SDKs"]
  },
  {
    name: "Blender",
    level: 80,
    category: "Engines & Tools",
    description: "Creating game-ready 3D models, stylized texturing, low-poly environment assemblies, and clean UV bakes.",
    highlights: ["Hard-surface modeling & Retopology", "High-to-low poly normal map baking", "Simple keyframe skeleton animations"]
  },
  {
    name: "Unreal Engine 5",
    level: 75,
    category: "Engines & Tools",
    description: "Building simulator backdrops (like Unreal AirSim) and scripting basic C++ gameplay frameworks.",
    highlights: ["Blueprint visual scripting integration", "Niagara particle systems", "AirSim environment calibration"]
  },

  // Artificial Intelligence
  {
    name: "PyTorch",
    level: 88,
    category: "AI & ML",
    description: "Primary framework for training reinforcement learning agents and deep neural networks.",
    highlights: ["PPO & DQN agent training policies", "CNNs for monocular depth maps parsing", "Model quantization and weight pruning"]
  },
  {
    name: "TensorFlow / Keras",
    level: 82,
    category: "AI & ML",
    description: "Used for neural classifier architectures and deep vision feature mapping.",
    highlights: ["Transfer learning & Model fine-tuning", "TensorBoard run diagnostics", "TensorFlow Lite export pipelines"]
  },
  {
    name: "Computer Vision / OpenCV",
    level: 85,
    category: "AI & ML",
    description: "Real-time image filter pipelines, frame tracking, and point-cloud transformations.",
    highlights: ["Edge extraction & Feature matching", "Depth estimation architectures", "Point-cloud mesh conversions"]
  },

  // Web & Interactive Graphics
  {
    name: "Three.js / React Three Fiber",
    level: 88,
    category: "Graphics & Web",
    description: "Creating highly interactive WebGL scenes, procedural graphics, and custom visual effects.",
    highlights: ["Custom GLSL vertex & fragment shaders", "BufferGeometry optimization structures", "Dynamic physics in canvas bounds"]
  },
  {
    name: "Next.js & React 19",
    level: 85,
    category: "Graphics & Web",
    description: "Building production-grade, SEO optimized, high-performance web frontends.",
    highlights: ["Server Components architecture", "Framer Motion transitions", "State management & CSS theme variables"]
  },

  // Cloud & Infrastructure
  {
    name: "AWS / Google Cloud",
    level: 80,
    category: "Cloud & DevOps",
    description: "Deploying model training instances and storing project databases securely.",
    highlights: ["EC2 GPU instances for deep learning", "S3 model weights storage buckets", "GCP Compute Engine environments"]
  }
];
