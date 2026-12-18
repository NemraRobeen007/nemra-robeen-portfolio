import { useEffect, useState } from 'react';
import './App.css';

const projects = [
  { n: '01', title: 'Car Racing Game', type: 'C++ · Completed academic project', desc: 'A console-based racing game applying C++ fundamentals and logical problem-solving.', tags: ['C++', 'Programming fundamentals'] },
  { n: '02', title: 'CyberGuard', type: 'React · In development', desc: 'A cybersecurity-focused web project intended to support website security awareness and provide accessible security information.', tags: ['React', 'Web development'], live: 'In development' },
  { n: '03', title: 'Student Record System', type: 'Academic project', desc: 'A programming project focused on organizing and managing student record information.', tags: ['Programming', 'Record management'] },
  { n: '04', title: 'Bank Management System', type: 'Academic / practice project', desc: 'A practice project based on banking operations and basic record-management concepts.', tags: ['Programming', 'Basic banking operations'] },
  { n: '05', title: 'Karak Link', type: 'Business plan · Team project', desc: 'A proposed local-services platform connecting people with service providers in the Karak area. Team role: Technology & App Development.', tags: ['Business planning', 'Team project'] },
];

const skills = [
  ['C++', 'Programming fundamentals'],
  ['React', 'Web project development'],
  ['Canva', 'Presentation design'],
  ['Teamwork', 'Collaborative project work'],
  ['Problem-solving', 'Practical approach'],
  ['Communication', 'Team collaboration'],
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [typed, setTyped] = useState('');
  const roles = ['BS Computer Science Student', 'Aspiring Software Developer', 'Interested in Web Technologies'];

  useEffect(() => {
    let roleIndex = 0, charIndex = 0, deleting = false, timer;
    const tick = () => {
      const current = roles[roleIndex];
      setTyped(current.slice(0, charIndex));
      if (!deleting && charIndex < current.length) charIndex++;
      else if (!deleting) { deleting = true; timer = setTimeout(tick, 1150); return; }
      else if (charIndex > 0) charIndex--;
      else { deleting = false; roleIndex = (roleIndex + 1) % roles.length; }
      timer = setTimeout(tick, deleting ? 38 : 78);
    };
    timer = setTimeout(tick, 400);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const nodes = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    nodes.forEach(node => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  const closeMenu = () => setMenuOpen(false);
  const email = 'nemrarobeen56@gmail.com';
  const phone = '+923490951480';

  return (
    <div className="site-shell">
      <div className="scroll-progress" />
      <header className="navbar">
        <a className="brand" href="#home" onClick={closeMenu}><span>N</span>emra<span className="brand-dot">.</span></a>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen ? '×' : '☰'}</button>
        <nav className={menuOpen ? 'nav-links open' : 'nav-links'}>
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#education" onClick={closeMenu}>Education</a>
          <a href="#skills" onClick={closeMenu}>Skills</a>
          <a href="#projects" onClick={closeMenu}>Projects</a>
          <a href="#contact" onClick={closeMenu}>Contact</a>
        </nav>
        <a className="nav-cta" href="#contact">Let's connect <span>↗</span></a>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy reveal">
            <div className="eyebrow"><i /> COMPUTER SCIENCE &amp; ARTIFICIAL INTELLIGENCE</div>
            <p className="hello">HELLO, I'M</p>
            <h1 className="hero-name">Nemra <span>Robeen</span><b className="name-star">✳</b></h1>
            <div className="role-line"><span>{typed}</span><i className="typing-cursor">|</i></div>
            <p className="hero-description">A Computer Science undergraduate interested in practical programming, web development, and creative digital solutions. I enjoy learning through hands-on projects and collaborative work.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">Explore my work <span>↗</span></a>
              <a className="button button-outline" href="https://pk.linkedin.com/in/nemra-robeen-8255aa336" target="_blank" rel="noreferrer">LinkedIn profile ↗</a>
            </div>
            <div className="quick-contact">
              <a href={`mailto:${email}`}>✉ {email}</a>
              <span>⌖ Karak, Pakistan</span>
            </div>
          </div>
          <div className="hero-visual reveal">
            <div className="orbit orbit-a" /><div className="orbit orbit-b" />
            <div className="photo-frame"><div className="photo-topline"><span>PORTFOLIO / 2026</span><span>01 — 05</span></div><img src="/profile.jpeg" alt="Portrait of Nemra Robeen" /><div className="photo-caption"><span>CREATIVE MIND</span><span>✦</span><span>TECH ENTHUSIAST</span></div></div>
            <div className="float-chip chip-top"><span>✦</span> Curious learner</div>
            <div className="float-chip chip-bottom"><b>02</b><span>Second prize<br/>Karak Link</span></div>
            <div className="vertical-note">NEMRA ROBEEN · PERSONAL PORTFOLIO</div>
          </div>
          <a className="scroll-cue" href="#about"><span /> SCROLL TO EXPLORE</a>
        </section>

        <section className="about section-wrap" id="about">
          <div className="section-heading reveal"><span>01 / PROFILE</span><h2>A little <em>about me.</em></h2></div>
          <div className="about-grid">
            <div className="about-mark reveal"><span>NR</span><small>LEARN · BUILD · GROW</small></div>
            <div className="about-text reveal"><p className="large-copy">I am a motivated <em>BS Computer Science</em> student with an interest in software development, web technologies and practical problem-solving.</p><p>My experience includes academic programming projects, a React-based project in development, and team-based business planning. I enjoy learning new technologies, working with others and presenting ideas clearly.</p><div className="about-tags"><span>Creative presentation design</span><span>Willingness to learn</span><span>Team collaboration</span></div></div>
          </div>
        </section>

        <section className="education section-wrap" id="education">
          <div className="section-heading reveal"><span>02 / EDUCATION</span><h2>My learning <em>journey.</em></h2></div>
          <article className="education-card reveal"><div className="edu-icon">✧</div><div className="edu-main"><span className="edu-label">UNDERGRADUATE · 5TH SEMESTER</span><h3>BS Computer Science</h3><h4>Khushal Khan Khattak University, Karak</h4><p>Department of Computer Science and Artificial Intelligence</p></div><div className="edu-year">BS<br/><b>CS</b></div></article>
        </section>

        <section className="skills section-wrap" id="skills">
          <div className="section-heading reveal"><span>03 / CORE SKILLS</span><h2>What I <em>bring.</em></h2></div>
          <div className="skills-grid">{skills.map(([name, detail], i) => <article className="skill-card reveal" style={{'--delay': `${i * 75}ms`}} key={name}><span className="skill-index">0{i + 1}</span><div className="skill-symbol">✳</div><h3>{name}</h3><p>{detail}</p></article>)}</div>
          <p className="skills-note reveal">My current skills are grounded in academic work, practical projects and a willingness to keep learning.</p>
        </section>

        <section className="projects section-wrap" id="projects">
          <div className="section-heading reveal"><span>04 / SELECTED WORK</span><h2>Projects &amp; <em>practice.</em></h2><p>A selection of academic, personal and team-based work.</p></div>
          <div className="project-list">{projects.map(project => <article className="project-row reveal" key={project.n}><div className="project-number">{project.n}</div><div className="project-info"><span>{project.type}</span><h3>{project.title}</h3><p>{project.desc}</p><div className="project-tags">{project.tags.map(tag => <small key={tag}>{tag}</small>)}</div></div><div className="project-arrow">{project.live ? <span>{project.live}</span> : '↗'}</div></article>)}</div>
        </section>

        <section className="achievement section-wrap" id="achievement">
          <div className="achievement-panel reveal"><div className="award-orbit">✧</div><div><span className="achievement-kicker">RECOGNITION / TEAM ACHIEVEMENT</span><h2>Second prize.<br/><em>Shared success.</em></h2><h3>Karak Link — Business Plan Competition</h3><p>Participated as part of a team and secured 2nd prize. Team role: Technology &amp; App Development.</p></div><div className="award-number">02<span>ND</span></div></div>
        </section>

        <section className="contact section-wrap" id="contact">
          <div className="section-heading reveal"><span>05 / GET IN TOUCH</span><h2>Let's start a <em>conversation.</em></h2><p>Thank you for taking the time to review my portfolio.</p></div>
          <div className="contact-grid reveal"><a href={`mailto:${email}`} className="contact-item"><span>✉</span><small>EMAIL</small><b>{email}</b><i>↗</i></a><a href={`tel:${phone}`} className="contact-item"><span>⌕</span><small>PHONE</small><b>+92 349 0951480</b><i>↗</i></a><a href="https://pk.linkedin.com/in/nemra-robeen-8255aa336" target="_blank" rel="noreferrer" className="contact-item"><span>in</span><small>LINKEDIN</small><b>View LinkedIn profile</b><i>↗</i></a><div className="contact-item location-item"><span>⌖</span><small>LOCATION</small><b>Karak, Khyber Pakhtunkhwa, Pakistan</b></div></div>
        </section>
      </main>
      <footer className="footer"><a className="brand" href="#home"><span>N</span>emra<span className="brand-dot">.</span></a><p>Designed with purpose · © {new Date().getFullYear()} Nemra Robeen</p><a href="#home">BACK TO TOP ↑</a></footer>
    </div>
  );
}

export default App;
