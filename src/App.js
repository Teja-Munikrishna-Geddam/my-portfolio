import './App.css'; // Imports the responsive styles
import Footer from './components/Footer';
import Main from './components/Main';
import NavBar from './components/NavBar';
import { HashRouter as Router } from 'react-router-dom';

function App() {
  return (
    // HashRouter enables safe routing for GitHub Pages deployment
    <Router>
      <div className="App">
        {/* Sticky header wraps both the title and navbar so they never overlap */}
        <header className="Site-Header">
          <h1 className="heading">Portfolio</h1>
          <NavBar />
        </header>

        {/* Main section stacks Hero, AboutMe, Skills, Projects, and Contact */}
        <Main />

        {/* Footer always sits cleanly at the bottom */}
        <Footer />
      </div>
    </Router>
  );
}

export default App;