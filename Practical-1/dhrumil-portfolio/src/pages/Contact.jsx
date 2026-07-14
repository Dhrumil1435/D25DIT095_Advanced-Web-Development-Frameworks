import { useState } from "react";

function Contact() {

    const [message, setMessage] = useState("");

    const [showHelp, setShowHelp] = useState(false);

    return (

        <div>

            <h1>Contact</h1>

            <input
                type="text"
                placeholder="Enter Message"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
            />

            <p>{message}</p>

            <button
                onClick={() => setShowHelp(!showHelp)}
            >
                Toggle Help
            </button>

            {showHelp && <p>Enter your message above.</p>}

        </div>

    );

}

export default Contact;