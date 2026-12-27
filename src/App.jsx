import { useEffect, useState } from "react";
import {
  ArrowUpRight,
  Award,
  BookOpen,
  BriefcaseBusiness,
  GraduationCap,
  Menu,
  Moon,
  Sun,
  X,
  Microscope,
  Mail,
  Quote,
  Download,
  Globe,
} from "lucide-react";
import "./App.css";

const profile = {
  name: "Dr. Eleanor Bennett",
  role: "Professor of Computer Science",
  university: "Westbridge University",
  location: "London, United Kingdom",
  email: "eleanor.bennett@example.com",
  introduction:
    "Educator, researcher, and lifelong learner dedicated to advancing computer science through meaningful research, innovative teaching, and interdisciplinary collaboration.",
  about:
    "With over 15 years of academic experience, I specialize in computer science education, intelligent systems, and human-centered computing. My work focuses on connecting theoretical research with practical applications while inspiring the next generation of innovators.",
};

const education = [
  {
    degree: "Ph.D. in Computer Science",
    institute: "University of Cambridge",
    year: "2010 – 2014",
    detail: "Research in intelligent computing and computational systems.",
  },
  {
    degree: "M.Sc. in Computer Science",
    institute: "University of Edinburgh",
    year: "2008 – 2010",
    detail: "Advanced computing, algorithms, and software systems.",
  },
  {
    degree: "B.Sc. in Computer Science",
    institute: "University of Manchester",
    year: "2005 – 2008",
    detail: "Graduated with First Class Honours.",
  },
];

const experience = [
  {
    role: "Professor of Computer Science",
    institute: "Westbridge University",
    period: "2020 – Present",
    detail:
      "Leading academic research, supervising postgraduate scholars, and teaching advanced computing courses.",
  },
  {
    role: "Associate Professor",
    institute: "Northfield Institute of Technology",
    period: "2015 – 2020",
    detail:
      "Developed course curricula, coordinated research projects, and mentored undergraduate students.",
  },
  {
    role: "Assistant Professor",
    institute: "Riverside University",
    period: "2014 – 2015",
    detail:
      "Delivered lectures, supported laboratory sessions, and contributed to departmental research.",
  },
];

const achievements = [
  {
    year: "2025",
    title: "Excellence in Academic Research",
    organization: "Westbridge University",
    description: "Recognized for outstanding research and scholarly contributions.",
  },
  {
    year: "2023",
    title: "Outstanding Faculty Award",
    organization: "National Computing Education Forum",
    description: "Awarded for innovation in teaching and student mentorship.",
  },
  {
    year: "2021",
    title: "Research Innovation Grant",
    organization: "Academic Research Council",
    description: "Received funding to advance human-centered computing research.",
  },
];

const publications = [
  {
    category: "RESEARCH PAPER",
    year: "2025",
    title: "Human-Centered Computing in Modern Educational Systems",
    journal: "International Journal of Computer Science",
    description:
      "An exploration of accessible computing environments and their impact on collaborative learning.",
  },
  {
    category: "JOURNAL ARTICLE",
    year: "2024",
    title: "Emerging Trends in Intelligent Systems",
    journal: "Journal of Applied Computing Research",
    description:
      "A study of emerging computational approaches and their applications in real-world systems.",
  },
  {
    category: "CONFERENCE PAPER",
    year: "2023",
    title: "Rethinking the Future of Computer Science Education",
    journal: "Global Education and Technology Conference",
    description:
      "Research on practical learning, curriculum development, and modern academic experiences.",
  },
];

const courses = [
  "Computer Science Fundamentals",
  "Data Structures & Algorithms",
  "Artificial Intelligence",
  "Human-Computer Interaction",
  "Research Methodology",
  "Software Engineering",
];

const skills = [
  "Academic Research",
  "Curriculum Development",
  "Student Mentorship",
  "Computer Science",
  "Intelligent Systems",
  "Scientific Writing",
  "Public Speaking",
  "Project Supervision",
];

function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="section-heading">
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}

