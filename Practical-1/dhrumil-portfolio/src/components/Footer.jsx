import React from "react";

function Footer({ email = "dhrumil@example.com" }) {
  return (
    <footer className="footer">
      <p>Email: {email}</p>
      <p>© {new Date().getFullYear()} Dhrumil Rana</p>
    </footer>
  );
}

export default Footer;