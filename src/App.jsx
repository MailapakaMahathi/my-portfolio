import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  ArrowDown, ArrowUpRight, Github, Linkedin, Mail, Menu, X,
  Code2, Database, BrainCircuit, Globe, Sparkles, Terminal, Cpu
} from "lucide-react";

const profile = {
  name: "Mailapaka Sai Sree Mahathi",
  firstName: "Your",
  role: "Aspiring Software Developer",
  email: "mailapakamahathi@example.com",
  github: "https://github.com/MailapakaMahathi",
  linkedin: "https://www.linkedin.com/in/sai-sree-mahathi-mailapaka-1b6257366/",
  phone: "+91 6304378120",
  resume: "/resume.pdf"
};
const roles = [
  "Software Engineer",
  "AI & ML Developer",
  "Backend Developer",
  "Data Analyst",
  "Frontend Developer"
];

const skills = [
  {
    title: "Programming Languages",
    items: ["Python", "Java", "SQL"],
    icon: Code2
  },
  {
    title: "Frontend Development",
    items: ["HTML", "CSS", "JavaScript", "React"],
    icon: Globe
  },
  {
    title: "Backend Development",
    items: ["JDBC", "Spring Framework", "Spring Boot", "Hibernate"],
    icon: Database
  },
  {
    title: "Databases",
    items: ["MySQL", "MongoDB", "CRUD Operations", "Relational Databases"],
    icon: Database
  },
  {
    title: "AI & Machine Learning",
    items: [
      "Artificial Intelligence",
      "Machine Learning",
      "Deep Learning",
      "Computer Vision",
      "Generative AI",
      "RAG",
      "LLM"
    ],
    icon: BrainCircuit
  },
  {
    title: "Core Computer Science",
    items: ["OOP", "DBMS", "Operating Systems", "SDLC"],
    icon: Cpu
  },
  {
    title: "Tools & Technologies",
    items: ["AWS Fundamentals", "Git", "GitHub", "Docker", "Postman", "VS Code", "Eclipse", "Spring tool suite(STS)"],
    icon: Terminal
  }
];
const projects = [
  {
    number: "01",
    title: "FaceFit AI",
    category: "AGENTIC AI · PERSONALIZATION",
    description: "An AI-powered styling and skincare platform that combines facial analysis, personalized outfit recommendations and retrieval-augmented skincare guidance.",
    tags: ["Python", "Flask", "React", "MongoDB", "LangChain", "ChromaDB"],
    link: "https://github.com/MailapakaMahathi/Facefit"
  },
  {
    number: "02",
    title: "Helmet & Number Plate Detection",
    category: "COMPUTER VISION · DEEP LEARNING",
    description: "A computer-vision application that detects riders, helmet usage and number plates in traffic footage, with OCR to read detected plate text.",
    tags: ["Python", "YOLOv8", "OpenCV", "PaddleOCR"],
    link: "https://github.com/MailapakaMahathi/Helmet_NumberPlate"
  },
  {
    number: "03",
    title: "Leadership Saga of Bharat States",
    category: "WEB DEVELOPMENT · AI",
    description: "An interactive web experience exploring Indian states, with map-based navigation, REST API integration and an AI-powered chief minister classifier.",
    tags: ["HTML", "CSS", "JavaScript", "Leaflet", "Firebase"],
    link: "https://github.com/MailapakaMahathi/Myproject"
  },
  {
    number: "04",
    title: "Indian Travel Explorer",
    category: "FULL STACK · GENERATIVE AI",
    description: "An AI-assisted travel exploration application designed to help users discover destinations and explore Indian monuments.",
    tags: ["Python", "Flask", "LLaMA", "MongoDB", "Docker"],
    link: "https://github.com/MailapakaMahathi/Indian-travel-explorer"
  },
  {
    number: "05",
    title: "Real-Time Emergency Response System",
    category: "FULL STACK · REAL-TIME SYSTEMS",
    description: "A full-stack emergency management platform that enables SOS alerts, GPS-based location tracking, and real-time coordination between police, hospitals, and administrators.",
    tags: ["React", "Django", "Python", "REST API", "Leaflet", "SQLite"],
    link: "https://github.com/MailapakaMahathi/Major_project"
},
{
    number: "06",
    title: "MediVoice AI",
    category: "FULL STACK · GENERATIVE AI · VOICE AI",
    description: "An AI-powered voice receptionist that enables patients to check doctor availability, book appointments, and cancel appointments through natural voice conversations.",
    tags: ["Python", "FastAPI", "React", "Gemini AI", "Pipecat", "ElevenLabs"],
    link: "https://github.com/MailapakaMahathi/MediVoice-AI"
}
  
{
  number: "07",
  title: "DineFlow",
  category: "JAVA · DESKTOP APPLICATION",
  description:
    "A Java-based restaurant management system that streamlines food ordering, menu management, inventory tracking, automated billing, vendor SMS notifications, and sales reporting through an integrated desktop application.",
  tags: ["Java 17","JavaFX","MySQL","JDBC","HTML","CSS","JavaScript","Twilio","OpenPDF"],
  link: "https://github.com/MailapakaMahathi/DineFlow"
}

];

