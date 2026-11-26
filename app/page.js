import Link from "next/link";

export default function Home() {
  return (
    <main>
      <nav className="navbar">
        <h2>Skill<span>Bridge.</span></h2>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#features">Features</a>
        </div>

        <Link href="/login" className="nav-btn">
  Get Started →
</Link>
      </nav>

      <section className="hero" id="home">
        <div className="hero-content">
          <p className="tag">PMKVY • SKILL DEVELOPMENT</p>

          <h1>
            Discover Your Skills.
            <br />
            <span>Unlock Your Future.</span>
          </h1>

          <p className="description">
            Identify your skill gaps, explore career opportunities
            and discover the right learning path to become job-ready.
          </p>

          <div className="hero-buttons">
            <button className="primary-btn">
              Analyze My Skills →
            </button>

            <button className="secondary-btn">
              Explore Features
            </button>
          </div>
        </div>

        <div className="hero-card">
          <p className="card-label">YOUR CAREER OVERVIEW</p>
          <h2>Skill Analysis</h2>

          <div className="score">
            <h1>72%</h1>
            <span>Skill Readiness</span>
          </div>

          <div className="progress">
            <div></div>
          </div>

          <p className="card-bottom">
            You're making progress. Keep learning!
          </p>
        </div>
      </section>

      <section className="features" id="features">
        <p className="tag">WHAT WE OFFER</p>
        <h2>Everything you need to grow</h2>

        <div className="feature-grid">
          <div className="feature-card">
            <h3>01. Skill Assessment</h3>
            <p>Evaluate your existing skills and proficiency.</p>
          </div>

          <div className="feature-card">
            <h3>02. Gap Analysis</h3>
            <p>Identify the skills you need to improve.</p>
          </div>

          <div className="feature-card">
            <h3>03. Learning Paths</h3>
            <p>Discover learning recommendations for your career.</p>
          </div>
        </div>
      </section>

      <footer>
        <h2>SkillBridge.</h2>
        <p>Empowering learners. Building skilled futures.</p>
        <p>© 2026 SkillBridge | PMKVY Skill Gap Analyzer</p>
      </footer>
    </main>
  );
}

