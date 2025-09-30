import React, { useEffect, useRef, useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";

function App() {
  const [activeSection, setActiveSection] = useState("home");
  const homeRef = useRef(null);
  const aboutRef = useRef(null);
  const membersRef = useRef(null);
  const projectsRef = useRef(null);
  const contactRef = useRef(null);

  const members = [
    {
      name: "Bariring, Jim Vincent",
      age: 20,
      hobby: "Gaming",
      email: "jimvincent@example.com",
    },
    {
      name: "Baiserto, Ronnel",
      age: 21,
      hobby: "Basketball",
      email: "ronnel@example.com",
    },
    {
      name: "Buendia, Ronan",
      age: 22,
      hobby: "Coding",
      email: "ronan@example.com",
    },
    {
      name: "Legado, Joshua",
      age: 23,
      hobby: "Music",
      email: "joshua@example.com",
    },
    {
      name: "Llamoso, Ria",
      age: 20,
      hobby: "Drawing",
      email: "ria@example.com",
    },
    {
      name: "Malitic, Johnro",
      age: 24,
      hobby: "Traveling",
      email: "johnro@example.com",
    },
    {
      name: "Ocasla, Jeric",
      age: 21,
      hobby: "Photography",
      email: "jeric@example.com",
    },
  ];

  useEffect(() => {
    const sections = [
      { id: "home", el: homeRef.current },
      { id: "about", el: aboutRef.current },
      { id: "members", el: membersRef.current },
      { id: "projects", el: projectsRef.current },
      { id: "contact", el: contactRef.current },
    ];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const found = sections.find((s) => s.el === entry.target);
            if (found) setActiveSection(found.id);
          }
        });
      },
      { root: null, rootMargin: "-40% 0px -50% 0px", threshold: 0.01 }
    );
    sections.forEach((s) => s.el && observer.observe(s.el));
    return () => observer.disconnect();
  }, []);

  const navLink = (id, label) => (
    <a
      href={`#${id}`}
      className={`nav-link ${activeSection === id ? "active" : ""}`}
    >
      {label}
    </a>
  );

  return (
    <>
      {/* Navbar */}
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark fixed-top shadow-sm">
        <div className="container">
          <a className="navbar-brand fw-bold" href="#home">
            Group 7 Vlog
          </a>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav ms-auto">
              <li className="nav-item">{navLink("home", "Home")}</li>
              <li className="nav-item">{navLink("about", "About")}</li>
              <li className="nav-item">{navLink("members", "Members")}</li>
              <li className="nav-item">{navLink("projects", "Projects")}</li>
              <li className="nav-item">{navLink("contact", "Contact")}</li>
            </ul>
          </div>
        </div>
      </nav>

      {/* Home Section */}
      <section id="home" ref={homeRef} className="home-hero section">
        <div className="overlay"></div>
        <div className="hero-content container">
          <h1 className="display-3 fw-bold text-white text-center mb-3">
            Welcome to Group 7 Vlog
          </h1>
          <p className="lead text-white-50 text-center mx-auto" style={{maxWidth: 800}}>
            Get to know Group 7 — our purpose, our team, and our projects.
          </p>
          <div className="text-center mt-4">
            <a href="#about" className="btn btn-primary btn-lg me-2">Meet the Team</a>
            <a href="#projects" className="btn btn-outline-light btn-lg">See Projects</a>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" ref={aboutRef} className="about-hero section">
        <div className="overlay"></div>
        <div className="container py-5 position-relative">
          <h2 className="text-center text-white mb-4 fw-bold">About Us</h2>
          <div className="row justify-content-center">
            <div className="col-lg-10">
              <div className="card bg-dark text-white bg-opacity-50 border-0 shadow-sm mb-4">
                <div className="card-body">
                  <h5 className="fw-bold">Mission</h5>
                  <p className="mb-3">As an institution of higher learning, PnC is committed to equip individuals with knowledge, skills, and values that enable them to achieve their professional goals and provide leadership and service for development.</p>
                  <h5 className="fw-bold">Vision</h5>
                  <p className="mb-3">A premier institution of higher learning developing globally competitive and value-laden professionals and leaders instrumental to community development and nation-building.</p>
                  <h5 className="fw-bold">Core Values</h5>
                  <p className="mb-0">Personal Dignity · Nurturing Community · Commitment to Excellence</p>
                </div>
              </div>
              <div className="card bg-dark text-white bg-opacity-50 border-0 shadow-sm">
                <div className="card-body">
                  <h5 className="fw-bold">Our Background</h5>
                  <p className="mb-2">We are classmates in Group 7 collaborating to build our first website together.</p>
                  <h5 className="fw-bold mt-3">Why We Formed</h5>
                  <p className="mb-0">To learn modern web development, practice teamwork, and create our first end‑to‑end website.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Members Section */}
      <section id="members" ref={membersRef} className="members-hero section">
        <div className="overlay"></div>
        <div className="container py-5 position-relative">
          <h2 className="text-center text-white mb-4 fw-bold">Members / Team</h2>
          <p className="text-center text-white-50 mb-5">Click a card to flip and see details.</p>
          <div className="row">
            {members.map((member, index) => (
              <div className="col-md-6 col-lg-4 mb-4" key={index}>
                <div className="flip-card">
                  <div className="flip-card-inner">
                    <div className="flip-card-front d-flex align-items-center justify-content-center flex-column">
                      <svg className="profile-icon mb-3" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                        <circle cx="12" cy="7" r="4" fill="rgba(255,255,255,0.95)" />
                        <path d="M4 20c0-4 4-6 8-6s8 2 8 6" fill="rgba(255,255,255,0.75)" />
                      </svg>
                      <h5 className="text-center px-3">{member.name}</h5>
                    </div>
                    <div className="flip-card-back text-center p-3">
                      <p><strong>Name:</strong> {member.name}</p>
                      <p><strong>Age:</strong> {member.age}</p>
                      <p><strong>Hobby:</strong> {member.hobby}</p>
                      <p><strong>Email:</strong> {member.email}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" ref={projectsRef} className="projects-hero section">
        <div className="overlay"></div>
        <div className="container py-5 position-relative">
          <h2 className="text-center text-white fw-bold mb-4">Projects / Works</h2>
          <div className="row g-4">
            {[{title: "Capstone 1", status: "Passed", desc: "Completed research and documentation."},
              {title: "Capstone 2", status: "Ongoing", desc: "In development and testing."},
              {title: "This Website", status: "Live", desc: "Our first single‑page portfolio site."}].map((proj, i) => (
            <div className="col-md-4" key={i}>
              <div className="card h-100 bg-dark text-white bg-opacity-50 border-0 shadow-sm">
                <div className="card-body">
                  <h5 className="card-title mb-1">{proj.title}</h5>
                  <small className="text-info">{proj.status}</small>
                  <p className="card-text mt-2">{proj.desc}</p>
                </div>
              </div>
            </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" ref={contactRef} className="contact-hero section">
        <div className="overlay"></div>
        <div className="container py-5 position-relative">
          <h2 className="text-center text-white fw-bold mb-4">Contact / Get in Touch</h2>
          <p className="text-center text-white-50 mb-4">School: Pamantasan ng Cabuyao (University of Cabuyao) · Course: ITP110 (Technologies)</p>
          <div className="row justify-content-center mb-4">
            <div className="col-lg-8">
              <div className="card shadow-sm">
                <div className="card-body p-3">
                  <h6 className="fw-bold mb-3">Member Emails</h6>
                  <ul className="list-unstyled row g-2 mb-0">
                    {members.map((m, i) => (
                      <li key={i} className="col-md-6 d-flex align-items-center">
                        <svg className="profile-icon me-2" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                          <circle cx="12" cy="7" r="4" fill="#0d6efd" />
                          <path d="M4 20c0-4 4-6 8-6s8 2 8 6" fill="#87b5ff" />
                        </svg>
                        <span className="me-2">{m.name}:</span>
                        <a href={`mailto:${m.email}`}>{m.email}</a>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
          <div className="row justify-content-center">
            <div className="col-lg-8">
              <div className="card shadow-sm">
                <div className="card-body p-4">
                  <form onSubmit={(e) => e.preventDefault()}>
                    <div className="row g-3">
                      <div className="col-md-6">
                        <label className="form-label">Name</label>
                        <input type="text" className="form-control" placeholder="Your name" />
                      </div>
                      <div className="col-md-6">
                        <label className="form-label">Email</label>
                        <input type="email" className="form-control" placeholder="you@example.com" />
                      </div>
                      <div className="col-12">
                        <label className="form-label">Message</label>
                        <textarea className="form-control" rows="4" placeholder="Say hello!" />
                      </div>
                    </div>
                    <div className="d-flex align-items-center justify-content-between mt-4">
                      <button className="btn btn-primary">Send Message</button>
                      <div className="d-flex gap-3">
                        <a className="text-decoration-none" href="#home">Back to top</a>
                      </div>
                    </div>
                  </form>
                </div>
              </div>
              <div className="text-center mt-3 text-muted">
                <small>Email: group7@example.com · Phone: +63 912 345 6789</small>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default App;
