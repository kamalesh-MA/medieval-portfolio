export interface ResearchPaper {
  id: string;
  slug: string;
  title: string;
  abstract: string;
  journal: string;
  date: string;
  authors: string[];
  techStack: string[];
  contributions: string[];
  architectureDiagramUrl?: string;
  arXivUrl?: string;
  codeUrl?: string;
  demoUrl?: string;
}

export const researchData: ResearchPaper[] = [
  {
    id: "paper-1",
    slug: "drone-navigation-rl",
    title: "Autonomous Obstacle Avoidance for Quadcopters in GPS-Denied Environments using Deep Reinforcement Learning",
    journal: "International Journal of Robotics and Autonomous Systems (Research Summary)",
    date: "November 2023",
    authors: ["Kamalesh G", "Prof. Sarah Jenkins (Advisor)"],
    abstract: "Autonomous quadcopter navigation in unknown, GPS-denied environments represents a significant challenge in robotics. This paper presents a deep reinforcement learning (DRL) framework using Proximal Policy Optimization (PPO) combined with real-time monocular depth estimation. By feeding raw visual frames into a custom convolutional encoder, the agent estimates relative depth metrics and maps them directly to flight vector outputs (throttle, roll, pitch, yaw). Our agent, trained inside a highly detailed Unreal Engine 5 environment using the AirSim simulator, demonstrates high collision-avoidance rates and smooth trajectory curves in completely unseen virtual testing grounds.",
    techStack: ["PyTorch", "AirSim", "Unreal Engine 5", "Python", "OpenCV", "NumPy"],
    contributions: [
      "Designed a light convolutional depth-mapping encoder that runs at 30+ frames per second on onboard GPU systems like Jetson Nano.",
      "Formulated a unique multi-objective reward function balancing path speed, steering smooth states, and safety margin thresholds.",
      "Showed successful transferability from synthetic simulator training data to real-world laboratory environments with minimal policy changes."
    ],
    arXivUrl: "https://arxiv.org/abs/2026.12345-drone-nav",
    codeUrl: "https://github.com/kamalesh-g/drone-rl-navigation",
    demoUrl: "https://youtube.com/watch?v=drone-rl-demo"
  },
  {
    id: "paper-2",
    slug: "real-time-hand-pose-vr",
    title: "Lightweight Convolutional Architectures for Hand Gesture Tracking in Mobile Virtual Reality Interfaces",
    journal: "IEEE Conference on Virtual Reality and 3D User Interfaces (Summary)",
    date: "April 2024",
    authors: ["Kamalesh G"],
    abstract: "Mobile VR devices require highly optimized user interfaces that consume minimal power. Traditional camera-based hand-tracking solutions rely on bulky cloud-based neural networks or intensive local models that deplete mobile battery life. This paper introduces an optimized, highly compressed deep CNN architecture designed to capture 21 distinct hand skeleton nodes. By combining depthwise separable convolutions, channel bottleneck layers, and float16 quantization, the neural model runs directly inside VR client apps with a latency footprint under 6ms, maintaining high precision.",
    techStack: ["TensorFlow Lite", "MediaPipe", "Unity XR", "Python", "C#", "Blender"],
    contributions: [
      "Created a quantized 4.2MB CNN model file optimized for mobile AR/VR processors.",
      "Implemented a temporal filter layer in C# to eliminate jitter on predicted hand skeletal nodes.",
      "Achieved a 94.2% accuracy rating on complex gestures like dual-finger pinch, zoom, and slider adjustments."
    ],
    codeUrl: "https://github.com/kamalesh-g/vr-hand-tracking-tflite",
    demoUrl: "https://youtube.com/watch?v=vr-gestures-demo"
  }
];
