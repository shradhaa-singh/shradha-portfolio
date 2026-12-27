import { useEffect, useRef, useState } from "react";
import "./App.css";

const Internships = [
  {
    company: "Innovation and Incubation Hub, MNNIT ",
    role: "Summer Intern",
    duration: "June 2026",
    certificates: [
      {title: "certificate", url: "/certificates/aiml.jpeg"}
    ],
    bullets: [
      "Domain:Artificial Intelligence and Machine Learning",
      "Developed an Employee Attrition Prediction System using Python and Machine Learning.Cleaned and analyzed HR data and trained Logistic Regression, Random Forest, and XGBoost models to predict employee attrition."
    ]
  },
  {
    company: "United College Of Engineering and Research",
    role: "Summer Intern",
    duration: "August 2025",
    certificates: [
      {title: "certificate", url: "/certificates/pythonfordatascience.jpeg"}
    ],
    bullets: [
      "Domain: Python for Data Science",
      "Developed two real-world projects: Library Management System using Python and Tkinter and Online Retail Customer Segmentation using Pandas, Matplotlib, Squarify."
      ]
  }
];

const PROJECTS = [
  {
    title: "Employee Attrition Prediction",
    description:
      "Built an end-to-end machine learning pipeline to predict employee attrition and uncover key workforce turnover drivers from HR analytics data. Engineered preprocessing workflows and exploratory trend analyses before benchmarking Logistic Regression, Random Forest, and XGBoost classifiers—surfacing actionable retention insights to flag high-risk talent early.",
    tags: ["Logistic Regression","Random Forest", "XGBoost"],
    github: "https://github.com/shradhaa-singh/EmployeeAttritionPrediction",
  },
  {
    title: "Online Retail Customer Segmentation & Business Analytics",
    description:
      "Built an end-to-end e-commerce analytics pipeline in Python to clean transactional data and segment customers using RFM (Recency, Frequency, Monetary) modeling. Uncovered key seasonal revenue drivers, geographic market potential, and customer retention segments—such as Champions and Hibernating users—through exploratory data analysis and visual storytelling.",
    tags: ["EDA", "", "numpy","pandas","matplotlib","seaborn"],
    github: "https://github.com/shradhaa-singh/Online-Retail-Customer-Segmentation",
  },
  {
    title: "Library Management System",
    description:
      "Built a modular desktop Library Management System in Python using Tkinter and SQLite to streamline book inventory, member records, and circulation workflows. Engineered automated stock tracking, overdue fine calculations, transaction filtering, and multi-criteria reporting backed by relational database validation rules.",
    tags: ["Python","tkinter","sqlite","gui"],
    github: "https://github.com/shradhaa-singh/LibraryManagementSystem",
  },
  {
    title: "KrishiRakshak AI",
    description: "Built a full-stack AI-powered farming assistant web application in Python and Flask using the Google Gemini API and OpenWeatherMap to deliver crop disease diagnosis, agricultural guidance, and live weather forecasting. Engineered image-based pest and deficiency detection, context-aware chat and hands-free voice interfaces, and resilient demo fallback modes within a responsive, mobile-first UI.",
    tags: ["Python", "Flask", "Gemini API", "JavaScript", "OpenWeatherMap"],
    demo: "https://krishirakshhakai.onrender.com/",
  },
];

const SKILL_GROUPS = [
  { title: "Languages", skills: ["Java", "Python", "C"] },
  { title: "Frontend", skills: ["React", "JavaScript", "TypeScript", "HTML & CSS"] },
  { title: "Machine Learning", skills: ["Scikit-learn", "Supervised Learning", "Unsupervised Learning", "Feature Engineering", "Model Evaluation"] },
  { title: "Data Science", skills: ["NumPy", "Pandas", "Matplotlib", "Seaborn", "EDA"] },
  { title: "Deep Learning", skills: ["PyTorch", "CNN", "Neural Networks", "Transfer Learning"] },
  { title: "Tools & Platforms", skills: ["Git", "GitHub", "VS Code", "Jupyter Notebook", "Google Colab"] }
];

const CODING_PROFILES = [
  { platform: "GitHub", handle: "@shradhaa-singh", url: "https://github.com/shradhaa-singh", note: "Projects & open source" },
  { platform: "LeetCode", handle: "@shradhasingh_12", url: "https://leetcode.com/shradhasingh_12", note: "Problem solving" },
  { platform: "Codeforces", handle: "@shradhaa_singh", url: "https://codeforces.com/profile/shradhaa_singh", note: "Competitive programming" },
  { platform: "GeeksforGeeks", handle: "@shradhasingh_12", url: "https://www.geeksforgeeks.org/profile/shradhasingh_12", note: "Problem solving" },
  { platform: "HackerRank", handle: "@shradhaa_singh", url: "https://hackerrank.com/profile/shradhaa_singh", note: "Learning programming" }
];

