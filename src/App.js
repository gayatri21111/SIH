import React from "react";
import "./App.css";
import careerImage from "./career.jpg"; // import the image from src

function App() {
  return (
    <div className="App">
      {/* Navbar */}
      <header className="navbar">
        <div className="logo">
          Vision<span>Next</span>
        </div>

        {/* Menu links on left side */}
        <div className="nav-left">
          <nav>
            <a href="#home">Home</a>
            <a href="#about">About Us</a>
            <a href="#career">Career Path</a>
            <a href="#resources">Resources</a>
          </nav>
        </div>

        {/* Login button on right side */}
        <div className="nav-right">
          <button className="login-btn">Login</button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-text">
          <h1>
            Plan Your <span>Future</span> with Confidence
          </h1>
          <p>
            VisionNext helps you discover the right career path, set clear goals,
            and build a roadmap for success.
          </p>
          <button className="cta">Get Started</button>
        </div>
        <div className="hero-image">
          <img
            src={careerImage} // use the imported image
            alt="Career guidance"
          />
        </div>
      </section>

      {/* Cards Section */}
      <section className="cards-section">
        <h2 className="cards-title">Explore Our Features</h2>
        <div className="cards-container">
          <div className="card">
            <h3>Aptitude and Interest</h3>
            <ul>
              <li>Discover your natural talents and strengths.</li>
              <li>Identify hobbies and passions that match career paths.</li>
              <li>Understand what motivates you to succeed.</li>
            </ul>
            <button className="card-btn">Start Now</button>
          </div>

          <div className="card">
            <h3>Course to Career Path Mapping</h3>
            <ul>
              <li>Connect your academic course with future career options.</li>
              <li>Explore industries and roles based on your studies.</li>
              <li>Plan a clear roadmap from education to career.</li>
            </ul>
            <button className="card-btn">Start Now</button>
          </div>

          <div className="card">
            <h3>Nearby Government College Directory</h3>
            <ul>
              <li>Search government colleges near your location.</li>
              <li>Compare courses, facilities, and admission details.</li>
              <li>Choose the right college to match your career goals.</li>
            </ul>
            <button className="card-btn">Start Now</button>
          </div>

          <div className="card">
            <h3>Customization and Personalization</h3>
            <ul>
              <li>Receive guidance tailored to your unique preferences.</li>
              <li>Get personalized recommendations for skills and jobs.</li>
              <li>Build a custom roadmap to achieve your dream career.</li>
            </ul>
            <button className="card-btn">Start Now</button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        © {new Date().getFullYear()} VisionNext. All rights reserved.
      </footer>
    </div>
  );
}

export default App;