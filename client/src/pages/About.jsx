import React from "react";

export default function About() {
  return (
    <>
      <section class="hero about-hero">
        <div class="container">
          <span class="eyebrow">About AMI</span>
          <h1>
            Meet <span class="gradient-text">AMI</span>
          </h1>
          <p class="hero-subtitle">
            Where hockey grit meets elite design. Our mission: engineer the perfect stick for the modern game.
          </p>
        </div>
      </section>

      <section class="section">
        <div class="container section-head">
          <h2>Driven by Innovation, Forged for Performance</h2>
        </div>
        <div class="container grid-3">
          <div class="feature-card">
            <div class="feature-icon">
              <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
                <rect x="5" y="10" width="30" height="20" rx="8" fill="#E54427" />
                <rect x="10" y="15" width="20" height="10" rx="4" fill="#FFCF56" />
              </svg>
            </div>
            <h3>Next-Gen Materials</h3>
            <p>
              AMI sticks are crafted from aerospace-grade carbon composite for icy snap and rugged durability—built to take a beating and carry you into overtime.
            </p>
          </div>
          <div class="feature-card">
            <div class="feature-icon">
              <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
                <ellipse cx="20" cy="20" rx="18" ry="14" fill="#55C3E9" />
                <rect x="12" y="6" width="16" height="28" rx="4" fill="#233E57" />
              </svg>
            </div>
            <h3>True Precision</h3>
            <p>
              Each stick is tuned for kinetic balance and blade flex, letting you fire off laser-accurate wristers and slash through defensive lines.
            </p>
          </div>
          <div class="feature-card">
            <div class="feature-icon">
              <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
                <path d="M6 36 L34 14" stroke="#E54427" stroke-width="6"/>
                <ellipse cx="33" cy="12" rx="3" ry="3" fill="#FFCF56" />
              </svg>
            </div>
            <h3>Built for Modern Play</h3>
            <p>
              Designed by pros and tested on real ice—AMI sticks give youth, collegiate, and elite players the tools to play hard with confidence.
            </p>
          </div>
        </div>
      </section>

      <section class="section">
        <div class="container section-head">
          <h2>Our Origin Story</h2>
        </div>
        <div class="container card about-story-card">
          <p>
            AMI was born out of the cold. Founded by three hockey lovers frustrated by the lack of high-performance sticks for quick, kinetic styles, we sketched out blades in rink corners and wind tunnels. We believe the best gear is forged by those on the ice—never just in a boardroom.
          </p>
          <p>
            Each stick carries the AMI mark: tested in Ottawa, refined in Buffalo, and trusted from school leagues to the national stage. For those who want to break the mold and set new records, AMI delivers the weapons you need.
          </p>
          <div class="stats">
            <div>
              <span class="stat-value">18,000+</span>
              <span class="stat-label">Sticks Sold</span>
            </div>
            <div>
              <span class="stat-value">60+</span>
              <span class="stat-label">Elite Teams Using AMI</span>
            </div>
            <div>
              <span class="stat-value">2019</span>
              <span class="stat-label">Founded</span>
            </div>
          </div>
        </div>
      </section>

      <section class="section">
        <div class="container section-head">
          <h2>What Players Say</h2>
        </div>
        <div class="container grid-2">
          <div class="testimonial-card">
            <p>
              <span class="badge">Youth League MVP</span>
              <br />
              “AMI’s stick gives my shots real speed—best puck snap I’ve ever felt. The design is sick, and it lasts through tough games.”
            </p>
            <span class="testimonial-meta">— Liam K., Ottawa</span>
          </div>
          <div class="testimonial-card">
            <p>
              <span class="badge">Collegiate Captain</span>
              <br />
              “Switched from LTX to AMI—game changed. Grip is insane, lightweight but solid, and it flexes right when I need it. The only stick I trust in the clutch.”
            </p>
            <span class="testimonial-meta">— Rachel M., Boston</span>
          </div>
        </div>
      </section>
    </>
  );
}