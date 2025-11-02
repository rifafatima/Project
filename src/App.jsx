import { useState } from 'react'
import { Link, Outlet } from 'react-router-dom'
import "./Home.css";
import { useNavigate } from "react-router-dom";

function App() {

  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <>
    <nav className="navbar">
      <div className="nav-logo">MindCare</div>

      <div className={`nav-links ${menuOpen ? "open" : ""}`}>
        <Link className="item" to="/" onClick={() => setMenuOpen(false)}>
          Home
        </Link>
        <Link className="item" to="/survey" onClick={() => setMenuOpen(false)}>
          Assess
        </Link>
        <Link className="item" to="/article" onClick={() => setMenuOpen(false)}>
          Read
        </Link>
      </div>

      <button className="nav-toggle" onClick={() => setMenuOpen(!menuOpen)}>
        ☰
      </button>
    </nav>
    <Outlet />
    </>
  )
}

export default App;


