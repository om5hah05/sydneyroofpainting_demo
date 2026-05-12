import { useEffect, useMemo, useRef, useState } from "react";

const asset = (path) => `${import.meta.env.BASE_URL}${path}`;

const SERVICES = [
  {
    title: "Roof Painting",
    description: "High-quality roof coating systems for terracotta, concrete and metal roofs.",
    image: asset("assets/images/banner-bg.jpg"),
    alt: "Roof painting service in Sydney",
    highlights: ["Color consultation", "UV-stable protective coatings"]
  },
  {
    title: "Roof Restoration",
    description: "Repair, reseal and repaint old roofs to restore look and weather protection.",
    image: asset("assets/images/workers-thumbsup.png"),
    alt: "Roofing team after restoration work",
    highlights: ["Tile and ridge repairs", "Surface prep + recoating"]
  },
  {
    title: "Roof Cleaning",
    description: "Pressure cleaning and moss removal to prepare your roof for long-term performance.",
    image: asset("assets/images/roof-cleaning.png"),
    alt: "Roof cleaning and maintenance result",
    highlights: ["Moss and algae removal", "Safe wash process"]
  },
  {
    title: "Roof Leak Repairs",
    description: "Targeted leak detection and repair for tiles, flashing, gutters and ridge capping.",
    image: asset("assets/images/roofers-team.png"),
    alt: "Roof leak repair professionals at work",
    highlights: ["Leak source diagnostics", "Fast emergency response"]
  }
];

const FAQ_ITEMS = [
  {
    q: "How do I know if my roof needs repairs?",
    a: "Signs include water stains, broken tiles, rust spots, sagging gutters and peeling coatings."
  },
  {
    q: "Do you provide emergency repairs?",
    a: "Yes. We provide rapid leak response across Sydney and can apply temporary or permanent fixes."
  },
  {
    q: "Which roof types do you service?",
    a: "Terracotta tile, concrete tile, metal and Colorbond roofing systems."
  }
];

const AREAS = [
  { title: "North Shore", text: "Pymble, Chatswood, Lane Cove, North Sydney and nearby suburbs." },
  { title: "Eastern Suburbs", text: "Double Bay, Edgecliff, Bondi Junction and surrounding coastal suburbs." },
  { title: "Inner West", text: "Balmain, Newtown, Marrickville, Leichhardt and nearby areas." },
  { title: "Greater Sydney", text: "Contact us to confirm availability for your suburb and inspection date." }
];

