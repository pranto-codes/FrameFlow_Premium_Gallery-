import React, { useEffect, useMemo, useState } from "react";
import { createRoot } from "react-dom/client";

import "./styles.css";

const PROFILE = {
  name: "Shakibur Rahman",
  title: "Front-End Web Developer & Economics Student",
  email: "prantome@gmail.com",
  phone: "+880 1784 503 769",
  github: "https://github.com/pranto-codes",
  linkedin: "https://www.linkedin.com/in/shakibur-rahman-620326336/",
  whatsapp: "https://wa.me/8801784503769",
  cv: "/cv.pdf",
};

const images = [
  {
    title: "Forest Silence",
    category: "Nature",
    place: "Green / 01",
    src: "https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1800&q=90",
  },
  {
    title: "Ocean State",
    category: "Travel",
    place: "Blue / 02",
    src: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1800&q=90",
  },
  {
    title: "Urban Form",
    category: "Architecture",
    place: "Concrete / 03",
    src: "https://images.unsplash.com/photo-1487958449943-2429e8be8625?auto=format&fit=crop&w=1800&q=90",
  },
  {
    title: "Peak Light",
    category: "Nature",
    place: "Altitude / 04",
    src: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1800&q=90",
  },
  {
    title: "Open Road",
    category: "Travel",
    place: "Motion / 05",
    src: "https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=1800&q=90",
  },
  {
    title: "Slow Morning",
    category: "Lifestyle",
    place: "Daily / 06",
    src: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1800&q=90",
  },
  {
    title: "Night Geometry",
    category: "Architecture",
    place: "City / 07",
    src: "https://images.unsplash.com/photo-1444723121867-7a241cacace9?auto=format&fit=crop&w=1800&q=90",
  },
  {
    title: "Coffee Notes",
    category: "Lifestyle",
    place: "Desk / 08",
    src: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1800&q=90",
  },
  {
    title: "Desert Lines",
    category: "Nature",
    place: "Earth / 09",
    src: "https://images.unsplash.com/photo-1509316785289-025f5b846b35?auto=format&fit=crop&w=1800&q=90",
  },
  {
    title: "Far Away",
    category: "Travel",
    place: "Beyond / 10",
    src: "https://images.unsplash.com/photo-1464278533981-50106e6176b1?auto=format&fit=crop&w=1800&q=90",
  },
];

const categories = ["All", "Nature", "Architecture", "Travel", "Lifestyle"];

