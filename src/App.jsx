import React from 'react'
import resume from './data/resume'

const groups = [
  { title: 'Backend & APIs', items: ['Python', 'Django', 'Django REST Framework', 'Django ORM', 'REST APIs'] },
  { title: 'Data & fundamentals', items: ['SQL', 'SQLite', 'Database Management', 'Data Structures & Algorithms', 'Object-Oriented Programming'] },
  { title: 'Development tools', items: ['JavaScript', 'Git', 'GitHub', 'Postman', 'VS Code'] }
]
const profiles = [
  ['GitHub', resume.contact.github], ['LinkedIn', resume.contact.linkedin],
  ['LeetCode', resume.codingProfiles.leetCode], ['GeeksforGeeks', resume.codingProfiles.geeksForGeeks],
  ['HackerRank', resume.codingProfiles.hackerRank]
]

function ExternalLink({ href, children, className = '' }) {
  return <a className={className} href={href} target="_blank" rel="noreferrer">{children} <span aria-hidden="true">↗</span></a>
}

function SectionTitle({ number, eyebrow, title, text }) {
  return <div className="section-heading">
    <div><span className="eyebrow"><span>{number}</span> / {eyebrow}</span><h2>{title}</h2></div>
    {text && <p>{text}</p>}
  </div>
}

function Project({ project }) {
  return <article className="project-card">
    <div className="project-content">
      <span className="label"><span className="status-dot" /> FEATURED PROJECT · BACKEND</span>
      <h3>{project.title}<span>_</span></h3>
      <div className="project-description">{project.description.split(/(?<=[.!?])\s+/).map((sentence, i) => <p key={i}>{sentence}</p>)}</div>
      <div className="tags">{project.stack.split(',').map(item => <span key={item}>{item.trim()}</span>)}</div>
      <ExternalLink className="button button-primary" href={project.url}>View GitHub repository</ExternalLink>
    </div>
    <div className="project-visual" aria-label="Illustration of WatchMate API architecture">
      <div className="terminal-top"><div className="terminal-dots"><i/><i/><i/></div><span>watchmate / API</span><span>DRF</span></div>
      <div className="architecture">
        <div className="arch-node"><span>01</span><strong>Client request</strong><small>REST / JSON</small></div><div className="arch-connector">↓</div>
        <div className="arch-node accent-node"><span>02</span><strong>Django REST Framework</strong><small>Authentication · Permissions · Serializers</small></div><div className="arch-connector">↓</div>
        <div className="arch-node"><span>03</span><strong>Django ORM</strong><small>SQLite · Models</small></div>
      </div>
      <div className="terminal-bottom"><span className="status-dot"/> API architecture <span>Illustration</span></div>
    </div>
  </article>
}

