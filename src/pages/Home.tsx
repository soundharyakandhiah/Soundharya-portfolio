import { useState, useEffect, useCallback } from "react";
import emailjs from "@emailjs/browser";
import { motion, AnimatePresence } from "framer-motion";
import { Github, Linkedin, Mail, Download, ExternalLink, Menu, X, Terminal, Code2, Database, Cpu, Layout, MapPin, Phone, Send, ArrowRight, CheckCircle, ChevronLeft, ChevronRight, ZoomIn, Images } from "lucide-react";
import { GlassCard, SectionTitle } from "@/components/GlassCard";

/* ─── Lightbox ─────────────────────────────────────────────── */
interface LightboxProps {
  images: string[];
  startIndex: number;
  projectTitle: string;
  onClose: () => void;
}
function Lightbox({ images, startIndex, projectTitle, onClose }: LightboxProps) {
  const [current, setCurrent] = useState(startIndex);

  const prev = useCallback(() => setCurrent(i => (i - 1 + images.length) % images.length), [images.length]);
  const next = useCallback(() => setCurrent(i => (i + 1) % images.length), [images.length]);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose, prev, next]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex flex-col bg-black/95 backdrop-blur-xl"
      onClick={onClose}
    >
      {/* Header */}
      <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 shrink-0" onClick={e => e.stopPropagation()}>
        <div>
          <p className="text-white font-semibold text-lg">{projectTitle}</p>
          <p className="text-white/40 text-sm font-mono">{current + 1} / {images.length}</p>
        </div>
        <button onClick={onClose} className="p-2 rounded-full hover:bg-white/10 text-white/60 hover:text-white transition-colors">
          <X size={24} />
        </button>
      </div>

      {/* Main image */}
      <div className="flex-1 flex items-center justify-center relative px-16 py-6 min-h-0" onClick={e => e.stopPropagation()}>
        <button
          onClick={prev}
          className="absolute left-4 p-3 rounded-full bg-white/5 hover:bg-primary/20 border border-white/10 hover:border-primary/40 text-white transition-all duration-200 z-10"
        >
          <ChevronLeft size={24} />
        </button>

        <AnimatePresence mode="wait">
          <motion.img
            key={current}
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            src={images[current]}
            alt={`${projectTitle} screenshot ${current + 1}`}
            className="max-h-full max-w-full object-contain rounded-lg shadow-2xl"
          />
        </AnimatePresence>

        <button
          onClick={next}
          className="absolute right-4 p-3 rounded-full bg-white/5 hover:bg-primary/20 border border-white/10 hover:border-primary/40 text-white transition-all duration-200 z-10"
        >
          <ChevronRight size={24} />
        </button>
      </div>

      {/* Thumbnail strip */}
      <div className="shrink-0 px-6 pb-4 overflow-x-auto" onClick={e => e.stopPropagation()}>
        <div className="flex gap-2 w-max mx-auto">
          {images.map((img, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={`w-16 h-12 rounded-md overflow-hidden border-2 transition-all duration-200 shrink-0 ${
                i === current ? "border-primary scale-105" : "border-white/10 opacity-50 hover:opacity-80"
              }`}
            >
              <img src={img} alt="" className="w-full h-full object-cover" />
            </button>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Experience", href: "#experience" },
  { name: "Education", href: "#education" },
  { name: "Skills", href: "#skills" },
  { name: "Certifications", href: "#certifications" },
  { name: "Services", href: "#services" },
  { name: "Projects", href: "#projects" },
  { name: "Contact", href: "#contact" },
];

const Typewriter = ({ words }: { words: string[] }) => {
  const [index, setIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(0);
  const [reverse, setReverse] = useState(false);

  useEffect(() => {
    if (subIndex === words[index].length + 1 && !reverse) {
      const timeout = setTimeout(() => setReverse(true), 1500);
      return () => clearTimeout(timeout);
    }
    
    if (subIndex === 0 && reverse) {
      setReverse(false);
      setIndex((prev) => (prev + 1) % words.length);
      return;
    }

    const timeout = setTimeout(() => {
      setSubIndex((prev) => prev + (reverse ? -1 : 1));
    }, reverse ? 30 : 100);

    return () => clearTimeout(timeout);
  }, [subIndex, index, reverse, words]);

  return (
    <span className="inline-block">
      {words[index].substring(0, subIndex)}
      <span className="animate-pulse text-primary">|</span>
    </span>
  );
};

function Counter({ value, suffix = "" }: { value: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const duration = 2000;
    const increment = value / (duration / 16);
    
    const timer = setInterval(() => {
      start += increment;
      if (start >= value) {
        setCount(value);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    
    return () => clearInterval(timer);
  }, [value, inView]);

  return (
    <motion.span
      onViewportEnter={() => setInView(true)}
      className="text-4xl md:text-5xl font-bold font-display text-white"
    >
      {count}{suffix}
    </motion.span>
  );
}

const HeroBackground = () => (
  <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
    <motion.div 
      animate={{ x: [0, 100, 0], y: [0, 50, 0] }}
      transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
      className="absolute -top-[20%] -left-[10%] w-[50vw] h-[50vw] rounded-full bg-primary/20 blur-[120px]" 
    />
    <motion.div 
      animate={{ x: [0, -100, 0], y: [0, -50, 0] }}
      transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
      className="absolute top-[20%] -right-[10%] w-[40vw] h-[40vw] rounded-full bg-secondary/10 blur-[120px]" 
    />
    <motion.div 
      animate={{ scale: [1, 1.2, 1] }}
      transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
      className="absolute bottom-[-10%] left-[20%] w-[30vw] h-[30vw] rounded-full bg-highlight/10 blur-[100px]" 
    />
  </div>
);

export default function Home() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const [lightbox, setLightbox] = useState<{ images: string[]; index: number; title: string } | null>(null);
  const [contactStatus, setContactStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [contactError, setContactError] = useState("");
  const [formData, setFormData] = useState({ from_name: "", from_email: "", subject: "", message: "" });

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setContactStatus("submitting");
    setContactError("");
    emailjs
      .send(
        "service_eu6tsjb",
        "template_9iehpqp",
        { ...formData },
        { publicKey: "AExKH3j9f_qYm1CTm" }
      )
      .then(() => {
        setContactStatus("success");
        setFormData({ from_name: "", from_email: "", subject: "", message: "" });
        setTimeout(() => setContactStatus("idle"), 4000);
      })
      .catch((err) => {
        const msg = err?.text || err?.message || JSON.stringify(err);
        console.error("EmailJS error:", msg);
        setContactError(msg);
        setContactStatus("error");
        setTimeout(() => setContactStatus("idle"), 4000);
      });
  };

  return (
    <div className="min-h-[100dvh] bg-background text-foreground overflow-x-hidden">
      {/* NAVBAR */}
      <header className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? "bg-background/80 backdrop-blur-lg border-b border-white/5 py-4" : "bg-transparent py-6"}`}>
        <div className="container mx-auto px-6 max-w-7xl flex items-center justify-between">
          <a href="#home" className="text-2xl font-bold font-display tracking-tighter flex items-center gap-1 group">
            <span className="text-white">S</span>
            <span className="text-primary group-hover:text-highlight transition-colors">K</span>
            <span className="text-primary">.</span>
          </a>
          
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href}
                className="text-sm font-medium text-muted-foreground hover:text-white transition-colors relative group"
              >
                {link.name}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </nav>

          <button 
            className="lg:hidden text-white"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </header>

      {/* MOBILE MENU */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-background/95 backdrop-blur-xl pt-24 px-6 lg:hidden flex flex-col gap-6"
          >
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-2xl font-display font-semibold text-white/80 hover:text-white border-b border-white/5 pb-4"
              >
                {link.name}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <main className="relative z-10">
        {/* HERO SECTION */}
        <section id="home" className="relative min-h-[100dvh] flex items-center pt-20">
          <HeroBackground />
          <div className="container mx-auto px-6 max-w-7xl relative z-10">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
              <motion.div 
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="order-2 lg:order-1 text-center lg:text-left"
              >
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/30 bg-primary/10 text-primary text-xs font-medium tracking-wide mb-6">
                  <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                  Available for new opportunities
                </div>
                
                <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
                  Hi, I'm <br />
                  <span className="text-gradient">Soundharya Kandhiah</span>
                </h1>
                
                <div className="text-xl md:text-3xl font-display font-medium text-muted-foreground mb-8 h-10">
                  <Typewriter words={["Full Stack Developer", "AI & Machine Learning Enthusiast", "PLM Developer", "Software Engineer", "Problem Solver"]} />
                </div>
                
                <p className="text-lg text-muted-foreground mb-10 max-w-xl mx-auto lg:mx-0 leading-relaxed">
                  Engineering scalable software solutions that combine intelligent systems, modern web technologies, and enterprise software development to solve real-world problems.
                </p>
                
                <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4">
                  <a 
                    href="/resume.pdf" 
                    download
                    className="flex items-center gap-2 px-6 py-3 rounded-full bg-primary text-primary-foreground font-semibold hover:bg-primary/90 hover:scale-105 transition-all glow-box"
                  >
                    <Download size={18} /> Download Resume
                  </a>
                  <a 
                    href="#projects" 
                    className="flex items-center gap-2 px-6 py-3 rounded-full border border-white/10 bg-white/5 hover:bg-white/10 font-semibold transition-all"
                  >
                    View Projects
                  </a>
                  <a 
                    href="#contact" 
                    className="flex items-center gap-2 px-6 py-3 rounded-full text-muted-foreground hover:text-white font-semibold transition-all"
                  >
                    Contact Me <ArrowRight size={18} />
                  </a>
                </div>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="order-1 lg:order-2 flex justify-center"
              >
                <div className="relative w-64 h-64 md:w-80 md:h-80 lg:w-[400px] lg:h-[400px]">
                  <div className="absolute inset-0 bg-gradient-to-tr from-primary to-secondary rounded-full blur-3xl opacity-30 animate-pulse" />
                  <div className="absolute inset-2 rounded-full border border-primary/30 z-0" />
                  <div className="absolute inset-[-20px] rounded-full border border-dashed border-secondary/30 animate-[spin_20s_linear_infinite] z-0" />
                  
                  <div className="relative w-full h-full rounded-full overflow-hidden border-2 border-primary/50 z-10 bg-card p-2">
                    <div className="w-full h-full rounded-full overflow-hidden">
                      <img 
                        src="/profile.jpeg" 
                        alt="Soundharya Kandhiah" 
                        className="w-full h-full object-cover filter contrast-110"
                      />
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* ABOUT SECTION */}
        <section id="about" className="py-24 relative">
          <div className="container mx-auto px-6 max-w-7xl">
            <SectionTitle subtitle="Discover">About Me</SectionTitle>
            
            <div className="grid lg:grid-cols-5 gap-12 items-center">
              <div className="lg:col-span-3 space-y-6">
                <p className="text-lg text-muted-foreground leading-relaxed">
                  I am a B.Tech Information Technology graduate from Dr. Mahalingam College of Engineering and Technology, driven by a passion for engineering robust, data-driven applications. My journey spans full-stack platforms, machine learning models, and complex automated systems.
                </p>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  I love transforming complex challenges into clean, intuitive interfaces. Whether I'm building responsive web apps at Xplore IT Corp or customizing enterprise Teamcenter solutions at Siemens Centre of Excellence, my goal is always to deliver software that solves real-world operational problems efficiently.
                </p>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  A continuous learner at heart, I thrive at the intersection of modern web technologies and intelligent systems.
                </p>
              </div>
              
              <div className="lg:col-span-2 grid grid-cols-2 gap-4">
                {[
                  { value: 5, label: "Projects", suffix: "+" },
                  { value: 2, label: "Internships", suffix: "" },
                  { value: 8, label: "Certifications", suffix: "" },
                  { value: 9.3, label: "CGPA", suffix: "" }
                ].map((stat, i) => (
                  <GlassCard key={i} delay={i * 0.1} className="p-6 flex flex-col items-center justify-center text-center">
                    <Counter value={stat.value} suffix={stat.suffix} />
                    <span className="text-sm font-medium text-muted-foreground mt-2">{stat.label}</span>
                  </GlassCard>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* EXPERIENCE SECTION */}
        <section id="experience" className="py-24 relative bg-white/[0.02]">
          <div className="container mx-auto px-6 max-w-4xl">
            <SectionTitle subtitle="Career">Experience</SectionTitle>
            
            <div className="space-y-12 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-primary/30 before:to-transparent">
              
              {[
                {
                  role: "PLM Intern",
                  company: "Siemens Centre of Excellence",
                  location: "Tamil Nadu",
                  period: "January 2026 – April 2026",
                  highlights: [
                    "Installed Teamcenter 2312 and configured Two-Tier and Four-Tier Architectures",
                    "SQL Server Integration and Apache Tomcat Configuration",
                    "BMIDE Customization: Business Objects, LOV Creation, Workflow Automation",
                    "Access Management, XML Rendering Stylesheets, Revision Rules, Deep Copy Rules",
                    "Product Lifecycle Management expertise"
                  ]
                },
                {
                  role: "Full-Stack Developer Intern",
                  company: "Xplore IT Corp",
                  location: "Tamil Nadu",
                  period: "June 2024 – July 2024",
                  highlights: [
                    "Developed responsive web applications",
                    "Improved frontend functionality and UI/UX",
                    "Built a portfolio website from scratch",
                    "Worked across the full software development lifecycle: debugging, testing, deployment"
                  ]
                }
              ].map((exp, i) => (
                <div key={i} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                  <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-background bg-primary shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 shadow-[0_0_0_4px_hsl(var(--primary)/0.2)] relative z-10" />
                  
                  <GlassCard className="w-[calc(100%-3rem)] md:w-[calc(50%-2.5rem)] p-6 md:p-8">
                    <div className="flex flex-col gap-1 mb-4">
                      <span className="text-primary font-semibold text-sm">{exp.period}</span>
                      <h3 className="text-xl md:text-2xl font-bold text-white">{exp.role}</h3>
                      <span className="text-muted-foreground">{exp.company} · {exp.location}</span>
                    </div>
                    <ul className="space-y-2">
                      {exp.highlights.map((highlight, j) => (
                        <li key={j} className="flex items-start gap-2 text-sm text-muted-foreground">
                          <CheckCircle className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </GlassCard>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* EDUCATION SECTION */}
        <section id="education" className="py-24 relative">
          <div className="container mx-auto px-6 max-w-4xl">
            <SectionTitle subtitle="Academic">Education</SectionTitle>
            
            <GlassCard className="p-8 md:p-10 border-t-4 border-t-primary">
              <div className="flex flex-col md:flex-row justify-between items-start gap-6 mb-6">
                <div>
                  <h3 className="text-2xl md:text-3xl font-bold text-white mb-2">Bachelor of Technology</h3>
                  <p className="text-xl text-primary font-medium">Information Technology</p>
                  <p className="text-muted-foreground mt-1">Dr. Mahalingam College of Engineering and Technology</p>
                </div>
                <div className="flex flex-col items-start md:items-end gap-2">
                  <span className="px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-sm font-medium">2022 – 2026</span>
                  <span className="px-4 py-1.5 rounded-full bg-highlight/10 border border-highlight/20 text-highlight text-sm font-bold">CGPA: 9.3</span>
                </div>
              </div>
              
              <div className="mt-8 pt-8 border-t border-white/10">
                <h4 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-4">Key Coursework</h4>
                <div className="flex flex-wrap gap-2">
                  {["Software Engineering", "Web Development", "Artificial Intelligence", "Databases", "Data Structures", "Machine Learning"].map(subject => (
                    <span key={subject} className="px-3 py-1.5 bg-card/80 border border-white/5 rounded-md text-sm text-gray-300">
                      {subject}
                    </span>
                  ))}
                </div>
              </div>
            </GlassCard>
          </div>
        </section>

        {/* SKILLS SECTION */}
        <section id="skills" className="py-24 relative bg-white/[0.02]">
          <div className="container mx-auto px-6 max-w-7xl">
            <SectionTitle subtitle="Expertise">Technical Skills</SectionTitle>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                {
                  title: "Programming Languages",
                  icon: <Code2 className="w-6 h-6 text-primary" />,
                  skills: ["Java", "C", "JavaScript"]
                },
                {
                  title: "Frontend",
                  icon: <Layout className="w-6 h-6 text-highlight" />,
                  skills: ["React.js", "Vue.js", "HTML", "CSS", "Tailwind CSS", "TypeScript"]
                },
                {
                  title: "Backend",
                  icon: <Terminal className="w-6 h-6 text-secondary" />,
                  skills: ["Node.js", "Express.js", "Django", "Flask"]
                },
                {
                  title: "Databases",
                  icon: <Database className="w-6 h-6 text-primary" />,
                  skills: ["MongoDB", "PostgreSQL", "MySQL"]
                },
                {
                  title: "AI / Machine Learning",
                  icon: <Cpu className="w-6 h-6 text-highlight" />,
                  skills: ["Scikit-learn", "XGBoost", "Pandas", "NumPy", "Machine Learning", "Predictive Analytics"]
                },
                {
                  title: "Enterprise Tools",
                  icon: <CheckCircle className="w-6 h-6 text-secondary" />,
                  skills: ["Siemens Teamcenter", "BMIDE", "Git", "Postman", "OpenAPI"]
                }
              ].map((category, i) => (
                <GlassCard key={i} delay={i * 0.1} className="p-6">
                  <div className="flex items-center gap-3 mb-6 pb-4 border-b border-white/10">
                    <div className="p-2 rounded-lg bg-white/5">
                      {category.icon}
                    </div>
                    <h3 className="text-lg font-bold text-white">{category.title}</h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {category.skills.map(skill => (
                      <span key={skill} className="px-3 py-1.5 bg-background rounded-md text-sm text-muted-foreground border border-white/5 hover:border-primary/50 hover:text-white transition-colors cursor-default">
                        {skill}
                      </span>
                    ))}
                  </div>
                </GlassCard>
              ))}
            </div>
          </div>
        </section>

        {/* CERTIFICATIONS SECTION */}
        <section id="certifications" className="py-24 relative">
          <div className="container mx-auto px-6 max-w-7xl">
            <SectionTitle subtitle="Credentials">Certifications</SectionTitle>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { name: "Linguaskill (Business English)", issuer: "Cambridge University", cred: "" },
                { name: "Product Management", issuer: "Infosys", cred: "" },
                { name: "Product Lifecycle Management Basics", issuer: "Infosys", cred: "" },
                { name: "Claude Code in Action", issuer: "Anthropic", cred: "4cn2vusm6u46" },
                { name: "Software Engineering Job Simulation", issuer: "Accenture Nordics", cred: "GNJSzKTrDQRvjDQqL" },
                { name: "Operations Job Simulation", issuer: "Goldman Sachs", cred: "kJLPQjNQe2kiypBo5" },
                { name: "Technology Job Simulation", issuer: "Deloitte Australia", cred: "aWyrNCkY3droaCtCR" },
                { name: "Oracle Fusion AI Agent Studio Certified Foundations Associate Rel 1", issuer: "Oracle", cred: "" },
              ].map((cert, i) => (
                <GlassCard key={i} delay={i * 0.05} className="p-5 flex flex-col h-full">
                  <h3 className="text-base font-bold text-white mb-2 leading-tight">{cert.name}</h3>
                  <div className="mt-auto">
                    <p className="text-sm font-medium text-primary mb-1">{cert.issuer}</p>
                    {cert.cred && (
                      <p className="text-xs text-muted-foreground font-mono">ID: {cert.cred}</p>
                    )}
                  </div>
                </GlassCard>
              ))}
            </div>
          </div>
        </section>

        {/* SERVICES SECTION */}
        <section id="services" className="py-24 relative bg-white/[0.02]">
          <div className="container mx-auto px-6 max-w-7xl">
            <SectionTitle subtitle="What I Do">Services</SectionTitle>
            
            <div className="grid md:grid-cols-2 gap-6">
              {[
                {
                  title: "Full Stack Web Development",
                  desc: "Design and develop scalable, secure, and responsive web applications using modern frontend and backend technologies.",
                  icon: <Layout className="w-8 h-8 text-primary" />
                },
                {
                  title: "AI & Machine Learning Solutions",
                  desc: "Build intelligent systems including predictive analytics, fraud detection, resume screening, recommendation systems, and data-driven applications.",
                  icon: <Cpu className="w-8 h-8 text-highlight" />
                },
                {
                  title: "Enterprise PLM Solutions",
                  desc: "Develop and customize Siemens Teamcenter solutions including BMIDE customization, workflow automation, and enterprise lifecycle management.",
                  icon: <Database className="w-8 h-8 text-secondary" />
                },
                {
                  title: "Software Solutions for Real-World Problems",
                  desc: "Build innovative software products that automate business processes, improve operational efficiency, and transform complex data into meaningful insights.",
                  icon: <Terminal className="w-8 h-8 text-primary" />
                }
              ].map((service, i) => (
                <GlassCard key={i} delay={i * 0.1} className="p-8 flex gap-6 items-start group">
                  <div className="p-4 rounded-xl bg-white/5 border border-white/10 group-hover:scale-110 transition-transform duration-300">
                    {service.icon}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white mb-3">{service.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {service.desc}
                    </p>
                  </div>
                </GlassCard>
              ))}
            </div>
          </div>
        </section>

        {/* PROJECTS SECTION */}
        <section id="projects" className="py-24 relative">
          <div className="container mx-auto px-6 max-w-7xl">
            <SectionTitle subtitle="Portfolio">Featured Projects</SectionTitle>

            <div className="space-y-20">
              {([
                {
                  title: "EduCenter",
                  subtitle: "Educational Management Platform",
                  github: "https://github.com/soundharyakandhiah/educenter",
                  stack: ["React", "Express", "PostgreSQL", "Drizzle ORM", "JWT", "TypeScript"],
                  features: ["Attendance Tracking", "Parent Portal", "Assignment Management", "Student Analytics", "Risk Prediction", "Role-Based Authentication"],
                  images: Array.from({ length: 13 }, (_, i) => `/images/educenter/edu-${i + 1}.jpg`),
                },
                {
                  title: "AI Credit Card Fraud Detection",
                  subtitle: "Machine Learning Fraud Detection System",
                  github: "https://github.com/soundharyakandhiah/credit-card-fraud-detection-system",
                  stack: ["Python", "Flask", "React", "Scikit-learn", "XGBoost"],
                  features: ["Fraud Prediction", "Interactive Dashboard", "Multiple ML Models", "Performance Comparison", "Real-time API"],
                  images: Array.from({ length: 4 }, (_, i) => `/images/fraud-detection/cc-${i + 1}.jpg`),
                },
                {
                  title: "ResumeIQ",
                  subtitle: "AI-Powered Resume Screening Platform",
                  github: "https://github.com/soundharyakandhiah/Resume-screener",
                  stack: ["React 19", "TypeScript", "Tailwind CSS", "Supabase", "PDF.js"],
                  features: ["ATS Scoring", "Resume Ranking", "Skill Gap Analysis", "Interview Questions", "STAR Coaching", "Privacy-first Processing"],
                  images: Array.from({ length: 11 }, (_, i) => `/images/resume-screener/rs-${i + 1}.jpg`),
                },
                {
                  title: "Budget Tracker Web App",
                  subtitle: "Personal Finance Dashboard",
                  github: "https://github.com/soundharyakandhiah/Budget-tracker",
                  stack: ["React.js", "Tailwind CSS", "Node.js", "Express.js", "MongoDB", "Recharts"],
                  features: ["Expense Tracking", "Income Management", "Budget Alerts", "Interactive Charts", "Dark Mode"],
                  images: Array.from({ length: 6 }, (_, i) => `/images/budget-tracker/bb-${i + 1}.jpg`),
                },
              ] as const).map((project, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.6, delay: 0.1 }}
                >
                  <GlassCard delay={0} className="p-0 overflow-hidden">
                    {/* Top: hero image + info side-by-side */}
                    <div className={`flex flex-col lg:flex-row ${i % 2 !== 0 ? "lg:flex-row-reverse" : ""}`}>
                      {/* Hero image */}
                      <div
                        className="w-full lg:w-1/2 relative overflow-hidden h-[260px] lg:h-[380px] cursor-zoom-in group/img"
                        onClick={() => setLightbox({ images: project.images, index: 0, title: project.title })}
                      >
                        <img
                          src={project.images[0]}
                          alt={project.title}
                          className="w-full h-full object-cover brightness-75 group-hover/img:brightness-100 group-hover/img:scale-105 transition-all duration-700"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover/img:opacity-100 transition-opacity duration-300">
                          <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-black/60 backdrop-blur border border-white/20 text-white text-sm font-medium">
                            <ZoomIn size={15} /> View Gallery
                          </div>
                        </div>
                        <div className="absolute bottom-3 right-3 flex items-center gap-1 px-2 py-1 rounded-full bg-black/50 backdrop-blur text-white/70 text-xs">
                          <Images size={12} /> {project.images.length} photos
                        </div>
                      </div>

                      {/* Info */}
                      <div className="w-full lg:w-1/2 p-8 md:p-10 flex flex-col justify-center">
                        <span className="text-primary font-semibold tracking-wider uppercase text-xs mb-2">{project.subtitle}</span>
                        <h3 className="text-2xl md:text-3xl font-bold text-white mb-5">{project.title}</h3>

                        <div className="mb-5">
                          <p className="text-xs font-semibold text-white/50 uppercase tracking-wider mb-2">Tech Stack</p>
                          <div className="flex flex-wrap gap-2">
                            {project.stack.map(tech => (
                              <span key={tech} className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs text-gray-300">{tech}</span>
                            ))}
                          </div>
                        </div>

                        <div className="mb-6">
                          <p className="text-xs font-semibold text-white/50 uppercase tracking-wider mb-3">Key Features</p>
                          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                            {project.features.map(f => (
                              <li key={f} className="flex items-center gap-2 text-sm text-muted-foreground">
                                <CheckCircle className="w-3.5 h-3.5 text-primary shrink-0" /> {f}
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="pt-5 border-t border-white/10 flex flex-wrap gap-3">
                          <a
                            href={project.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-white text-sm font-medium transition-colors"
                          >
                            <Github size={16} /> View Source
                          </a>
                          <button
                            onClick={() => setLightbox({ images: project.images, index: 0, title: project.title })}
                            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-primary/10 hover:bg-primary/20 border border-primary/30 text-primary text-sm font-medium transition-colors"
                          >
                            <Images size={16} /> View All Screenshots
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Bottom: thumbnail strip */}
                    <div className="border-t border-white/5 px-6 py-4 bg-white/[0.02]">
                      <p className="text-xs text-white/30 uppercase tracking-wider font-semibold mb-3">Project Screenshots</p>
                      <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-thin">
                        {project.images.map((img, idx) => (
                          <button
                            key={idx}
                            onClick={() => setLightbox({ images: project.images, index: idx, title: project.title })}
                            className="shrink-0 w-24 h-16 rounded-lg overflow-hidden border-2 border-white/10 hover:border-primary/60 transition-all duration-200 group/thumb"
                          >
                            <img
                              src={img}
                              alt={`${project.title} screenshot ${idx + 1}`}
                              className="w-full h-full object-cover brightness-75 group-hover/thumb:brightness-100 transition-all duration-200"
                            />
                          </button>
                        ))}
                      </div>
                    </div>
                  </GlassCard>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CONTACT SECTION */}
        <section id="contact" className="py-24 relative bg-white/[0.02]">
          <div className="container mx-auto px-6 max-w-7xl">
            <SectionTitle subtitle="Get in touch">Contact Me</SectionTitle>
            
            <div className="grid lg:grid-cols-2 gap-12">
              <div className="space-y-8">
                <p className="text-lg text-muted-foreground leading-relaxed">
                  I'm currently looking for new opportunities at top tech companies. Whether you have a question or just want to say hi, I'll try my best to get back to you!
                </p>
                
                <div className="space-y-6">
                  <div className="flex items-center gap-4">
                    <div className="p-4 rounded-full bg-primary/10 border border-primary/20 text-primary">
                      <Mail size={24} />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground font-medium">Email</p>
                      <a href="mailto:kandhiahsoundharya@gmail.com" className="text-lg text-white hover:text-primary transition-colors">
                        kandhiahsoundharya@gmail.com
                      </a>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-4">
                    <div className="p-4 rounded-full bg-primary/10 border border-primary/20 text-primary">
                      <Phone size={24} />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground font-medium">Phone</p>
                      <a href="tel:+919360242672" className="text-lg text-white hover:text-primary transition-colors">
                        +91 9360242672
                      </a>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-4">
                    <div className="p-4 rounded-full bg-primary/10 border border-primary/20 text-primary">
                      <MapPin size={24} />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground font-medium">Location</p>
                      <p className="text-lg text-white">Coimbatore, Tamil Nadu, India</p>
                    </div>
                  </div>
                </div>

                <div className="flex gap-4 pt-4">
                  <a 
                    href="https://github.com/soundharyakandhiah" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="p-4 rounded-full bg-card border border-white/10 hover:border-primary hover:text-primary transition-all text-white"
                  >
                    <Github size={24} />
                  </a>
                  <a 
                    href="https://www.linkedin.com/in/soundharya-kandhiah-b210b4279/" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="p-4 rounded-full bg-card border border-white/10 hover:border-primary hover:text-primary transition-all text-white"
                  >
                    <Linkedin size={24} />
                  </a>
                </div>
              </div>

              <GlassCard className="p-8">
                <form onSubmit={handleContactSubmit} className="space-y-6">
                  <div className="grid grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label htmlFor="name" className="text-sm font-medium text-white/70">Name</label>
                      <input 
                        id="name"
                        required
                        value={formData.from_name}
                        onChange={e => setFormData(f => ({ ...f, from_name: e.target.value }))}
                        className="w-full px-4 py-3 rounded-lg bg-background border border-white/10 text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
                        placeholder="John Doe"
                      />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="email" className="text-sm font-medium text-white/70">Email</label>
                      <input 
                        id="email"
                        type="email"
                        required
                        value={formData.from_email}
                        onChange={e => setFormData(f => ({ ...f, from_email: e.target.value }))}
                        className="w-full px-4 py-3 rounded-lg bg-background border border-white/10 text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
                        placeholder="john@example.com"
                      />
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <label htmlFor="subject" className="text-sm font-medium text-white/70">Subject</label>
                    <input 
                      id="subject"
                      required
                      value={formData.subject}
                      onChange={e => setFormData(f => ({ ...f, subject: e.target.value }))}
                      className="w-full px-4 py-3 rounded-lg bg-background border border-white/10 text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
                      placeholder="Opportunity Inquiry"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <label htmlFor="message" className="text-sm font-medium text-white/70">Message</label>
                    <textarea 
                      id="message"
                      required
                      rows={5}
                      value={formData.message}
                      onChange={e => setFormData(f => ({ ...f, message: e.target.value }))}
                      className="w-full px-4 py-3 rounded-lg bg-background border border-white/10 text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all resize-none"
                      placeholder="Hi Soundharya, I'd like to discuss..."
                    />
                  </div>

                  {contactStatus === "error" && contactError && (
                    <p className="text-red-400 text-sm bg-red-500/10 border border-red-500/20 rounded-lg px-4 py-3">
                      ⚠ Error: {contactError}
                    </p>
                  )}
                  
                  <button 
                    type="submit" 
                    disabled={contactStatus === "submitting"}
                    className={`w-full py-4 rounded-lg font-bold flex justify-center items-center gap-2 transition-all disabled:opacity-70 disabled:cursor-not-allowed ${
                      contactStatus === "error"
                        ? "bg-red-500/80 text-white"
                        : "bg-primary text-primary-foreground hover:bg-primary/90"
                    }`}
                  >
                    {contactStatus === "idle" && <><Send size={18} /> Send Message</>}
                    {contactStatus === "submitting" && <><div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Sending…</>}
                    {contactStatus === "success" && <><CheckCircle size={18} /> Message Sent!</>}
                    {contactStatus === "error" && <>⚠ Failed — see error above</>}
                  </button>
                </form>
              </GlassCard>
            </div>
          </div>
        </section>

      </main>

      {/* LIGHTBOX */}
      <AnimatePresence>
        {lightbox && (
          <Lightbox
            images={lightbox.images}
            startIndex={lightbox.index}
            projectTitle={lightbox.title}
            onClose={() => setLightbox(null)}
          />
        )}
      </AnimatePresence>

      {/* FOOTER */}
      <footer className="py-8 border-t border-white/5 bg-background text-center relative z-10">
        <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-muted-foreground text-sm">
            © 2026 Soundharya Kandhiah. All rights reserved.
          </p>
          <div className="flex gap-4">
            <a href="https://github.com/soundharyakandhiah" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-white transition-colors">
              <Github size={20} />
            </a>
            <a href="https://www.linkedin.com/in/soundharya-kandhiah-b210b4279/" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-white transition-colors">
              <Linkedin size={20} />
            </a>
            <a href="mailto:kandhiahsoundharya@gmail.com" className="text-muted-foreground hover:text-white transition-colors">
              <Mail size={20} />
            </a>
          </div>
          <a href="#home" className="text-sm font-medium text-primary hover:text-highlight transition-colors">
            Back to top ↑
          </a>
        </div>
      </footer>
    </div>
  );
}