const HERO_WORDS = ["Roof Restoration", "Roof Repairs", "Roof Cleaning", "Roof Protection"];
const PROCESS_JOURNEY = [
  {
    title: "Inspect & Diagnose",
    timeframe: "Day 1",
    description: "We inspect tiles, flashing, gutters and roof problem areas to find the cause of damage.",
    outcome: "Clear inspection findings"
  },
  {
    title: "Plan & Quote",
    timeframe: "Day 2 to 3",
    description: "We explain the issue, recommend the best fix, and confirm scope, timing and pricing.",
    outcome: "Clear quote and schedule"
  },
  {
    title: "Prepare Surface",
    timeframe: "Day 4",
    description: "We clean, repair and prepare the roof so the work is done on a solid surface.",
    outcome: "Roof ready for repair or coating"
  },
  {
    title: "Coat & Protect",
    timeframe: "Day 5 to 6",
    description: "We complete the agreed repairs or apply protective roof coatings for long-term performance.",
    outcome: "Roof sealed and protected"
  },
  {
    title: "Final Quality Walkthrough",
    timeframe: "Final day",
    description: "We do a final check, clean up, and make sure the finished work meets our standards.",
    outcome: "Completed job and handover"
  }
];
const CREATIVE_STORIES = [
  {
    title: "Terracotta Roof Restoration",
    subtitle: "Weathered tiles repaired, repointed and recoated for long-term durability.",
    image: asset("assets/images/roof-cleaning.png"),
    location: "Pymble, Sydney"
  },
  {
    title: "Leak Repair & Flashing Upgrade",
    subtitle: "Targeted leak repairs with flashing upgrades and protective repainting.",
    image: asset("assets/images/roofers-team.png"),
    location: "Double Bay, Sydney"
  },
  {
    title: "Roof Repaint Transformation",
    subtitle: "Full clean and color refresh to modernise the home exterior.",
    image: asset("assets/images/workers-thumbsup.png"),
    location: "Edgecliff, Sydney"
  }
];
const AVAILABILITY = [
  { title: "Next Inspection Slots", value: "Tue / Thu / Sat" },
  { title: "Average Response Time", value: "Within 1 Business Day" },
  { title: "Emergency Leak Callouts", value: "Same-Day Priority" }
];
const PROBLEM_SOLUTIONS = [
  {
    id: "leaking",
    label: "Leaking",
    title: "Active Roof Leaks",
    image: asset("assets/images/leak.png"),
    teaser: "Ceiling stains, drips or sudden damp patches after rain.",
    summary: "Water marks, drips or damp ceilings usually point to flashing, cracked tiles or valley issues.",
    points: ["Leak source testing and diagnosis", "Flashing, ridge and gutter repairs", "Weatherproof sealing and prevention"],
    cta: "Book Leak Inspection"
  },
  {
    id: "faded",
    label: "Faded Paint",
    title: "Faded or Patchy Roof Colour",
    image: asset("assets/images/fading paint.png"),
    teaser: "Uneven colour, oxidised surfaces or coating breakdown.",
    summary: "UV damage and weather wear can reduce curb appeal and protective performance over time.",
    points: ["Pressure clean and prep", "Primer and high-build coating system", "Colour refresh matched to your home style"],
    cta: "Book Roof Repaint Quote"
  },
  {
    id: "tiles",
    label: "Broken Tiles",
    title: "Cracked or Broken Tiles",
    image: asset("assets/images/cracked tile.png"),
    teaser: "Loose tiles, visible cracks or minor storm impact damage.",
    summary: "Damaged tiles can lead to moisture entry and underlay deterioration if left untreated.",
    points: ["Tile replacement and re-bedding", "Ridge cap and pointing repairs", "Preventive checks for nearby weak points"],
    cta: "Book Tile Repair Visit"
  },
  {
    id: "moss",
    label: "Moss Growth",
    title: "Moss, Lichen or Debris",
    image: asset("assets/images/moss.png"),
    teaser: "Dark streaks, green growth and blocked water flow areas.",
    summary: "Organic growth traps moisture and shortens coating lifespan, especially in shaded roof areas.",
    points: ["Safe roof wash and moss removal", "Surface treatment before repainting", "Maintenance advice to slow regrowth"],
    cta: "Book Roof Clean"
  }
];
const ISSUE_TRUST_BADGES = ["Licensed & Insured Team", "Detailed Scope Before Work", "Warranty-Backed Workmanship"];

function useRevealOnScroll() {
  useEffect(() => {
    const elements = document.querySelectorAll("[data-reveal]");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("in-view");
        });
      },
      { threshold: 0.12 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
}

function initialsFromName(name) {
  const safeName = String(name || "").trim();
  if (!safeName) return "GR";
  return safeName
    .split(/\s+/)
    .slice(0, 2)
    .map((piece) => piece[0]?.toUpperCase() || "")
    .join("");
}