const EDUCATION = [
  {
    degree: "Bachelor Of Technology",
    school: "United College Of Engineering and Research",
    years: "2024 – 2028",
    detail: "CGPA: 8.5+"
  },
  {
    degree: "Intermediate",
    school: "New RSJ Public School",
    years: "2022 - 2024",
    detail: "Percentage: 75%"
  },
  {
    degree: "HighSchool",
    school: "New RSJ Public School",
    years: "2020 - 2022",
    detail: "Percentage: 94%"
  }
];

const publicAsset = (path) =>
  `${import.meta.env.BASE_URL.replace(/\/?$/, "/")}${path.replace(/^\/+/, "")}`;

function Constellation() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas.getContext("2d");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const pointer = { x: -1000, y: -1000 };
    let particles = [];
    let frame;
    let width = 0;
    let height = 0;

    const resize = () => {
      const bounds = canvas.getBoundingClientRect();
      width = bounds.width;
      height = bounds.height;
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      const count = Math.max(32, Math.floor((width * height) / 9000));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.28,
        vy: (Math.random() - 0.5) * 0.28,
        radius: Math.random() * 1.4 + 0.7
      }));
    };

    const draw = () => {
      context.clearRect(0, 0, width, height);
      particles.forEach((particle, i) => {
        const dx = pointer.x - particle.x;
        const dy = pointer.y - particle.y;
        const distanceToPointer = Math.hypot(dx, dy);
        if (distanceToPointer < 110 && distanceToPointer > 0) {
          const force = (110 - distanceToPointer) / 1100;
          particle.vx -= (dx / distanceToPointer) * force;
          particle.vy -= (dy / distanceToPointer) * force;
        }
        particle.vx *= 0.995;
        particle.vy *= 0.995;
        particle.x += particle.vx;
        particle.y += particle.vy;
        if (particle.x < 0 || particle.x > width) particle.vx *= -1;
        if (particle.y < 0 || particle.y > height) particle.vy *= -1;

        context.beginPath();
        context.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
        context.fillStyle = "rgba(100, 255, 218, 0.9)";
        context.fill();

        for (let j = i + 1; j < particles.length; j += 1) {
          const other = particles[j];
          const distance = Math.hypot(particle.x - other.x, particle.y - other.y);
          if (distance < 105) {
            context.beginPath();
            context.moveTo(particle.x, particle.y);
            context.lineTo(other.x, other.y);
            context.strokeStyle = `rgba(100, 255, 218, ${0.22 * (1 - distance / 105)})`;
            context.lineWidth = 1;
            context.stroke();
          }
        }
      });
      if (!reduceMotion.matches) frame = requestAnimationFrame(draw);
    };

    const movePointer = (event) => {
      pointer.x = event.clientX;
      pointer.y = event.clientY;
    };
    const leaveCanvas = () => { pointer.x = -1000; pointer.y = -1000; };
    resize();
    draw();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", movePointer);
    window.addEventListener("blur", leaveCanvas);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", movePointer);
      window.removeEventListener("blur", leaveCanvas);
    };
  }, []);

  return (
    <div className="constellation-card" aria-label="Interactive particle constellation">
      <canvas ref={canvasRef} className="constellation-canvas" aria-hidden="true" />
    </div>
  );
}

