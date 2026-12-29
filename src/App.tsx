import './App.css'

function App() {
  return (
    <div className="website">
      <nav className="navbar">
        <a href="#" className="logo">
          GROWTH<span>FORGE</span>
          <small>MEDIA</small>
        </a>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#services">Services</a>
          <a href="#about">About</a>
          <a href="#portfolio">Portfolio</a>
          <a href="#contact">Contact</a>
        </div>

        <a
          className="nav-button"
          href="https://wa.me/27621295765"
          target="_blank"
          rel="noreferrer"
        >
          Let's Talk
        </a>
      </nav>

      <main>
        <section className="hero" id="home">
          <div className="hero-content">
            <p className="eyebrow">DIGITAL SOLUTIONS • BUSINESS GROWTH</p>

            <h1>
              YOUR BUSINESS.
              <br />
              YOUR VISION.
              <br />
              <span>OUR EXPERTISE.</span>
            </h1>

            <p className="hero-description">
              We help businesses build a stronger digital presence through
              professional websites, software, creative marketing and
              strategic digital solutions.
            </p>

            <div className="hero-buttons">
              <a href="#contact" className="gold-button">
                Start a Project
              </a>
              <a href="#services" className="outline-button">
                Explore Services
              </a>
            </div>

            <div className="hero-note">
              <span></span> PROFESSIONAL SOLUTIONS. BUDGET-FRIENDLY APPROACH.
            </div>
          </div>

          <div className="hero-visual">
            <div className="visual-card">
              <div className="visual-top">
                <span>GROWTH FORGE MEDIA</span>
                <span>01 / 04</span>
              </div>
              <div className="visual-center">
                <div className="monogram">GF</div>
                <h2>BUILD. CREATE. GROW.</h2>
                <p>Turning business ideas into digital opportunities.</p>
              </div>
              <div className="visual-bottom">
                <span>DIGITAL EXCELLENCE</span>
                <span>EST. SOUTH AFRICA</span>
              </div>
            </div>
          </div>
        </section>

        <section className="trust-strip">
          <span>WEBSITES & SOFTWARE</span>
          <span>DIGITAL MARKETING</span>
          <span>CREATIVE DESIGN</span>
          <span>BUSINESS GROWTH</span>
        </section>

        <section className="section services" id="services">
          <div className="section-heading">
            <p className="eyebrow">WHAT WE DO</p>
            <h2>Digital solutions that move businesses forward.</h2>
            <p>
              From your first website to a complete digital marketing
              strategy, we help turn your next business goal into action.
            </p>
          </div>

          <div className="service-grid">
            <article className="service-card">
              <span>01</span>
              <h3>Website Development</h3>
              <p>
                Modern, responsive websites designed to present your business
                professionally and generate enquiries.
              </p>
            </article>

            <article className="service-card">
              <span>02</span>
              <h3>Apps & Software</h3>
              <p>
                Practical digital tools and custom software built around
                your business needs and daily operations.
              </p>
            </article>

            <article className="service-card">
              <span>03</span>
              <h3>Digital Marketing</h3>
              <p>
                Social media strategy, content creation and digital campaigns
                designed to reach the right audience.
              </p>
            </article>

            <article className="service-card">
              <span>04</span>
              <h3>Video & Advertising</h3>
              <p>
                Promotional videos and creative advertising that communicate
                your value and capture attention.
              </p>
            </article>

            <article className="service-card">
              <span>05</span>
              <h3>Branding & Design</h3>
              <p>
                Professional graphic design and brand identity that help
                your business stand out consistently.
              </p>
            </article>

            <article className="service-card">
              <span>06</span>
              <h3>SEO & Online Visibility</h3>
              <p>
                Search visibility improvements to help potential customers
                discover your business online.
              </p>
            </article>
          </div>
        </section>

        <section className="about-section" id="about">
          <div className="about-mark">GF</div>
          <div className="about-content">
            <p className="eyebrow">ABOUT GROWTH FORGE MEDIA</p>
            <h2>We believe every business deserves the opportunity to grow.</h2>
            <p>
              Growth Forge Media is a digital solutions and marketing
              company focused on helping businesses strengthen their online
              presence, communicate their value and reach new opportunities.
            </p>
            <p>
              We work with businesses across different industries, developing
              solutions around their goals, needs and budgets.
            </p>
            <a href="#contact" className="gold-button">
              Work With Us
            </a>
          </div>
        </section>
        <section className="portfolio section" id="portfolio">
          <div className="section-heading">
            <p className="eyebrow">SELECTED CONCEPTS</p>
            <h2>Ideas brought to life through digital experiences.</h2>
            <p>
              Explore examples of the digital experiences we can create
              for businesses across different industries.
            </p>
          </div>

          <div className="portfolio-grid">
            <article className="portfolio-card">
              <div className="portfolio-preview restaurant-preview">
                <span>THE MODERN TABLE</span>
                <h3>GOOD FOOD.<br />GREAT EXPERIENCES.</h3>
                <small>RESTAURANT WEBSITE CONCEPT</small>
              </div>
              <h3>Restaurant Website</h3>
              <p>A modern online presence for restaurants and hospitality businesses.</p>
              <span className="concept-label">DESIGN CONCEPT</span>
            </article>

            <article className="portfolio-card">
              <div className="portfolio-preview business-preview">
                <span>YOUR BUSINESS</span>
                <h3>BUILT FOR<br />WHAT'S NEXT.</h3>
                <small>CORPORATE WEBSITE CONCEPT</small>
              </div>
              <h3>Corporate Website</h3>
              <p>A professional website designed to build trust and attract enquiries.</p>
              <span className="concept-label">DESIGN CONCEPT</span>
            </article>

            <article className="portfolio-card">
              <div className="portfolio-preview fashion-preview">
                <span>ÉLAN COLLECTION</span>
                <h3>STYLE THAT<br />SPEAKS.</h3>
                <small>FASHION BRAND CONCEPT</small>
              </div>
              <h3>Fashion Brand Website</h3>
              <p>A stylish digital storefront concept for retail and fashion brands.</p>
              <span className="concept-label">DESIGN CONCEPT</span>
            </article>
          </div>
        </section>
        <section className="process section">
          <div className="section-heading">
            <p className="eyebrow">HOW WE WORK</p>
            <h2>A clear process. A shared goal.</h2>
          </div>

          <div className="process-grid">
            <div><span>01</span><h3>Discover</h3><p>We learn about your business and objectives.</p></div>
            <div><span>02</span><h3>Plan</h3><p>We recommend a solution suited to your needs.</p></div>
            <div><span>03</span><h3>Create</h3><p>We develop your digital solution or campaign.</p></div>
            <div><span>04</span><h3>Grow</h3><p>We help you move towards measurable goals.</p></div>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <p className="eyebrow">LET'S BUILD SOMETHING GREAT</p>
          <h2>Ready to take your business further?</h2>
          <p>
            Tell us what you're working towards. We'll discuss your goals
            and find a suitable digital solution for your business.
          </p>

          <div className="contact-buttons">
            <a
              href="https://wa.me/27621295765?text=Hello%20Growth%20Forge%20Media%2C%20I%20would%20like%20to%20discuss%20a%20project."
              target="_blank"
              rel="noreferrer"
              className="gold-button"
            >
              WhatsApp: 062 129 5765
            </a>

            <a href="tel:+27500470074" className="outline-button">
              Call: 050 047 0074
            </a>
          </div>
        </section>
      </main>

      <footer>
        <a href="#" className="logo">
          GROWTH<span>FORGE</span>
          <small>MEDIA</small>
        </a>
        <p>BUILD. CREATE. GROW.</p>
        <p>© {new Date().getFullYear()} Growth Forge Media. All rights reserved.</p>
      </footer>

      <a
        className="floating-whatsapp"
    onClick={() => {
  (window as any).gtag?.("event", "whatsapp_click", {
    event_category: "engagement",
    event_label: "Floating WhatsApp button",
    transport_type: "beacon"
  });
}}
        href="https://wa.me/27621295765"
        target="_blank"
        rel="noreferrer"
        aria-label="Chat with us on WhatsApp"
      >
        WhatsApp
      </a>
    </div>
  )
}

export default App