const reveal = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: "easeOut" } }
};

function DeveloperIllustration() {
  return (
    <div className="illustration-wrap">
      <div className="glow-disc"></div>

      <img
        src="/images/developer-illustration.png"
        alt="Professional woman working as a software developer"
        className="developer-image"
      />
    </div>
  );
}

function SectionHeading({ eyebrow, title, accent }) {
  return <motion.div className="section-heading" variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true, amount: .3 }}>
    <span className="eyebrow">{eyebrow}</span>
    <h2>{title} <span>{accent}</span></h2>
  </motion.div>;
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [currentRole, setCurrentRole] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentRole((prev) => (prev + 1) % roles.length);
    }, 2500);

    return () => clearInterval(interval);
  }, []);
  const links = ["About", "Skills", "Experience", "Projects", "Resume", "Education", "Contact"];
  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="site-shell">
      <div className="background-grid" />
      <header className="navbar">
        <a className="brand" href="#home" onClick={closeMenu}><span className="brand-mark">G</span><span>portfolio<span className="brand-dot">.</span></span></a>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen ? <X /> : <Menu />}</button>
        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          {links.map(item => <a key={item} href={`#${item.toLowerCase()}`} onClick={closeMenu}>{item}</a>)}
          <a className="nav-cta" href="#contact" onClick={closeMenu}>Let's talk <ArrowUpRight size={15}/></a>
        </nav>
      </header>

      <main>
        <section className="hero section-pad" id="home">
          <div className="hero-copy">
            <motion.div className="availability" initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} transition={{delay:.1}}><span className="status-dot"/> OPEN TO OPPORTUNITIES</motion.div>
            <motion.p className="hello" initial={{opacity:0,y:15}} animate={{opacity:1,y:0}} transition={{delay:.2}}>Hello, I'm</motion.p>
            <motion.h1 initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{delay:.3}}>{profile.name.split(" ")[0]}<br/><span>{profile.name.split(" ").slice(1).join(" ") || "Developer"}</span><i>.</i></motion.h1>
            <motion.h2
  key={currentRole}
  initial={{ opacity: 0, y: 12 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.5 }}
>
  {roles[currentRole]}
  <span className="typing-cursor">|</span>
</motion.h2>
            <motion.p className="hero-description" initial={{opacity:0}} animate={{opacity:1}} transition={{delay:.65}}>I build thoughtful digital experiences and intelligent applications by combining software development, AI and a curiosity for solving real-world problems.</motion.p>
            <motion.div className="hero-actions" initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} transition={{delay:.8}}>
              <a className="button button-primary" href="#projects">Explore my work <ArrowUpRight size={17}/></a>
              <a
  className="button button-ghost"
  href={profile.resume}
  download="Mahathi_Resume.pdf"
>
  Download Resume <ArrowDown size={16}/>
