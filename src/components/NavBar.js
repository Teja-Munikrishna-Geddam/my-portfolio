import React from 'react';

function NavBar() {
  return (
    // Semantic <nav> element containing the horizontal link list
    <nav>
      <ul className="NavBar-Ul">
        <li className="NavList"><a href="#AboutMe">AboutMe</a></li>
        <li className="NavList"><a href="#Skills">Skills</a></li>
        <li className="NavList"><a href="#Projects">Projects</a></li>
        <li className="NavList"><a href="#Contact">Contact</a></li>
      </ul>
    </nav>
  );
}

export default NavBar;