import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  Mail,
  Code2,
  Download,
  Database,
  Globe,
  Smartphone,
  Flame,
  GitBranch,
  Terminal,
  Coffee,
  Atom,
  Server,
  GraduationCap,
  MapPin,
  X,
  Menu,
  ImageOff,
} from "lucide-react";
import "./App.css";

const EMAIL = "Travisjaden10@icloud.com";
const GITHUB = "https://github.com/Travisjaden10-ai";
const LINKEDIN = "https://linkedin.com/in/Marvellous-Mlalazi";
const CV = "/Marvellous-Mlalazi-CV.pdf";

const navItems = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

const skills = [
  { name: "React", icon: Atom },
  { name: "JavaScript", icon: Code2 },
  { name: "PHP", icon: Server },
  { name: "Python", icon: Terminal },
  { name: "Java", icon: Coffee },
  { name: "MySQL", icon: Database },
  { name: "HTML & CSS", icon: Globe },
  { name: "Flutter", icon: Smartphone },
  { name: "Firebase", icon: Flame },
  { name: "Git & GitHub", icon: GitBranch },
];

const projects = [
  {
    number: "01",
    name: "InternConnect",
    type: "FULL-STACK WEB APPLICATION",
    description:
      "An industrial attachment management platform connecting students and companies. Includes vacancy management, applications, CV uploads, notifications and application tracking.",
    stack: ["React", "PHP", "MySQL"],
    link: "https://github.com/Travisjaden10-ai/internconnect",
    images: [
      {
        src: "/images/projects/student-dashboard.png",
        alt: "InternConnect student dashboard",
        label: "Student Dashboard",
      },
      {
        src: "/images/projects/company-dashboard.png",
        alt: "InternConnect company dashboard",
        label: "Company Dashboard",
      },
      {
        src: "/images/projects/vacancies.png",
        alt: "InternConnect internship vacancies",
        label: "Vacancy Browsing",
      },
      {
        src: "/images/projects/applications.png",
        alt: "InternConnect application management",
        label: "Application Management",
      },
    ],
  },
];

function GalleryImage({ image, onOpen }) {
  const [failed, setFailed] = useState(false);

  return (
    <button
      type="button"
      className="gallery-item"
      onClick={() => !failed && onOpen(image)}
      aria-label={`Enlarge: ${image.label}`}
    >
      {failed ? (
        <div className="gallery-fallback">
          <ImageOff size={22} />
        </div>
      ) : (
        <img
          src={image.src}
          alt={image.alt}
          loading="lazy"
          onError={() => setFailed(true)}
        />
      )}
      <span>{image.label}</span>
    </button>
  );
}