</a>
            </motion.div>
            <motion.div className="social-row" initial={{opacity:0}} animate={{opacity:1}} transition={{delay:1}}>
              <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github/></a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin/></a>
              <a href={`mailto:${profile.email}`} aria-label="Email"><Mail/></a>
              <span className="social-line"/>
              <span className="scroll-hint">SCROLL TO EXPLORE</span>
            </motion.div>
          </div>
          <motion.div className="hero-art" initial={{opacity:0,scale:.92}} animate={{opacity:1,scale:1}} transition={{duration:.9,delay:.25}}><DeveloperIllustration/><div className="art-caption"><span>01 / CREATIVE MIND</span><span>BUILD · LEARN · CREATE</span></div></motion.div>
          <div className="hero-index">01 — 06</div>
        </section>

        <section className="about section-pad" id="about">
          <SectionHeading eyebrow="A LITTLE INTRODUCTION" title="More than just" accent="code."/>
          <div className="about-grid">
            <motion.div className="about-lead" variants={reveal} initial="hidden" whileInView="visible" viewport={{once:true}}>
              <p className="large-copy">Curious by nature.<br/><span>Developer by choice.</span></p>
              <p>Hi, I’m a passionate Software Engineer with a strong interest in building practical applications using Java, Python, and modern technologies. I enjoy solving problems, exploring new tools, and turning ideas into working solutions. I’m particularly interested in backend development and AI-driven applications, and I’m always eager to learn, build, and take on new challenges.</p>
            </motion.div>
            <motion.div className="about-note" variants={reveal} initial="hidden" whileInView="visible" viewport={{once:true}}>
              <Sparkles className="note-icon"/>
              <h3>My approach</h3>
              <p>Stay curious, understand the problem first, build in small steps and keep improving through feedback and hands-on practice.</p>
              <div className="note-footer"><span>BASED IN INDIA</span><span>ALWAYS LEARNING ↗</span></div>
            </motion.div>
          </div>
        </section>

        <section className="skills section-pad" id="skills">
          <SectionHeading eyebrow="WHAT I WORK WITH" title="Skills."/>
          <div className="skills-grid">
            {skills.map((group, i) => {
              const Icon = group.icon;
              return <motion.article className="skill-card" key={group.title} variants={reveal} initial="hidden" whileInView="visible" viewport={{once:true}} transition={{delay:i*.08}}>
                <div className="skill-card-top"><span className="skill-icon"><Icon size={22}/></span><span className="card-number">0{i+1}</span></div>
                <h3>{group.title}</h3><div className="skill-tags">{group.items.map(skill=><span key={skill}>{skill}</span>)}</div>
              </motion.article>;
            })}
          </div>
        </section>

        <section className="experience section-pad" id="experience">
          <SectionHeading eyebrow="WHERE I'VE LEARNED" title="Experience &" accent="growth."/>
          <motion.div className="timeline-card" variants={reveal} initial="hidden" whileInView="visible" viewport={{once:true}}>
            <div className="timeline-marker"><span/></div>
            <div className="timeline-content">
              <div className="timeline-meta"><span>AI / ML INTERN</span><span>2025 — 2026</span></div>
              <h3>FUEL – Friends Union for Energising Lives</h3>
              <p>Completed an AI-focused internship program supported by CGI, gaining hands-on experience with Python, data preparation, exploratory analysis and machine-learning workflows.</p>
              <div className="skill-tags"><span>Python</span><span>Pandas</span><span>NumPy</span><span>Scikit-learn</span><span>EDA</span></div>
            </div>
          </motion.div>
        </section>

        <section className="projects section-pad" id="projects">
          <SectionHeading eyebrow="SELECTED WORK" title="Things I've" accent="built."/>
          <div className="projects-grid">
            {projects.map((project,i)=><motion.article className="project-card" key={project.number} variants={reveal} initial="hidden" whileInView="visible" viewport={{once:true}} transition={{delay:i*.07}}>
              <div className="project-top"><span>{project.number} / 04</span><a
  href={project.link}
  target="_blank"
  rel="noopener noreferrer"
  className="project-link"
  aria-label={`View ${project.title} on GitHub`}
>
  <ArrowUpRight />
</a></div>
              <span className="project-category">{project.category}</span>
              <h3>{project.title}</h3><p>{project.description}</p>
              <div className="skill-tags">{project.tags.map(tag=><span key={tag}>{tag}</span>)}</div>
              <div className="project-bottom"><span>FEATURED PROJECT</span><span className="project-arrow">↗</span></div>
            </motion.article>)}
          </div>
        </section>

        <section className="resume section-pad" id="resume">
  <SectionHeading
    eyebrow="MY RESUME"
    title="My professional"
    accent="journey."
  />

  <motion.p
    className="resume-description"
    variants={reveal}
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true }}
  >
    Explore my educational background, technical skills and experience.
    You can view my resume below or download a copy.
  </motion.p>

  <motion.div
    className="resume-viewer"
    variants={reveal}
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true }}
  >
    <iframe
      src={`${profile.resume}#toolbar=1&navpanes=0`}
      title="My Resume"
      width="100%"
      height="750px"
    />
  </motion.div>

  <div className="resume-actions">
    <a
      href={profile.resume}
      download="My_Resume.pdf"
      className="button button-primary"
    >
      <ArrowDown size={17} />
      Download Resume
    </a>

    <a
      href={profile.resume}
      target="_blank"
      rel="noopener noreferrer"
      className="button button-ghost"
    >
      View in Full Screen
      <ArrowUpRight size={17} />
    </a>
  </div>
