import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";

const IntroScreen = ({ onEnter }: { onEnter: () => void }) => {
  const [dataStreams, setDataStreams] = useState<{ id: number; x: number; delay: number; duration: number }[]>([]);
  const [nodes, setNodes] = useState<{ id: number; x: number; y: number; delay: number }[]>([]);

  useEffect(() => {
    const streams = Array.from({ length: 15 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      delay: Math.random() * 5,
      duration: 3 + Math.random() * 4,
    }));
    setDataStreams(streams);

    const n = Array.from({ length: 20 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      delay: Math.random() * 3,
    }));
    setNodes(n);
  }, []);

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden"
      style={{ background: "hsl(220, 20%, 4%)" }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
    >
      {/* Grid background */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: `
            linear-gradient(hsl(var(--primary) / 0.3) 1px, transparent 1px),
            linear-gradient(90deg, hsl(var(--primary) / 0.3) 1px, transparent 1px)
          `,
          backgroundSize: "60px 60px",
          animation: "gridPulse 4s ease-in-out infinite",
        }}
      />

      {/* Data streams */}
      {dataStreams.map((stream) => (
        <div
          key={stream.id}
          className="absolute top-0 w-px"
          style={{
            left: `${stream.x}%`,
            height: "100%",
          }}
        >
          <div
            className="w-px h-32"
            style={{
              background: "linear-gradient(180deg, transparent, hsl(var(--primary) / 0.6), transparent)",
              animation: `dataStream ${stream.duration}s ${stream.delay}s linear infinite`,
            }}
          />
        </div>
      ))}

      {/* Network nodes */}
      {nodes.map((node) => (
        <div
          key={node.id}
          className="absolute w-2 h-2 rounded-full"
          style={{
            left: `${node.x}%`,
            top: `${node.y}%`,
            background: `radial-gradient(circle, hsl(var(--primary)), transparent)`,
            animation: `nodeGlow 3s ${node.delay}s ease-in-out infinite`,
          }}
        />
      ))}

      {/* Circuit pattern SVG */}
      <svg className="absolute inset-0 w-full h-full opacity-[0.06]" xmlns="http://www.w3.org/2000/svg">
        {Array.from({ length: 8 }, (_, i) => {
          const y = 100 + i * 120;
          return (
            <path
              key={i}
              d={`M0 ${y} H${200 + i * 100} V${y + 60} H${400 + i * 80}`}
              stroke="hsl(190, 100%, 50%)"
              strokeWidth="1"
              fill="none"
              strokeDasharray="1000"
              style={{
                animation: `circuitDraw ${4 + i * 0.5}s ${i * 0.3}s linear infinite`,
              }}
            />
          );
        })}
      </svg>

      {/* Main content */}
      <div className="relative z-10 text-center px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
        >
          <h1
            className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-widest mb-4 glow-text"
            style={{ fontFamily: "var(--font-display)" }}
          >
            SAURABH SINGH
          </h1>
        </motion.div>

        <motion.p
          className="text-lg md:text-xl tracking-[0.3em] uppercase mb-2 text-muted-foreground"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
          style={{ fontFamily: "var(--font-heading)" }}
        >
          Computer Science Engineer • Data Analyst
        </motion.p>

        <motion.p
          className="text-base md:text-lg tracking-wider mb-12 glow-text-secondary"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.2 }}
          style={{ fontFamily: "var(--font-body)" }}
        >
          Building Intelligent Systems with Code & Data
        </motion.p>

        <motion.button
          className="glow-button text-lg tracking-widest uppercase animate-glow-pulse"
          style={{ fontFamily: "var(--font-display)", fontSize: "0.85rem" }}
          onClick={onEnter}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 1.6 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Enter Portfolio
        </motion.button>
      </div>

      {/* Corner accents */}
      <div className="absolute top-8 left-8 w-16 h-16 border-l border-t border-primary/30" />
      <div className="absolute top-8 right-8 w-16 h-16 border-r border-t border-primary/30" />
      <div className="absolute bottom-8 left-8 w-16 h-16 border-l border-b border-primary/30" />
      <div className="absolute bottom-8 right-8 w-16 h-16 border-r border-b border-primary/30" />
    </motion.div>
  );
};

export default IntroScreen;
