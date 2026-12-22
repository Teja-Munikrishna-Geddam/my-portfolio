import React from 'react';
import facebook from '../img/facebook.png';
import gmail from '../img/gmail.png';
import insta from '../img/insta.png';
import linkedin from '../img/linkedin.png';
import phone from '../img/phone.png';
import whatsapp from '../img/whatsapp.png';
import youtube from '../img/youtube.png';

function Footer() {
  // Stores your full name for the dynamic copyright line
  const name = 'Teja Munikrishna Geddam';

  return (
    <footer className="Footer-Box" id="Footer-Id">
      {/* Flex wrapper keeps Social Media and Contact columns side-by-side on desktop and stacked on mobile */}
      <div className="Footer-Content">
        <ul className="Social-Media">
          <li className="Social-Icon">
            <img className="Footer-img" src={insta} alt="Instagram" />
            <a href="https://www.instagram.com/geddamteja_01/" target="_blank" rel="noopener noreferrer">Instagram</a>
          </li>
          <li className="Social-Icon">
            <img className="Footer-img" src={whatsapp} alt="WhatsApp" />
            <a href="https://wa.me/918828491981" target="_blank" rel="noopener noreferrer">WhatsApp</a>
          </li>
          <li className="Social-Icon">
            <img className="Footer-img" src={facebook} alt="Facebook" />
            <a href="https://www.facebook.com/teja.geddam.1" target="_blank" rel="noopener noreferrer">Facebook</a>
          </li>
          <li className="Social-Icon">
            <img className="Footer-img" src={youtube} alt="YouTube" />
            <a href="https://www.youtube.com/@tejageddam3283" target="_blank" rel="noopener noreferrer">YouTube</a>
          </li>
          <li className="Social-Icon">
            <img className="Footer-img" src={linkedin} alt="LinkedIn" />
            <a href="https://www.linkedin.com/in/teja-geddam-28a31a25a/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          </li>
        </ul>

        <ul className="Contact-Box">
          <li className="Contact">
            <img className="Contact-img" src={phone} alt="Phone No." />
            <a href="tel:+918828491981" className="Contact-link">Contact Me</a>
          </li>
          <li className="Contact">
            <img className="Contact-img" src={gmail} alt="Gmail" />
            <a href="mailto:geddamteja2@gmail.com" className="Contact-link">Get in touch via Mail</a>
          </li>
        </ul>
      </div>

      {/* Dynamic copyright bar automatically shows the current year */}
      <div className="Footer-Rights">
        &copy; {name} - {new Date().getFullYear() + ' | All Rights Reserved'}
      </div>
    </footer>
  );
}

export default Footer;