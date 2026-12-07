import { useEffect, useRef, useState } from "react";
import {
  footerServices,
  quickLinks,
  regions,
} from "./content.js";
import { apiUrl } from "./api.js";

function ArrowIcon({ diagonal = false }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="arrow-icon">
      {diagonal ? (
        <path d="M5 15 15 5M6 5h9v9" />
      ) : (
        <path d="M3 10h13m-5-5 5 5-5 5" />
      )}
    </svg>
  );
}

function PageIntro({ eyebrow, title, accent, description }) {
  return (
    <header className="page-intro">
      <div className="container">
        <div className="eyebrow eyebrow-light"><span className="eyebrow-dot" />{eyebrow}</div>
        <h1>{title} <span>{accent}</span></h1>
        <p>{description}</p>
      </div>
    </header>
  );
}

function ContactPage() {
  const [values, setValues] = useState({
    name: "",
    email: "",
    phone: "",
    organization: "",
    region: "",
    service: "",
    message: "",
  });
  const [status, setStatus] = useState({ kind: "idle", message: "" });

  function updateField(event) {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
  }

  async function submitEnquiry(event) {
    event.preventDefault();
    setStatus({ kind: "submitting", message: "" });

    try {
      const response = await fetch(apiUrl("/api/contact"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const result = await response.json();
      if (!response.ok) {
        throw new Error(result.error || "Your enquiry could not be sent.");
      }

      const message = result.notification === "sent"
        ? "Thanks — your enquiry is saved and the team has been notified."
        : result.notification === "not-configured"
          ? "Your enquiry is saved. Email notifications are not configured on the server yet."
          : "Your enquiry is saved, but the team notification could not be sent. Please call if you need a quick response.";
      setStatus({ kind: "success", message });
      setValues({
        name: "",
        email: "",
        phone: "",
        organization: "",
        region: "",
        service: "",
        message: "",
      });
    } catch (error) {
      setStatus({ kind: "error", message: error.message });
    }
  }

  return (
    <>
      <PageIntro
        eyebrow="Talk to our team"
        title="Tell us what"
        accent="you need."
        description="Share a few details about your project and we’ll help you work out the next step."
      />
      <section className="page-section">
        <div className="container contact-layout">
          <aside className="contact-details">
            <div className="eyebrow"><span className="eyebrow-dot" /> Contact details</div>
            <h2>One clear conversation gets things moving.</h2>
            <p>For a faster quote, include quantities, dates, destination and any setup requirements.</p>
            <a href="tel:+971564090907"><span aria-hidden="true">☎</span> +971 56 409 0907</a>
            <a href="mailto:Leads@vrstech.com"><span aria-hidden="true">✉</span> Leads@vrstech.com</a>
            <address>Dubai, United Arab Emirates<br />Serving regional project requirements</address>
            <a className="text-link" href="#services">Browse rental categories <ArrowIcon /></a>
          </aside>
          <form className="contact-form" onSubmit={submitEnquiry}>
            <div className="form-heading">
              <span>Project enquiry</span>
              <p>Fields marked with * are required.</p>
            </div>
            <div className="form-grid">
              <label>
                Name *
                <input name="name" autoComplete="name" maxLength="120" required value={values.name} onChange={updateField} />
              </label>
              <label>
                Work email *
                <input name="email" type="email" autoComplete="email" maxLength="254" required value={values.email} onChange={updateField} />
              </label>
              <label>
                Phone
                <input name="phone" type="tel" autoComplete="tel" maxLength="40" value={values.phone} onChange={updateField} />
              </label>
              <label>
                Company
                <input name="organization" autoComplete="organization" maxLength="160" value={values.organization} onChange={updateField} />
              </label>
              <label>
                Destination
                <select name="region" value={values.region} onChange={updateField}>
                  <option value="">Choose a destination</option>
                  {regions.map((region) => (
                    <option key={region.id} value={region.label}>{region.label}</option>
                  ))}
                </select>
              </label>
              <label>
                What are you looking for?
                <select name="service" value={values.service} onChange={updateField}>
                  <option value="">Choose a category</option>
                  {footerServices.map((service) => (
                    <option key={service.slug} value={service.label}>{service.label}</option>
                  ))}
                </select>
              </label>
              <label className="form-full">
                Project details *
                <textarea name="message" rows="5" minLength="10" maxLength="4000" required value={values.message} onChange={updateField} placeholder="Equipment, quantity, dates, venue and anything else we should know" />
              </label>
            </div>
            <button className="button button-orange" type="submit" disabled={status.kind === "submitting"}>
              {status.kind === "submitting" ? "Sending enquiry…" : "Send enquiry"} <ArrowIcon />
            </button>
            {status.message && (
              <p className={`form-status ${status.kind}`} role={status.kind === "error" ? "alert" : "status"}>
                {status.message}
              </p>
            )}
          </form>
        </div>
      </section>
    </>
  );
}

function BlogPage({ slug }) {
  const [posts, setPosts] = useState([]);
  const [post, setPost] = useState(null);
  const [status, setStatus] = useState("loading");

  useEffect(() => {
    const controller = new AbortController();
    setPosts([]);
    setPost(null);
    setStatus("loading");

    async function loadBlog() {
      try {
        const path = slug ? `/api/blogs/${encodeURIComponent(slug)}` : "/api/blogs";
        const response = await fetch(apiUrl(path), { signal: controller.signal });
        if (response.status === 404 && slug) {
          setStatus("not-found");
          return;
        }
        if (!response.ok) throw new Error(`Blog request failed (${response.status})`);
        const result = await response.json();
        if (slug) {
          if (!result.data || typeof result.data.content !== "string") {
            throw new Error("The blog response was not in the expected format.");
          }
          setPost(result.data);
        } else {
          if (!Array.isArray(result.data)) {
            throw new Error("The blog response was not in the expected format.");
          }
          setPosts(result.data);
        }
        setStatus("ready");
      } catch (error) {
        if (error.name !== "AbortError") {
          console.error("Could not load blog posts:", error);
          setStatus("error");
        }
      }
    }

    loadBlog();
    return () => controller.abort();
  }, [slug]);

  if (status === "loading") {
    return <section className="page-section"><div className="container services-message" role="status">Loading insights…</div></section>;
  }

  if (status === "error") {
    return <section className="page-section"><div className="container services-message error-message" role="alert">We couldn’t load the blog posts. Please try again in a moment.</div></section>;
  }

  if (status === "not-found") return <NotFoundPage />;

  if (slug && post) {
    return (
      <>
        <PageIntro
          eyebrow={`${post.category} · ${new Date(post.createdAt).toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" })}`}
          title={post.title}
          accent=""
          description={post.excerpt}
        />
        <article className="article-page container">
          <img src={post.image} alt={post.title} />
          <div className="article-copy">
            {post.content.split(/\r?\n\s*\r?\n/).filter(Boolean).map((paragraph, index) => <p key={index}>{paragraph}</p>)}
            <a className="text-link" href="#page/blog">Back to all insights <ArrowIcon /></a>
          </div>
        </article>
      </>
    );
  }

  return (
    <>
      <PageIntro
        eyebrow="Ideas for what’s next"
        title="Useful notes for"
        accent="better setups."
        description="Practical notes from the VRS team for planning equipment, preparing teams and making events run smoothly."
      />
      <section className="page-section">
        <div className="container blog-grid">
          {posts.map((item) => (
            <article className="blog-card" key={item.slug}>
              <a className="blog-image" href={`#page/blog/${item.slug}`}>
                <img src={item.image} alt="" loading="lazy" />
              </a>
              <div className="blog-card-copy">
                <div className="blog-meta">{item.category}<span />{new Date(item.createdAt).toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" })}</div>
                <h2><a href={`#page/blog/${item.slug}`}>{item.title}</a></h2>
                <p>{item.excerpt}</p>
                <a className="text-link" href={`#page/blog/${item.slug}`}>Read the guide <ArrowIcon /></a>
              </div>
            </article>
          ))}
          {posts.length === 0 && <p className="services-message">New insights are coming soon.</p>}
        </div>
      </section>
    </>
  );
}

function RegionPage({ id }) {
  const region = regions.find((item) => item.id === id);
  const serviceGridRef = useRef(null);

  useEffect(() => {
    const cards = serviceGridRef.current?.querySelectorAll(".card-reveal");
    if (!cards?.length) return undefined;

    if (!("IntersectionObserver" in window)) {
      cards.forEach((card) => card.classList.add("is-visible"));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
    );
    cards.forEach((card) => observer.observe(card));
    return () => observer.disconnect();
  }, [id]);

  if (!region) return <NotFoundPage />;

  const serviceImages = [
    "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=900&q=85",
    "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?auto=format&fit=crop&w=900&q=85",
    "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=900&q=85",
    "https://images.unsplash.com/photo-1593784991095-a205069470b6?auto=format&fit=crop&w=900&q=85",
    "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&w=900&q=85",
    "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&w=900&q=85",
    "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=900&q=85",
    "https://images.unsplash.com/photo-1506157786151-b8491531f063?auto=format&fit=crop&w=900&q=85",
  ];

  function updateCardTilt(event) {
    if (event.pointerType !== "mouse") return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width;
    const y = (event.clientY - bounds.top) / bounds.height;
    event.currentTarget.style.setProperty("--tilt-x", `${(0.5 - y) * 8}deg`);
    event.currentTarget.style.setProperty("--tilt-y", `${(x - 0.5) * 8}deg`);
  }

  function resetCardTilt(event) {
    event.currentTarget.style.removeProperty("--tilt-x");
    event.currentTarget.style.removeProperty("--tilt-y");
  }

  return (
    <>
      <PageIntro
        eyebrow={`Regional service area · ${region.country}`}
        title="Equipment and support"
        accent={`for ${region.country}.`}
        description={`Explore ${region.serviceType.toLowerCase()} and tell us about the location, timeline and equipment your project requires.`}
      />
      <section className="page-section">
        <div className="container region-page-content">
          <div className="region-callout">
            <div>
              <div className="eyebrow"><span className="eyebrow-dot" /> Local project planning</div>
              <h2>Start with your requirements. We’ll confirm the details.</h2>
            </div>
            <a className="button button-orange" href="#page/contact">Discuss a project <ArrowIcon /></a>
          </div>
          <div className="region-service-grid" ref={serviceGridRef}>
            {footerServices.slice(0, 8).map((service, index) => (
              <a
                className="region-service-card card-reveal"
                href={`#page/service/${service.slug}`}
                key={service.slug}
                style={{ "--card-reveal-delay": `${(index % 4) * 90}ms` }}
                onPointerMove={updateCardTilt}
                onPointerLeave={resetCardTilt}
              >
                <img
                  className="region-service-image"
                  src={serviceImages[index]}
                  alt=""
                  loading="lazy"
                />
                <span className="region-service-number">{String(index + 1).padStart(2, "0")}</span>
                <strong>{service.label}</strong>
                <ArrowIcon diagonal />
              </a>
            ))}
          </div>
          <p className="region-disclaimer">Availability, delivery and support options are confirmed for each destination and request.</p>
        </div>
      </section>
    </>
  );
}

function ServicePage({ slug }) {
  const service = footerServices.find((item) => item.slug === slug);
  if (!service) return <NotFoundPage />;
  const title = `${service.label} rental`;

  if (slug === "stage-rental") {
    const categories = [
      { label: "Stage rental", slug: "stage-rental", active: true, icon: "▣" },
      { label: "LED & Display", slug: "led-screen-rental", icon: "▧" },
      { label: "Computer & Laptop", slug: "laptop-rental", icon: "▰" },
      { label: "Printer & Copier", slug: "printer-rental", icon: "▤" },
      { label: "Projector rental", slug: "projector-rental", icon: "◫" },
      { label: "IT infrastructure", slug: "server-rental", icon: "▦" },
    ];
    const stageOptions = [
      { label: "Stage Rental", image: "https://images.unsplash.com/photo-1506157786151-b8491531f063?auto=format&fit=crop&w=500&q=80" },
      { label: "Truss Rental", image: "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=500&q=80" },
      { label: "Light Rental", image: "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?auto=format&fit=crop&w=500&q=80" },
      { label: "DJ Rental", image: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=500&q=80" },
      { label: "Sound Rental", image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?auto=format&fit=crop&w=500&q=80" },
      { label: "Audio Visual Rental", image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=500&q=80" },
    ];

    return (
      <>
        <section className="stage-hero">
          <img
            className="stage-hero-image"
            src="https://images.unsplash.com/photo-1506157786151-b8491531f063?auto=format&fit=crop&w=1800&q=88"
            alt="Professional modular stage setup for a live event"
          />
          <div className="stage-hero-overlay" />
          <div className="container stage-hero-inner">
            <div className="stage-hero-copy">
              <div className="eyebrow eyebrow-light"><span className="eyebrow-dot" /> VRS IT &amp; AV Rentals</div>
              <h1>Premium Stage<br /><span>Dubai for Every Event</span></h1>
              <div className="stage-trust-grid">
                <div><strong>17+ Years of<br />Experience</strong><span>Proven UAE expertise.</span></div>
                <div><strong>Scalable Spaces</strong><span>Adaptable to any room size.</span></div>
                <div><strong>Quality Guaranteed</strong><span>Trusted, reliable equipment.</span></div>
              </div>
            </div>
            <aside className="stage-enquiry">
              <h2>Reach Out for Quick Assistance</h2>
              <span>Premium AV Rentals in Dubai, UAE</span>
              <label>Your Name<input type="text" placeholder="Full name" /></label>
              <label>Phone Number<input type="tel" placeholder="+971" /></label>
              <label>Message<textarea rows="3" placeholder="Your message (optional)" /></label>
              <a className="button button-dark" href="#page/contact">Send a Quote <ArrowIcon /></a>
            </aside>
          </div>
          <div className="container stage-category-wrap">
            <nav className="stage-category-menu" aria-label="AV rental categories">
              <div className="stage-category-list">
                {categories.map((category) => (
                  <a
                    key={category.slug}
                    className={category.active ? "active" : ""}
                    href={`#page/service/${category.slug}`}
                  >
                    <span>{category.icon}</span>{category.label}<b>›</b>
                  </a>
                ))}
              </div>
              <div className="stage-option-grid">
                {stageOptions.map((option) => (
                  <a
                    key={option.label}
                    href={option.label === "Stage Rental" ? "#page/service/stage-rental" : "#services"}
                  >
                    <img src={option.image} alt="" loading="lazy" />
                    <strong>{option.label}</strong>
                  </a>
                ))}
              </div>
            </nav>
          </div>
        </section>
        <section className="stage-content-section">
          <div className="container service-detail-layout">
            <div className="service-detail-copy">
              <div className="eyebrow"><span className="eyebrow-dot" /> Stage &amp; event production</div>
              <h2>Expert Stage Rental in Dubai for Corporate Events and Live Shows</h2>
              <p>VRS provides complete stage solutions that combine LED walls, sound systems, projectors, lighting, rigging and truss structures into one integrated setup.</p>
              <p>Our certified team supports stage design, installation, testing, technical operations and dismantling for conferences, exhibitions, award ceremonies and concerts.</p>
              <a className="button button-orange" href="#page/contact">Request availability <ArrowIcon /></a>
            </div>
            <div className="service-detail-list">
              <h3>Complete stage support</h3>
              <ul>
                <li>Venue assessment and stage planning</li>
                <li>LED, projection and audio integration</li>
                <li>Truss, rigging and lighting setup</li>
                <li>On-site technical support and dismantling</li>
              </ul>
            </div>
          </div>
        </section>
      </>
    );
  }

  return (
    <>
      <PageIntro
        eyebrow="Rental category"
        title={title}
        accent="made practical."
        description={`Tell us how you plan to use ${service.label.toLowerCase()} equipment, where it needs to be and when you need it.`}
      />
      <section className="page-section">
        <div className="container service-detail-layout">
          <div className="service-detail-copy">
            <div className="eyebrow"><span className="eyebrow-dot" /> Your project, your setup</div>
            <h2>Find the right configuration before you book.</h2>
            <p>Share the quantity, duration, destination and any accessories or technical support you may need. The team can review your request and confirm availability and next steps.</p>
            <a className="button button-orange" href="#page/contact">Request availability <ArrowIcon /></a>
          </div>
          <div className="service-detail-list">
            <h3>Helpful details to include</h3>
            <ul>
              <li>How many items your team needs</li>
              <li>Project dates and delivery location</li>
              <li>Software, connections or accessories</li>
              <li>Whether setup or on-site help is needed</li>
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}

function AboutPage() {
  return (
    <>
      <PageIntro
        eyebrow="About VRS"
        title="Practical technology,"
        accent="thoughtfully delivered."
        description="A rental partner for teams that need dependable equipment without adding unnecessary complexity."
      />
      <section className="page-section">
        <div className="container about-page-layout">
          <img src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1200&q=85" alt="Colleagues working together around a table" />
          <div>
            <div className="eyebrow"><span className="eyebrow-dot" /> Our approach</div>
            <h2>Make the equipment part feel simple.</h2>
            <p>Every project starts with a different mix of people, places and deadlines. We bring the equipment conversation together early so teams can focus on the work, event or experience they are building.</p>
            <p>From business devices to event production essentials, the goal is a clear plan, a suitable setup and support that fits the request.</p>
            <a className="button button-dark" href="#page/contact">Talk with our team <ArrowIcon /></a>
          </div>
        </div>
      </section>
    </>
  );
}

function CareersPage() {
  return (
    <>
      <PageIntro
        eyebrow="Careers"
        title="Build useful"
        accent="technology experiences."
        description="We value curious people who enjoy solving practical problems and helping teams get more from technology."
      />
      <section className="page-section">
        <div className="container simple-page-card">
          <h2>Interested in working with us?</h2>
          <p>Tell us what kind of work you enjoy, where you are based and how you would like to contribute. We’ll keep your note with our team for future opportunities.</p>
          <a className="button button-orange" href="#page/contact">Introduce yourself <ArrowIcon /></a>
        </div>
      </section>
    </>
  );
}

function PrivacyPage() {
  return (
    <>
      <PageIntro
        eyebrow="Privacy"
        title="Your information,"
        accent="handled with care."
        description="A plain-language overview of the information this demo experience requests."
      />
      <section className="page-section">
        <div className="container legal-copy">
          <h2>Information you send us</h2>
          <p>When you submit an enquiry, the details in the form are sent to the site API so the team can respond. Contact records are stored in the configured database. Email notifications are sent only when SMTP settings are configured.</p>
          <h2>How to request an update</h2>
          <p>For questions about an enquiry or a request to update its details, use the contact page and include the email address used when submitting it.</p>
          <p className="legal-note">This starter notice should be reviewed and completed by the site owner or legal adviser before production use.</p>
        </div>
      </section>
    </>
  );
}

function SitemapPage() {
  return (
    <>
      <PageIntro
        eyebrow="Explore"
        title="Find your"
        accent="way around."
        description="Browse the main pages, rental categories and regional landing pages in one place."
      />
      <section className="page-section">
        <div className="container sitemap-grid">
          <div><h2>Pages</h2>{quickLinks.map((item) => <a key={item.label} href={item.href}>{item.label}<ArrowIcon diagonal /></a>)}</div>
          <div><h2>Rental categories</h2>{footerServices.map((item) => <a key={item.slug} href={`#page/service/${item.slug}`}>{item.label}<ArrowIcon diagonal /></a>)}</div>
          <div><h2>Regions</h2>{regions.map((item) => <a key={item.id} href={`#market/${item.id}`}>{item.label}<ArrowIcon diagonal /></a>)}</div>
        </div>
      </section>
    </>
  );
}

function BrochuresPage() {
  return (
    <>
      <PageIntro
        eyebrow="Resources"
        title="A clear overview,"
        accent="ready to keep."
        description="Print this equipment overview or save it as a PDF to share with your project team."
      />
      <section className="page-section">
        <div className="container brochure-layout">
          <div className="brochure-overview">
            <div className="eyebrow"><span className="eyebrow-dot" /> VRS Technologies</div>
            <h2>Equipment for teams, venues and live audiences.</h2>
            <p>Use this overview to start a conversation about equipment, timing, delivery and support for your project.</p>
            <div className="brochure-category-grid">
              {footerServices.map((service) => (
                <span key={service.slug}>{service.label}</span>
              ))}
            </div>
          </div>
          <article className="brochure-card">
            <span className="brochure-file" aria-hidden="true">PDF</span>
            <div><h2>IT &amp; AV rental overview</h2><p>Equipment categories, request checklist and project planning notes.</p></div>
            <button className="button button-dark" type="button" onClick={() => window.print()}>Print / Save PDF</button>
          </article>
          <article className="brochure-card">
            <span className="brochure-file" aria-hidden="true">PDF</span>
            <div><h2>Technology services overview</h2><p>A quick guide to discussing devices, displays and event requirements.</p></div>
            <button className="button button-dark" type="button" onClick={() => window.print()}>Print / Save PDF</button>
          </article>
        </div>
      </section>
    </>
  );
}

function NotFoundPage() {
  return (
    <>
      <PageIntro eyebrow="Page not found" title="Let’s get you" accent="back on track." description="That page isn’t available in this preview." />
      <section className="page-section"><div className="container simple-page-card"><a className="button button-orange" href="#home">Return to the homepage <ArrowIcon /></a></div></section>
    </>
  );
}

export function RoutedPage({ route }) {
  const [kind, ...parts] = (route || "").split("/");
  if (kind === "market") return <RegionPage id={parts[0]} />;
  if (kind !== "page") return <NotFoundPage />;

  switch (parts[0]) {
    case "about": return <AboutPage />;
    case "contact": return <ContactPage />;
    case "blog": return <BlogPage slug={parts[1]} />;
    case "careers": return <CareersPage />;
    case "privacy": return <PrivacyPage />;
    case "sitemap": return <SitemapPage />;
    case "brochures": return <BrochuresPage />;
    case "service": return <ServicePage slug={parts[1]} />;
    default: return <NotFoundPage />;
  }
}
