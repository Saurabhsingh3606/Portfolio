import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { ArrowDown, Mail } from "lucide-react";
import profileImg from "@/assets/profile.png";

const roles = [
  "C++ Developer",
  "Data Analyst",
  "Python Programmer",
  "Problem Solver",
  "Data Visualization Expert",
];

const ProfilePhoto = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    canvas.width = 320;
    canvas.height = 320;
    let frame: number;
    const particles: { x: number; y: number; vx: number; vy: number; life: number; maxLife: number }[] = [];

    const animate = () => {
      ctx.clearRect(0, 0, 320, 320);
      if (Math.random() < 0.3) {
        const angle = Math.random() * Math.PI * 2;
        const r = 130 + Math.random() * 20;
        particles.push({
          x: 160 + Math.cos(angle) * r,
          y: 160 + Math.sin(angle) * r,
          vx: (Math.random() - 0.5) * 0.5,
          vy: (Math.random() - 0.5) * 0.5,
          life: 0,
          maxLife: 60 + Math.random() * 40,
        });
      }
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.life++;
        if (p.life > p.maxLife) { particles.splice(i, 1); continue; }
        const alpha = 1 - p.life / p.maxLife;
        ctx.beginPath();
        ctx.arc(p.x, p.y, 1.5, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(0, 210, 255, ${alpha * 0.4})`;
        ctx.fill();
      }
      frame = requestAnimationFrame(animate);
    };
    animate();
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <motion.div
      className="relative group flex-shrink-0"
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8, delay: 0.3 }}
    >
      {/* Particle canvas behind photo */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none"
        style={{ width: "100%", height: "100%" }}
      />

      {/* Animated gradient ring */}
      <div className="profile-ring w-52 h-52 md:w-64 md:h-64 lg:w-72 lg:h-72 rounded-full p-[3px] relative transition-all duration-500 group-hover:scale-105 group-hover:shadow-[0_0_50px_hsl(190_100%_50%/0.4)]">
        <div className="w-full h-full rounded-full p-[3px] bg-background">
          <img
            src={profileImg}
            alt="Saurabh Singh"
            className="w-full h-full rounded-full object-cover"
            loading="eager"
          />
        </div>
      </div>

      {/* Soft shadow */}
      <div className="absolute inset-0 rounded-full bg-primary/10 blur-3xl -z-10 group-hover:bg-primary/20 transition-colors duration-500" />
    </motion.div>
  );
};

const HeroSection = () => {
  const [currentRole, setCurrentRole] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentRole((prev) => (prev + 1) % roles.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="hero" className="min-h-screen flex items-center justify-center relative px-6">
      <div className="max-w-6xl mx-auto flex flex-col-reverse md:flex-row items-center gap-12 md:gap-16">
        {/* Text */}
        <motion.div
          className="flex-1 text-center md:text-left"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <p className="text-primary tracking-[0.4em] uppercase text-sm mb-4 font-display">
            Welcome to my portfolio
          </p>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 font-heading">
            Hi, I'm{" "}
            <span className="glow-text">Saurabh Singh</span>
          </h1>

          <div className="h-10 mb-6 flex items-center justify-center md:justify-start">
            <motion.span
              key={currentRole}
              className="text-xl md:text-2xl text-secondary font-heading tracking-wide"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
            >
              {roles[currentRole]}
            </motion.span>
          </div>

          <p className="text-muted-foreground text-lg md:text-xl max-w-2xl mb-10 leading-relaxed font-body">
            B.Tech CSE student at Lovely Professional University passionate about data analysis,
            algorithm design, and building intelligent solutions with clean code.
          </p>

          <div className="flex flex-wrap gap-4 justify-center md:justify-start">
            <button
              onClick={() => scrollTo("projects")}
              className="glow-button font-heading tracking-wider"
            >
              View Projects
            </button>
            <a
              href="mailto:saurabhrajputsr03@gmail.com"
              className="glow-button-outline font-heading tracking-wider flex items-center gap-2"
            >
              <Mail size={18} /> Contact Me
            </a>
          </div>
        </motion.div>

        {/* Photo */}
        <ProfilePhoto />
      </div>

      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <ArrowDown className="text-primary/50" size={24} />
      </motion.div>
    </section>
  );
};

export default HeroSection;