function safePhotoUrl(review) {
  const rawUrl = review.profilePhotoUrl || review.profile_photo_url || review.authorPhotoUrl || review.profilePhoto;
  if (!rawUrl) return "";
  const url = String(rawUrl).trim();
  if (url.startsWith("http://") || url.startsWith("https://") || url.startsWith("/")) return url;
  return "";
}

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [formStatus, setFormStatus] = useState("");
  const [reviews, setReviews] = useState([]);
  const [faqOpen, setFaqOpen] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [heroWordIndex, setHeroWordIndex] = useState(0);
  const [testimonialIndex, setTestimonialIndex] = useState(0);
  const [activeStory, setActiveStory] = useState(0);
  const [activeJourneyStep, setActiveJourneyStep] = useState(0);
  const [activeProblem, setActiveProblem] = useState(PROBLEM_SOLUTIONS[0].id);
  const [showStickyActions, setShowStickyActions] = useState(false);
  const heroSectionRef = useRef(null);

  useRevealOnScroll();

  useEffect(() => {
    const loadReviews = async () => {
      try {
        const response = await fetch("/data/google-reviews.json", { cache: "no-store" });
        if (!response.ok) throw new Error("Could not load reviews");
        const payload = await response.json();
        const incoming = Array.isArray(payload?.reviews) ? payload.reviews : [];
        const filtered = incoming.filter((review) => Number(review.rating) >= 4).slice(0, 6);
        setReviews(filtered);
      } catch (error) {
        setReviews([]);
      }
    };

    loadReviews();
  }, []);

  useEffect(() => {
    const heroEl = heroSectionRef.current;
    if (!heroEl) return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setShowStickyActions(!entry.isIntersecting);
      },
      { threshold: 0.2 }
    );
    observer.observe(heroEl);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const next = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
      setScrollProgress(next);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setHeroWordIndex((prev) => (prev + 1) % HERO_WORDS.length);
    }, 2200);
    return () => window.clearInterval(timer);
  }, []);

  const finalReviews = useMemo(() => {
    if (reviews.length) return reviews;
    return [
      {
        authorName: "Sally K.",
        rating: 5,
        text: "Courteous, prompt and professional from start to finish. Our roof looks brand new."
      },
      {
        authorName: "John M.",
        rating: 5,
        text: "Great communication, clean work site and no surprise costs. Highly recommended."
      },
      {
        authorName: "Alex G.",
        rating: 4,
        text: "They handled weather delays really well and still delivered a great outcome."
      }
    ];
  }, [reviews]);

  useEffect(() => {
    if (finalReviews.length < 2) return undefined;
    const timer = window.setInterval(() => {
      setTestimonialIndex((prev) => (prev + 1) % finalReviews.length);
    }, 3500);
    return () => window.clearInterval(timer);
  }, [finalReviews]);

  const handleSubmit = (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") || "").trim();
    if (!name) {
      setFormStatus("Please enter your name before submitting.");
      return;
    }
    setFormStatus(`Thanks ${name}, our team will contact you shortly.`);
    event.currentTarget.reset();
  };

  const selectedProblem = PROBLEM_SOLUTIONS.find((item) => item.id === activeProblem) || PROBLEM_SOLUTIONS[0];
  const selectedJourneyStep = PROCESS_JOURNEY[activeJourneyStep] || PROCESS_JOURNEY[0];

  return (
    <>
      <div className="scroll-progress" style={{ width: `${scrollProgress}%` }} />
      <header className="site-header" id="top">
        <div className="container nav-wrap">
          <a className="brand" href="#top">
            <img src={asset("assets/images/logo.webp")} alt="Sydney Roof Painting logo" className="brand-logo" />
            <span>Sydney Roof Painting</span>
          </a>
          <button
            className="nav-toggle"
            aria-label="Open menu"
            aria-expanded={isMenuOpen ? "true" : "false"}
            onClick={() => setIsMenuOpen((current) => !current)}
          >
            Menu
          </button>
          <nav className={`nav ${isMenuOpen ? "open" : ""}`}>
            <a href="#services">Services</a>
            <a href="#service-areas">Service Areas</a>
            <a href="#why-us">Why Us</a>
            <a href="#process">Process</a>
            <a href="#faq">FAQ</a>
            <a href="#contact" className="btn btn-small">
              Get Quote
            </a>
          </nav>
        </div>
      </header>

      <main>
        <section className="hero" data-reveal ref={heroSectionRef}>
          <video
            className="hero-video-bg"
            src={asset("assets/video-loop.mp4")}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            aria-hidden="true"
          />
          <div className="hero-orb hero-orb-one" aria-hidden="true" />
          <div className="hero-orb hero-orb-two" aria-hidden="true" />
          <div className="container hero-grid">
            <div className="hero-copy">
              <p className="kicker">35+ years of roofing experience</p>
              <h1 className="hero-title">
                <span className="hero-title-line">Roof Painting &</span>
                <span className="hero-title-line">
                  <span className="hero-word" key={HERO_WORDS[heroWordIndex]}>
                    {HERO_WORDS[heroWordIndex]}
                  </span>
                </span>
                <span className="hero-title-line">in Sydney</span>
              </h1>
              <p className="lead hero-lead">
                Protect your home, lift street appeal, and extend roof life with expert painting, restoration and repair
                services across Sydney.
              </p>
              <div className="hero-cta">
                <a href="#contact" className="btn">
                  Book Free Inspection
                </a>
                <a href="tel:+61451111171" className="btn btn-outline">
                  Call +61 451 111 171
                </a>
              </div>
              <ul className="hero-points">
                <li>Detailed upfront roof assessments</li>
                <li>Clear written scope before work starts</li>
                <li>Careful site cleanup after completion</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="section availability-section" data-reveal>
          <div className="container">
            <div className="availability-head">
              <p className="kicker">Urgency & availability</p>
              <h2>Limited Inspection Spots Each Week</h2>
            </div>
            <div className="availability-grid">
              {AVAILABILITY.map((item) => (
                <article className="availability-card" key={item.title}>
                  <p>{item.title}</p>
                  <h3>{item.value}</h3>
                </article>
              ))}
            </div>
            <p className="small availability-note">Tip: Popular suburbs often fill first after heavy rain periods.</p>
          </div>
        </section>

        <section className="section section-alt" id="roof-problem-checker" data-reveal>
          <div className="container">
            <p className="kicker">Roof issue checker</p>
            <h2>What Problem Are You Seeing?</h2>
            <p className="lead">Choose your main issue to get the recommended next step before booking.</p>
            <div className="issue-grid" role="tablist" aria-label="Roof problem selector">
              {PROBLEM_SOLUTIONS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={activeProblem === item.id}
                  className={`issue-card ${activeProblem === item.id ? "active" : ""}`}
                  onClick={() => setActiveProblem(item.id)}
                >
                  <img src={item.image} alt={`${item.label} roof issue`} className="issue-thumb" loading="lazy" />
                  <strong>{item.title}</strong>
                  <span>{item.teaser}</span>
                </button>
              ))}
            </div>
            <article className="problem-card card-lift">
              <h3>{selectedProblem.title}</h3>
              <p className="problem-summary">{selectedProblem.summary}</p>
              <p className="problem-included-label">What&apos;s included</p>
              <ul>
                {selectedProblem.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
              <div className="problem-trust-row">
                {ISSUE_TRUST_BADGES.map((badge) => (
                  <span key={badge}>{badge}</span>
                ))}
              </div>
              <a href="#contact" className="btn">
                {selectedProblem.cta}
              </a>
            </article>
          </div>
        </section>

        <section className="section" id="services" data-reveal>
          <div className="container">
            <p className="kicker">What we do</p>
            <h2>Complete Roofing Services</h2>
            <div className="cards">
              {SERVICES.map((service, index) => (
                <article className="card card-lift service-card" key={service.title}>
                  <span className="service-index">{String(index + 1).padStart(2, "0")}</span>
                  <img src={service.image} alt={service.alt} className="card-image" loading="lazy" />
                  <h3>{service.title}</h3>
                  <p className="service-summary">{service.description}</p>
                  <ul className="service-highlights">
                    {service.highlights.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                  <a href="#contact" className="service-link">
                    Book Inspection
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section shingle-section" data-reveal>
          <div className="container shingle-grid">
            <div>
              <p className="kicker">Shingle education</p>
              <h2>Key Roof Shingle Components Explained</h2>
              <p className="lead">
                This close-up visual helps explain which shingle components are most important for weather protection and what
                to watch for during inspections.
              </p>
            </div>
            <div className="shingle-video-wrap card-lift">
              <video
                className="shingle-video"
                src={asset("assets/asphalt-shingle-detail.mp4")}
                autoPlay
                muted
                playsInline
                preload="metadata"
              />
            </div>
          </div>
        </section>

        <section className="section" id="process" data-reveal>
          <div className="container">
            <p className="kicker">HOW IT WORKS</p>
            <h2>Project Journey Timeline</h2>
            <div className="timeline-selector" role="tablist" aria-label="Project journey steps">
              {PROCESS_JOURNEY.map((step, idx) => (
                <button
                  key={step.title}
                  type="button"
                  role="tab"
                  aria-selected={activeJourneyStep === idx}
                  className={`timeline-tab ${activeJourneyStep === idx ? "active" : ""}`}
                  onClick={() => setActiveJourneyStep(idx)}
                >
                  <span className="timeline-tab-number">{String(idx + 1).padStart(2, "0")}</span>
                  <span className="timeline-tab-title">{step.title}</span>
                  <small>{step.timeframe}</small>
                </button>
              ))}
            </div>
            <article className="timeline-detail-card card-lift">
              <h3>{selectedJourneyStep.title}</h3>
              <p>{selectedJourneyStep.description}</p>
              <p className="timeline-outcome">
                <strong>Outcome:</strong> {selectedJourneyStep.outcome}
              </p>
              <span className="timeline-timeframe">{selectedJourneyStep.timeframe}</span>
            </article>
            <a href="#contact" className="btn timeline-cta">
              Book an Inspection
            </a>
          </div>
        </section>

        <section className="section section-alt" id="testimonials" data-reveal>
          <div className="container">
            <p className="kicker">Customer feedback</p>
            <h2>What Sydney Homeowners Say</h2>
            <p className="small">Showing Google reviews rated 4 stars and above.</p>
            <div className="testimonial-carousel">
              <button
                type="button"
                className="carousel-btn"
                onClick={() => setTestimonialIndex((prev) => (prev - 1 + finalReviews.length) % finalReviews.length)}
                aria-label="Previous testimonial"
              >
                ←
              </button>
              <div className="testimonial-viewport" aria-live="polite">
                <div className="testimonial-track" style={{ transform: `translateX(-${testimonialIndex * 100}%)` }}>
                  {finalReviews.map((review, index) => {
                    const photoUrl = safePhotoUrl(review);
                    const author = review.authorName || "Google Reviewer";
                    const ratingValue = Math.max(0, Math.min(5, Number(review.rating) || 0));
                    const roundedStars = Math.round(ratingValue);
                    return (
                      <blockquote className="card-lift testimonial-slide" key={`${author}-${index}`}>
                        <div className="review-header">
                          {photoUrl ? (
                            <img className="review-avatar" src={photoUrl} alt={`${author} profile photo`} loading="lazy" />
                          ) : (
                            <div className="review-avatar review-avatar-fallback" aria-label={`${author} profile fallback`}>
                              {initialsFromName(author)}
                            </div>
                          )}
                          <div className="review-meta">
                            <strong className="review-author">{author}</strong>
                            <div className="review-rating-wrap">
                              <span className="review-rating" aria-label={`${ratingValue.toFixed(1)} out of 5 stars`}>
                                {"★".repeat(roundedStars)}
                                {"☆".repeat(5 - roundedStars)}
                              </span>
                              <span className="review-rating-value">{ratingValue.toFixed(1)}/5</span>
                            </div>
                          </div>
                        </div>
                        <p>{review.text}</p>
                        <cite>Google Review</cite>
                      </blockquote>
                    );
                  })}
                </div>
              </div>
              <button
                type="button"
                className="carousel-btn"
                onClick={() => setTestimonialIndex((prev) => (prev + 1) % finalReviews.length)}
                aria-label="Next testimonial"
              >
                →
              </button>
            </div>
            <div className="testimonial-controls">
              <div className="testimonial-dots">
                {finalReviews.map((_, index) => (
                  <button
                    type="button"
                    key={`dot-${index}`}
                    className={`dot ${index === testimonialIndex ? "active" : ""}`}
                    onClick={() => setTestimonialIndex(index)}
                    aria-label={`Show testimonial ${index + 1}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="section creative-showcase section-alt" data-reveal>
          <div className="container showcase-grid">
            <div>
              <p className="kicker">Recent roofing projects</p>
              <h2>See Real Roof Upgrades Across Sydney</h2>
              <p className="lead">Browse recent project types to see the outcomes we deliver for Sydney homes.</p>
              <div className="story-tabs">
                {CREATIVE_STORIES.map((story, idx) => (
                  <button
                    key={story.title}
                    type="button"
                    className={`story-tab ${activeStory === idx ? "active" : ""}`}
                    onClick={() => setActiveStory(idx)}
                  >
                    <strong>{story.title}</strong>
                    <span>{story.location}</span>
                  </button>
                ))}
              </div>
            </div>
            <article className="story-preview card-lift">
              <img
                src={CREATIVE_STORIES[activeStory].image}
                alt={CREATIVE_STORIES[activeStory].title}
                className="story-image"
                loading="lazy"
              />
              <div className="story-overlay">
                <p className="story-location">{CREATIVE_STORIES[activeStory].location}</p>
                <h3>{CREATIVE_STORIES[activeStory].title}</h3>
                <p>{CREATIVE_STORIES[activeStory].subtitle}</p>
              </div>
            </article>
          </div>
        </section>

        <section className="section section-alt" id="why-us" data-reveal>
          <div className="container split">
            <div>
              <p className="kicker">Why choose us</p>
              <h2>Sydney's Trusted Roof Painters</h2>
              <p>We combine practical roofing experience with modern materials, clear communication and dependable scheduling.</p>
            </div>
            <ul className="check-list">
              <li>35+ years experience</li>
              <li>Licensed and insured professionals</li>
              <li>Written scope before work starts</li>
              <li>Detailed site cleanup after completion</li>
              <li>Warranty-backed workmanship</li>
            </ul>
          </div>
        </section>

        <section className="section" id="service-areas" data-reveal>
          <div className="container">
            <p className="kicker">Local coverage</p>
            <h2>Roof Painting Across Sydney Metro</h2>
            <p className="lead">
              We service homes and businesses throughout Sydney, including the North Shore, Eastern Suburbs, Inner West and
              surrounding metro areas.
            </p>
            <div className="cards">
              {AREAS.map((area) => (
                <article className="card card-lift" key={area.title}>
                  <h3>{area.title}</h3>
                  <p>{area.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="faq" data-reveal>
          <div className="container">
            <p className="kicker">FAQ</p>
            <h2>Roofing Questions We Get Asked</h2>
            <div className="faq-list">
              {FAQ_ITEMS.map((item, idx) => (
                <article className="faq-item" key={item.q}>
                  <button className="faq-question" onClick={() => setFaqOpen((curr) => (curr === idx ? -1 : idx))}>
                    <span>{item.q}</span>
                    <span>{faqOpen === idx ? "-" : "+"}</span>
                  </button>
                  <p className={`faq-answer ${faqOpen === idx ? "open" : ""}`}>{item.a}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section section-cta" id="contact" data-reveal>
          <div className="container contact-grid">
            <div className="contact-left">
              <p className="kicker">Get started</p>
              <h2>Book Your Free Roof Inspection</h2>
              <p className="contact-intro">Tell us a few details and we will contact you to arrange an inspection.</p>
              <p className="callout">
                Prefer phone? <a href="tel:+61451111171">+61 451 111 171</a>
              </p>
              <div className="contact-info-list">
                <article className="contact-info-item">
                  <span className="contact-icon">MAP</span>
                  <div className="contact-meta">
                    <strong>Service Coverage</strong>
                    <p>Sydney metro including North Shore, Eastern Suburbs and Inner West.</p>
                  </div>
                </article>
                <article className="contact-info-item">
                  <span className="contact-icon">TEL</span>
                  <div className="contact-meta">
                    <strong>Phone Support</strong>
                    <p>Available for urgent roofing enquiries and scheduled inspections.</p>
                  </div>
                </article>
                <article className="contact-info-item">
                  <span className="contact-icon">ETA</span>
                  <div className="contact-meta">
                    <strong>Fast Response</strong>
                    <p>Most quote requests receive a callback within one business day.</p>
                  </div>
                </article>
              </div>
            </div>
            <form className="quote-form" onSubmit={handleSubmit}>
              <label>
                Full name
                <input type="text" name="name" required />
              </label>
              <label>
                Phone number
                <input type="tel" name="phone" required />
              </label>
              <label>
                Suburb
                <input type="text" name="suburb" required />
              </label>
              <label>
                Service needed
                <select name="service" required>
                  <option value="">Select service</option>
                  <option>Roof Painting</option>
                  <option>Roof Restoration</option>
                  <option>Roof Cleaning</option>
                  <option>Roof Leak Repair</option>
                </select>
              </label>
              <label>
                Extra details
                <textarea name="message" rows="4" placeholder="Any known issues, preferred dates, roof type..." />
              </label>
              <button type="submit" className="btn btn-block">
                Request Callback
              </button>
              <p className="form-note">We usually respond within one business day.</p>
              <p className="form-status" role="status" aria-live="polite">
                {formStatus}
              </p>
            </form>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-wrap">
          <p>&copy; {new Date().getFullYear()} Sydney Roof Painting. Licensed and insured roofing specialists.</p>
          <a href="#top">Back to top</a>
        </div>
      </footer>
      <div className={`sticky-action-bar ${showStickyActions ? "show" : ""}`} aria-hidden={showStickyActions ? "false" : "true"}>
        <a href="tel:+61451111171" className="sticky-action-btn sticky-action-outline">
          Call Now
        </a>
        <a href="#contact" className="sticky-action-btn">
          Get Quote
        </a>
      </div>
    </>
  );
}