function Lightbox({ image, onClose }) {
  useEffect(() => {
    if (!image) return undefined;
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [image, onClose]);

  return (
    <AnimatePresence>
      {image && (
        <motion.div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={image.label}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <button
            type="button"
            className="lightbox-close"
            onClick={onClose}
            aria-label="Close image"
          >
            <X size={22} />
          </button>
          <img src={image.src} alt={image.alt} />
          <p>{image.label}</p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeImage, setActiveImage] = useState(null);

  return (
    <div className="portfolio">
      <nav className="navbar">
        <a href="#home" className="logo">
          MM<span>.</span>
        </a>

        <div className="nav-links">
          {navItems.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </div>

        <a href="#contact" className="nav-button">
          Let's talk <ArrowUpRight size={16} />
        </a>

        <button
          type="button"
          className="menu-toggle"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {menuOpen && (
        <div className="mobile-menu">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </a>
          ))}
          <a href={CV} download onClick={() => setMenuOpen(false)}>
            Download CV
          </a>
        </div>
      )}

      <main>
        <section className="hero section" id="home">
          <motion.div
            className="hero-content"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <p className="eyebrow">
              <span className="status-dot"></span>
              SOFTWARE ENGINEERING STUDENT
            </p>

            <h1>
              Turning ideas into <span>digital</span> experiences.
            </h1>

            <p className="hero-description">
              I'm Marvellous Mlalazi, a software engineering student and
              developer passionate about building useful, thoughtful and
              impactful digital solutions.
            </p>

            <div className="hero-actions">
              <a href="#projects" className="primary-button">
                Explore my work <ArrowUpRight size={18} />
              </a>

              <a href={CV} className="secondary-button" download>
                Download CV <Download size={17} />
              </a>
            </div>

            <div className="social-links">
              <a href={GITHUB} target="_blank" rel="noreferrer">
                GitHub ↗
              </a>
              <a href={LINKEDIN} target="_blank" rel="noreferrer">
                LinkedIn ↗
              </a>
              <a href={`mailto:${EMAIL}`} aria-label="Email">
                <Mail />
              </a>
            </div>
          </motion.div>

          <motion.div
            className="hero-visual"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
          >
            <div className="avatar-placeholder">
              <img
                src="/images/coding-laptop.jpg"
                alt="Laptop displaying software code"
              />
            </div>

            <div className="floating-card card-top">
              <Code2 size={18} />
              <span>Building the future</span>
            </div>

            <div className="floating-card card-bottom">
              <span className="status-dot"></span>
              Open to opportunities
            </div>
          </motion.div>

          <a className="scroll-indicator" href="#about">
            <ArrowDown size={16} />
            SCROLL TO EXPLORE
          </a>
        </section>

        <section className="section about-section" id="about">
          <p className="section-label">01 / ABOUT ME</p>

          <h2>
            Curious mind. <span>Creative builder.</span>
          </h2>

          <p className="about-text">
            I am pursuing a Bachelor of Science Honours Degree in Software
            Engineering at Bindura University of Science Education. I enjoy
            transforming ideas into practical software, learning new
            technologies and solving real-world problems through code.
          </p>

          <div className="about-details">
            <div>
              <GraduationCap size={20} />
              <strong>2025 – 2028</strong>
              <span>University journey</span>
            </div>

            <div>
              <MapPin size={20} />
              <strong>Bulawayo, Zimbabwe</strong>
              <span>Based in</span>
            </div>

            <div>
              <Code2 size={20} />
              <strong>Software Engineering</strong>
              <span>Field of study</span>
            </div>
          </div>
        </section>

        <section className="section skills-section" id="skills">
          <p className="section-label">02 / MY TOOLKIT</p>

          <h2>
            Technologies I <span>work with.</span>
          </h2>

          <div className="skills-grid">
            {skills.map(({ name, icon: Icon }, index) => (
              <motion.div
                className="skill-card"
                key={name}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.04 }}
              >
                <Icon size={18} />
                {name}
              </motion.div>
            ))}
          </div>
        </section>

        <section className="section projects-section" id="projects">
          <p className="section-label">03 / SELECTED WORK</p>

          <h2>
            Ideas brought <span>to life.</span>
          </h2>

          <div className={`projects-grid${projects.length === 1 ? " single" : ""}`}>
            {projects.map((project) => (
              <motion.article
                className="project-card"
                key={project.number}
                whileHover={{ y: -7 }}
              >
                <div className="project-top">
                  <span>{project.number} / PROJECT</span>

                  <a
                    href={project.link}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`View ${project.name} on GitHub`}
                  >
                    <ArrowUpRight />
                  </a>
                </div>

                <p className="project-type">{project.type}</p>

                <h3>{project.name}</h3>

                <p className="project-description">{project.description}</p>

                {project.images && (
                  <div className="project-gallery">
                    {project.images.map((image) => (
                      <GalleryImage
                        key={image.src}
                        image={image}
                        onOpen={setActiveImage}
                      />
                    ))}
                  </div>
                )}

                <div className="project-stack">
                  {project.stack.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>

                <a
                  className="project-link"
                  href={project.link}
                  target="_blank"
                  rel="noreferrer"
                >
                  View on GitHub <ArrowUpRight size={14} />
                </a>
              </motion.article>
            ))}
          </div>
        </section>

        <section className="section contact-section" id="contact">
          <p className="section-label">04 / GET IN TOUCH</p>

          <h2>
            Have an opportunity? <span>Let's connect.</span>
          </h2>

          <p>
            I'm interested in software development opportunities and
            industrial attachment experiences.
          </p>

          <div className="contact-actions">
            <a className="primary-button" href={`mailto:${EMAIL}`}>
              Say hello <Mail size={18} />
            </a>
            <a className="secondary-button" href={CV} download>
              Download CV <Download size={17} />
            </a>
          </div>

          <div className="contact-links">
            <a href={GITHUB} target="_blank" rel="noreferrer">
              GitHub ↗
            </a>
            <a href={LINKEDIN} target="_blank" rel="noreferrer">
              LinkedIn ↗
            </a>
            <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
          </div>
        </section>
      </main>

      <footer>
        <a href="#home" className="logo">
          MM<span>.</span>
        </a>

        <p>Designed & built by Marvellous Mlalazi © 2026</p>

        <a href="#home">Back to top ↑</a>
      </footer>

      <Lightbox image={activeImage} onClose={() => setActiveImage(null)} />
    </div>
  );
}

export default App;