function App() {
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [selected, setSelected] = useState(null);

  const filtered = useMemo(() => {
    return images.filter((item) => {
      const matchesCategory = category === "All" || item.category === category;
      const haystack =
        `${item.title} ${item.category} ${item.place}`.toLowerCase();
      return matchesCategory && haystack.includes(query.toLowerCase());
    });
  }, [category, query]);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  const next = () =>
    setSelected((i) => (i === null ? null : (i + 1) % filtered.length));
  const previous = () =>
    setSelected((i) =>
      i === null ? null : (i - 1 + filtered.length) % filtered.length,
    );

  useEffect(() => {
    const handler = (e) => {
      if (e.key === "Escape") setSelected(null);
      if (selected !== null && e.key === "ArrowRight") next();
      if (selected !== null && e.key === "ArrowLeft") previous();
      if (e.key === "/" && document.activeElement?.tagName !== "INPUT") {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [selected, filtered.length]);

  useEffect(() => {
    document.body.style.overflow = selected !== null ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [selected]);

  return (
    <>
      <header className="navbar">
        <nav className="container nav">
          <button className="logo" onClick={() => scrollTo("home")}>
            <span>F</span> FRAMEFLOW
          </button>

          <div className={`nav-links ${menuOpen ? "open" : ""}`}>
            <button onClick={() => scrollTo("home")}>Home</button>
            <button onClick={() => scrollTo("gallery")}>Gallery</button>
            <button onClick={() => scrollTo("about")}>About</button>
            <button onClick={() => scrollTo("contact")}>Contact</button>
          </div>

          <div className="nav-actions">
            <button
              className="search-button"
              onClick={() => setSearchOpen(true)}
            >
              Search <kbd>/</kbd>
            </button>
            <a
              className="nav-button"
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn ↗
            </a>
            <button
              className="mobile-menu"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? "×" : "☰"}
            </button>
          </div>
        </nav>
      </header>

      {searchOpen && (
        <div className="search-panel">
          <div className="container search-inner">
            <span>SEARCH ARCHIVE</span>
            <input
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Type to search..."
            />
            <button onClick={() => setSearchOpen(false)}>Close ×</button>
          </div>
        </div>
      )}

      <main>
        <section className="hero container" id="home">
          <div className="hero-line">
            <span>01 / IMAGE GALLERY</span>
            <span>CURATED COLLECTION · 2026</span>
          </div>

          <div className="hero-content">
            <div className="hero-copy">
              <p className="eyebrow">A DIGITAL ARCHIVE OF VISUAL MOMENTS</p>
              <h1>
                Frames that
                <br />
                <i>stay with you.</i>
              </h1>
              <p className="hero-description">
                A premium, responsive gallery built to let photography breathe.
                Explore nature, architecture, travel and everyday details
                through a deliberately minimal visual system.
              </p>
              <div className="hero-buttons">
                <button className="primary" onClick={() => scrollTo("gallery")}>
                  Explore gallery <b>↓</b>
                </button>
                <a className="secondary" href={PROFILE.cv} download>
                  Download CV <b>↓</b>
                </a>
              </div>
            </div>

            <div className="hero-feature">
              <img src={images[3].src} alt={images[3].title} />
              <div className="feature-caption">
                <span>FEATURED FRAME</span>
                <b>04 / 10</b>
              </div>
              <div className="vertical-mark">FRAMEFLOW · FRAMEFLOW ·</div>
            </div>
          </div>

          <div className="hero-bottom">
            <span>SCROLL TO EXPLORE ↓</span>
            <span>
              <b>10</b> frames &nbsp; / &nbsp; <b>04</b> categories &nbsp; /
              &nbsp; fully responsive
            </span>
          </div>
        </section>

        <section className="statement container">
          <p className="eyebrow">02 / THE EXPERIENCE</p>
          <div>
            <h2>
              Less interface.
              <br />
              <span>More image.</span>
            </h2>
            <p>
              FrameFlow keeps the interface quiet and the photography loud.
              Strong type, oversized imagery, category filtering and an
              immersive lightbox create a gallery that feels closer to a digital
              exhibition.
            </p>
          </div>
        </section>

        <section className="gallery container" id="gallery">
          <div className="section-header">
            <div>
              <p className="eyebrow">03 / SELECTED FRAMES</p>
              <h2>The archive.</h2>
            </div>
            <span className="result-count">
              {String(filtered.length).padStart(2, "0")} /{" "}
              {String(images.length).padStart(2, "0")}
            </span>
          </div>

          <div className="filters">
            {categories.map((item) => (
              <button
                key={item}
                className={category === item ? "active" : ""}
                onClick={() => setCategory(item)}
              >
                {item}
              </button>
            ))}
            <button
              className="filter-search"
              onClick={() => setSearchOpen(true)}
            >
              ⌕ Search
            </button>
          </div>

          <div className="gallery-grid">
            {filtered.map((item, index) => (
              <article
                className="gallery-card"
                key={item.title}
                onClick={() => setSelected(index)}
              >
                <div className="photo">
                  <img src={item.src} alt={item.title} loading="lazy" />
                  <span>OPEN ↗</span>
                </div>
                <div className="photo-meta">
                  <div>
                    <small>{item.category}</small>
                    <h3>{item.title}</h3>
                  </div>
                  <span>{item.place}</span>
                </div>
              </article>
            ))}
          </div>

          {!filtered.length && (
            <div className="empty">No frames found. Try another search.</div>
          )}
        </section>

        <section className="about container" id="about">
          <div className="about-number"></div>
          <div className="about-content">
            <p className="eyebrow">04 / THE DEVELOPER</p>
            <h2>
              Designed and developed by <i>Shakibur Rahman.</i>
            </h2>
            <p>
              This gallery is a creative side of my frontend work. I'm a
              final-year Economics student at Islamic University, Kushtia with a
              CGPA of 3.45 and 2+ years of front-end web development experience.
              My work focuses on clean, responsive interfaces and practical user
              experiences.
            </p>
            <div className="about-tags">
              <span>HTML</span>
              <span>CSS</span>
              <span>JavaScript</span>
              <span>React</span>
              <span>Responsive Design</span>
              <span>Git</span>
              <span>GitHub</span>
            </div>
            <div className="about-actions">
              <a href={PROFILE.github} target="_blank" rel="noreferrer">
                GitHub ↗
              </a>
              <a href={PROFILE.linkedin} target="_blank" rel="noreferrer">
                LinkedIn ↗
              </a>
              <a href={PROFILE.cv} download>
                CV ↓
              </a>
            </div>
          </div>
        </section>

        <section className="contact container" id="contact">
          <div>
            <p className="eyebrow">05 / CONTACT</p>
            <h2>
              Let's create
              <br />
              <i>something useful.</i>
            </h2>
          </div>
          <div className="contact-right">
            <p>
              Open to opportunities where technology, design, analytical
              thinking and communication meet.
            </p>
            <div className="contact-list">
              <a href={PROFILE.github} target="_blank" rel="noreferrer">
                <span>GitHub</span>
                <b>pranto-codes ↗</b>
              </a>
              <a href={PROFILE.linkedin} target="_blank" rel="noreferrer">
                <span>LinkedIn</span>
                <b>Connect with me ↗</b>
              </a>
              <a href={PROFILE.whatsapp} target="_blank" rel="noreferrer">
                <span>WhatsApp</span>
                <b>{PROFILE.phone} ↗</b>
              </a>
              <a href={`mailto:${PROFILE.email}`}>
                <span>Email</span>
                <b>{PROFILE.email} ↗</b>
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="footer-main container">
          <div className="footer-intro">
            <button className="logo" onClick={() => scrollTo("home")}>
              <span>F</span> FRAMEFLOW
            </button>
            <h3>Economics × Technology × Writing</h3>
            <p>
              Built and designed by <strong>{PROFILE.name}</strong> — a frontend
              developer who enjoys turning ideas into clean, responsive
              interfaces.
            </p>
            <a className="footer-cv" href={PROFILE.cv} download>
              Download my CV ↓
            </a>
          </div>

          <div className="footer-column">
            <small>EXPLORE</small>
            <button onClick={() => scrollTo("home")}>Home</button>
            <button onClick={() => scrollTo("gallery")}>Gallery</button>
            <button onClick={() => scrollTo("about")}>Developer</button>
            <button onClick={() => scrollTo("contact")}>Contact</button>
          </div>

          <div className="footer-column">
            <small>CONNECT</small>
            <a href={PROFILE.github} target="_blank" rel="noreferrer">
              GitHub ↗
            </a>
            <a href={PROFILE.linkedin} target="_blank" rel="noreferrer">
              LinkedIn ↗
            </a>
            <a href={PROFILE.whatsapp} target="_blank" rel="noreferrer">
              WhatsApp ↗
            </a>
            <a href={`mailto:${PROFILE.email}`}>Email ↗</a>
          </div>
        </div>

        <div className="footer-bottom container">
          <span>
            © {new Date().getFullYear()} Shakibur Rahman. All rights reserved.
          </span>
          <span>FRAMEFLOW / VISUAL ARCHIVE</span>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          >
            Back to top ↑
          </button>
        </div>
      </footer>

      {selected !== null && filtered[selected] && (
        <div
          className="lightbox"
          onClick={(e) =>
            e.target.className === "lightbox" && setSelected(null)
          }
        >
          <button className="lightbox-close" onClick={() => setSelected(null)}>
            ×
          </button>
          <button className="lightbox-arrow left" onClick={previous}>
            ←
          </button>
          <div className="lightbox-content">
            <img src={filtered[selected].src} alt={filtered[selected].title} />
            <div className="lightbox-caption">
              <div>
                <small>{filtered[selected].category}</small>
                <h3>{filtered[selected].title}</h3>
              </div>
              <span>
                {selected + 1} / {filtered.length}
              </span>
            </div>
          </div>
          <button className="lightbox-arrow right" onClick={next}>
            →
          </button>
        </div>
      )}
    </>
  );
}

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
