import { useState } from 'react';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import { NavLink, Outlet } from 'react-router-dom';
import AboutMeContent, { title } from './index.mdx';
import '../page.css';
import './about-me.css';
import { HikingPage } from './hiking';
import { HomebrewingPage } from './homebrewing';
import { PaddleboardingPage } from './paddleboarding';
import { SkiingPage } from './skiing';
import { TechnologyPage } from './technology';
import { TravelPage } from './travel';

export { HikingPage, HomebrewingPage, PaddleboardingPage, SkiingPage, TechnologyPage, TravelPage };

const getSidebarLinkClass = ({ isActive }) =>
  `about-sidebar-link${isActive ? ' active' : ''}`;

function AboutMe() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <Container>
      <Row className="about-layout">
        <Col xs={12} md={3}>
          <div className="about-sidebar-container">
            <button
              type="button"
              className="about-sidebar-toggle"
              aria-expanded={isSidebarOpen}
              aria-controls="about-me-sidebar"
              onClick={() => setIsSidebarOpen((isOpen) => !isOpen)}
            >
              <span className="about-sidebar-toggle-icon" aria-hidden="true">
                <span />
                <span />
                <span />
              </span>
              <span>About Me sections</span>
            </button>
            <nav
              id="about-me-sidebar"
              className={`about-sidebar${isSidebarOpen ? ' is-open' : ''}`}
              aria-label="About Me sections"
            >
              <NavLink
                end
                to="/about-me"
                onClick={() => setIsSidebarOpen(false)}
                className={getSidebarLinkClass}
              >
                About
              </NavLink>
              <NavLink
                to="/about-me/technology"
                onClick={() => setIsSidebarOpen(false)}
                className={getSidebarLinkClass}
              >
                Technology
              </NavLink>
              <NavLink
                to="/about-me/homebrewing"
                onClick={() => setIsSidebarOpen(false)}
                className={getSidebarLinkClass}
              >
                Homebrewing
              </NavLink>
              <NavLink
                to="/about-me/travel"
                onClick={() => setIsSidebarOpen(false)}
                className={getSidebarLinkClass}
              >
                Travel
              </NavLink>
              <NavLink
                to="/about-me/skiing"
                onClick={() => setIsSidebarOpen(false)}
                className={getSidebarLinkClass}
              >
                Skiing
              </NavLink>
              <NavLink
                to="/about-me/hiking"
                onClick={() => setIsSidebarOpen(false)}
                className={getSidebarLinkClass}
              >
                Hiking
              </NavLink>
              <NavLink
                to="/about-me/paddleboarding"
                onClick={() => setIsSidebarOpen(false)}
                className={getSidebarLinkClass}
              >
                Paddleboarding
              </NavLink>
            </nav>
          </div>
        </Col>
        <Col xs={12} md={9}>
          <Outlet />
        </Col>
      </Row>
    </Container>
  );
}

export function AboutContent() {
  return (
    <>
      <h1 className="page-heading">{title}</h1>
      <div className="about-page-content">
        <AboutMeContent />
      </div>
    </>
  );
}

export default AboutMe;
