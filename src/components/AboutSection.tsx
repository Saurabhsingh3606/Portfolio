import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Code, Database, Brain, Target, TrendingUp, Lightbulb } from "lucide-react";

const highlights = [
  { icon: Brain, text: "Strong in Data Structures & Algorithms" },
  { icon: Code, text: "Proficient in C++, Python, Java & SQL" },
  { icon: Database, text: "Built real-world data analysis projects" },
  { icon: Target, text: "Focused on Data Science & Software Development" },
  { icon: TrendingUp, text: "Continuous learner with a growth mindset" },
  { icon: Lightbulb, text: "Analytical thinker & creative problem solver" },
];

const AboutSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="about" className="py-24 px-6">
      <div className="max-w-6xl mx-auto" ref={ref}>
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title glow-text mb-4">About Me</h2>
          <div className="gradient-line max-w-xs mx-auto" />
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-10 items-start">
          {/* Left — narrative text (3 cols) */}
          <motion.div
            className="lg:col-span-3 space-y-5"
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
          >
            <p className="text-lg md:text-xl leading-relaxed font-body text-foreground">
              I'm <span className="glow-text font-heading font-semibold">Saurabh Singh</span>, a
              B.Tech Computer Science student at{" "}
              <span className="text-secondary font-heading">Lovely Professional University</span>{" "}
              specializing in Data Science. I'm passionate about turning raw data into meaningful
              insights and building software solutions that solve real-world problems.
            </p>

            <p className="text-base md:text-lg leading-relaxed font-body text-muted-foreground">
              My core strengths lie in logical thinking, algorithmic problem-solving, and writing
              clean, efficient code. From exploratory data analysis with Python to implementing
              complex data structures in C++, I enjoy the full spectrum of computational
              challenges — from low-level algorithms to high-level data storytelling.
            </p>

            <p className="text-base md:text-lg leading-relaxed font-body text-muted-foreground">
              I thrive when working on hands-on projects — whether it's analyzing Covid-19
              datasets, building interactive dashboards, or designing sustainable systems. I
              believe in continuous learning and consistently push myself to master new tools,
              frameworks, and methodologies to stay ahead in a rapidly evolving tech landscape.
            </p>

            <div className="glass-card p-5 mt-6 border-l-2 border-l-primary/60">
              <p className="text-base font-body text-muted-foreground italic leading-relaxed">
                "My goal is to build data-driven, intelligent applications that create tangible
                impact — and to grow into a versatile engineer who bridges software development
                and data science."
              </p>
            </div>
          </motion.div>

          {/* Right — highlight cards (2 cols) */}
          <motion.div
            className="lg:col-span-2 grid gap-3"
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            {highlights.map((h, i) => (
              <motion.div
                key={h.text}
                className="glass-card-hover flex items-center gap-4 p-4"
                initial={{ opacity: 0, y: 15 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.4, delay: 0.3 + i * 0.1 }}
              >
                <div className="p-2.5 rounded-lg bg-primary/10 text-primary shrink-0">
                  <h.icon size={20} />
                </div>
                <span className="text-sm md:text-base font-heading text-foreground">{h.text}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
