const { useState } = React;

function Header() {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <div className="brand">Deepthi Bandaru</div>
        <nav className="nav">
          <a href="#about">About</a>
          <a href="#projects">Projects</a>
          <a href="#skills">Skills</a>
          <a href="#experience">Experience</a>
          <a href="#contact" className="cta">Contact</a>
        </nav>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero">
      <div className="container hero-inner">
        <div className="hero-copy">
          <h1>Hi — I'm Deepthi. I build delightful Angular apps.</h1>
          <p className="lead">Front-end engineer focused on accessible, high-performance web applications using Angular, TypeScript and modern tooling.</p>

          <ul className="hero-features">
            <li>Angular · TypeScript · RxJS</li>
            <li>NgRx · NestJS · Cloud</li>
            <li>Design systems & accessibility</li>
          </ul>

          <div className="hero-actions">
            <a className="btn btn-primary" href="#projects">View Projects</a>
            <a className="btn btn-outline" href="#contact">Get in Touch</a>
          </div>
        </div>

        <div className="hero-media">
          <div className="laptop-shell">
            <img src="../angular-portfolio-app/assets/images/aurora/hero-kv.webp" alt="Hero" />
          </div>
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="features container">
      <h2>About</h2>
      <div className="feature-grid">
        <article>
          <h3>Bio</h3>
          <p>I'm an engineer specializing in Angular applications, building resilient UI, accessible components and delightful UX.</p>
        </article>
        <article>
          <h3>Contact</h3>
          <p>Based in the US. Open to roles and freelance. Links: <a href="#">LinkedIn</a> · <a href="#">GitHub</a></p>
        </article>
        <article>
          <h3>Focus Areas</h3>
          <p>Frontend architecture, performance, testing, and design systems.</p>
        </article>
        <article>
          <h3>Availability</h3>
          <p>Available for contract and full-time engagements.</p>
        </article>
      </div>
    </section>
  );
}

function Projects() {
  const items = [
    { title: 'Project Atlas', img: '../angular-portfolio-app/assets/images/aurora/view1.jpg', tech: 'Angular · NgRx · D3' },
    { title: 'Notes App', img: '../angular-portfolio-app/assets/images/aurora/view2.jpg', tech: 'Angular · WebSocket' },
    { title: 'Portfolio CMS', img: '../angular-portfolio-app/assets/images/aurora/view3.jpg', tech: 'Angular · SSG' },
    { title: 'Design System', img: '../angular-portfolio-app/assets/images/aurora/view4.jpg', tech: 'TypeScript · Storybook' }
  ];

  return (
    <section id="projects" className="specs container">
      <h2>Selected Projects</h2>
      <div className="project-grid">
        {items.map((p) => (
          <article className="project-card" key={p.title}>
            <img src={p.img} alt={p.title} />
            <div className="project-body">
              <h4>{p.title}</h4>
              <p>Short summary for {p.title} demonstrating tech and approach.</p>
              <div className="tech">{p.tech}</div>
              <div className="project-links"><a className="btn btn-outline" href="#">Code</a><a className="btn btn-primary" href="#">Live</a></div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function Skills() {
  const skills = ['Angular','TypeScript','RxJS','NgRx','NestJS','PostgreSQL','AWS','Accessibility'];
  return (
    <section id="skills" className="gallery container">
      <h2>Skills</h2>
      <div className="skill-list">
        {skills.map(s => <span className="chip" key={s}>{s}</span>)}
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section id="experience" className="gallery container">
      <h2>Experience</h2>
      <div className="timeline">
        <div className="timeline-item">
          <div className="timeline-date">2022–Present</div>
          <div className="timeline-body"><strong>Frontend Engineer</strong> — Acme Corp<br/>Improved performance and accessibility for customer-facing apps.</div>
        </div>
        <div className="timeline-item">
          <div className="timeline-date">2019–2022</div>
          <div className="timeline-body"><strong>Software Engineer</strong> — Widget Labs<br/>Built analytics dashboards and component libraries.</div>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const [status, setStatus] = useState('');
  const handleSubmit = (e) => {
    e.preventDefault();
    const f = new FormData(e.target);
    const payload = { name: f.get('name'), email: f.get('email'), message: f.get('message') };
    console.log('Contact', payload);
    setStatus('Message sent — thank you!');
    e.target.reset();
    setTimeout(()=>setStatus(''),4000);
  };
  return (
    <section id="contact" className="buy container">
      <div className="buy-inner contact-inner">
        <div>
          <h2>Contact Me</h2>
          <p className="price">Interested in working together? Send a message.</p>
        </div>
        <form onSubmit={handleSubmit} className="contact-form" aria-label="Contact form">
          <input name="name" placeholder="Your name" required />
          <input name="email" type="email" placeholder="Your email" required />
          <textarea name="message" rows="4" placeholder="How can I help?" required />
          <div className="form-actions"><button className="btn btn-primary" type="submit">Send</button><span id="contactStatus">{status}</span></div>
        </form>
      </div>
    </section>
  );
}

function Footer(){
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div>© Deepthi Bandaru</div>
        <div className="footer-links">
          <a href="#">Support</a>
          <a href="#">Privacy</a>
        </div>
      </div>
    </footer>
  );
}

function App(){
  return (
    <div>
      <Header />
      <main>
        <Hero />
        <About />
        <Projects />
        <Skills />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
