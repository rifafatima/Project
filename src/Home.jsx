import { useState } from 'react'
import { Link, Outlet } from 'react-router-dom'
import "./Home.css";
import { useNavigate } from "react-router-dom";
import image from './assets/icon.jpg';

function Home() {

  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <>
      <div className="home">
      <section className="hero">
        <div className="hero-text">
          <h1>Take Care of Your Mind</h1>
          <p>
            Your mental well-being matters. MindCare helps you understand,
            track, and improve your emotional health through self-assessments
            and guided insights.
          </p>
          <button className="cta-btn" onClick={() => navigate("/survey")}>Start Assessment</button>
        </div>
        <img
          className="hero-img"
          src={image}
          alt="mental health illustration"
        />
      </section>

      <section id="about" className="about">
        <h2>Why Mental Health Matters</h2>
        <p>
          Mental health affects how we think, feel, and act. It determines how
          we handle stress, relate to others, and make choices. Taking time to
          assess and care for your mental well-being is essential to living a
          balanced, fulfilling life.
        </p>
      </section>

      <section id="services" className="services">
        <h2>Self-Assessment Tools</h2>
        <div className="service-grid">
          <div className="card">
            <h3>PHQ-9</h3>
            <p>
              A simple questionnaire to screen, diagnose, and measure the
              severity of depression symptoms.
            </p>
          </div>
          <div className="card">
            <h3>MDI</h3>
            <p>
              The Major Depression Inventory helps you understand your emotional
              patterns and mood over time.
            </p>
          </div>
        </div>
      </section>

      <section id="resources" className="resources">
        <h2>Helpful Resources</h2>
        <ul>
          <li>
            <a href="https://www.healthline.com/health/mindfulness-tricks-to-reduce-anxiety" target="_blank">Coping with Anxiety – Mindfulness Techniques</a>
          </li>
          <li>
            <a href="https://positivepsychology.com/journaling-prompts/" target="_blank">Daily Journal Prompts for Emotional Wellness</a>
          </li>
          <li>
            <a href="https://www.mentalhealth.gov/basics/what-is-mental-health" target="_blank">Understanding Depression and How to Seek Help</a>
          </li>
        </ul>
      </section>

      <footer className="footer">
        <p>© {new Date().getFullYear()} MindCare. All rights reserved.</p>
      </footer>
    </div>
    </>
  )
}

export default Home;


