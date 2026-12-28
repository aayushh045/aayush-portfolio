
import { useState } from "react";
import {
  motion,
  useScroll,
  useSpring,
  useMotionValue,
} from "framer-motion";
import {
  ArrowUpRight,
  Menu,
  X,
  Download,
} from "lucide-react";
import "./App.css";

const profile = {
  name: "Aayush Nagar",
  email: "nagarayush8085@gmail.com",
  github: "https://github.com/aayushh045",
  linkedin: "https://www.linkedin.com/in/aayush-nagar-342811429/",
};

const projects = [
  {
    number: "01",
    name: "TokenPilot",
    category: "AI COST INTELLIGENCE PLATFORM",
    description:
      "An AI-powered platform that analyzes LLM API usage, compares model costs and recommends cost-effective alternatives.",
    tech: ["Next.js", "React", "TypeScript", "Supabase", "Gemini AI"],
    image: "TP",
    link: "https://tokenpilot-ten.vercel.app",
    github: "https://github.com/aayushh045/tokenpilot",
  },
  {
    number: "02",
    name: "ShopEase",
    category: "E-COMMERCE WEB APPLICATION",
    description:
      "A responsive shopping application with product search, category filters, wishlist, cart, product details and checkout interfaces.",
    tech: ["React", "JavaScript", "CSS3", "Vite", "Lucide React"],
    image: "SE",
    link: "",
    github: profile.github,
  },
  {
    number: "03",
    name: "City of Lakes",
    category: "BHOPAL TOURISM WEBSITE",
    description:
      "A tourism website showcasing popular destinations in Bhopal through responsive destination cards and an engaging browsing experience.",
    tech: ["React", "JavaScript", "HTML5", "CSS3"],
    image: "CL",
    link: "",
    github: "https://github.com/aayushh045/Discover-the-City-of-Lakes",
  },
  {
    number: "04",
    name: "Diet Checklist",
    category: "DAILY PLAN PROJECT",
    description:
      "A personal project focused on a daily diet checklist and planning.",
    tech: ["Web Development"],
    image: "DC",
    link: "",
    github: "https://github.com/aayushh045/-DIET-CHECKLIST-DAILY-PLAN",
  },
];

const skills = [
  ["HTML5", "HTML", "Web Structure"],
  ["CSS3", "CSS", "Styling"],
  ["JavaScript", "JS", "Programming"],
  ["React.js", "R", "Frontend"],
  ["Next.js", "N", "React Framework"],
  ["Tailwind CSS", "TW", "Styling"],
  ["Bootstrap", "BS", "CSS Framework"],
  ["TypeScript", "TS", "Learning"],
  ["Git & GitHub", "GH", "Version Control"],
  ["Vite", "V", "Build Tool"],
  ["Supabase", "SB", "Backend Platform"],
  ["REST APIs", "API", "Integration"],
];

