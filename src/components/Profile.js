import React from 'react';
import './Profile.css';

const Profile = () => {
  return (
    <div className="profile-wrapper">
      <div className="profile">
        {/* Header */}
        <div className="header">
          <h1>Deswanto Damanik</h1>
          <p className="role">Security Engineer & Infrastructure Architect</p>
        </div>

        {/* Bio */}
        <p className="bio">
          Experienced in network security, infrastructure design, and system hardening.
          Building resilient, secure systems that protect critical infrastructure.
        </p>

        {/* Skills */}
        <div className="section">
          <h3>Skills</h3>
          <div className="skills">
            <span>Network Security</span>
            <span>Infrastructure</span>
            <span>System Admin</span>
            <span>Cloud Architecture</span>
            <span>DevOps</span>
            <span>Threat Analysis</span>
          </div>
        </div>

        {/* Links */}
        <div className="section">
          <h3>Connect</h3>
          <div className="links">
            <a href="https://github.com/deswandamanik" target="_blank" rel="noopener noreferrer">GitHub</a>
            <a href="https://www.linkedin.com/in/deswandamanik/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <a href="mailto:deswandamanik@gmail.com">Email</a>
          </div>
        </div>

        {/* Footer */}
        <footer className="footer">
          <p>© 2026 Deswanto Damanik</p>
        </footer>
      </div>
    </div>
  );
};

export default Profile;
