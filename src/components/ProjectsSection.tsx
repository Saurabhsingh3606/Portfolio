import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { ExternalLink, Github, X } from "lucide-react";
import covidImg from "@/assets/project-covid.jpg";
import hospitalImg from "@/assets/project-hospital.jpg";
import wasteImg from "@/assets/project-waste.jpg";

const projects = [
  {
    title: "Covid-19 Data Analysis",
    description: "Performed exploratory data analysis on real-world Covid-19 datasets to study trends, patterns, and impact.",
    tech: ["Python", "Pandas", "NumPy", "Matplotlib", "Seaborn"],
    details: "Cleaned and processed the dataset using Pandas and NumPy for error handling and missing values. Visualized insights using Matplotlib and Seaborn to understand case growth, recovery rates, and time-based patterns.",
    github: "https://github.com/Saurabhsingh3606",
    period: "Jun 2025 – Jul 2025",
    image: covidImg,
  },
  {
    title: "Hospital Emergency Data Analysis",
    description: "Conducted EDA of hospital emergency room data and designed an interactive Excel dashboard.",
    tech: ["Excel", "Pivot Tables", "Data Visualization", "Conditional Formatting"],
    details: "Used Pivot Tables, Pivot Charts, slicers, dropdown filters, and conditional formatting for clear data insights. Automated KPIs and calculations providing a clean, dynamic, and user-friendly reporting interface.",
    github: "https://github.com/Saurabhsingh3606",
    period: "Apr 2025 – May 2025",
    image: hospitalImg,
  },
  {
    title: "House Waste Management System",
    description: "Developed a model to demonstrate an efficient household waste management system emphasizing sustainability.",
    tech: ["Concept Model", "Monitoring Software", "Sustainability"],
    details: "Designed waste-segregation workflow, educational modules, and a basic digital monitoring concept for tracking disposal habits. Focused on improving environmental awareness and sustainable household practices.",
    github: "https://github.com/Saurabhsingh3606",
    period: "Aug 2024 – Oct 2025",
    image: wasteImg,
  },
];

const ProjectsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [selected, setSelected] = useState<number | null>(null);

  return (
    <section id="projects" className="py-24 px-6">
      <div className="max-w-6xl mx-auto" ref={ref}>
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title glow-text mb-4">Projects</h2>
          <div className="gradient-line max-w-xs mx-auto" />
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              className="glass-card-hover cursor-pointer flex flex-col overflow-hidden"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              onClick={() => setSelected(i)}
            >
              <div className="relative h-40 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent" />
              </div>
              <div className="p-6 flex flex-col flex-1">
              <p className="text-xs text-muted-foreground font-display tracking-wider mb-3">{project.period}</p>
              <h3 className="text-xl font-semibold font-heading mb-3 text-foreground">{project.title}</h3>
              <p className="text-muted-foreground font-body text-base leading-relaxed mb-4 flex-1">{project.description}</p>
              <div className="flex flex-wrap gap-2 mb-4">
                {project.tech.map((t) => (
                  <span key={t} className="text-xs px-2 py-1 rounded-full bg-primary/10 text-primary font-heading">
                    {t}
                  </span>
                ))}
              </div>
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm text-primary hover:underline font-heading"
                onClick={(e) => e.stopPropagation()}
              >
                <Github size={16} /> View Code
              </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Modal */}
      {selected !== null && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-background/80 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          onClick={() => setSelected(null)}
        >
          <motion.div
            className="glass-card max-w-lg w-full p-8 relative"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="absolute top-4 right-4 text-muted-foreground hover:text-foreground transition-colors"
              onClick={() => setSelected(null)}
            >
              <X size={20} />
            </button>
            <p className="text-xs text-muted-foreground font-display tracking-wider mb-2">{projects[selected].period}</p>
            <h3 className="text-2xl font-bold font-heading mb-4 glow-text">{projects[selected].title}</h3>
            <p className="text-muted-foreground font-body text-lg leading-relaxed mb-6">{projects[selected].details}</p>
            <div className="flex flex-wrap gap-2 mb-6">
              {projects[selected].tech.map((t) => (
                <span key={t} className="text-xs px-3 py-1 rounded-full bg-primary/10 text-primary font-heading">
                  {t}
                </span>
              ))}
            </div>
            <a
              href={projects[selected].github}
              target="_blank"
              rel="noopener noreferrer"
              className="glow-button-outline inline-flex items-center gap-2 font-heading text-sm"
            >
              <Github size={16} /> GitHub Repository <ExternalLink size={14} />
            </a>
          </motion.div>
        </motion.div>
      )}
    </section>
  );
};

export default ProjectsSection;