const fadeUp = {
  hidden: {
    opacity: 0,
    y: 35,
    filter: "blur(5px)",
  },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      duration: 0.8,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const { scrollYProgress } = useScroll();

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  const cursorX = useSpring(useMotionValue(-100), {
    stiffness: 150,
    damping: 25,
  });

  const cursorY = useSpring(useMotionValue(-100), {
    stiffness: 150,
    damping: 25,
  });

  const handleMouseMove = (e) => {
    cursorX.set(e.clientX);
    cursorY.set(e.clientY);
  };

  const navLinks = [
    ["Home", "home"],
    ["About", "about"],
    ["Skills", "skills"],
    ["Projects", "projects"],
    ["Education", "education"],
    ["Contact", "contact"],
  ];

  return (
    <main onMouseMove={handleMouseMove}>
      <motion.div
        className="custom-cursor"
        style={{ x: cursorX, y: cursorY }}
      />

      <motion.div
        className="scroll-progress"
        style={{ scaleX: smoothProgress }}
      />

      {/* NAVBAR */}
      <nav className="navbar">
        <a href="#home" className="logo">
          A<span>.</span>N
        </a>

        <div className={`nav-links ${menuOpen ? "active" : ""}`}>
          {navLinks.map(([name, id]) => (
            <a
              key={id}
              href={`#${id}`}
              onClick={() => setMenuOpen(false)}
            >
              {name}
            </a>
          ))}
        </div>

        <a href="#contact" className="nav-button">
          Let's Talk <ArrowUpRight size={16} />
        </a>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
      </nav>

      {/* HERO */}
      <section className="hero" id="home">
        <div className="hero-grid" />
        <div className="hero-glow" />

        <div className="hero-content">
          <motion.div
            className="availability"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <span className="status-dot" />
            OPEN TO INTERNSHIP OPPORTUNITIES
          </motion.div>

          <motion.p
            className="hero-intro"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
          >
            HELLO, I'M AAYUSH NAGAR
          </motion.p>

          <motion.h1
            className="stretch-heading"
            initial={{ opacity: 0, scaleX: 0.4, y: 35 }}
            animate={{ opacity: 1, scaleX: 1, y: 0 }}
            transition={{
              duration: 1.2,
              delay: 0.25,
              ease: [0.16, 1, 0.3, 1],
            }}
          >
            CREATIVE
            <br />
            <span>DEVELOPER.</span>
          </motion.h1>

          <motion.p
            className="hero-description"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7, duration: 0.8 }}
          >
            I'm a web developer passionate about building
            responsive websites and modern digital experiences
            with clean code and creative ideas.
          </motion.p>

          <motion.div
            className="hero-actions"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
          >
            <a href="#projects" className="primary-btn">
              Explore My Work <ArrowUpRight size={18} />
            </a>

            <a
              href="/resume.pdf"
              download="Aayush-Nagar-Resume.pdf"
              className="secondary-btn"
            >
              Download CV <Download size={17} />
            </a>
          </motion.div>

          <div className="social-links">
            <a href={profile.github} target="_blank" rel="noopener noreferrer">
              GitHub ↗
            </a>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn ↗
            </a>
            <a href={`mailto:${profile.email}`}>Email ↗</a>
            <span className="social-line" />
            <span className="social-label">LET'S CONNECT</span>
          </div>
        </div>

        <motion.div
          className="hero-visual profile-visual"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
        >
          <div className="visual-ring ring-one" />
          <div className="visual-ring ring-two" />

          <div className="profile-photo-frame">
            <img
              src="/profile.webp"
              alt="Aayush Nagar"
              className="profile-photo"
            />
          </div>

          <div className="visual-tag">WEB DEVELOPER / 2026</div>
        </motion.div>

        <div className="hero-bottom">
          <span>BHOPAL, INDIA</span>
          <a href="#about">SCROLL TO EXPLORE ↓</a>
          <span>© 2026 AAYUSH NAGAR</span>
        </div>
      </section>

      {/* ABOUT */}
      <section className="section about-section" id="about">
        <motion.div
          className="section-heading"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <p className="section-label">01 / ABOUT ME</p>
          <h2>
            BEHIND THE <span>CODE.</span>
          </h2>
        </motion.div>

        <div className="about-grid">
          <motion.div
            className="about-visual real-about-photo"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <img src="/profile.webp" alt="Aayush Nagar portrait" />

            <div className="about-image-caption">
              <span>CREATIVE MIND</span>
              <span>DEVELOPER SOUL.</span>
            </div>
          </motion.div>

          <motion.div
            className="about-content"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <h3>
              Turning ideas into <span>digital reality.</span>
            </h3>

            <p>
              I'm Aayush Nagar, an aspiring web developer from Bhopal, India.
              I enjoy building responsive, interactive and user-friendly
              web applications.
            </p>

            <p>
              My focus is on frontend development, React.js and modern
              JavaScript technologies. I enjoy learning new tools and
              improving my skills through practical projects.
            </p>

            <div className="about-details">
              <div>
                <span>NAME</span>
                <strong>Aayush Nagar</strong>
              </div>
              <div>
                <span>LOCATION</span>
                <strong>Bhopal, India</strong>
              </div>
              <div>
                <span>DEGREE</span>
                <strong>B.Com — 3rd Year</strong>
              </div>
              <div>
                <span>FOCUS</span>
                <strong>Web Development</strong>
              </div>
            </div>

            <a
              href="/resume.pdf"
              download="Aayush-Nagar-Resume.pdf"
              className="text-link"
            >
              Download My Resume <Download size={17} />
            </a>
          </motion.div>
        </div>
      </section>

      {/* SKILLS */}
      <section className="section skills-section" id="skills">
        <motion.div
          className="section-heading"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <p className="section-label">02 / MY EXPERTISE</p>
          <h2>
            TOOLS OF <span>MY TRADE.</span>
          </h2>
          <p className="section-subtitle">
            Technologies and tools I use to build functional digital experiences.
          </p>
        </motion.div>

        <div className="skills-grid">
          {skills.map(([name, symbol, level], index) => (
            <motion.div
              className="skill-card"
              key={name}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                delay: (index % 4) * 0.08,
                duration: 0.65,
              }}
            >
              <div className="skill-symbol">{symbol}</div>

              <div>
                <h3>{name}</h3>
                <span>{level}</span>
              </div>

              <ArrowUpRight className="skill-arrow" size={18} />
            </motion.div>
          ))}
        </div>
      </section>

      {/* PROJECTS */}
      <section className="section projects-section" id="projects">
        <motion.div
          className="section-heading"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <p className="section-label">03 / SELECTED WORK</p>
          <h2>
            PROJECTS & <span>CREATIONS.</span>
          </h2>
          <p className="section-subtitle">
            A selection of personal projects and practical development work.
          </p>
        </motion.div>

        <div className="projects-list">
          {projects.map((project, index) => (
            <motion.article
              className="project-card"
              key={project.number}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.12 }}
              transition={{
                delay: index * 0.08,
                duration: 0.7,
              }}
              onMouseMove={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                const x = (e.clientX - rect.left) / rect.width;
                const y = (e.clientY - rect.top) / rect.height;

                e.currentTarget.style.transform =
                  `perspective(1000px) rotateX(${(0.5 - y) * 7}deg) rotateY(${(x - 0.5) * 7}deg) translateY(-5px)`;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "";
              }}
            >
              <div className="project-art">
                <span className="project-number">{project.number}</span>
                <div className="project-art-name">{project.image}</div>
                <div className="project-art-caption">AAYUSH / PROJECT</div>
              </div>

              <div className="project-content">
                <p className="project-category">{project.category}</p>
                <h3>{project.name}</h3>
                <p className="project-description">{project.description}</p>

                <div className="tech-tags">
                  {project.tech.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>

                <div className="project-links">
                  {project.link && (
                    <a href={project.link} target="_blank" rel="noopener noreferrer">
                      Live Preview <ArrowUpRight size={17} />
                    </a>
                  )}

                  <a href={project.github} target="_blank" rel="noopener noreferrer">
                    Source Code <ArrowUpRight size={17} />
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      {/* EDUCATION */}
      <section className="section education-section" id="education">
        <motion.div
          className="section-heading"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <p className="section-label">04 / MY JOURNEY</p>
          <h2>
            EDUCATION & <span>GROWTH.</span>
          </h2>
        </motion.div>

        <motion.div
          className="education-card"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <div className="education-year">2024 — 2027</div>

          <div className="education-info">
            <span>UNDERGRADUATE DEGREE</span>
            <h3>Bachelor of Commerce (B.Com)</h3>
            <p>Swami Vivekanand College, Sehore</p>
            <p>Barkatullah University, Bhopal</p>
            <p className="education-note">
              3rd Year — Pursuing | Expected completion: 2027
            </p>
          </div>

          <span className="education-status">IN PROGRESS</span>
        </motion.div>

        <motion.div
          className="education-card"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <div className="education-year">ONGOING</div>

          <div className="education-info">
            <span>SELF LEARNING</span>
            <h3>Web Development</h3>
            <p>
              Learning through practical projects and continuous development.
            </p>
          </div>

          <span className="education-status">LEARNING</span>
        </motion.div>
      </section>

      {/* CONTACT */}
      <section className="contact-section" id="contact">
        <div className="contact-glow" />

        <motion.div
          className="contact-content"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <p className="section-label">05 / GET IN TOUCH</p>

          <h2>
            HAVE AN IDEA?
            <br />
            <span>LET'S BUILD IT.</span>
          </h2>

          <p>
            Looking for a developer or want to collaborate on an exciting
            project? Let's connect and create something meaningful together.
          </p>

          <a
            href={`mailto:${profile.email}?subject=Hello%20Aayush`}
            className="primary-btn contact-btn"
          >
            SAY HELLO <ArrowUpRight size={20} />
          </a>

          <div className="contact-email">
            <span>EMAIL ME AT</span>
            <a href={`mailto:${profile.email}?subject=Portfolio%20Enquiry`}>
              {profile.email}
            </a>
          </div>

          <div className="contact-socials">
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn ↗
            </a>
            <a href={profile.github} target="_blank" rel="noopener noreferrer">
              GitHub ↗
            </a>
          </div>
        </motion.div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <a href="#home" className="logo">
          A<span>.</span>N
        </a>

        <p>Designed & Built by Aayush Nagar © 2026</p>

        <div className="footer-links">
          <a href={profile.github} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
          <a href={`mailto:${profile.email}`}>Email</a>
          <a href="#home">Back to Top ↑</a>
        </div>
      </footer>
    </main>
  );
}

export default App;
