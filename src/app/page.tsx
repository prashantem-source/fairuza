import Link from "next/link";

const nav = ["Discover", "Videos", "Live", "Communities", "Business"];

const features = [
  { number: "01", title: "Discover", text: "Find creators, communities and ideas worth your time.", tag: "EXPLORE" },
  { number: "02", title: "Create", text: "Publish moments, stories and videos in one creative space.", tag: "EXPRESS" },
  { number: "03", title: "Connect", text: "Bring private conversations, groups and calls together.", tag: "BELONG" },
  { number: "04", title: "Grow", text: "Build an audience with creator tools and meaningful insights.", tag: "BUILD" },
];

export default function Home() {
  return (
    <main>
      <header className="topbar">
        <Link className="brand" href="/" aria-label="FAIRUZA home">
          <span className="brand-mark">F</span><span>FAIRUZA</span>
        </Link>
        <nav aria-label="Main navigation">{nav.map((item) => <Link key={item} href="#experience">{item}</Link>)}</nav>
        <div className="top-actions"><Link className="login-link" href="/login">Log in</Link><Link className="nav-cta" href="/register">Join FAIRUZA <span>↗</span></Link></div>
      </header>

      <section className="hero">
        <div className="hero-orbit orbit-one" /><div className="hero-orbit orbit-two" />
        <div className="hero-content">
          <div className="eyebrow"><span className="pulse" /> A NEW SPACE TO BE YOU</div>
          <h1>One world.<br /><span>Every connection.</span></h1>
          <p className="hero-copy">Discover your people. Share what inspires you. Create something unforgettable. FAIRUZA brings your digital world together.</p>
          <div className="hero-actions">
            <Link className="primary-button" href="/register">Create your account <span>↗</span></Link>
            <Link className="secondary-button" href="#experience">Explore the experience <span>↓</span></Link>
          </div>
          <div className="hero-proof"><span className="proof-line" /><span>CREATE · CONNECT · DISCOVER · GROW</span></div>
        </div>
        <div className="hero-art" aria-label="FAIRUZA solar system and seven values">
          <div className="orbital-emblem">
            <span className="orbital-core"><strong>FAIRUZA</strong><small>OUR VALUES</small></span>
            <span className="meaning meaning-1"><b aria-hidden="true" /><small>Freedom</small></span>
            <span className="meaning meaning-2"><b aria-hidden="true" /><small>Ambition</small></span>
            <span className="meaning meaning-3"><b aria-hidden="true" /><small>Innovation</small></span>
            <span className="meaning meaning-4"><b aria-hidden="true" /><small>Relationships</small></span>
            <span className="meaning meaning-5"><b aria-hidden="true" /><small>Unity</small></span>
            <span className="meaning meaning-6"><b aria-hidden="true" /><small>Zeal</small></span>
            <span className="meaning meaning-7"><b aria-hidden="true" /><small>Achievement</small></span>
          </div>
        </div>
        <div className="cosmic-meteors" aria-hidden="true"><i /><i /><i /><i /></div>
        <div className="earth-network" aria-hidden="true">
          <div className="earth-glow" />
          <svg viewBox="0 0 1440 330" preserveAspectRatio="none">
            <defs>
              <radialGradient id="globeSurface" cx="50%" cy="18%" r="82%">
                <stop offset="0" stopColor="#3b1016" stopOpacity=".62"/>
                <stop offset=".62" stopColor="#16090c" stopOpacity=".42"/>
                <stop offset="1" stopColor="#070707" stopOpacity=".08"/>
              </radialGradient>
              <linearGradient id="globeRim" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0" stopColor="#e83b48" stopOpacity="0"/>
                <stop offset=".5" stopColor="#ff737b" stopOpacity=".9"/>
                <stop offset="1" stopColor="#e83b48" stopOpacity="0"/>
              </linearGradient>
              <clipPath id="globeClip"><ellipse cx="720" cy="318" rx="650" ry="275"/></clipPath>
              <filter id="globeGlow"><feGaussianBlur stdDeviation="9"/></filter>
            </defs>
            <ellipse cx="720" cy="318" rx="650" ry="275" fill="url(#globeSurface)" stroke="url(#globeRim)" strokeWidth="2.2"/>
            <ellipse className="earth-rim-soft" cx="720" cy="318" rx="650" ry="275" fill="none" stroke="#f04450" strokeWidth="12" opacity=".18" filter="url(#globeGlow)"/>
            <g clipPath="url(#globeClip)" className="earth-grid">
              <path d="M70 318H1370 M130 235Q720 370 1310 235 M220 155Q720 305 1220 155 M330 80Q720 215 1110 80" />
              <path d="M720 40Q440 150 440 590 M720 40Q570 150 570 590 M720 40Q870 150 870 590 M720 40Q1000 150 1000 590" />
              <g className="earth-connections">
                <path d="M190 266Q365 115 530 238T860 210T1250 265"/>
                <path d="M300 180Q500 280 700 170T1120 190"/>
                <path d="M460 290Q690 95 930 260T1190 220"/>
                <path d="M220 225Q720 25 1210 230"/>
              </g>
              <g className="earth-nodes">
                <circle cx="190" cy="266" r="3"/><circle cx="300" cy="180" r="2.5"/><circle cx="530" cy="238" r="3.5"/>
                <circle cx="700" cy="170" r="3"/><circle cx="860" cy="210" r="3.5"/><circle cx="930" cy="260" r="2.5"/>
                <circle cx="1120" cy="190" r="3"/><circle cx="1250" cy="265" r="3"/>
              </g>
              <g className="earth-packets">
                <circle r="3"><animateMotion dur="7s" repeatCount="indefinite" path="M190 266Q365 115 530 238T860 210T1250 265"/></circle>
                <circle r="2.7"><animateMotion dur="8.5s" begin="-2.8s" repeatCount="indefinite" path="M300 180Q500 280 700 170T1120 190"/></circle>
                <circle r="2.6"><animateMotion dur="9s" begin="-4s" repeatCount="indefinite" path="M220 225Q720 25 1210 230"/></circle>
              </g>
            </g>
          </svg>
        </div>
        <div className="hero-bottom"><span>01 / A CONNECTED WORLD</span><span>MADE FOR EVERY SIDE OF YOU</span><span>SCROLL TO DISCOVER ↓</span></div>
      </section>

      <section className="experience" id="experience">
        <div className="section-kicker">THE FAIRUZA EXPERIENCE <span>— MORE THAN A PLATFORM</span></div>
        <div className="intro-heading"><h2>Your people.<br /><em>Your place.</em></h2><p>From the first post to the conversations that matter, your favourite ways to connect belong in one beautifully connected space.</p></div>
        <div className="feature-grid">{features.map((feature) => <article className="feature" key={feature.number}><div className="feature-top"><span className="feature-number">{feature.number}</span><span className="feature-tag">{feature.tag}</span></div><h3>{feature.title}</h3><p>{feature.text}</p><span className="feature-arrow">↗</span></article>)}</div>
      </section>

      <section className="creator-band">
        <div className="creator-orb"><span>✧</span></div>
        <div><div className="section-kicker">YOUR IDEAS DESERVE A STAGE</div><h2>Make something<br /><em>that moves the world.</em></h2><p>Share your voice, find your audience and take your next creative step with FAIRUZA.</p></div>
        <Link className="outline-button" href="/register">Start creating <span>↗</span></Link>
      </section>

      <section className="closing"><div className="section-kicker">YOUR NEXT CHAPTER STARTS HERE</div><h2>Find your world.<br /><em>Make it yours.</em></h2><Link className="primary-button" href="/register">Get started with FAIRUZA <span>↗</span></Link></section>
      <footer><Link className="brand" href="/"><span className="brand-mark">F</span><span>FAIRUZA</span></Link><span>© {new Date().getFullYear()} FAIRUZA. Built for everyone.</span><div><Link href="/login">Log in</Link><Link href="mailto:hello@fairuza.com">Contact</Link></div></footer>
    </main>
  );
}
