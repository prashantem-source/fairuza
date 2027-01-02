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
          <svg viewBox="0 0 1440 300" preserveAspectRatio="none">
            <defs>
              <linearGradient id="earthArc" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#4b1016" stopOpacity="0"/><stop offset=".5" stopColor="#ff5962"/><stop offset="1" stopColor="#4b1016" stopOpacity="0"/></linearGradient>
              <radialGradient id="earthFill"><stop offset="0" stopColor="#5c1119" stopOpacity=".38"/><stop offset="1" stopColor="#070707" stopOpacity="0"/></radialGradient>
              <filter id="earthBlur"><feGaussianBlur stdDeviation="10"/></filter>
            </defs>
            <path className="earth-horizon" d="M-40 270 Q720 -170 1480 270 L1480 330 L-40 330Z" fill="url(#earthFill)"/>
            <path className="earth-rim" d="M-40 270 Q720 -170 1480 270" fill="none" stroke="url(#earthArc)" strokeWidth="3"/>
            <path className="earth-rim-soft" d="M-40 270 Q720 -170 1480 270" fill="none" stroke="#f33b49" strokeWidth="14" opacity=".22" filter="url(#earthBlur)"/>
            <g className="earth-connections" fill="none" stroke="#e94350" strokeWidth="1.15">
              <path d="M180 238 Q340 48 520 216"/><path d="M520 216 Q700 28 850 198"/><path d="M850 198 Q1040 50 1240 230"/>
              <path d="M300 180 Q610 265 850 198"/><path d="M520 216 Q900 300 1240 230"/><path d="M180 238 Q720 10 1240 230"/>
            </g>
            <g className="earth-nodes">
              <circle cx="180" cy="238" r="3"/><circle cx="300" cy="180" r="2.5"/><circle cx="520" cy="216" r="4"/><circle cx="700" cy="135" r="2.5"/><circle cx="850" cy="198" r="4"/><circle cx="1040" cy="145" r="2.5"/><circle cx="1240" cy="230" r="3"/>
            </g>
            <g className="earth-packets"><circle r="3"><animateMotion dur="5.5s" repeatCount="indefinite" path="M180 238 Q340 48 520 216"/></circle><circle r="2.6"><animateMotion dur="6.8s" begin="-2s" repeatCount="indefinite" path="M520 216 Q700 28 850 198"/></circle><circle r="2.8"><animateMotion dur="7.2s" begin="-3s" repeatCount="indefinite" path="M850 198 Q1040 50 1240 230"/></circle><circle r="2.5"><animateMotion dur="8s" begin="-1s" repeatCount="indefinite" path="M180 238 Q720 10 1240 230"/></circle></g>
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
