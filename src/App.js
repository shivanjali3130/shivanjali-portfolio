import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  Briefcase,
  Code2,
  GraduationCap,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  Phone,
  Sparkles,
  X
} from 'lucide-react';
import './App.css';

const navItems = ['Home', 'About', 'Skills', 'Projects', 'Experience', 'Contact'];

const skillGroups = [
  { title: 'Languages', icon: 'C+', items: ['C', 'C++', 'Java', 'Python', 'JavaScript', 'HTML5'] },
  { title: 'Frontend', icon: '</>', items: ['React.js', 'CSS3', 'Tailwind CSS', 'Responsive Design', 'Flexbox', 'Grid'] },
  { title: 'Backend', icon: '{ }', items: ['Node.js', 'Express.js', 'REST APIs', 'MongoDB', 'MySQL'] },
  { title: 'Tools', icon: '⌘', items: ['VS Code', 'Git', 'GitHub', 'Postman', 'Vite', 'npm'] },
];

const projects = [
  {
    number: '01',
    title: 'Multi-Agent AI Trading Platform',
    description: 'Built an intelligent trading platform where specialized agents coordinate market analysis, trading decisions and risk management with real-time data flows.',
    tech: ['React', 'Python', 'FastAPI', 'MongoDB'],
    accent: 'green'
  },
  {
    number: '02',
    title: 'Samarth Enterprises',
    description: 'Built an enterprise website for a construction company with a service catalogue, portfolio pages, enquiry forms and a responsive contact experience.',
    tech: ['React', 'Node.js', 'MongoDB Atlas'],
    accent: 'coral'
  },
  {
    number: '03',
    title: 'AI Resume Analyzer',
    description: 'Developed an AI-powered resume analysis system with job matching, keyword extraction, skill-gap insights and interview question recommendations.',
    tech: ['Python', 'FastAPI', 'React', 'Gemini AI'],
    accent: 'violet'
  },
  {
    number: '04',
    title: 'Personal Portfolio Website',
    description: 'Designed and developed a responsive portfolio showcasing education, projects, skills and internship experience with smooth navigation.',
    tech: ['React', 'JavaScript', 'CSS'],
    accent: 'gold'
  },
  {
    number: '05',
    title: 'Premier Schools Exhibition',
    description: 'Created a modern event and admissions website with school listings, exhibition schedules, enquiry flows and mobile-first layouts.',
    tech: ['React', 'HTML', 'CSS', 'JavaScript'],
    accent: 'pink'
  }
];

const experience = [
  {
    role: 'Web Development Intern',
    company: 'Prodigy InfoTech',
    period: 'Jan 2026 – Feb 2026',
    location: 'Remote',
    points: [
      'Built a full-featured restaurant platform with authentication, cart and search.',
      'Developed a precision stopwatch and Tic-Tac-Toe application with AI logic.',
      'Created a React weather app and personal portfolio using modern UI principles.'
    ]
  },
  {
    role: 'Front-End Development Intern',
    company: 'SaiKet Systems',
    period: 'Dec 2025 – Jan 2026',
    location: 'Remote',
    points: [
      'Built a responsive restaurant website with dynamic product cards and cart functionality.',
      'Created a task manager with CRUD operations, filters and local-storage persistence.',
      'Designed quiz, coffee shop and space-explorer experiences with modern CSS.'
    ]
  },
  {
    role: 'Web Development Intern',
    company: 'CodSoft',
    period: 'Dec 2025 – Jan 2026',
    location: 'Remote',
    points: [
      'Developed a professional portfolio and TechFlow landing page.',
      'Built a fully functional calculator with responsive design and keyboard support.'
    ]
  },
  {
    role: 'Front End Developer Intern',
    company: 'Overload Ware Labs AI',
    period: 'Oct 2025',
    location: 'Remote',
    points: [
      'Designed an AI-themed landing page with interactive form elements.',
      'Implemented responsive flexbox layouts, gradients, transitions and consistent branding.'
    ]
  }
];

