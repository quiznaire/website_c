"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import powerpageLogo from "../public/powerpage-logo.png";
import quiznaireLogo from "../public/quiznaire-logo.png";
import { faqs } from "./faq";

const principles = [
  {
    number: "01",
    title: "Useful by design",
    copy: "We start with a real learner need, then shape technology around clear, practical outcomes.",
  },
  {
    number: "02",
    title: "Participation matters",
    copy: "The strongest learning experiences invite people to answer, create, contribute and improve.",
  },
  {
    number: "03",
    title: "Trust is infrastructure",
    copy: "Clarity, fairness and responsible product choices are built into the experience from day one.",
  },
];

function Brand() {
  return (
    <a className="brand" href="#top" aria-label="Powerpage Education home">
      <Image
        className="brandLogo"
        src={powerpageLogo}
        alt="Powerpage Education logo"
        width={42}
        height={42}
        priority
      />
      <span className="brandType">POWERPAGE<small>EDUCATION</small></span>
    </a>
  );
}

function Arrow() {
  return <span aria-hidden="true">↗</span>;
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const root = document.documentElement;
    root.classList.add("revealReady");
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    document.querySelectorAll("[data-reveal]").forEach((el) => io.observe(el));
    return () => {
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
      root.classList.remove("revealReady");
    };
  }, []);

  return (
    <main id="top">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqs.map((f) => ({
              "@type": "Question",
              name: f.q,
              acceptedAnswer: { "@type": "Answer", text: f.a },
            })),
          }),
        }}
      />
      <header className={`topbar ${scrolled ? "scrolled" : ""}`}>
      <nav className="nav shell" aria-label="Primary navigation">
        <Brand />
        <button
          className="menuButton"
          type="button"
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? "×" : "☰"}
        </button>
        <div className={`navLinks ${menuOpen ? "open" : ""}`}>
          <a href="#company" onClick={() => setMenuOpen(false)}>Company</a>
          <a href="#approach" onClick={() => setMenuOpen(false)}>Approach</a>
          <a href="#product" onClick={() => setMenuOpen(false)}>Product</a>
          <a className="navCta" href="https://quiznaire.in">Visit Quiznaire <Arrow /></a>
        </div>
      </nav>
      </header>

      <section className="hero shell">
        <div className="heroCopy">
          <div className="eyebrow"><span /> Education × Technology × Opportunity</div>
          <h1>LEARNING,<br />BUILT FOR<br /><em>POSSIBILITY.</em></h1>
          <p>
            Powerpage Education creates digital products that make knowledge
            more participatory, useful and rewarding.
          </p>
          <div className="heroActions">
            <a className="button primary" href="#product">Explore our first product <Arrow /></a>
            <a className="textLink" href="#company">Meet Powerpage <span>↓</span></a>
          </div>
        </div>

        <div className="heroCanvas" aria-hidden="true">
          <div className="orbit orbitOne" />
          <div className="orbit orbitTwo" />
          <div className="ideaCard">
            <span>POWERING</span>
            <strong>IDEAS</strong>
            <small>that move learning forward</small>
          </div>
          <div className="signalCard">
            <i />
            <span>INDIA · 2025</span>
            <strong>01</strong>
            <small>product in motion</small>
          </div>
          <div className="heroGlow" />
          <Image className="heroLogo" src={powerpageLogo} alt="" width={210} height={188} />
          <div className="spark">✦</div>
        </div>
      </section>

      <div className="marquee" aria-hidden="true">
        <div className="marqueeTrack">
          {[...Array(2)].flatMap((_, k) =>
            ["LEARN", "PARTICIPATE", "CONTRIBUTE", "GROW", "QUESTION EVERYTHING"].map((w) => (
              <span key={`${k}-${w}`}>{w} ✦</span>
            ))
          )}
        </div>
      </div>

      <section className="statement" id="company">
        <div className="shell statementGrid" data-reveal>
          <div>
            <span className="sectionLabel">Who we are</span>
            <p className="sideNote">An education company<br />with a product mindset.</p>
          </div>
          <div>
            <h2>WE TURN <em>GOOD IDEAS</em><br />INTO LEARNING<br />EXPERIENCES.</h2>
            <p>
              Incorporated in India in 2025, Powerpage Education Private Limited
              works at the intersection of education and technology. We build
              mobile-first products, online learning experiences and formats
              that encourage people to take part—not just scroll past.
            </p>
          </div>
        </div>
        <div className="factStrip shell" data-reveal>
          <div><strong>2025</strong><span>Incorporated</span></div>
          <div><strong>UP, INDIA</strong><span>Company origin</span></div>
          <div><strong>01</strong><span>Product launched</span></div>
          <div><strong>∞</strong><span>Room to learn</span></div>
        </div>
      </section>

      <section className="approach" id="approach">
        <div className="shell">
          <div className="sectionHeading" data-reveal>
            <span className="sectionLabel light">How we build</span>
            <h2>OUR OPERATING<br /><em>PRINCIPLES.</em></h2>
            <p>Simple beliefs that keep our products grounded in usefulness and trust.</p>
          </div>
          <div className="principleGrid" data-reveal>
            {principles.map((item) => (
              <article key={item.number}>
                <span>{item.number}</span>
                <h3>{item.title}</h3>
                <p>{item.copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="product shell" id="product">
        <div className="productIntro" data-reveal>
          <span className="sectionLabel">Our first product</span>
          <h2>MEET<br /><em>QUIZNAIRE.</em></h2>
          <p>
            A quiz and knowledge-contribution platform where curious minds can
            test what they know, discover new subjects and submit original
            questions to a growing question bank.
          </p>
          <ul>
            <li><span>01</span> Subject-based quiz experiences</li>
            <li><span>02</span> Original question contributions</li>
            <li><span>03</span> Clear rules and responsible participation</li>
          </ul>
          <a className="button dark" href="https://quiznaire.in">
            Visit quiznaire.in <Arrow />
          </a>
        </div>

        <div className="productVisual" data-reveal>
          <div className="productWindow">
            <div className="windowBar"><i /><i /><i /><span>quiznaire.in</span></div>
            <div className="windowBody">
              <Image src={quiznaireLogo} alt="" />
              <span>QUIZNAIRE</span>
              <h3>KNOW IT.<br /><em>SHOW IT.</em></h3>
              <div className="quizMeta"><span>Question 3 of 10</span><div className="bar"><i /></div></div>
              <p className="quizQ">Which planet has the shortest day?</p>
              <div className="answer"><b>A</b> Jupiter <strong>✓</strong></div>
              <div className="answer wrong"><b>B</b> Mars</div>
              <div className="answer wrong"><b>C</b> Venus</div>
            </div>
          </div>
          <span className="productTag">A POWERPAGE<br />EDUCATION PRODUCT</span>
        </div>
      </section>

      <section className="scope">
        <div className="shell scopeGrid" data-reveal>
          <div>
            <span className="sectionLabel">Built to grow</span>
            <h2>ONE COMPANY.<br />A WIDER <em>CANVAS.</em></h2>
          </div>
          <p>
            Our corporate purpose spans educational technology, mobile and
            electronic learning products, online quizzes, workshops and
            seminars. Quiznaire is the first expression of that ambition—not
            the limit of it.
          </p>
        </div>
      </section>

      <section className="faq shell" id="faq">
        <span className="sectionLabel">Quick answers</span>
        <h2>FREQUENTLY <em>ASKED.</em></h2>
        <div className="faqList" data-reveal>
          {faqs.map((item) => (
            <details key={item.q}>
              <summary>{item.q}</summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="closing">
        <div className="shell">
          <span className="burst">NEXT<br />PAGE</span>
          <h2>THE NEXT IDEA<br />STARTS WITH A<br /><em>BETTER QUESTION.</em></h2>
          <p>Follow our work as Powerpage Education builds what comes next.</p>
          <a className="button primary" href="https://quiznaire.in">Explore Quiznaire <Arrow /></a>
        </div>
      </section>

      <footer className="footer shell">
        <div className="footerBrand">
          <Brand />
          <p>Technology-led learning products built in India.</p>
        </div>
        <div>
          <strong>Company</strong>
          <a href="#company">About</a>
          <a href="#approach">Approach</a>
          <a href="#product">Products</a>
        </div>
        <div>
          <strong>Product</strong>
          <a href="https://quiznaire.in">Quiznaire</a>
          <a href="https://quiznaire.in/privacy">Privacy Policy</a>
          <a href="https://quiznaire.in/terms">Terms &amp; Conditions</a>
        </div>
        <div>
          <strong>Official</strong>
          <a href="https://powerpageedu.com">powerpageedu.com</a>
          <span>Uttar Pradesh, India</span>
        </div>
        <small>© 2026 Powerpage Education Private Limited. All rights reserved.</small>
      </footer>
    </main>
  );
}
