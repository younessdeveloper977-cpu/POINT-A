
"use client";

import { useState, type FormEvent } from "react";

const socialLinks = [
  { name: "WhatsApp", icon: "whatsapp" },
  { name: "Instagram", icon: "instagram" },
  { name: "LinkedIn", icon: "linkedin" },
  { name: "GitHub", icon: "github" },
  { name: "Facebook", icon: "facebook" },
];

function SocialIcon({ name }: { name: string }) {
  const commonProps = {
    width: 22,
    height: 22,
    viewBox: "0 0 24 24",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg",
    "aria-hidden": true as const,
  };

  switch (name) {
    case "whatsapp":
      return (
        <svg {...commonProps}>
          <path
            d="M20.5 11.7a8.5 8.5 0 0 1-12.6 7.5L3 20.5l1.3-4.7a8.5 8.5 0 1 1 16.2-4.1Z"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M8.5 8.2c.2-.5.4-.5.7-.5h.5c.2 0 .4.1.5.4l.7 1.6c.1.3.1.5-.1.7l-.6.7c-.2.2-.2.4-.1.6.6 1 1.5 1.9 2.5 2.4.2.1.4.1.6-.1l.8-.9c.2-.2.4-.3.7-.2l1.6.8c.3.1.4.3.4.5 0 .3-.1 1.1-.7 1.6-.5.5-1.2.7-1.9.7-.6 0-1.4-.2-2.7-.8-2.1-1-3.5-2.9-3.9-3.4-.4-.5-1.1-1.5-1.1-2.6 0-1.1.5-1.6.8-2Z"
            fill="currentColor"
          />
        </svg>
      );

    case "instagram":
      return (
        <svg {...commonProps}>
          <rect
            x="3"
            y="3"
            width="18"
            height="18"
            rx="5"
            stroke="currentColor"
            strokeWidth="1.8"
          />
          <circle
            cx="12"
            cy="12"
            r="4"
            stroke="currentColor"
            strokeWidth="1.8"
          />
          <circle cx="17.5" cy="6.8" r="1.1" fill="currentColor" />
        </svg>
      );

    case "linkedin":
      return (
        <svg {...commonProps}>
          <path
            d="M5 9v10M5 5.5v.1M9.5 19v-6a3.5 3.5 0 0 1 7 0v6M9.5 9v10"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="5" cy="5.5" r="1.3" fill="currentColor" />
        </svg>
      );

    case "github":
      return (
        <svg {...commonProps}>
          <path
            d="M9 19c-4.2 1.3-4.2-2.1-5.8-2.6M14.8 21v-3.2a2.8 2.8 0 0 0-.8-2.2c2.7-.3 5.5-1.3 5.5-6a4.7 4.7 0 0 0-1.2-3.3 4.3 4.3 0 0 0-.1-3.3s-1-.3-3.4 1.2a11.7 11.7 0 0 0-6.2 0C6.2 2.7 5.2 3 5.2 3a4.3 4.3 0 0 0-.1 3.3A4.7 4.7 0 0 0 3.9 9.6c0 4.7 2.8 5.7 5.5 6a2.8 2.8 0 0 0-.8 2.2V21"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case "facebook":
      return (
        <svg {...commonProps}>
          <path
            d="M14 21v-8h2.7l.4-3H14V8.1c0-.9.3-1.5 1.6-1.5h1.7V3.9c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3V10H8v3h2.6v8H14Z"
            fill="currentColor"
          />
        </svg>
      );

    default:
      return null;
  }
}

const services = [
  {
    number: "01",
    title: "Business Websites",
    description:
      "Professional, responsive websites that establish your online presence and turn visitors into potential customers.",
    tag: "WEB DEVELOPMENT",
  },
  {
    number: "02",
    title: "E-commerce Solutions",
    description:
      "Modern online stores designed to showcase your products, simplify shopping and help your business sell online.",
    tag: "E-COMMERCE",
  },
  {
    number: "03",
    title: "Web Applications",
    description:
      "Custom web applications and admin dashboards built to streamline workflows and solve real business challenges.",
    tag: "DIGITAL SOLUTIONS",
  },
];

const benefits = [
  {
    number: "01",
    title: "Built Around Your Goals",
    description:
      "Every project starts with understanding your business, audience and objectives. The solution should serve a real purpose.",
    detail: "BUSINESS FIRST",
  },
  {
    number: "02",
    title: "Responsive by Design",
    description:
      "Layouts are designed to work across mobile phones, tablets and desktop screens, giving visitors a consistent experience.",
    detail: "ALL SCREEN SIZES",
  },
  {
    number: "03",
    title: "Performance Focused",
    description:
      "We pay attention to clean implementation, efficient assets and practical improvements that help pages load smoothly.",
    detail: "SPEED & QUALITY",
  },
  {
    number: "04",
    title: "Designed for Growth",
    description:
      "We aim for clear structure and maintainable solutions that can evolve as your business and requirements change.",
    detail: "READY TO EVOLVE",
  },
];

const deliverables = [
  {
    number: "01",
    title: "Custom UI Design",
    description:
      "A visual direction and page layout shaped around your brand and the people you want to reach.",
  },
  {
    number: "02",
    title: "Responsive Development",
    description:
      "A website implemented to adapt to common screen sizes and modern browsers.",
  },
  {
    number: "03",
    title: "Essential SEO Setup",
    description:
      "Page titles, descriptions, semantic structure and other foundational SEO elements.",
  },
  {
    number: "04",
    title: "Performance Basics",
    description:
      "Attention to image sizes, page structure and implementation choices that support a smooth experience.",
  },
  {
    number: "05",
    title: "Contact & Forms",
    description:
      "Useful contact paths and form integrations based on the needs of your project.",
  },
  {
    number: "06",
    title: "Launch Assistance",
    description:
      "Help preparing your website for deployment and connecting the required hosting or domain services.",
  },
];

const processSteps = [
  {
    number: "01",
    title: "Discover",
    description:
      "We learn about your business, your audience, your goals and the features your project needs.",
    output: "PROJECT DIRECTION",
  },
  {
    number: "02",
    title: "Plan & Design",
    description:
      "We organize the pages, define the visual direction and plan a clear user experience before development.",
    output: "STRUCTURE & DESIGN",
  },
  {
    number: "03",
    title: "Develop",
    description:
      "We build the website or application, make it responsive and review the important functionality.",
    output: "WORKING PRODUCT",
  },
  {
    number: "04",
    title: "Launch",
    description:
      "We prepare the final delivery, help with deployment and make sure the agreed scope is ready.",
    output: "READY TO GO LIVE",
  },
];

const faqs = [
  {
    question: "What types of websites do you build?",
    answer:
      "We work on business websites, landing pages, portfolios, e-commerce websites, blogs, web applications and admin dashboards. The right solution depends on your goals and project requirements.",
  },
  {
    question: "How long does a website take to build?",
    answer:
      "The timeline depends on the number of pages, design complexity, functionality and how quickly content and feedback are provided. We discuss a realistic timeline after understanding the project.",
  },
  {
    question: "Can you build a website based on my ideas?",
    answer:
      "Yes. You can share your concept, references, brand assets and required features. We can use those details to plan a suitable design and development approach.",
  },
  {
    question: "Will my website work on mobile devices?",
    answer:
      "Responsive implementation is part of our approach. We design and test layouts for mobile, tablet and desktop screen sizes.",
  },
  {
    question: "Do you provide hosting and domain services?",
    answer:
      "We can help you understand hosting and domain requirements and assist with deployment. Domain registration, hosting subscriptions and third-party services may have separate costs.",
  },
  {
    question: "How do I get a quote for my project?",
    answer:
      "Use the contact form and describe what you want to build, the pages and features you need, and any reference websites you like. We can then discuss the scope and an appropriate quote.",
  },
];

const projects = [
  {
    name: "Fintech Platform",
    category: "Financial Technology",
    number: "01",
    description: "A modern financial technology platform concept.",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=85",
  },
  {
    name: "Modern Enterprise",
    category: "Corporate Website",
    number: "02",
    description: "A sophisticated corporate website concept.",
    image:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=85",
  },
  {
    name: "Creative Commerce",
    category: "E-commerce",
    number: "03",
    description: "A contemporary online shopping experience concept.",
    image:
      "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1200&q=85",
  },
];

const navItems = [
  { label: "HOME", href: "#home" },
  { label: "ABOUT", href: "#about" },
  { label: "SERVICES", href: "#services" },
  { label: "PROJECTS", href: "#projects" },
  { label: "CONTACT", href: "#contact" },
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [formStatus, setFormStatus] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const closeMenu = () => setMenuOpen(false);

  const handleContactSubmit = async (
    event: FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    const form = event.currentTarget;

    if (!form.reportValidity() || isSubmitting) return;

    setIsSubmitting(true);
    setFormStatus("");
    setIsSuccess(false);

    try {
      const formData = new FormData(form);

      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(Object.fromEntries(formData.entries())),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.error || "Something went wrong.");
      }

      setIsSuccess(true);
      setFormStatus(
        "Your inquiry has been sent successfully! We'll get back to you soon."
      );

      form.reset();
    } catch (error) {
      console.error("Contact form error:", error);

      setIsSuccess(false);
      setFormStatus(
        error instanceof Error && error.message === "Failed to fetch"
          ? "Unable to connect to the server. Please try again."
          : "Unable to send your inquiry. Please try again later."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main>
      {/* NAVIGATION */}
      <header className="navbar">
        <a href="#home" className="logo" onClick={closeMenu}>
          POINT<span>.</span>A
        </a>

        <nav
          id="mobile-navigation"
          className={`nav-links ${menuOpen ? "nav-open" : ""}`}
          aria-label="Main navigation"
        >
          {navItems.map((item) => (
            <a href={item.href} key={item.href} onClick={closeMenu}>
              {item.label}
            </a>
          ))}
        </nav>

        <a href="#contact" className="nav-button">
          Let's Talk <span>↗</span>
        </a>

        <button
          className={`menu-toggle ${menuOpen ? "menu-active" : ""}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          type="button"
        >
          <span />
          <span />
        </button>
      </header>

      {/* HERO */}
      <section className="hero" id="home">
        <div className="hero-content">
          <div className="eyebrow">
            <span className="status-dot" />
            WEB DEVELOPMENT & DIGITAL SOLUTIONS
          </div>

          <h1>
            Digital Experiences.
            <br />
            <span>Built</span> for Business.
          </h1>

          <p className="hero-description">
            We design and develop modern websites, powerful web
            applications and digital solutions that help businesses
            build their online presence and grow with confidence.
          </p>

          <div className="hero-actions">
            <a href="#contact" className="primary-button">
              Start Your Project <span>↗</span>
            </a>

            <a href="#services" className="secondary-button">
              Explore Services <span>↓</span>
            </a>
          </div>

          <div className="hero-stats">
            <div>
              <strong>01</strong>
              <span>Understand Your Vision</span>
            </div>
            <div>
              <strong>02</strong>
              <span>Design & Develop</span>
            </div>
            <div>
              <strong>03</strong>
              <span>Launch & Grow</span>
            </div>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-image-frame">
            <img
              src="https://images.pexels.com/photos/6804068/pexels-photo-6804068.jpeg?auto=compress&cs=tinysrgb&w=1600"
              alt="Developers working together in a modern technology office"
              className="hero-image"
              fetchPriority="high"
            />

            <div className="hero-image-overlay" />

            <div className="hero-image-top">
              <span className="hero-image-dot" />
              DIGITAL STUDIO / 2026
            </div>

            <div className="hero-image-bottom">
              <div>
                <span className="hero-image-label">OUR APPROACH</span>
                <h3>
                  Ideas into
                  <br />
                  Digital Reality.
                </h3>
              </div>

              <span className="hero-image-arrow">↗</span>
            </div>
          </div>

          <div className="hero-image-decoration" />
        </div>
      </section>

      {/* TRUST BAR */}
      <section className="trust-bar">
        <p>BUILDING BETTER DIGITAL EXPERIENCES</p>
        <div>
          <span>DESIGN</span>
          <span>◆</span>
          <span>DEVELOP</span>
          <span>◆</span>
          <span>INNOVATE</span>
          <span>◆</span>
          <span>GROW</span>
        </div>
      </section>

      {/* ABOUT */}
      <section className="section about-section" id="about">
        <div className="section-label">01 — ABOUT POINT.A</div>

        <div className="about-grid">
          <h2>
            We build digital
            <br />
            solutions that <span>matter.</span>
          </h2>

          <div>
            <p>
              POINT.A is a web development studio focused on creating
              modern websites and custom digital solutions for businesses.
              We combine thoughtful design, reliable technology and a
              user-focused approach to turn ideas into functional digital
              experiences.
            </p>

            <a href="#contact" className="text-link">
              Let's build something together ↗
            </a>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="section benefits-section" id="why-us">
        <div className="section-heading">
          <div>
            <div className="section-label">02 — THE POINT.A DIFFERENCE</div>
            <h2>
              Good work starts
              <br />
              with the <span>right approach.</span>
            </h2>
          </div>

          <p>
            A successful digital product is more than how it looks.
            It should be useful, easy to navigate and built around
            the needs of the business.
          </p>
        </div>

        <div className="benefits-grid">
          {benefits.map((benefit) => (
            <article className="benefit-card" key={benefit.number}>
              <div className="benefit-top">
                <span>{benefit.number}</span>
                <span className="benefit-mark">↗</span>
              </div>

              <div>
                <span className="benefit-detail">{benefit.detail}</span>
                <h3>{benefit.title}</h3>
                <p>{benefit.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* SERVICES */}
      <section className="section services-section" id="services">
        <div className="section-heading">
          <div>
            <div className="section-label">03 — OUR SERVICES</div>
            <h2>
              Digital solutions
              <br />
              for modern businesses.
            </h2>
          </div>

          <p>
            Whether you need a professional website, an online store
            or a custom web application, we build digital products
            around your business goals.
          </p>
        </div>

        <div className="services-grid">
          {services.map((service) => (
            <article className="service-card" key={service.number}>
              <div className="service-top">
                <span className="service-number">{service.number}</span>
                <span className="service-tag">{service.tag}</span>
              </div>

              <div className="service-arrow">↗</div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <a href="#contact" className="service-link">
                Discuss this service <span>↗</span>
              </a>
            </article>
          ))}
        </div>
      </section>

      {/* WHAT WE DELIVER */}
      <section className="section deliverables-section" id="deliverables">
        <div className="section-heading">
          <div>
            <div className="section-label">04 — WHAT WE DELIVER</div>
            <h2>
              Everything your
              <br />
              project <span>needs to start.</span>
            </h2>
          </div>

          <p>
            Every project has different requirements. These are the
            core areas we consider when planning and delivering a
            website or digital product.
          </p>
        </div>

        <div className="deliverables-grid">
          {deliverables.map((item) => (
            <article className="deliverable-card" key={item.number}>
              <span className="deliverable-number">{item.number}</span>
              <div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
              <span className="deliverable-arrow">↗</span>
            </article>
          ))}
        </div>

        <p className="deliverables-note">
          Final deliverables depend on the agreed project scope.
          Third-party services and subscriptions may have separate costs.
        </p>
      </section>

      {/* PROJECTS */}
      <section className="section projects-section" id="projects">
        <div className="section-heading">
          <div>
            <div className="section-label">05 — SELECTED CONCEPTS</div>
            <h2>
              Ideas transformed
              <br />
              into digital experiences.
            </h2>
          </div>

          <p>
            Explore design concepts showcasing different directions
            for modern websites, digital platforms and online experiences.
          </p>
        </div>

        <div className="projects-grid">
          {projects.map((project) => (
            <article className="project-card" key={project.number}>
              <div className="project-art">
                <img
                  src={project.image}
                  alt={`${project.name} concept preview`}
                  className="project-image"
                  loading="lazy"
                />

                <span className="art-number">{project.number}</span>
                <span className="art-label">POINT.A / CONCEPT</span>

                <div className="project-overlay">
                  <span>DESIGN CONCEPT</span>
                </div>
              </div>

              <div className="project-info">
                <div>
                  <h3>{project.name}</h3>
                  <p>{project.category}</p>
                </div>
                <span>↗</span>
              </div>
            </article>
          ))}
        </div>

        <p className="projects-disclaimer">
          These are concept projects created to demonstrate design
          directions. They are not presented as commissioned client work.
        </p>
      </section>

      {/* PROCESS */}
      <section className="section process-section" id="process">
        <div className="section-heading">
          <div>
            <div className="section-label">06 — HOW WE WORK</div>
            <h2>
              From first idea
              <br />
              to <span>final launch.</span>
            </h2>
          </div>

          <p>
            A clear process helps keep the project organized, makes
            decisions easier and gives everyone a shared direction.
          </p>
        </div>

        <div className="process-list">
          {processSteps.map((step) => (
            <article className="process-item" key={step.number}>
              <span className="process-number">{step.number}</span>

              <div className="process-main">
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </div>

              <span className="process-output">{step.output}</span>
            </article>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="section faq-section" id="faq">
        <div className="faq-layout">
          <div className="faq-intro">
            <div className="section-label">07 — FAQ</div>
            <h2>
              Questions?
              <br />
              <span>We've got answers.</span>
            </h2>
            <p>
              Have something else in mind? Tell us about your project
              and we'll be happy to discuss it.
            </p>
            <a href="#contact" className="text-link">
              Ask us about your project ↗
            </a>
          </div>

          <div className="faq-list">
            {faqs.map((faq, index) => {
              const isOpen = openFaq === index;
              const answerId = `faq-answer-${index}`;

              return (
                <article
                  className={`faq-item ${isOpen ? "faq-item-open" : ""}`}
                  key={faq.question}
                >
                  <button
                    type="button"
                    className="faq-question"
                    aria-expanded={isOpen}
                    aria-controls={answerId}
                    onClick={() => setOpenFaq(isOpen ? null : index)}
                  >
                    <span>{faq.question}</span>
                    <span className="faq-icon" aria-hidden="true">
                      {isOpen ? "−" : "+"}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="faq-answer" id={answerId}>
                      <p>{faq.answer}</p>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section className="contact-section" id="contact">
        <div className="contact-header">
          <div className="section-label">08 — START A PROJECT</div>

          <h2>
            Have an idea?
            <br />
            <span>Let's make it happen.</span>
          </h2>

          <p>
            Tell us about your business and what you want to build.
            Let's create a digital solution that moves your business forward.
          </p>
        </div>

        <form className="contact-form" onSubmit={handleContactSubmit}>
          <input
            type="text"
            name="_gotcha"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            style={{ display: "none" }}
          />

          <div className="contact-form-grid">
            <div className="form-group">
              <label htmlFor="contact-name">
                Full Name <span>*</span>
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                placeholder="Enter your full name"
                autoComplete="name"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="contact-email">
                Email Address <span>*</span>
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                placeholder="you@example.com"
                autoComplete="email"
                required
              />
            </div>

            <div className="form-group form-full">
              <label htmlFor="contact-project">
                Project Type <span>*</span>
              </label>
              <select
                id="contact-project"
                name="projectType"
                defaultValue=""
                required
              >
                <option value="" disabled>
                  Select your project type
                </option>
                <option value="Business Website">Business Website</option>
                <option value="E-commerce Website">E-commerce Website</option>
                <option value="Landing Page">Landing Page</option>
                <option value="Web Application">Web Application</option>
                <option value="Admin Dashboard">Admin Dashboard</option>
                <option value="Portfolio Website">Portfolio Website</option>
                <option value="Blog or Content Website">
                  Blog or Content Website
                </option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div className="form-group form-full">
              <label htmlFor="contact-message">
                Project Details <span>*</span>
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={6}
                placeholder="Describe your project, business goals and the features you need..."
                required
              />
            </div>
          </div>

          <div className="contact-form-footer">
            <p>* Required fields</p>

            <button
              type="submit"
              className="contact-submit"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Sending..." : "Send Inquiry"}
              {!isSubmitting && <span>↗</span>}
            </button>
          </div>

          {formStatus && (
            <p
              className="form-status"
              role="status"
              aria-live="polite"
              style={{
                color: isSuccess ? "#22c55e" : "#ef4444",
                marginTop: "16px",
              }}
            >
              {formStatus}
            </p>
          )}
        </form>

        {/* SOCIAL MEDIA */}
        <div className="social-section">
          <div className="social-heading">
            <div className="section-label">STAY CONNECTED</div>
            <h3>
              Let's connect
              <span> beyond the website.</span>
            </h3>
            <p>
              Discover POINT.A across our social platforms.
              Our digital presence is growing.
            </p>
          </div>

          <div className="social-grid">
            {socialLinks.map((social) => (
              <div className="social-link" key={social.name}>
                <span className="social-icon">
                  <SocialIcon name={social.icon} />
                </span>

                <span className="social-info">
                  <strong>{social.name}</strong>
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <a href="#home" className="logo">
          POINT<span>.</span>A
        </a>

        <p>© 2026 POINT.A. All rights reserved.</p>

        <div className="footer-socials">
          {socialLinks.map((social) => (
            <span key={social.name} aria-label={social.name} title={social.name}>
              <SocialIcon name={social.icon} />
            </span>
          ))}
        </div>

        <a href="#home">Back to top ↑</a>
      </footer>
    </main>
  );
}