</section>

        <section className="education section-pad" id="education">
          <SectionHeading eyebrow="THE LEARNING PATH" title="Education &" accent="foundations."/>
          <div className="education-list">
            <motion.div className="education-item" variants={reveal} initial="hidden" whileInView="visible" viewport={{once:true}}><span className="edu-year">2022 — 2026</span><div><h3>B.Tech – Information Technology</h3><p>MVSR Engineering College</p></div><span className="edu-score">CGPA 8.77</span></motion.div>
            <motion.div className="education-item" variants={reveal} initial="hidden" whileInView="visible" viewport={{once:true}}><span className="edu-year">2020 — 2021</span><div><h3>Intermediate – MPC</h3><p>Sri Chaitanya Jr Collage</p></div><span className="edu-score">CGPA 9.0</span></motion.div>
            <motion.div className="education-item" variants={reveal} initial="hidden" whileInView="visible" viewport={{once:true}}><span className="edu-year">2019 — 2020</span><div><h3>School </h3><p>Naagarjuna Talent School</p></div><span className="edu-score">CGPA 9.7</span></motion.div>
          </div>
        </section>

        <section className="contact section-pad" id="contact">
          <div className="contact-glow"/>
          <SectionHeading eyebrow="HAVE A PROJECT IN MIND?" title="Let's make" accent="something great."/>
          <motion.p className="contact-copy" variants={reveal} initial="hidden" whileInView="visible" viewport={{once:true}}>I'm always interested in connecting, learning and exploring new opportunities. Feel free to reach out.</motion.p>
          <a className="contact-email" href={`mailto:${profile.email}`}>{profile.email}<ArrowUpRight /></a>
          <a className="contact-phone" href={`tel:${profile.phone.replace(/\s/g, "")}`}>{profile.phone}<ArrowUpRight /></a>
          <div className="contact-bottom"><span>LET'S CONNECT</span><div><a href={profile.github} target="_blank" rel="noreferrer">GITHUB ↗</a><a href={profile.linkedin} target="_blank" rel="noreferrer">LINKEDIN ↗</a></div></div>
        </section>
      </main>
      <footer><a className="brand" href="#home"><span className="brand-mark">G</span><span>portfolio<span className="brand-dot">.</span></span></a><span>DESIGNED & BUILT WITH CURIOSITY © 2026</span><a href="#home">BACK TO TOP ↑</a></footer>
    </div>
  );
}

export default App;