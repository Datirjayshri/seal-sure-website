import { useEffect, useRef } from "react";
import {
  Shield,
  User,
  FileCheck,
  Fingerprint,
  Building2,
  CreditCard,
  Zap,
  Lock,
  CheckCircle2,
  Globe,
  Database,
  Cloud,
} from "lucide-react";

export function FloatingIcons() {
  const icons = [Shield, User, FileCheck, Fingerprint, Building2, CreditCard, Zap, Lock, CheckCircle2, Globe, Database, Cloud];
  
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-20">
      {icons.map((Icon, index) => (
        <div
          key={index}
          className="absolute animate-float"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 5}s`,
            animationDuration: `${15 + Math.random() * 10}s`,
          }}
        >
          <Icon className="w-8 h-8 text-blue-400" />
        </div>
      ))}
    </div>
  );
}

export function ParallaxBackground({ children, image }: { children: React.ReactNode; image: string }) {
  const parallaxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (parallaxRef.current) {
        const scrolled = window.scrollY;
        const rate = scrolled * 0.5;
        parallaxRef.current.style.transform = `translate3d(0, ${rate}px, 0)`;
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="relative overflow-hidden">
      <div
        ref={parallaxRef}
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: `url(${image})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          height: "120%",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-black/70 via-blue-900/60 to-indigo-900/70"></div>
      </div>
      <div className="relative z-10">{children}</div>
    </div>
  );
}

export function CinematicGrid() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-500 to-transparent animate-scan"></div>
    </div>
  );
}

export function GlowingOrb({ color = "blue" }: { color?: string }) {
  const colorMap: Record<string, string> = {
    blue: "from-blue-500 to-cyan-500",
    purple: "from-purple-500 to-pink-500",
    green: "from-emerald-500 to-teal-500",
    orange: "from-orange-500 to-amber-500",
  };

  return (
    <div className="relative">
      <div className={`absolute w-96 h-96 bg-gradient-to-br ${colorMap[color]} rounded-full blur-3xl opacity-20 animate-pulse`}></div>
    </div>
  );
}
