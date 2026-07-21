import { useState } from "react";
import Footer from "../components/Footer";

function Contact() {
  const [message, setMessage] = useState("");
  const [showHelp, setShowHelp] = useState(false);

  return (
    <div className="page-wrapper">
      <div className="content-container">
        <div className="contact-card">
          <h2>Contact</h2>

          <div className="form-group">
            <label className="form-label" htmlFor="msg-input">Message:</label>
            <input
              id="msg-input"
              type="text"
              className="form-input"
              placeholder="Enter Message"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            />
            <p className="char-count">Character count: {message.length}</p>
          </div>

          <div className="live-output">
            <strong>Live Input Preview:</strong>
            <p>{message || "Type something above to see live preview..."}</p>
          </div>

          <button
            className="toggle-btn"
            onClick={() => setShowHelp(!showHelp)}
          >
            Toggle Help
          </button>

          {showHelp && (
            <p className="help-text">
              Enter your message above. The text will update in real time as you type.
            </p>
          )}
        </div>
      </div>

      <Footer email="dhrumil@example.com" />
    </div>
  );
}

export default Contact;