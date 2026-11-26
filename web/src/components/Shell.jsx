import { NavLink } from "react-router-dom";
import { useState } from "react";

const links = [
  { to: "/", label: "Overview", end: true },
  { to: "/analytics", label: "Analytics" },
  { to: "/methodology", label: "Methodology" },
];

export function TopNav() {
  const [open, setOpen] = useState(false);
  return (
    <header className="nav">
      <div className="nav-inner">
        <NavLink to="/" className="wordmark" onClick={() => setOpen(false)}>
          CDM Triage
        </NavLink>
        <nav className={open ? "nav-links open" : "nav-links"}>
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              onClick={() => setOpen(false)}
            >
              {link.label}
            </NavLink>
          ))}
          <NavLink to="/analytics" className="btn btn-primary" onClick={() => setOpen(false)}>
            View results
          </NavLink>
        </nav>
        <button className="menu-btn" type="button" onClick={() => setOpen((v) => !v)} aria-expanded={open}>
          {open ? "Close" : "Menu"}
        </button>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="site">
      <div className="footer-grid">
        <div>
          <div className="footer-brand">CDM Triage</div>
          <p>Minor project, Department of ECE, Maharaja Surajmal Institute of Technology. November 2026.</p>
          <p>Analyst triage aid. Physics propagation and a human sign-off remain required before any maneuver.</p>
        </div>
        <div>
          <h4>Report</h4>
          <a href="#findings">Findings</a>
          <a href="#pipeline">Pipeline</a>
          <NavLink to="/analytics">Hold-out metrics</NavLink>
          <NavLink to="/methodology">Conclusions</NavLink>
        </div>
        <div>
          <h4>Dataset</h4>
          <p>ESA Kelvins, 2015–2019</p>
          <p>103 CDM attributes</p>
          <p>1,659 hold-out events</p>
          <p>13 high-risk cases</p>
        </div>
        <div>
          <h4>Model</h4>
          <p>XGBoost + training-only SMOTE</p>
          <p>F2 threshold 0.15</p>
          <p>main.py batch runner</p>
          <p>FastAPI /predict</p>
        </div>
        <div>
          <h4>Team</h4>
          <p>Aryan Kumar</p>
          <p>Dhruv Sahoo</p>
          <p>Kunal Vashisht</p>
          <p>Supervisor: Ms. Anjali Baliyan</p>
        </div>
      </div>
    </footer>
  );
}
