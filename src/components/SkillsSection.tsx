import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const skillCategories = [
  {
    title: "Programming Languages",
    skills: [
      { name: "C++", level: 85 },
      { name: "Java", level: 70 },
      { name: "Python", level: 75 },
      { name: "C", level: 70 },
      { name: "SQL", level: 80 },
    ],
  },
  {
    title: "Data Science",
    skills: [
      { name: "Data Cleaning & Preparation", level: 80 },
      { name: "Exploratory Data Analysis", level: 85 },
      { name: "Data Visualization", level: 80 },
      { name: "Data Handling", level: 75 },
    ],
  },
  {
    title: "Databases & Tools",
    skills: [
      { name: "MySQL", level: 80 },
      { name: "Excel / Power BI", level: 75 },
      { name: "Git / GitHub", level: 80 },
      { name: "VS Code", level: 90 },
    ],
  },
  {
    title: "Soft Skills",
    skills: [
      { name: "Problem Solving", level: 90 },
      { name: "Team Collaboration", level: 85 },
      { name: "Quick Learner", level: 90 },
      { name: "Adaptability", level: 85 },
    ],
  },
];

const SkillBar = ({ name, level, delay }: { name: string; level: number; delay: number }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <div ref={ref} className="mb-4">
      <div className="flex justify-between mb-1">
        <span className="text-foreground font-heading text-sm">{name}</span>
        <span className="text-primary font-display text-xs">{level}%</span>
      </div>
      <div className="skill-bar-bg">
        <motion.div
          className="skill-bar-fill"
          initial={{ width: 0 }}
          animate={isInView ? { width: `${level}%` } : { width: 0 }}
          transition={{ duration: 1, delay, ease: "easeOut" }}
        />
      </div>
    </div>
  );
};

const SkillsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="skills" className="py-24 px-6">
      <div className="max-w-6xl mx-auto" ref={ref}>
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title glow-text mb-4">Tech Stack</h2>
          <div className="gradient-line max-w-xs mx-auto" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {skillCategories.map((cat, i) => (
            <motion.div
              key={cat.title}
              className="glass-card-hover p-6"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.15 }}
            >
              <h3 className="text-lg font-semibold font-heading mb-4 glow-text-secondary">{cat.title}</h3>
              {cat.skills.map((skill, j) => (
                <SkillBar key={skill.name} {...skill} delay={i * 0.15 + j * 0.1} />
              ))}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
