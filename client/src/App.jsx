import React from "react";
import { Routes, Route, NavLink } from "react-router-dom";
import Home from "./pages/Home.jsx";
import About from "./pages/About.jsx";
import Admin from './pages/Admin.jsx'

export default function App() {
  return (
    <div className="app-bg">
      <header className="sticky-nav">
        <div className="container nav-container">
          <span className="brand">manneee</span>
          <nav>
            <NavLink
              to="/"
              className={({ isActive }) =>
                isActive ? "nav-link active" : "nav-link"
              }
              end
            >
              Home
            </NavLink>
            <NavLink
              to="/about"
              className={({ isActive }) =>
                isActive ? "nav-link active" : "nav-link"
              }
            >
              About
            </NavLink>
          </nav>
        </div>
      </header>
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/admin" element={<Admin />} />
        </Routes>
      </main>
      <footer className="footer">
        <div className="container footer-content">
          <nav className="footer-links">
            <NavLink to="/" className="footer-link">
              Home
            </NavLink>
            <NavLink to="/about" className="footer-link">
              About
            </NavLink>
          </nav>
          <div className="footer-meta">
            <span>
              &copy; {new Date().getFullYear()} manneee
            </span>
            <span className="footer-trim" />
          </div>
        </div>
      </footer>
    </div>
  );
}