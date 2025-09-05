import {
    Github,
    Twitter,
    Linkedin,
    Facebook,
    Instagram,
  } from "lucide-react";

  import "./footer.css"
  
  export default function Footer() {
    return (
      <footer className="footer">
        <div className="footer-container">
          {/* Brand */}
          <div className="footer-brand">
            <h2>📚 MyBookshelf</h2>
            <p>Your personal digital library.</p>
          </div>
  
          {/* Links */}
          <div className="footer-links">
            <h3>Quick Links</h3>
            <ul>
              <li><a href="/">Home</a></li>
              <li><a href="/about">About</a></li>
              <li><a href="/contact">Contact</a></li>
              <li><a href="/privacy">Privacy Policy</a></li>
              <li><a href="/terms">Terms of Service</a></li>
            </ul>
          </div>
  
          {/* Socials */}
          <div className="footer-socials">
            <h3>Follow Us</h3>
            <div className="social-icons">
              <a href="https://facebook.com" target="_blank" rel="noreferrer">
                <Facebook size={20} />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noreferrer">
                <Instagram size={20} />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noreferrer">
                <Twitter size={20} />
              </a>
              <a href="https://github.com" target="_blank" rel="noreferrer">
                <Github size={20} />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noreferrer">
                <Linkedin size={20} />
              </a>
            </div>
          </div>
  
          {/* App Download */}
          <div className="footer-apps">
            <h3>Get the App</h3>
            <div className="app-buttons">
              <a
                href="https://play.google.com/store"
                target="_blank"
                rel="noreferrer"
              >
                <img
                  src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg"
                  alt="Google Play"
                />
              </a>
              <a
                href="https://www.apple.com/app-store/"
                target="_blank"
                rel="noreferrer"
              >
                <img
                  src="https://developer.apple.com/assets/elements/badges/download-on-the-app-store.svg"
                  alt="App Store"
                />
              </a>
            </div>
          </div>
        </div>
  
        {/* Bottom bar */}
        <div className="footer-bottom">
          <p>
            © {new Date().getFullYear()} MyBookshelf. All rights reserved.
          </p>
        </div>
      </footer>
    );
  }
  