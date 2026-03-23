import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Award, BookOpen, X, ExternalLink } from "lucide-react";
import certCoursera from "@/assets/cert-coursera.jpg";
import certCloud from "@/assets/cert-cloud.jpg";
import certGit from "@/assets/cert-git.jpg";
import certDsa from "@/assets/cert-dsa.jpg";

const achievements = [
  {
    title: "DSA with C++",
    org: "Cipher School",
    period: "Jun 2025 – Jul 2025",
    icon: Award,
    image: certDsa,
    pdfUrl: "/certificates/Saurabh_Singh_3.pdf",
  },
  {
    title: "Git and GitHub",
    org: "Cipher School",
    period: "May 2025 – Jun 2025",
    icon: BookOpen,
    image: certGit,
    pdfUrl: "/certificates/Saurabh_Singh_2.pdf",
  },
  {
    title: "Cloud Computing",
    org: "NPTEL",
    period: "Apr 2025 – May 2025",
    icon: BookOpen,
    image: certCloud,
    pdfUrl: "/certificates/Cloud_Computing.pdf",
  },
  {
    title: "Hardware & Operating System",
    org: "IBM (Coursera)",
    period: "Aug 2025 – Jul 2025",
    icon: BookOpen,
    image: certCoursera,
    pdfUrl: "/certificates/CERTIFICATE_COURSERA.pdf",
  },
];

const AchievementsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [selected, setSelected] = useState<number | null>(null);

  return (
    <section id="achievements" className="py-24 px-6">
      <div className="max-w-6xl mx-auto" ref={ref}>
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title glow-text mb-4">Certifications</h2>
          <div className="gradient-line max-w-xs mx-auto" />
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {achievements.map((a, i) => (
            <motion.div
              key={a.title}
              className={`glass-card-hover overflow-hidden text-center ${a.image ? "cursor-pointer" : ""}`}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              onClick={() => a.image && setSelected(i)}
            >
              {a.image ? (
                <div className="relative h-36 overflow-hidden">
                  <img
                    src={a.image}
                    alt={`${a.title} certificate`}
                    className="w-full h-full object-cover object-top transition-transform duration-500 hover:scale-110"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-card via-card/40 to-transparent" />
                </div>
              ) : (
                <div className="h-16" />
              )}
              <div className="p-6 pt-3">
                {!a.image && (
                  <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center">
                    <a.icon size={24} className="text-primary" />
                  </div>
                )}
                <h3 className="font-heading font-semibold text-foreground mb-1">{a.title}</h3>
                <p className="text-sm text-secondary font-heading">{a.org}</p>
                <p className="text-xs text-muted-foreground font-display tracking-wider mt-2">{a.period}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Certificate Modal */}
      {selected !== null && achievements[selected].image && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-background/80 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          onClick={() => setSelected(null)}
        >
          <motion.div
            className="glass-card max-w-2xl w-full p-4 relative"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="absolute top-3 right-3 z-10 text-muted-foreground hover:text-foreground transition-colors"
              onClick={() => setSelected(null)}
            >
              <X size={20} />
            </button>
            <img
              src={achievements[selected].image!}
              alt={`${achievements[selected].title} certificate`}
              className="w-full rounded-lg mb-4"
            />
            <div className="flex items-center justify-between px-2 pb-2">
              <div>
                <h3 className="font-heading font-semibold text-foreground">{achievements[selected].title}</h3>
                <p className="text-sm text-secondary font-heading">{achievements[selected].org}</p>
              </div>
              {achievements[selected].pdfUrl && (
                <a
                  href={achievements[selected].pdfUrl!}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glow-button-outline inline-flex items-center gap-2 font-heading text-sm px-4 py-2"
                >
                  View PDF <ExternalLink size={14} />
                </a>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </section>
  );
};

export default AchievementsSection;