function App() {
  const [dark, setDark] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [showFloatingBackTop, setShowFloatingBackTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => setShowFloatingBackTop(window.scrollY > 5);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className={dark ? "site dark" : "site"}>
      <header className="navbar">
        <a href="#home" className="brand" onClick={closeMenu}>
          <span className="brand-mark">EB.</span>
          <span className="brand-text">Academic Portfolio</span>
        </a>

        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          {[
            ["About", "#about"],
            ["Education", "#education"],
            ["Experience", "#experience"],
            ["Research", "#research"],
            ["Achievements", "#achievements"],
            ["Contact", "#contact"],
          ].map(([label, link]) => (
            <a key={label} href={link} onClick={closeMenu}>
              {label}
            </a>
          ))}
        </nav>

        <div className="nav-actions">
          <button
            className="theme-button"
            onClick={() => setDark(!dark)}
            aria-label="Toggle theme"
          >
            {dark ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          <a className="nav-contact" href="#contact">
            Get in touch <ArrowUpRight size={16} />
          </a>

          <button
            className="menu-button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation"
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-content">
            <span className="availability">
              <span className="status-dot" />
              PROFESSOR · RESEARCHER · EDUCATOR
            </span>

            <h1>
              Advancing knowledge.
              <br />
              <span>Inspiring discovery.</span>
            </h1>

            <p className="hero-description">{profile.introduction}</p>

            <div className="hero-details">
              <span>
                <GraduationCap size={17} />
                {profile.role}
              </span>
              <span>
                <Globe size={17} />
                {profile.location}
              </span>
            </div>

            <div className="hero-buttons">
              <a href="#experience" className="button primary">
                Explore my journey <ArrowUpRight size={17} />
              </a>
              <a href="#contact" className="button secondary">
                Contact me <Mail size={17} />
              </a>
            </div>

            <div className="hero-socials">
              <a href="https://linkedin.com" target="_blank" rel="noreferrer">
                <Globe size={18} /> LinkedIn
              </a>
              <a href="#research">
                <BookOpen size={18} /> Publications
              </a>
            </div>
          </div>

          <div className="hero-visual">
            <div className="portrait-frame">
              <img
                className="portrait-image"
                src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=900&q=85"
                alt="Professional academic portrait placeholder"
              />
              <div className="portrait-caption">
                <span>DR. ELEANOR BENNETT</span>
                <span>Academic Profile · 2026</span>
              </div>
            </div>

            <div className="floating-note">
              <span className="note-icon">
                <Microscope size={19} />
              </span>
              <div>
                <strong>Research with purpose</strong>
                <small>Knowledge that creates impact.</small>
              </div>
            </div>
          </div>
        </section>

        <div className="stats-strip">
          <div>
            <strong>15+</strong>
            <span>Years in Academia</span>
          </div>
          <div>
            <strong>32</strong>
            <span>Research Publications</span>
          </div>
          <div>
            <strong>18</strong>
            <span>Research Projects</span>
          </div>
          <div>
            <strong>1,200+</strong>
            <span>Students Mentored</span>
          </div>
        </div>

        <section className="section about-section" id="about">
          <SectionHeading
            eyebrow="01 / PROFILE"
            title="A little about my journey."
            description="The experiences, values, and curiosity that shape my academic work."
          />

          <div className="about-grid">
            <div className="about-copy">
              <h3>Education is not just about knowledge. It is about possibility.</h3>
              <p>{profile.about}</p>
              <p>
                I believe meaningful education combines critical thinking,
                curiosity, practical exploration, and a willingness to question
                what we already know.
              </p>
              <a href="#contact" className="text-link">
                Let's connect <ArrowUpRight size={17} />
              </a>
            </div>

            <div className="about-card">
              <span className="about-card-icon">
                <BookOpen size={25} />
              </span>
              <span className="eyebrow">MY PHILOSOPHY</span>
              <h3>Learn deeply. Think critically. Contribute meaningfully.</h3>
              <p>
                Creating learning experiences that encourage students to
                question, explore, and build a better future.
              </p>
            </div>
          </div>
        </section>

        <section className="section education-section" id="education">
          <SectionHeading
            eyebrow="02 / EDUCATION"
            title="Academic foundations."
            description="The qualifications and learning experiences that shaped my expertise."
          />

          <div className="education-list">
            {education.map((item, index) => (
              <article className="education-item" key={item.degree}>
                <div className="education-icon">
                  <GraduationCap size={22} />
                </div>
                <div className="education-info">
                  <span className="eyebrow">{item.year}</span>
                  <h3>{item.degree}</h3>
                  <h4>{item.institute}</h4>
                  <p>{item.detail}</p>
                </div>
                <span className="education-number">0{index + 1}</span>
              </article>
            ))}
          </div>
        </section>

        <section className="section experience-section" id="experience">
          <SectionHeading
            eyebrow="03 / EXPERIENCE"
            title="A career in teaching & discovery."
            description="Professional experience, academic leadership, and contributions to education."
          />

          <div className="timeline">
            {experience.map((item, index) => (
              <article className="timeline-item" key={item.role}>
                <div className="timeline-marker">
                  <BriefcaseBusiness size={18} />
                </div>
                <div className="timeline-content">
                  <span className="eyebrow">{item.period}</span>
                  <h3>{item.role}</h3>
                  <h4>{item.institute}</h4>
                  <p>{item.detail}</p>
                </div>
                <span className="timeline-number">0{index + 1}</span>
              </article>
            ))}
          </div>
        </section>

        <section className="section research-section" id="research">
          <SectionHeading
            eyebrow="04 / RESEARCH & PUBLICATIONS"
            title="Ideas worth sharing."
            description="Selected scholarly contributions, papers, and academic publications."
          />

          <div className="publication-grid">
            {publications.map((paper) => (
              <article className="publication-card" key={paper.title}>
                <img
                  className="publication-image"
                  src={
                    paper.year === "2025"
                      ? "https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=800&q=80"
                      : paper.year === "2024"
                        ? "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=800&q=80"
                        : "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=800&q=80"
                  }
                  alt={`Research and academic work related to ${paper.title}`}
                  loading="lazy"
                />
                <div className="publication-meta">
                  <span>{paper.category}</span>
                  <span>{paper.year}</span>
                </div>
                <div className="publication-icon">
                  <BookOpen size={24} />
                </div>
                <h3>{paper.title}</h3>
                <h4>{paper.journal}</h4>
                <p>{paper.description}</p>
                <a href="#contact" className="text-link">
                  Request publication <ArrowUpRight size={16} />
                </a>
              </article>
            ))}
          </div>
        </section>

        <section className="section achievements-section" id="achievements">
          <SectionHeading
            eyebrow="05 / ACHIEVEMENTS"
            title="Milestones & recognition."
            description="Awards, honors, and accomplishments throughout my academic career."
          />

          <div className="achievement-list">
            {achievements.map((item) => (
              <article className="achievement-item" key={item.title}>
                <div className="achievement-icon">
                  <Award size={23} />
                </div>
                <div className="achievement-info">
                  <span className="eyebrow">{item.year}</span>
                  <h3>{item.title}</h3>
                  <h4>{item.organization}</h4>
                  <p>{item.description}</p>
                </div>
                <ArrowUpRight className="achievement-arrow" size={20} />
              </article>
            ))}
          </div>
        </section>

        <section className="section teaching-section" id="teaching">
          <SectionHeading
            eyebrow="06 / TEACHING"
            title="Courses & expertise."
            description="Subjects, skills, and areas of academic specialization."
          />

          <div className="teaching-grid">
            <div className="courses-card">
              <span className="eyebrow">COURSES TAUGHT</span>
              <h3>Learning through exploration.</h3>
              <div className="course-list">
                {courses.map((course, index) => (
                  <div className="course-item" key={course}>
                    <span>0{index + 1}</span>
                    <p>{course}</p>
                    <ArrowUpRight size={16} />
                  </div>
                ))}
              </div>
            </div>

            <div className="skills-card">
              <span className="eyebrow">AREAS OF EXPERTISE</span>
              <h3>Knowledge in practice.</h3>
              <div className="skills-list">
                {skills.map((skill) => (
                  <span className="skill-pill" key={skill}>
                    {skill}
                  </span>
                ))}
              </div>
              <div className="skills-quote">
                <Quote size={22} />
                <p>
                  The best learning happens when knowledge meets curiosity.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="contact-content">
            <span className="eyebrow">07 / CONTACT</span>
            <h2>Let's exchange ideas.</h2>
            <p>
              Open to academic collaborations, research discussions, guest
              lectures, and opportunities to contribute to meaningful work.
            </p>

            <a href={`mailto:${profile.email}`} className="button contact-button">
              <Mail size={18} /> Get in touch <ArrowUpRight size={18} />
            </a>

            <div className="contact-details">
              <span>{profile.email}</span>
              <span>{profile.university}</span>
            </div>
          </div>
          <div className="contact-decoration">
            <GraduationCap size={110} strokeWidth={0.7} />
          </div>
        </section>
      </main>

      {showFloatingBackTop && (
        <button
          type="button"
          className="back-top floating-back-top"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Scroll back to top"
        >
          ↑ <span>Back to top</span>
        </button>
      )}

      <footer className="footer">
        <a href="#home" className="brand" aria-label="Back to home">
          <span className="brand-mark">EB.</span>
        </a>
        <p>Academic Portfolio · Designed with purpose.</p>

        <button
          type="button"
          className="back-top"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          Back to top ↑
        </button>

        <a
          className="footer-credit"
          href="https://www.dypcoei.edu.in/incubation-centre/"
          target="_blank"
          rel="noopener noreferrer"
        >
          Designed by Incubation Center, DYPCOEI
        </a>

        <span className="footer-copy">
          © 2026 · All rights reserved
        </span>
      </footer>
    </div>
  );
}

export default App;
