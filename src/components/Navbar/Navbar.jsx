import { useState } from "react";
import "./Navbar.css"; 

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const navItems = ["Features", "Pricing", "Docs", "Blog", "FAQ"];

  return (
    <nav className="navbar">
      <div className="navbar-container">
       
        <h1 className="logo">ChatGPT</h1>

      
      <ul className={`nav-items ${open ? "mobile-open" : ""}`}>
  {navItems.map((item, i) => (
    <li key={i}>
      <a href="https://openai.com/" target="_blank" rel="noopener noreferrer">
        {item}
      </a>
    </li>
  ))}
 

        </ul>

       
        <div className="hamburger" onClick={() => setOpen(!open)}>
          <div className={open ? "line line1 rotate1" : "line"}></div>
          <div className={open ? "line line2 fade" : "line"}></div>
          <div className={open ? "line line3 rotate2" : "line"}></div>
        </div>

       
   <button
  className="cta"
  onClick={() => window.open("https://chatgpt.com/", "_blank")}
>
  Try Now
</button>
        
      </div>
    </nav>
  );
}