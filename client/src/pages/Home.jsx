import React, { useEffect, useState } from "react";
import axios from "axios";

export default function Home() {
  // State for the items list
  const [items, setItems] = useState([]);
  const [loadingItems, setLoadingItems] = useState(true);
  const [errorItems, setErrorItems] = useState(null);

  // State for new item form
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [formError, setFormError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  // Load items from API
  useEffect(() => {
    let isMounted = true;
    async function fetchItems() {
      setLoadingItems(true);
      setErrorItems(null);
      try {
        const res = await axios.get("/api/items");
        if (isMounted) setItems(res.data);
      } catch (e) {
        if (isMounted)
          setErrorItems(
            "Failed to load products. Please refresh or try again later."
          );
      } finally {
        if (isMounted) setLoadingItems(false);
      }
    }
    fetchItems();
    return () => {
      isMounted = false;
    };
  }, []);

  // Form validation and submit handler
  async function handleAddItem(e) {
    e.preventDefault();
    setFormError("");
    if (!title.trim()) {
      setFormError("Product name is required.");
      return;
    }
    if (!description.trim()) {
      setFormError("Description is required.");
      return;
    }
    if (title.length > 60) {
      setFormError("Product name must be 60 characters or fewer.");
      return;
    }
    if (description.length > 300) {
      setFormError("Description must be 300 characters or fewer.");
      return;
    }
    setSubmitting(true);
    try {
      const res = await axios.post("/api/items", { title, description });
      setItems((cur) => [res.data, ...cur]);
      setTitle("");
      setDescription("");
    } catch {
      setFormError("Failed to add product. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  // Hero background inline style with icy rink texture & subtle streaks simulated by css classes
  // We rely on global styles for the actual effect as per brief

  return (
    <>
      <section class="hero" aria-label="AMI Hockey Sticks hero section">
        <div class="container">
          <span class="eyebrow" aria-live="polite">
            Elite Hockey Gear
          </span>
          <h1>
            Dominate the Ice with{" "}
            <span class="gradient-text">AMI Hockey Sticks</span>
          </h1>
          <p class="hero-subtitle">
            Engineered for pros. Built for champions. Every shot is precision,
            power, and performance.
          </p>
          <div class="hero-actions">
            <a href="#products" class="btn btn-primary" tabIndex={0}>
              Explore Sticks
            </a>
            <a href="#learn-more" class="btn btn-secondary" tabIndex={0}>
              How It Works
            </a>
          </div>
        </div>
      </section>

      <section id="products" class="section" aria-labelledby="products-head">
        <div class="container">
          <header class="section-head" id="products-head">
            <span class="eyebrow">Our Collection</span>
            <h2>Precision Crafted Hockey Sticks</h2>
            <p>
              Browse our curated selection of sticks engineered with carbon
              composites, optimized for balance and power output on every play.
            </p>
          </header>

          {loadingItems ? (
            <p role="status" aria-live="polite" style={{ color: "var(--muted)" }}>
              Loading products...
            </p>
          ) : errorItems ? (
            <p role="alert" style={{ color: "var(--primary)" }}>
              {errorItems}
            </p>
          ) : items.length === 0 ? (
            <p role="status" aria-live="polite" style={{ color: "var(--muted)" }}>
              No products currently available.
            </p>
          ) : (
            <div class="grid grid-3" style={{ marginTop: "32px" }}>
              {items.map((item) => (
                <article
                  key={item._id}
                  class="feature-card"
                  tabIndex={0}
                  aria-label={`${item.title} hockey stick overview`}
                  style={{ maxWidth: "400px", margin: "auto" }}
                >
                  <div class="feature-icon" aria-hidden="true">
                    {/* Hockey stick icon - stylized SVG */}
                    <svg
                      width="48"
                      height="48"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="var(--primary)"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      style={{ filter: "drop-shadow(0 0 1px var(--primary))" }}
                    >
                      <path d="M2 21l18-18" />
                      <path d="M12 12l6 6" />
                      <path d="M7 17l7-7" />
                    </svg>
                  </div>
                  <h3>{item.title || "Untitled"}</h3>
                  <p>{(item.description || "").slice(0, 140)}</p>
                </article>
              ))}
            </div>
          )}

          <form
            onSubmit={handleAddItem}
            class="card"
            aria-label="Add a new hockey stick product"
            style={{ marginTop: "48px", maxWidth: "500px", marginInline: "auto" }}
            noValidate
          >
            <h3>Add a New Product</h3>
            <label htmlFor="title" class="eyebrow" style={{ marginTop: "24px" }}>
              Product Name
            </label>
            <input
              id="title"
              name="title"
              type="text"
              maxLength="60"
              placeholder="Enter product name"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
              aria-describedby={formError.includes("name") ? "form-error" : undefined}
              disabled={submitting}
              class="input"
              style={{ marginTop: "6px" }}
              spellCheck={false}
            />
            <label
              htmlFor="description"
              class="eyebrow"
              style={{ marginTop: "24px" }}
            >
              Description
            </label>
            <textarea
              id="description"
              name="description"
              maxLength="300"
              placeholder="Describe the product features (max 300 characters)"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
              aria-describedby={formError.includes("Description") ? "form-error" : undefined}
              disabled={submitting}
              class="textarea"
              rows={4}
              style={{ marginTop: "6px", resize: "vertical" }}
            />
            {formError && (
              <p
                id="form-error"
                role="alert"
                style={{ color: "var(--primary)", marginTop: "12px", fontWeight: "600" }}
              >
                {formError}
              </p>
            )}
            <button
              type="submit"
              class="btn btn-primary"
              style={{ marginTop: "24px", width: "100%" }}
              disabled={submitting}
            >
              {submitting ? "Adding..." : "Add Product"}
            </button>
          </form>
        </div>
      </section>

      <section id="learn-more" class="section" aria-labelledby="how-head">
        <div class="container">
          <header class="section-head" id="how-head">
            <span class="eyebrow">How It Works</span>
            <h2>Precision Engineering Process</h2>
            <p>
              Behind every AMI stick lies a scientific process combining
              materials, technology, and testing to deliver maximum on-ice
              performance.
            </p>
          </header>
          <div class="grid grid-3" style={{ marginTop: "32px" }}>
            <div class="step" aria-label="Step 1: Material Selection">
              <div class="step-num" aria-hidden="true">
                1
              </div>
              <h3>Material Selection</h3>
              <p>
                Ultra-light carbon fiber composites paired with reinforced
                polymer blends for unparalleled balance and durability.
              </p>
            </div>
            <div class="step" aria-label="Step 2: Precision Molding">
              <div class="step-num" aria-hidden="true">
                2
              </div>
              <h3>Precision Molding</h3>
              <p>
                State-of-the-art molding presses shape the blade and shaft with
                microscopic tolerances for perfect flex patterns.
              </p>
            </div>
            <div class="step" aria-label="Step 3: On-Ice Testing">
              <div class="step-num" aria-hidden="true">
                3
              </div>
              <h3>On-Ice Testing</h3>
              <p>
                Pro athletes put each batch to the test in rink sessions to
                fine-tune balance, grip, and responsiveness.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section
        class="section"
        aria-label="Statistics about AMI's hockey sticks and impact"
        style={{ backgroundColor: "var(--surface-2)" }}
      >
        <div class="container">
          <div class="stats" style={{ justifyContent: "space-evenly" }}>
            <div>
              <p class="stat-value" aria-live="polite">
                99.7%
              </p>
              <p class="stat-label">Positive player feedback</p>
            </div>
            <div>
              <p class="stat-value" aria-live="polite">
                5,200+
              </p>
              <p class="stat-label">Sticks sold last season</p>
            </div>
            <div>
              <p class="stat-value" aria-live="polite">
                40+
              </p>
              <p class="stat-label">Professional team endorsements</p>
            </div>
            <div>
              <p class="stat-value" aria-live="polite">
                4.8/5
              </p>
              <p class="stat-label">Average customer rating</p>
            </div>
          </div>
        </div>
      </section>

      <section
        aria-labelledby="gallery-head"
        class="section"
        id="gallery"
        style={{ position: "relative" }}
      >
        <div class="container">
          <header class="section-head" id="gallery-head">
            <span class="eyebrow">Gallery</span>
            <h2>In Action</h2>
            <p>
              See AMI sticks in the hands of the elite, dominating rinks and
              breaking the ice with power and style.
            </p>
          </header>
          <div class="grid grid-3" style={{ marginTop: "36px" }}>
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <figure
                key={n}
                class="card"
                style={{
                  maxWidth: "400px",
                  margin: "auto",
                  boxShadow:
                    "0 0 18px 2px var(--accent), inset 0 0 10px var(--accent)",
                  borderColor: "var(--border)",
                }}
              >
                <img
                  src={`https://picsum.photos/800/500?random=${n + 10}`}
                  alt={`AMI hockey stick in action #${n}`}
                  loading="lazy"
                  width="400"
                  height="250"
                  style={{
                    objectFit: "cover",
                    borderRadius: "0.5rem 0.25rem 0.5rem 0.25rem",
                  }}
                />
                <figcaption
                  style={{
                    padding: "1rem",
                    color: "var(--secondary)",
                    fontWeight: "600",
                  }}
                >
                  Elite power on display
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section
        aria-label="Customer testimonials about AMI hockey sticks"
        class="section"
        style={{ backgroundColor: "var(--surface)" }}
      >
        <div class="container" style={{ maxWidth: "960px" }}>
          <header class="section-head" id="testimonials-head">
            <span class="eyebrow">Reviews</span>
            <h2>What Athletes Say</h2>
            <p>
              Voices from the rink: pro players and loyal customers testify to
              AMI’s unmatched performance.
            </p>
          </header>
          <div class="grid grid-3" style={{ marginTop: "36px" }}>
            <blockquote
              class="testimonial-card"
              tabIndex={0}
              aria-label="Testimonial from pro hockey forward Jamie Larson"
            >
              <p>
                “The AMI stick changed my game. The balance and precision let me
                move faster and shoot harder. I won’t use anything else.”
              </p>
              <footer>
                <cite>Jamie Larson, Pro Forward</cite>
              </footer>
            </blockquote>
            <blockquote
              class="testimonial-card"
              tabIndex={0}
              aria-label="Testimonial from semi-pro goalie Alex Chen"
            >
              <p>
                “Durability meets finesse in every AMI stick. The puck handling
                feels effortless even in intense matches.”
              </p>
              <footer>
                <cite>Alex Chen, Semi-pro Goalie</cite>
              </footer>
            </blockquote>
            <blockquote
              class="testimonial-card"
              tabIndex={0}
              aria-label="Testimonial from youth hockey coach Megan Owens"
            >
              <p>
                “My team’s confidence skyrocketed after switching to AMI sticks.
                The kids love the feel and the coaches trust the quality.”
              </p>
              <footer>
                <cite>Megan Owens, Youth Hockey Coach</cite>
              </footer>
            </blockquote>
          </div>
        </div>
      </section>

      <section
        id="pricing"
        class="section"
        aria-labelledby="plans-head"
        style={{ position: "relative" }}
      >
        <div class="container">
          <header class="section-head" id="plans-head">
            <span class="eyebrow">Choose Your Stick</span>
            <h2>Pricing & Plans</h2>
            <p>
              Premium sticks for every player’s budget and style preferences. All
              come with a full year warranty plus free returns.
            </p>
          </header>
          <div class="grid grid-3" style={{ marginTop: "36px" }}>
            <article
              class="card"
              aria-label="Standard stick plan"
              style={{
                borderColor: "var(--primary)",
                boxShadow: "0 0 12px 2px var(--primary-hover)",
              }}
            >
              <h3>Standard</h3>
              <p>
                Entry-level AMI stick with excellent balance and durability,
                ideal for beginners and hobbyists.
              </p>
              <p
                class="stat-value"
                style={{ fontSize: "clamp(2rem, 5vw, 2.5rem)", margin: "24px 0" }}
              >
                $99
                <span style={{ fontWeight: "400", fontSize: "1rem" }}>
                  {" "}
                  / stick
                </span>
              </p>
              <button class="btn btn-primary" type="button" tabIndex={0}>
                Buy Now
              </button>
            </article>

            <article
              class="card"
              aria-label="Pro stick plan"
              style={{
                borderColor: "var(--secondary)",
                boxShadow: "0 0 14px 3px var(--secondary)",
              }}
            >
              <h3>Pro</h3>
              <p>
                Advanced composite design with enhanced flex, response, and
                lighter weight for serious players.
              </p>
              <p
                class="stat-value"
                style={{ fontSize: "clamp(2rem, 5vw, 2.5rem)", margin: "24px 0" }}
              >
                $199
                <span style={{ fontWeight: "400", fontSize: "1rem" }}>
                  {" "}
                  / stick
                </span>
              </p>
              <button class="btn btn-secondary" type="button" tabIndex={0}>
                Buy Now
              </button>
            </article>

            <article
              class="card"
              aria-label="Elite stick plan"
              style={{
                borderColor: "var(--accent)",
                boxShadow: "0 0 16px 4px var(--accent)",
              }}
            >
              <h3>Elite</h3>
              <p>
                The pinnacle of design, used by top-tier pros, with custom
                flex and ultra-lightweight carbon fabrication.
              </p>
              <p
                class="stat-value"
                style={{ fontSize: "clamp(2rem, 5vw, 2.5rem)", margin: "24px 0" }}
              >
                $299
                <span style={{ fontWeight: "400", fontSize: "1rem" }}>
                  {" "}
                  / stick
                </span>
              </p>
              <button class="btn btn-primary" type="button" tabIndex={0}>
                Buy Now
              </button>
            </article>
          </div>
        </div>
      </section>

      <section
        id="faq"
        class="section"
        aria-labelledby="faq-head"
        style={{ backgroundColor: "var(--surface-2)" }}
      >
        <div class="container" style={{ maxWidth: "720px" }}>
          <header class="section-head" id="faq-head">
            <span class="eyebrow">Support</span>
            <h2>Frequently Asked Questions</h2>
            <p>
              Answers to common inquiries about AMI hockey sticks, ordering, and
              warranty.
            </p>
          </header>
          <dl
            style={{
              marginTop: "36px",
              color: "var(--text)",
              fontWeight: "500",
              lineHeight: "1.4",
            }}
          >
            <dt tabIndex={0} style={{ marginTop: "24px", fontWeight: "700" }}>
              What materials are AMI sticks made from?
            </dt>
            <dd style={{ marginTop: "8px", color: "var(--muted)" }}>
              AMI sticks use carbon fiber composites blended with engineered
              polymers for unmatched lightness and strength.
            </dd>

            <dt tabIndex={0} style={{ marginTop: "24px", fontWeight: "700" }}>
              How long is the warranty?
            </dt>
            <dd style={{ marginTop: "8px", color: "var(--muted)" }}>
              Every AMI stick comes with a 1-year warranty covering defects and
              manufacturing faults.
            </dd>

            <dt tabIndex={0} style={{ marginTop: "24px", fontWeight: "700" }}>
              Can I return the stick if it doesn’t fit my style?
            </dt>
            <dd style={{ marginTop: "8px", color: "var(--muted)" }}>
              Yes, we offer free returns within 30 days of purchase with full
              refund.
            </dd>

            <dt tabIndex={0} style={{ marginTop: "24px", fontWeight: "700" }}>
              Do you offer custom flex options?
            </dt>
            <dd style={{ marginTop: "8px", color: "var(--muted)" }}>
              Custom flex tuning is available on our Elite line. Contact support
              to learn more.
            </dd>
          </dl>
        </div>
      </section>

      <section
        id="final-cta"
        class="section"
        style={{ textAlign: "center", paddingTop: "120px", paddingBottom: "120px" }}
      >
        <div class="container">
          <h2 class="gradient-text" tabIndex={0}>
            Ready to Elevate Your Game?
          </h2>
          <p
            style={{ maxWidth: "600px", margin: "20px auto 36px", color: "var(--muted)" }}
          >
            Join thousands of champions who trust AMI for innovative, durable,
            and performance-driven hockey sticks. Your best shot starts here.
          </p>
          <a href="#products" class="btn btn-primary" tabIndex={0}>
            Shop Now
          </a>
        </div>
      </section>
    </>
  );
}