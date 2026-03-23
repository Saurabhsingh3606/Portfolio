import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const timelineItems = [
  {
    title: "B.Tech — Computer Science & Engineering",
    org: "Lovely Professional University, Phagwara",
    period: "Aug 2023 – Present",
    detail: "CGPA: 7.3",
    type: "education" as const,
  },
  {
    title: "Cloud Computing Course",
    org: "NPTEL",
    period: "Apr 2025 – May 2025",
    detail: "Enhanced knowledge of Cloud Computing concepts.",
    type: "course" as const,
  },
  {
    title: "Hardware & Operating System Course",
    org: "IBM (Coursera)",
    period: "Aug 2025 – Jul 2025",
    detail: "Enhanced knowledge of hardware and OS fundamentals.",
    type: "course" as const,
  },
  {
    title: "Community Development Project",
    org: "Social Initiative",
    period: "Jul 2024 – Aug 2025",
    detail: "Organized and distributed study materials to underprivileged children.",
    type: "experience" as const,
  },
  {
    title: "Intermediate (Class XII)",
    org: "Udai Pratap Public School, Varanasi",
    period: "Apr 2020 – Mar 2022",
    detail: "Percentage: 80%",
    type: "education" as const,
  },
  {
    title: "Matriculation (Class X)",
    org: "Sunflower Public School, Ghazipur",
    period: "Apr 2019 – Mar 2020",
    detail: "Percentage: 88%",
    type: "education" as const,
  },
];

const TimelineSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="timeline" className="py-24 px-6">
      <div className="max-w-4xl mx-auto" ref={ref}>
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title glow-text mb-4">Education & Experience</h2>
          <div className="gradient-line max-w-xs mx-auto" />
        </motion.div>

        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary/50 via-secondary/50 to-primary/50" />

          {timelineItems.map((item, i) => (
            <motion.div
              key={item.title}
              className={`relative mb-12 flex items-start ${
                i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
              }`}
              initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.15 }}
            >
              <div className="hidden md:block w-1/2" />
              <div className="absolute left-4 md:left-1/2 md:-translate-x-1/2 z-10">
                <div className="timeline-dot" />
              </div>
              <div className="ml-14 md:ml-0 md:w-1/2 md:px-8">
                <div className="glass-card-hover p-5">
                  <span className="text-xs font-display tracking-wider text-primary">{item.period}</span>
                  <h3 className="text-lg font-semibold font-heading mt-1 text-foreground">{item.title}</h3>
                  <p className="text-sm text-secondary font-heading">{item.org}</p>
                  <p className="text-muted-foreground font-body mt-2">{item.detail}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TimelineSection;
