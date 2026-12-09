import { type CSSProperties, type FormEvent, type MouseEvent as ReactMouseEvent, useEffect, useRef, useState } from 'react'
import './App.css'

type Project = {
  id: string
  index: string
  title: string
  shortTitle: string
  category: string
  description: string
  problem: string
  features: string[]
  technologies: string[]
  role: string
  status: 'Academic thesis prototype' | 'Academic project' | 'Prototype' | 'In development'
  accent: string
  featured?: boolean
  liveUrl?: string
  githubUrl?: string
}

type ClickParticle = {
  id: string
  burstId: number
  x: number
  y: number
  dx: number
  dy: number
  size: number
  tone: 'green' | 'ink' | 'gold'
}

const projects: Project[] = [
  {
    id: 'forestlens',
    index: '01',
    title: 'ForestLens',
    shortTitle: 'Hybrid CNN–ViT tree identification',
    category: 'Academic Thesis · Machine Learning · Computer Vision',
    description:
      'A mobile and machine learning concept for identifying tree species from leaf images, with location-aware records and map-based visualization.',
    problem:
      'Field identification of unknown tree species can be difficult without specialist knowledge or reliable reference tools.',
    features: [
      'Leaf image capture and upload interface',
      'Tree identification history',
      'GPS-based location recording',
      'Map visualization of identified trees',
      'Focus on the Top 10 unknown tree species',
    ],
    technologies: ['CNN', 'Vision Transformer', 'Computer Vision', 'Flutter', 'Maps'],
    role: 'Thesis researcher and application developer',
    status: 'Academic thesis prototype',
    accent: '#2f7d62',
    featured: true,
  },
  {
    id: 'boards',
    index: '02',
    title: 'Boards',
    shortTitle: 'Distributed boarding house management',
    category: 'Full-Stack · Distributed Systems · Web',
    description:
      'A centralized boarding house management system for room operations, tenant monitoring, and real-time availability updates.',
    problem:
      'Manual or disconnected processes make room availability and tenant operations difficult to synchronize across clients.',
    features: [
      'Real-time room availability updates',
      'Centralized tenant and room management',
      'Client-server communication',
      'Web-based operational interface',
      'Distributed system data flow',
    ],
    technologies: ['React', 'TypeScript', 'Node.js', 'Express', 'MongoDB Atlas', 'Socket.IO', 'RPC'],
    role: 'Full-stack and distributed systems development',
    status: 'Academic project',
    accent: '#d38b45',
    featured: true,
  },
  {
    id: 'arnisassess',
    index: '03',
    title: 'ArnisAssess',
    shortTitle: 'Automated Arnis performance assessment',
    category: 'Machine Learning · Computer Vision · Sports',
    description:
      'An exploratory assessment system for analyzing student Arnis performance across strikes, body coordination, and footwork.',
    problem:
      'Consistent evaluation of practical movement can benefit from structured, repeatable, image-based analysis.',
    features: [
      'Strike accuracy assessment concept',
      'Body coordination analysis',
      'Footwork evaluation',
      'Overall assessment score',
      'Image-based machine learning workflow',
    ],
    technologies: ['Computer Vision', 'Machine Learning', 'Image Analysis'],
    role: 'Research and project development',
    status: 'Academic project',
    accent: '#7772bd',
  },
  {
    id: 'fishon',
    index: '04',
    title: 'FishOn',
    shortTitle: 'Location-based fish trading',
    category: 'Mobile Development · Location-Based Applications',
    description:
      'An Android application concept connecting fishermen with potential buyers through location-aware mobile experiences.',
    problem:
      'Fishermen and buyers may lack an efficient, location-aware way to discover and connect with one another.',
    features: [
      'Mobile user interface',
      'Location-based discovery',
      'Buyer and fisherman connection flow',
      'Map-based information',
      'Firebase-backed application services',
    ],
    technologies: ['Flutter', 'Firebase', 'Leaflet Maps'],
    role: 'Mobile application development',
    status: 'In development',
    accent: '#277da1',
  },
  {
    id: 'acnelyzer',
    index: '05',
    title: 'Acnelyzer',
    shortTitle: 'Mobile acne severity classification',
    category: 'Machine Learning · Mobile · Computer Vision',
    description:
      'A mobile computer vision project exploring the classification of acne severity into four levels using a lightweight neural network.',
    problem:
      'An on-device, image-based classifier can make severity exploration more accessible without sending images to a server.',
    features: [
      'Image capture and upload',
      'Four-level severity exploration',
      'MobileNetV2 classification concept',
      'TensorFlow Lite integration',
      'Flutter mobile interface',
    ],
    technologies: ['MobileNetV2', 'TensorFlow Lite', 'Flutter', 'Computer Vision'],
    role: 'Machine learning and mobile development',
    status: 'Prototype',
    accent: '#b45d70',
  },
]

