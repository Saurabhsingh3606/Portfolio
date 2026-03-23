import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Brain, Cpu, Target, Zap } from "lucide-react";

const strengths = [
  {
    icon: Brain,
    title: "Algorithmic Thinking",
    description: "Strong foundation in DSA with C++ — sorting algorithms, recursion, linked lists, queues, and stacks.",
  },
  {
    icon: Target,
    title: "Problem Solving",
    description: "Analytical approach to breaking down complex problems into optimized, efficient solutions.",
  },
  {
    icon: Cpu,
    title: "Data-Driven Mindset",
    description: "Skilled in EDA, data cleaning, and deriving actionable insights from raw datasets.",
  },
  {
    icon: Zap,
    title: "Quick Learner",
    description: "Rapidly adapts to new technologies, frameworks, and methodologies with hands-on practice.",
  },
];

const StrengthsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="strengths" className="py-24 px-6">
      <div className="max-w-6xl mx-auto" ref={ref}>
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title glow-text mb-4">Problem Solving & Strengths</h2>
          <div className="gradient-line max-w-xs mx-auto" />
        </motion.div>

        <div className="grid sm:grid-cols-2 gap-6">
          {strengths.map((s, i) => (
            <motion.div
              key={s.title}
              className="glass-card-hover p-6 flex items-start gap-4"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.15 }}
            >
              <div className="p-3 rounded-lg bg-secondary/10 text-secondary shrink-0">
                <s.icon size={28} />
              </div>
              <div>
                <h3 className="text-xl font-semibold font-heading mb-2 text-foreground">{s.title}</h3>
                <p className="text-muted-foreground font-body text-lg leading-relaxed">{s.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StrengthsSection;
