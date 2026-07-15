import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Kamalesh G | AAA Game Developer & AI Engineer Portfolio",
  description: "Official gameplay engineering, VR simulation, and deep reinforcement learning research portfolio of Kamalesh G.",
  keywords: [
    "Kamalesh G",
    "AAA Game Developer",
    "Unity Developer",
    "Gameplay Programmer",
    "AI Engineer",
    "Blender Artist",
    "VR Developer",
    "Technical Creator",
    "Deep Reinforcement Learning",
    "C#",
    "C++",
    "Shader Programmer"
  ],
  authors: [{ name: "Kamalesh G" }],
  creator: "Kamalesh G",
  metadataBase: new URL("https://kamalesh-g.vercel.app"),
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://kamalesh-g.vercel.app",
    title: "Kamalesh G | AAA Game Developer & AI Engineer",
    description: "Immersive game-launcher portfolio demonstrating high-fidelity gameplay code, VR configurators, and reinforcement learning drone systems.",
    siteName: "Kamalesh G Portfolio",
    images: [
      {
        url: "/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Kamalesh G Portfolio HUD Dashboard"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "Kamalesh G | AAA Game Developer & AI Engineer",
    description: "Immersive game-launcher portfolio demonstrating high-fidelity gameplay code, VR configurators, and reinforcement learning drone systems.",
    images: ["/images/og-image.jpg"],
    creator: "@kamalesh_g"
  },
  alternates: {
    canonical: "https://kamalesh-g.vercel.app"
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full scroll-smooth">
      <body className="min-h-full flex flex-col bg-transparent antialiased relative">
        {/* Global base background void layer (below canvas) */}
        <div className="fixed inset-0 -z-20 bg-[#050505] pointer-events-none" />
        {children}
      </body>
    </html>
  );
}
