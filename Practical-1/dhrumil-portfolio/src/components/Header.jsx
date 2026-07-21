import React from "react";

function Header({ name = "Dhrumil Rana", color = "darkblue" }) {
  return (
    <header className="header-hero" style={{ borderColor: color }}>
      <h1>{name}</h1>
      <p className="header-subtitle">Student Portfolio & Full Stack Developer</p>
    </header>
  );
}

export default Header;