export default function App() {
  const { education, experience = [] } = resume
  const skills = new Set(resume.skills)
  const shown = new Set(groups.flatMap(group => group.items))
  return <div className="portfolio">
    <header className="site-header"><nav className="shell nav" aria-label="Main navigation">
      <a href="#home" className="brand"><span className="brand-mark">TS<span>.</span></span><span>TUSHAR<span className="brand-sub"> SHARMA</span></span></a>
      <div className="nav-links"><a href="#projects">Work</a><a href="#skills">Skills</a><a href="#experience">Experience</a><a href="#contact">Contact</a></div>
      <ExternalLink href={resume.contact.github} className="nav-github">GitHub</ExternalLink>
    </nav></header>

    <main className="shell" id="home">
      <section className="hero">
        <div className="hero-copy">
          <div className="availability"><span className="status-dot"/> B.TECH AIML &nbsp; / &nbsp; CLASS OF 2027</div>
          <p className="hero-kicker">HELLO, I AM</p>
          <h1>Tushar<br/><span>Sharma<span className="hero-period">.</span></span></h1>
          <h2>Backend-focused <span>software engineer</span></h2>
          <p className="hero-summary">{resume.summary}</p>
          <div className="actions"><a className="button button-primary" href="#projects">Explore my work <span>↓</span></a><a className="button button-outline" href="#contact">Get in touch <span>↗</span></a></div>
          <div className="hero-social">{profiles.slice(0,3).map(([label,url]) => <ExternalLink key={label} href={url}>{label}</ExternalLink>)}</div>
        </div>
        <div className="hero-art" aria-label="Backend engineering illustration">
          <div className="art-grid"/>
          <div className="terminal-top"><div className="terminal-dots"><i/><i/><i/></div><span>developer.py</span><span>01</span></div>
          <div className="code-body">
            <div className="code-comment"># Focused on backend engineering</div>
            <div><span className="code-purple">class</span> <span className="code-blue">Developer</span>:</div>
            <div>&nbsp;&nbsp;name = <span className="code-green">"Tushar Sharma"</span></div>
            <div>&nbsp;&nbsp;language = <span className="code-green">"Python"</span></div>
            <div>&nbsp;&nbsp;framework = <span className="code-green">"Django"</span></div>
            <div>&nbsp;&nbsp;focus = [</div>
            <div>&nbsp;&nbsp;&nbsp;&nbsp;<span className="code-green">"REST APIs"</span>,</div>
            <div>&nbsp;&nbsp;&nbsp;&nbsp;<span className="code-green">"Databases"</span>,</div>
            <div>&nbsp;&nbsp;&nbsp;&nbsp;<span className="code-green">"Problem solving"</span></div>
            <div>&nbsp;&nbsp;]</div>
          </div>
          <div className="art-footer"><div className="mini-badge"><span>PY</span> Python</div><span className="terminal-status"><span className="status-dot"/> Building & learning</span></div>
        </div>
      </section>

      <section aria-label="Highlights" className="stats">
        <div><strong>170<span>+</span></strong><p>DSA problems solved</p></div>
        <div><strong>2027<span>.</span></strong><p>Graduation year</p></div>
        <div><strong>DRF<span>.</span></strong><p>Backend & API development</p></div>
      </section>

      <section id="projects" className="block"><SectionTitle number="01" eyebrow="SELECTED WORK" title="Projects." text="Practical projects that turn programming concepts into working applications."/>
        {resume.projects.map(project => <Project key={project.title} project={project}/>)}
      </section>

      <section id="skills" className="block"><SectionTitle number="02" eyebrow="TECHNICAL TOOLKIT" title="What I work with." text="A backend-first stack with strong computer science fundamentals."/>
        <div className="skills-grid">{groups.map((group, i) => <article className="panel skill-panel" key={group.title}><span className="panel-index">0{i+1}</span><h3>{group.title}</h3><div className="tags">{group.items.filter(item => skills.has(item)).map(item => <span key={item}>{item}</span>)}</div></article>)}
          {resume.skills.some(item => !shown.has(item)) && <article className="panel skill-panel"><h3>Other skills</h3><div className="tags">{resume.skills.filter(item => !shown.has(item)).map(item => <span key={item}>{item}</span>)}</div></article>}
        </div>
      </section>

      <section id="experience" className="block"><SectionTitle number="03" eyebrow="MY JOURNEY" title="Experience & education."/>
        <div className="journey-grid">
          {experience.map(item => <article className="panel journey" key={item.company}><div className="label">EXPERIENCE <span>{item.years}</span></div><h3>{item.role}</h3><p className="company">{item.company}</p><ul>{item.responsibilities.map(text => <li key={text}>{text}</li>)}</ul><div className="tags">{item.stack.split(',').map(s => <span key={s}>{s.trim()}</span>)}</div></article>)}
          <article className="panel journey"><div className="label">EDUCATION <span>{education.college.years}</span></div><h3>{education.college.name}</h3><p className="company">{education.college.degree}</p><div className="education-detail"><strong>{education.college.cgpa}/10</strong><span>Current CGPA</span></div><div className="school"><strong>{education.school.name}</strong><p>{education.school.details}</p></div></article>
        </div>
      </section>

      <section id="achievements" className="block"><SectionTitle number="04" eyebrow="PROBLEM SOLVING" title="Always learning."/>
        <div className="achievement-grid"><article className="panel achievement-card"><div className="label">MILESTONES</div><ul>{resume.achievements.map((achievement, i) => <li key={i}><span>0{i+1}</span><p>{achievement}</p></li>)}</ul></article><article className="panel profile-card"><div className="label">CODING PROFILES</div>{profiles.slice(2).map(([label,url]) => <ExternalLink key={label} href={url}>{label}</ExternalLink>)}</article></div>
      </section>

      <section id="contact" className="contact-panel"><div><span className="eyebrow">05 / GET IN TOUCH</span><h2>Let's build<br/><span>something.</span></h2><p>Interested in full-time software engineering and backend development opportunities.</p></div><div className="contact-actions"><a className="button button-primary" href={'mailto:' + resume.contact.email}>Email me <span>↗</span></a><a className="button button-outline" href={'tel:' + resume.contact.phone.replace(/[^+\d]/g, '')}>Call me <span>↗</span></a><div className="contact-details"><a href={'mailto:' + resume.contact.email}>{resume.contact.email}</a><a href={'tel:' + resume.contact.phone.replace(/[^+\d]/g, '')}>{resume.contact.phone}</a></div></div></section>
    </main>
    <footer className="shell site-footer"><span>© {new Date().getFullYear()} {resume.name}</span><span>Built with React & Vite <span className="footer-dot">·</span> <a href="#home">Back to top ↑</a></span></footer>
  </div>
}
