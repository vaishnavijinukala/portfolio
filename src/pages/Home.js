import React from 'react';
import profilePic from '../assets/profile.jpg';
import './Home.css';

function Home() {
  return (
    <div className="home-container">
      {/* Hero Section */}
      <section className="hero">
        <div className="profile-wrapper">
          <div className="profile-ring">
            <img src={profilePic} alt="Profile" className="profile-pic" />
          </div>
        </div>

        <div className="hero-text">
          <h2>Hello, I'm Vaishnavi Jinukala</h2>
          <p>B.Tech Student | Aspiring Software Developer</p>
        </div>
      </section>

      {/* About Me */}
      <section className="section">
        <h3>About Me</h3>
        <p>
          I am a passionate B.Tech student in Artificial Intelligence at Mahindra University.
          I have a strong interest in web development, machine learning, and software engineering.
          I enjoy building useful projects, learning new technologies, and applying my knowledge
          to solve real-world problems.
        </p>
      </section>

      {/* Research Interests */}
      <section className="section">
        <h3>Research Interests</h3>
        <ul>
          <li>Web Development</li>
          <li>Artificial Intelligence</li>
          <li>Machine Learning</li>
          <li>Human-Centered Product Design</li>
        </ul>
      </section>

      {/* Personal Details */}
      <section className="section">
        <h3>Personal Details</h3>
        <table className="details-table">
          <tbody>
            <tr>
              <td><strong>Name</strong></td>
              <td>Vaishnavi Jinukala</td>
            </tr>
            <tr>
              <td><strong>Phone Number</strong></td>
              <td>8978049174</td>
            </tr>
            <tr>
              <td><strong>Personal Email</strong></td>
              <td>vaishnavijinukala@gmail.com</td>
            </tr>
            <tr>
              <td><strong>College Email</strong></td>
              <td>se23uari054@mahindrauniversity.edu.in</td>
            </tr>
          </tbody>
        </table>
      </section>

      {/* Skills */}
      <section className="section">
        <h3>Skills</h3>
        <ul>
          <li>HTML, CSS, JavaScript</li>
          <li>React.js</li>
          <li>Python, C, Java</li>
          <li>Machine Learning Basics</li>
          <li>Git & GitHub</li>
        </ul>
      </section>
    </div>
  );
}

export default Home;