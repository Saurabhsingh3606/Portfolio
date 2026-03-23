import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Github, Linkedin, Mail, Phone, Send } from "lucide-react";

const socials = [
  { icon: Github, href: "https://github.com/Saurabhsingh3606", label: "GitHub" },
  { icon: Linkedin, href: "https://www.linkedin.com/in/saurabhsingh66", label: "LinkedIn" },
  { icon: Mail, href: "mailto:saurabhrajputsr03@gmail.com", label: "Email" },
  { icon: Phone, href: "tel:+919555607920", label: "Phone" },
];

const ContactSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const mailtoLink = `mailto:saurabhrajputsr03@gmail.com?subject=Portfolio Contact from ${form.name}&body=${encodeURIComponent(form.message)}%0A%0AFrom: ${form.email}`;
    window.open(mailtoLink);
  };

  return (
    <section id="contact" className="py-24 px-6">
      <div className="max-w-4xl mx-auto" ref={ref}>
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title glow-text mb-4">Get In Touch</h2>
          <div className="gradient-line max-w-xs mx-auto" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-10">
          <motion.form
            className="glass-card p-8 space-y-5"
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <div>
              <label className="block text-sm font-heading text-muted-foreground mb-1">Name</label>
              <input
                type="text"
                required
                className="w-full bg-muted/50 border border-border rounded-lg px-4 py-3 text-foreground font-body focus:outline-none focus:border-primary transition-colors"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />
            </div>
            <div>
              <label className="block text-sm font-heading text-muted-foreground mb-1">Email</label>
              <input
                type="email"
                required
                className="w-full bg-muted/50 border border-border rounded-lg px-4 py-3 text-foreground font-body focus:outline-none focus:border-primary transition-colors"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
              />
            </div>
            <div>
              <label className="block text-sm font-heading text-muted-foreground mb-1">Message</label>
              <textarea
                required
                rows={4}
                className="w-full bg-muted/50 border border-border rounded-lg px-4 py-3 text-foreground font-body focus:outline-none focus:border-primary transition-colors resize-none"
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
              />
            </div>
            <button type="submit" className="glow-button w-full flex items-center justify-center gap-2 font-heading tracking-wider">
              <Send size={18} /> Send Message
            </button>
          </motion.form>

          <motion.div
            className="flex flex-col justify-center items-center gap-8"
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <p className="text-muted-foreground font-body text-lg text-center leading-relaxed">
              Feel free to reach out for collaborations, opportunities, or just to say hello!
            </p>
            <div className="flex gap-4">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-14 h-14 rounded-full glass-card-hover flex items-center justify-center text-muted-foreground hover:text-primary transition-colors"
                  aria-label={s.label}
                >
                  <s.icon size={22} />
                </a>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