export default function App() {
  const [activeTab, setActiveTab] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const updateScroll = () => {
      const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(scrollableHeight > 0 ? (window.scrollY / scrollableHeight) * 100 : 0);
      setShowBackToTop(window.scrollY > 500);
    };

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let observer;
    if (!reduceMotion.matches && "IntersectionObserver" in window) {
      document.body.classList.add("motion-ready");
      observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12 });
      document.querySelectorAll("main section, .project-card, .skill-card, .coding-profile-card").forEach((item) => observer.observe(item));
    }

    updateScroll();
    window.addEventListener("scroll", updateScroll, { passive: true });
    window.addEventListener("resize", updateScroll);
    return () => {
      window.removeEventListener("scroll", updateScroll);
      window.removeEventListener("resize", updateScroll);
      observer?.disconnect();
      document.body.classList.remove("motion-ready");
    };
  }, []);

  return (
    <>
      <Constellation />
      <div className="scroll-progress" style={{ transform: `scaleX(${scrollProgress / 100})` }} aria-hidden="true" />
      {/* Navigation */}
      <header className="navbar">
        <a href="#home" className="nav-brand">
          Shradha Singh
        </a>
        <nav>
          <ul className="nav-links">
            <li><a href="#internship">/ Internships</a></li>
            <li><a href="#coding-profiles">/ coding</a></li>
            <li><a href="#skills">/ skills</a></li>
            <li><a href="#projects">/ software</a></li>
            <li><a href="#education">/ education</a></li>
          </ul>
        </nav>
      </header>

      <main>
        {/* Hero Section */}
        <section id="home" className="hero">
          <div>
            <h1 className="hero-title">
              <span className="hero-greeting">hi, </span><span className="highlight">shradha</span>{" "}
              <span className="hero-title-ending">
              <span className="hero-ending-text"> here.</span><span className="cursor" aria-hidden="true" />
              </span>
            </h1>
            <p className="hero-subtitle">I build things with code and curiosity.</p>
            <p className="hero-bio">
              I am motivated Computer Science (AI/ML) student with a strong interest in programming, data science, 
              and problem- solving. Seeking opportunities to enhance my technical skills through projects, internships, 
              and hands-on learning.
            </p>
            <div className="hero-actions">
              <a href="mailto:shradhasingh72558@gmail.com" className="btn-outline">
                Say hi!
              </a>
            <a href={publicAsset("certificates/resume.pdf")} className="btn-outline btn-resume" download>
                Download resume <span aria-hidden="true"></span>
              </a>
            </div>
          </div>

          <div className="hero-photo-frame">
            <img className="hero-photo" src={publicAsset("photo.jpeg")} alt="Shradha Singh" />
          </div>
        </section>

        {/* Internship Section */}
        <section id="internship">
          <div className="section-header">
            <h2>
              <span>/</span> internship
            </h2>
            <div className="section-line" />
          </div>

          <div className="experience-container">
            <div className="tab-list" role="tablist">
              {Internships.map((exp, index) => (
                <button
                  key={exp.company}
                  role="tab"
                  aria-selected={activeTab === index}
                  className={`tab-btn ${activeTab === index ? "active" : ""}`}
                  onClick={() => setActiveTab(index)}
                >
                  {exp.company.trim()}
                </button>
              ))}
            </div>

            <div className="tab-panel" role="tabpanel">
              <div className="internship-heading">
                <div>
                  <p className="internship-eyebrow"></p>
                  <h3>{Internships[activeTab].role}</h3>
                  <p className="internship-company">{Internships[activeTab].company.trim()}</p>
                </div>
                <span className="tab-duration">{Internships[activeTab].duration}</span>
              </div>
              <ul className="tab-bullets">
                {Internships[activeTab].bullets.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
              {Internships[activeTab].certificates?.length > 0 && (
                <div className="certificate-list">
                  <span className="certificate-label"></span>
                  {Internships[activeTab].certificates.map((certificate) => (
                    <a key={certificate.url} href={publicAsset(certificate.url.replace(/^\//, ""))} target="_blank" rel="noreferrer">
                      {certificate.title}<span aria-hidden="true"></span>
                    </a>
                  ))}
                </div>
              )}
            </div>
          </div>
        </section>

        <section id="coding-profiles">
          <div className="section-header">
            <h2><span>/</span> coding profiles</h2>
            <div className="section-line" />
          </div>
          <div className="coding-profiles-grid">
            {CODING_PROFILES.map((profile) => (
              <a className="coding-profile-card" href={profile.url} key={profile.platform} target="_blank" rel="noreferrer">
                <span className="coding-profile-note">{profile.note}</span>
                <span className="coding-profile-platform">{profile.platform}<span aria-hidden="true"> ↗</span></span>
                <span className="coding-profile-handle">{profile.handle}</span>
              </a>
            ))}
          </div>
        </section>

        <section id="skills">
          <div className="section-header">
            <h2><span>/</span> skills</h2>
            <div className="section-line" />
          </div>
          <div className="skills-grid">
            {SKILL_GROUPS.map((group) => (
              <article className="skill-card" key={group.title}>
                <h3>{group.title}</h3>
                <ul>
                  {group.skills.map((skill) => <li key={skill}>{skill}</li>)}
                </ul>
              </article>
            ))}
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects">
          <div className="section-header">
            <h2>
              <span>/</span> software creations
            </h2>
            <div className="section-line" />
          </div>

          <div className="projects-grid" role="region" aria-label="Software projects" tabIndex={0}>
            {PROJECTS.map((project) => (
              <article key={project.title} className="project-card">
                <div>
                  <div className="project-top">
                    <span>📁</span>
                    <div className="project-links">
                      {project.github && (
                        <a href={project.github} target="_blank" rel="noreferrer">
                          GitHub
                        </a>
                      )}
                      {project.demo && (
                        <a href={project.demo} target="_blank" rel="noreferrer">
                          Live ↗
                        </a>
                      )}
                    </div>
                  </div>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                </div>

                <div className="project-tags">
                  {project.tags.filter(Boolean).map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="education">
          <div className="section-header">
            <h2><span>/</span> education</h2>
            <div className="section-line" />
          </div>
          <div className="education-list">
            {EDUCATION.map((item, index) => (
              <article className="education-entry" key={`${item.school}-${index}`}>
                <div className="education-marker" aria-hidden="true" />
                <div>
                  <h3>{item.degree}</h3>
                  <p className="education-school">{item.school}</p>
                  <p className="education-meta">{item.years}</p>
                  <p className="education-detail">{item.detail}</p>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>

      <footer>
        <p>Built with ❤️ by Shradha</p>
      </footer>
      {showBackToTop && (
        <button className="back-to-top" type="button" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} aria-label="Back to top">
          ↑
        </button>
      )}
    </>
  );
}