const skillGroups = [
  {
    title: 'Programming & Web',
    skills: ['TypeScript', 'JavaScript', 'React', 'Vite', 'HTML', 'CSS', 'Node.js'],
  },
  {
    title: 'Backend & Data',
    skills: ['Express.js', 'MongoDB', 'Firebase', 'REST APIs', 'Socket.IO'],
  },
  {
    title: 'Mobile',
    skills: ['Flutter', 'React-based mobile development'],
  },
  {
    title: 'AI & Computer Vision',
    skills: ['Convolutional Neural Networks', 'Vision Transformers', 'Computer Vision', 'Machine Learning fundamentals'],
  },
  {
    title: 'Tools',
    skills: ['Visual Studio Code', 'Git', 'GitHub', 'npm', 'Postman'],
  },
]

type NavigationIconName = 'home' | 'projects' | 'about' | 'skills' | 'education' | 'contact'

const navIconPaths: Record<NavigationIconName, string[]> = {
  home: ['M3 10.5 12 3l9 7.5', 'M5.5 9.5V21h13V9.5', 'M9.5 21v-6h5v6'],
  projects: ['M3 7.5h7l2 2H21V20H3z', 'M8 13h8', 'M8 16h5'],
  about: ['M20 21a8 8 0 0 0-16 0', 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8'],
  skills: ['m12 3 9 5-9 5-9-5 9-5Z', 'm3 12 9 5 9-5', 'm3 16 9 5 9-5'],
  education: ['m2 9 10-5 10 5-10 5-10-5Z', 'M6 12v5c3 2 9 2 12 0v-5', 'M22 9v6'],
  contact: ['M3 5.5h18v13H3z', 'm3 7 9 7 9-7'],
}
type SocialIconName = 'github' | 'linkedin' | 'facebook' | 'email'

const socialIconPaths: Record<SocialIconName, string[]> = {
  github: ['M12 .9a11.1 11.1 0 0 0-3.51 21.63c.55.1.75-.24.75-.54v-2.1c-3.1.67-3.76-1.31-3.76-1.31-.5-1.29-1.24-1.63-1.24-1.63-1.01-.69.08-.68.08-.68 1.12.08 1.7 1.15 1.7 1.15.99 1.69 2.6 1.2 3.23.92.1-.72.39-1.2.7-1.48-2.47-.28-5.06-1.24-5.06-5.5 0-1.21.43-2.2 1.15-2.98-.12-.28-.5-1.42.11-2.95 0 0 .94-.3 3.05 1.14a10.6 10.6 0 0 1 5.55 0c2.11-1.43 3.04-1.14 3.04-1.14.61 1.53.23 2.67.11 2.95.72.78 1.15 1.77 1.15 2.98 0 4.27-2.6 5.21-5.08 5.49.4.35.75 1.02.75 2.06v3.08c0 .3.2.65.76.54A11.1 11.1 0 0 0 12 .9Z'],
  linkedin: ['M4.5 3.5h15a1 1 0 0 1 1 1v15a1 1 0 0 1-1 1h-15a1 1 0 0 1-1-1v-15a1 1 0 0 1 1-1ZM7 10v7m0-10h.01M11 17v-7m0 3a3 3 0 0 1 6 0v4'],
  facebook: ['M13.5 20v-7h2.3l.4-2.8h-2.7V8.4c0-.8.3-1.3 1.4-1.3h1.4V4.6c-.7-.1-1.4-.2-2.2-.2-2.2 0-3.8 1.4-3.8 3.9v1.9H8v2.8h2.3v7', 'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z'],
  email: ['M3 5.5h18v13H3z', 'm3 7 9 7 9-7'],
}
const navItems = [
  { label: 'Home', id: 'home', icon: 'home' },
  { label: 'About', id: 'about', icon: 'about' },
  { label: 'Skills', id: 'skills', icon: 'skills' },
  { label: 'Projects', id: 'projects', icon: 'projects' },
  { label: 'Education', id: 'education', icon: 'education' },
  { label: 'Contact', id: 'contact', icon: 'contact' },
] as const
const socialProfiles = [
  { label: 'GitHub', href: 'https://github.com/Pheww2x', icon: 'github' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/joshua-moreno-836263455', icon: 'linkedin' },
  { label: 'Facebook', href: 'https://www.facebook.com/JoshTGMPlayz', icon: 'facebook' },
  { label: 'Email', href: 'https://mail.google.com/mail/?view=cm&fs=1&to=morenojoshua729%40gmail.com', icon: 'email' },
] as const
const currentYear = new Date().getFullYear()

function SocialIcon({ name }: { name: SocialIconName }) {
  return (
    <svg className={`social-icon social-icon-${name}`} viewBox="0 0 24 24" aria-hidden="true">
      {socialIconPaths[name].map((path) => <path key={path} d={path} />)}
    </svg>
  )
}

function ArrowIcon() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true">
      <path d="M4 10h11M11 5l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const [clickParticles, setClickParticles] = useState<ClickParticle[]>([])
  const nextBurstId = useRef(0)
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    const savedTheme = window.localStorage.getItem('portfolio-theme')
    return savedTheme === 'dark' ? 'dark' : 'light'
  })
  const [activeSection, setActiveSection] = useState('home')
  const [expandedProject, setExpandedProject] = useState<string | null>('forestlens')
  const [formFeedback, setFormFeedback] = useState('')

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    window.localStorage.setItem('portfolio-theme', theme)
    document.querySelector('meta[name="theme-color"]')?.setAttribute(
      'content',
      theme === 'light' ? '#f4f3ef' : '#191c19',
    )
  }, [theme])

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  useEffect(() => {
    const sections = navItems
      .map((item) => document.getElementById(item.id))
      .filter((section): section is HTMLElement => Boolean(section))

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        if (visible) {
          setActiveSection(visible.target.id)
          visible.target.classList.add('is-visible')
        }
      },
      { rootMargin: '-25% 0px -60% 0px', threshold: 0 },
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = event.currentTarget
    if (!form.checkValidity()) {
      form.reportValidity()
      return
    }
    setFormFeedback('Form validated. Connect an email service or backend before enabling submissions.')
    form.reset()
  }

  const handlePageClick = (event: ReactMouseEvent<HTMLDivElement>) => {
    if (event.detail === 0) return
    const burstId = nextBurstId.current++
    const particles = Array.from({ length: 10 }, (_, index) => {
      const angle = (Math.PI * 2 * index) / 10 - Math.PI / 2
      const distance = 34 + (index % 3) * 8
      const tone: ClickParticle['tone'] =
        index % 5 === 0 ? 'ink' : index % 3 === 0 ? 'gold' : 'green'
      return {
        id: `${burstId}-${index}`,
        burstId,
        x: event.clientX,
        y: event.clientY,
        dx: Math.cos(angle) * distance,
        dy: Math.sin(angle) * distance,
        size: 3 + (index % 3),
        tone,
      }
    })
    setClickParticles((current) => [...current, ...particles])
    window.setTimeout(() => {
      setClickParticles((current) => current.filter((particle) => particle.burstId !== burstId))
    }, 650)
  }

  return (
    <>
    <div
      className={sidebarCollapsed ? 'site-shell sidebar-is-collapsed' : 'site-shell'}
      onClick={handlePageClick}
    >
      <aside className={`sidebar${menuOpen ? ' sidebar-open' : ''}${sidebarCollapsed ? ' sidebar-collapsed' : ''}`}>
        <div className="sidebar-header">
          <a className="brand" href="#home" aria-label="Go to home" onClick={() => setMenuOpen(false)}>
            <img className="sidebar-avatar" src="/joshua-moreno.jpeg" alt="" width="42" height="42" />
            <span className="brand-copy">
              <span className="brand-name">Joshua Moreno</span>
              <span className="brand-title">Software Developer</span>
            </span>
          </a>
          <button
            className="sidebar-collapse-button"
            type="button"
            aria-label={sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            aria-expanded={!sidebarCollapsed}
            onClick={() => setSidebarCollapsed((collapsed) => !collapsed)}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <rect x="3.5" y="4" width="17" height="16" rx="2" />
              <path d={sidebarCollapsed ? 'M9 4v16' : 'M8 4v16'} />
              <path d={sidebarCollapsed ? 'm14 9 3 3-3 3' : 'm16 9-3 3 3 3'} />
            </svg>
          </button>
        </div>

        <nav className="nav-links" aria-label="Primary navigation">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={activeSection === item.id ? 'active' : ''}
              aria-label={item.label}
              title={item.label}
              onClick={() => setMenuOpen(false)}
            >
              <svg className="nav-icon" viewBox="0 0 24 24" aria-hidden="true">
                {navIconPaths[item.icon].map((path) => (
                  <path key={path} d={path} />
                ))}
              </svg>
              <span>{item.label}</span>
            </a>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <button
            type="button"
            className="theme-toggle"
            aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
            onClick={() => setTheme((current) => current === 'light' ? 'dark' : 'light')}
          >
            <svg className="theme-icon" key={theme} viewBox="0 0 20 20" aria-hidden="true">
              {theme === 'light' ? (
                <path d="M16.4 12.8A6.8 6.8 0 0 1 7.2 3.6a6.8 6.8 0 1 0 9.2 9.2Z" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              ) : (
                <><circle cx="10" cy="10" r="3.3" fill="none" stroke="currentColor" strokeWidth="1.5" /><path d="M10 1.8v1.5m0 13.4v1.5M18.2 10h-1.5M3.3 10H1.8m14-5.8-1.1 1.1M5.3 14.7l-1.1 1.1m11.6 0-1.1-1.1M5.3 5.3 4.2 4.2" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></>
              )}
            </svg>
            <span>{theme === 'light' ? 'Dark mode' : 'Light mode'}</span>
          </button>
          <nav className="sidebar-socials" aria-label="Social profiles">
            {socialProfiles.map((profile) => (
              <a
                className="social-link"
                href={profile.href}
                key={profile.label}
                target="_blank"
                rel="noreferrer"
                aria-label={profile.label}
                title={profile.label}
              >
                <SocialIcon name={profile.icon} />
              </a>
            ))}
          </nav>
          <p>Software Developer</p>
        </div>
      </aside>

      <button
        className="menu-button"
        type="button"
        aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen((open) => !open)}
      >
        <span />
        <span />
      </button>

      <main>
        <section id="home" className="hero section is-visible">
          <div className="hero-content reveal">
            <div className="hero-identity">
              <img className="hero-logo" src="/joshua-moreno-logo.jpeg" alt="" width="56" height="56" />
              <div className="hero-identity-copy">
                <p className="hero-identity-name">Joshua Moreno</p>
                <p className="hero-identity-role">Software Developer</p>
              </div>
            </div>
            <h1>
              I turn ideas into <em>working software.</em>
            </h1>
            <p className="hero-intro">
              I build practical software at the intersection of full-stack development,
              artificial intelligence, and computer vision.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">
                View my projects <ArrowIcon />
              </a>
              <a className="button button-secondary" href="#contact">Contact me</a>
            </div>
          </div>

          <div className="hero-visual reveal" aria-label="Portrait of Joshua Moreno">
            <div className="portrait-placeholder">
              <img
                className="portrait-image"
                src="/joshua-moreno.jpeg"
                alt="Portrait of Joshua Moreno"
                width="768"
                height="768"
                decoding="async"
              />
            </div>
            <div className="hero-note">
              <span>Based in</span>
              <strong>Biliran, Philippines</strong>
            </div>
          </div>
        </section>

        <section id="about" className="about section">
          <div className="section-heading">
            <p className="section-index">01 / About</p>
            <h2>About me</h2>
          </div>
          <div className="about-grid">
            <p className="about-lead">
              I’m a Computer Science student focused on turning practical ideas into usable
              applications.
            </p>
            <div className="about-copy">
              <p>
                My interests include full-stack development, artificial intelligence, machine
                learning, and computer vision. I approach software through careful planning,
                clear system boundaries, and testing ideas through working prototypes.
              </p>
              <p>
                My academic work has involved developing web and mobile applications,
                distributed systems, and applied research projects using machine learning.
              </p>
            </div>
          </div>
        </section>

        <section id="skills" className="skills section">
          <div className="section-heading">
            <p className="section-index">02 / Skills</p>
            <h2>Technical toolkit</h2>
          </div>
          <div className="skills-grid">
            {skillGroups.map((group, index) => (
              <article className="skill-group" key={group.title}>
                <div className="skill-meta">
                  <span>0{index + 1}</span>
                  <h3>{group.title}</h3>
                </div>
                <ul>
                  {group.skills.map((skill) => <li key={skill}>{skill}</li>)}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section id="projects" className="projects section">
          <div className="section-heading projects-heading">
            <div>
              <p className="section-index">03 / Projects</p>
              <h2>Selected work</h2>
            </div>
            <p className="heading-note">Academic and practical projects in software, systems, and applied AI.</p>
          </div>

          <div className="project-list">
            {projects.map((project) => {
              const expanded = expandedProject === project.id
              return (
                <article className={project.featured ? 'project featured' : 'project'} key={project.id}>
                  <button
                    className="project-summary"
                    type="button"
                    aria-expanded={expanded}
                    aria-controls={`${project.id}-details`}
                    onClick={() => setExpandedProject(expanded ? null : project.id)}
                  >
                    <span className="project-number">{project.index}</span>
                    <div className="project-title-block">
                      <p>{project.category}</p>
                      <h3>{project.title}</h3>
                      <span>{project.shortTitle}</span>
                    </div>
                    <span className="project-toggle" aria-hidden="true">{expanded ? '−' : '+'}</span>
                  </button>

                  <div
                    className={expanded ? 'project-details is-open' : 'project-details'}
                    id={`${project.id}-details`}
                    aria-hidden={!expanded}
                    inert={!expanded}
                  >
                    <div className="project-details-content">
                      <div className="project-preview" style={{ '--project-accent': project.accent } as CSSProperties}>
                        <div className="preview-window">
                          <div className="preview-bar">
                            <span /><span /><span />
                          </div>
                          <div className="preview-content">
                            <span className="preview-label">{project.title} interface</span>
                            <strong>{project.shortTitle}</strong>
                            <p>Project screenshot placeholder</p>
                          </div>
                        </div>
                      </div>
                      <div className="project-info">
                        <div className="project-description">
                          <p>{project.description}</p>
                          <div className="problem">
                            <span>Problem</span>
                            <p>{project.problem}</p>
                          </div>
                        </div>
                        <div className="project-facts">
                          <div>
                            <span>Role</span>
                            <p>{project.role}</p>
                          </div>
                          <div>
                            <span>Status</span>
                            <p>{project.status}</p>
                          </div>
                        </div>
                        <div className="feature-list">
                          <span>Key features</span>
                          <ul>
                            {project.features.map((feature) => <li key={feature}>{feature}</li>)}
                          </ul>
                        </div>
                        <div className="project-footer">
                          <div className="technology-list" aria-label="Technologies used">
                            {project.technologies.map((technology) => <span key={technology}>{technology}</span>)}
                          </div>
                          <div className="project-links">
                            {project.githubUrl ? (
                              <a href={project.githubUrl} target="_blank" rel="noreferrer">GitHub <ArrowIcon /></a>
                            ) : (
                              <span className="link-placeholder">GitHub link</span>
                            )}
                            {project.liveUrl ? (
                              <a href={project.liveUrl} target="_blank" rel="noreferrer">Live demo <ArrowIcon /></a>
                            ) : (
                              <span className="link-placeholder">Live demo</span>
                            )}
                          </div>
                        </div>
                        {project.id === 'forestlens' && (
                          <p className="project-note">
                            Prototype status: the trained identification model is not yet integrated into the mobile application.
                          </p>
                        )}
                        {project.id === 'arnisassess' && (
                          <p className="project-note">
                            Research status: no complete trained assessment model or validation result is claimed.
                          </p>
                        )}
                        {project.id === 'acnelyzer' && (
                          <p className="project-note">
                            Prototype status: model performance and clinical validation should not be inferred.
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
        </section>

        <section id="education" className="education section">
          <div className="section-heading">
            <p className="section-index">04 / Education</p>
            <h2>Academic background</h2>
          </div>
          <div className="education-layout">
            <div className="degree-card">
              <p className="degree-year">IN PROGRESS</p>
              <h3>Bachelor of Science in Computer Science</h3>
              <p>Biliran Province State University</p>
            </div>
            <div className="education-details">
              <div>
                <span>Relevant coursework</span>
                <p>[ADD COURSEWORK HERE]</p>
              </div>
              <div>
                <span>Thesis & research</span>
                <p>ForestLens: a hybrid CNN–Vision Transformer system for tree species identification.</p>
              </div>
              <div>
                <span>Academic achievements</span>
                <p>[ADD VERIFIED ACHIEVEMENTS HERE]</p>
              </div>
            </div>
          </div>
        </section>

        <section id="contact" className="contact section">
          <div className="contact-intro">
            <p className="section-index">05 / Contact</p>
            <h2>Let’s build something useful.</h2>
            <p>
              I’m open to project collaborations, academic opportunities, and conversations
              about software development.
            </p>
            <div className="contact-links">
              <a className="contact-email" href="mailto:morenojoshua729@gmail.com">
                <span>Email me directly</span>
                <strong>morenojoshua729@gmail.com</strong>
              </a>
              <nav className="social-links" aria-label="Social profiles">
                <a className="social-link" href="https://github.com/Pheww2x" target="_blank" rel="noreferrer" aria-label="GitHub" title="GitHub">
                  <SocialIcon name="github" />
                </a>
                <a className="social-link" href="https://www.linkedin.com/in/joshua-moreno-836263455" target="_blank" rel="noreferrer" aria-label="LinkedIn" title="LinkedIn">
                  <SocialIcon name="linkedin" />
                </a>
                <a className="social-link" href="https://www.facebook.com/JoshTGMPlayz" target="_blank" rel="noreferrer" aria-label="Facebook" title="Facebook">
                  <SocialIcon name="facebook" />
                </a>
                <a
                  className="social-link"
                  href="https://mail.google.com/mail/?view=cm&fs=1&to=morenojoshua729%40gmail.com"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Compose email to Joshua in Gmail"
                  title="Compose email in Gmail"
                >
                  <SocialIcon name="email" />
                </a>
              </nav>
            </div>
          </div>

          <form className="contact-form" onSubmit={handleSubmit} noValidate>
            <div className="form-row">
              <label>
                Name
                <input name="name" type="text" required placeholder="Your name" />
              </label>
              <label>
                Email
                <input name="email" type="email" required placeholder="you@example.com" />
              </label>
            </div>
            <label>
              Subject
              <input name="subject" type="text" required placeholder="Project or opportunity" />
            </label>
            <label>
              Message
              <textarea name="message" required rows={5} placeholder="Tell me about it" />
            </label>
            <button className="button button-primary" type="submit">
              Validate message <ArrowIcon />
            </button>
            {formFeedback && <p className="form-feedback" role="status">{formFeedback}</p>}
          </form>
        </section>
      </main>

      <footer>
        <p>© {currentYear} Joshua Moreno</p>
        <a href="#home">Back to top ↑</a>
      </footer>
    </div>
    <div className="click-particle-layer" aria-hidden="true">
      {clickParticles.map((particle) => (
        <span
          className={`click-particle click-particle-${particle.tone}`}
          key={particle.id}
          style={{
            left: particle.x,
            top: particle.y,
            '--particle-x': `${particle.dx}px`,
            '--particle-y': `${particle.dy}px`,
            '--particle-size': `${particle.size}px`,
          } as CSSProperties}
        />
      ))}
    </div>
    </>
  )
}

export default App