export default function Portfolio() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const sections = navItems.map((item) => document.getElementById(item.toLowerCase()));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { rootMargin: '-35% 0px -55%', threshold: 0 }
    );
    sections.filter(Boolean).forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const scrollToSection = (sectionId) => {
    setActiveSection(sectionId);
    setIsMenuOpen(false);
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="portfolio">
      <nav className="navbar" aria-label="Primary navigation">
        <button className="brand" onClick={() => scrollToSection('home')} aria-label="Go to home">
          <span>SGW</span>
        </button>
        <div className="nav-links">
          {navItems.map((item) => (
            <button
              key={item}
              className={activeSection === item.toLowerCase() ? 'nav-link active' : 'nav-link'}
              onClick={() => scrollToSection(item.toLowerCase())}
            >
              {item}
            </button>
          ))}
        </div>
        <a className="nav-contact" href="mailto:walkeshivanjali970@gmail.com">
          Let's talk <ArrowRight size={16} />
        </a>
        <button className="menu-button" onClick={() => setIsMenuOpen(!isMenuOpen)} aria-label="Toggle menu">
          {isMenuOpen ? <X /> : <Menu />}
        </button>
        {isMenuOpen && (
          <div className="mobile-menu">
            {navItems.map((item) => (
              <button key={item} onClick={() => scrollToSection(item.toLowerCase())}>{item}</button>
            ))}
          </div>
        )}
      </nav>

      <main>
        <section id="home" className="hero section">
          <div className="hero-orb orb-one" />
          <div className="hero-orb orb-two" />
          <div className="hero-content">
            <h1>Shivanjali<br /><em>Ganesh Walke.</em></h1>
            <p className="hero-role">Full-Stack Web Developer <span>&</span> React Developer</p>
            <p className="hero-copy">
              I build responsive, accessible and memorable digital experiences with modern frontend and full-stack technologies.
            </p>
            <div className="hero-actions">
              <button className="primary-button" onClick={() => scrollToSection('projects')}>
                Explore my work <ArrowRight size={18} />
              </button>
              <a className="secondary-button" href="mailto:walkeshivanjali970@gmail.com">
                <Mail size={17} /> Contact me
              </a>
            </div>
          </div>
          <div className="hero-aside">
            <div className="portrait">
              <div className="portrait-ring ring-one" />
              <div className="portrait-ring ring-two" />
              <span>SGW</span>
              <Sparkles className="portrait-spark" size={25} />
            </div>
            <div className="hero-socials">
              <a href="https://www.linkedin.com/in/shivanjali-walke-356952347" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={18} /></a>
              <a href="mailto:walkeshivanjali970@gmail.com" aria-label="Email"><Mail size={18} /></a>
              <a href="tel:+919021306620" aria-label="Phone"><Phone size={18} /></a>
            </div>
          </div>
          <div className="hero-stats">
            <div><strong>9.05</strong><span>Current CGPA</span></div>
            <div><strong>4+</strong><span>Internships</span></div>
            <div><strong>15+</strong><span>Projects built</span></div>
          </div>
        </section>

        <section id="about" className="about section">
          <div className="section-heading">
            <span className="section-number">01</span>
            <div><p>Get to know me</p><h2>About</h2></div>
          </div>
          <div className="about-grid">
            <div className="about-intro">
              <p className="lead">Full-stack developer building data-aware applications with modern React, Python and MERN technologies.</p>
              <p>Engineering student and multi-internship web developer with experience creating responsive platforms, REST APIs and AI-enabled applications. I combine JavaScript and Python development with strong problem-solving, UI design and collaborative delivery skills.</p>
              <a className="text-link" href="mailto:walkeshivanjali970@gmail.com">Start a conversation <ArrowRight size={16} /></a>
            </div>
            <div className="info-cards">
              <article>
                <GraduationCap size={22} />
                <div><span>Education</span><h3>B.E. Computer Engineering</h3><p>Genba Sopanrao Moze College · 2023–2027</p></div>
              </article>
              <article>
                <MapPin size={22} />
                <div><span>Based in</span><h3>Pune, Maharashtra</h3><p>Open to remote and on-site roles</p></div>
              </article>
              <article>
                <GraduationCap size={22} />
                <div><span>Languages</span><h3>English · Marathi · Hindi</h3><p>Professional and conversational communication</p></div>
              </article>
            </div>
          </div>
        </section>

        <section id="skills" className="skills section">
          <div className="section-heading light">
            <span className="section-number">02</span>
            <div><p>What I work with</p><h2>Skills</h2></div>
          </div>
          <div className="skills-grid">
            {skillGroups.map((group, index) => (
              <article className="skill-card" key={group.title}>
                <div className="skill-card-top"><span className="skill-icon">{group.icon}</span><span>0{index + 1}</span></div>
                <h3>{group.title}</h3>
                <div className="skill-tags">{group.items.map((item) => <span key={item}>{item}</span>)}</div>
              </article>
            ))}
          </div>
        </section>

        <section id="projects" className="projects section">
          <div className="section-heading">
            <span className="section-number">03</span>
            <div><p>Selected work</p><h2>Projects</h2></div>
          </div>
          <div className="project-grid">
            {projects.map((project) => (
              <article className={`project-card ${project.accent}`} key={project.title}>
                <div className="project-visual"><span>{project.number}</span><div className="project-symbol"><Code2 /></div></div>
                <div className="project-body">
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <div className="project-tags">{project.tech.map((tech) => <span key={tech}>{tech}</span>)}</div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="experience" className="experience section">
          <div className="section-heading light">
            <span className="section-number">04</span>
            <div><p>Where I've contributed</p><h2>Experience</h2></div>
          </div>
          <div className="timeline">
            {experience.map((job) => (
              <article className="timeline-item" key={`${job.company}-${job.period}`}>
                <div className="timeline-marker"><Briefcase size={18} /></div>
                <div className="timeline-meta"><span>{job.period}</span><span>{job.location}</span></div>
                <div className="timeline-content">
                  <h3>{job.role}</h3>
                  <h4>{job.company}</h4>
                  <ul>{job.points.map((point) => <li key={point}>{point}</li>)}</ul>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="contact" className="contact section">
          <div className="contact-card">
            <div>
              <p className="contact-kicker">Have a project or opportunity?</p>
              <h2>Let’s build something <em>great.</em></h2>
            </div>
            <a className="contact-button" href="mailto:walkeshivanjali970@gmail.com">
              Say hello <ArrowRight size={20} />
            </a>
          </div>
          <div className="contact-links">
            <a href="mailto:walkeshivanjali970@gmail.com"><Mail size={18} /><span><small>Email</small>walkeshivanjali970@gmail.com</span></a>
            <a href="tel:+919021306620"><Phone size={18} /><span><small>Phone</small>+91 90213 06620</span></a>
            <a href="https://www.linkedin.com/in/shivanjali-walke-356952347" target="_blank" rel="noreferrer"><Linkedin size={18} /><span><small>LinkedIn</small>Shivanjali Ganesh Walke</span></a>
          </div>
        </section>
      </main>

      <footer>
        <button className="footer-brand" onClick={() => scrollToSection('home')}>SGW</button>
        <p>© {new Date().getFullYear()} Shivanjali Ganesh Walke</p>
        <button className="back-top" onClick={() => scrollToSection('home')}>Back to top ↑</button>
      </footer>
    </div>
  );
}
