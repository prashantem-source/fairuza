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
          <span className="brand-mark brand-seal"><span>FAIRUZA</span></span>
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
          <div className="earth-globe">
            <div className="earth-globe-texture" />
            <div className="earth-atmosphere" />
            <svg className="earth-route-layer" viewBox="0 0 1200 600">
              <defs><filter id="routeGlow"><feGaussianBlur stdDeviation="3.5" result="blur"/><feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>
              <g className="earth-routes" filter="url(#routeGlow)">
                <path d="M110 330 Q235 160 365 290"/><path d="M365 290 Q500 130 610 250"/>
                <path d="M610 250 Q760 120 875 285"/><path d="M875 285 Q1010 190 1100 350"/>
                <path d="M365 290 Q440 420 520 470"/><path d="M520 470 Q680 520 760 390"/>
                <path d="M760 390 Q880 300 990 470"/><path d="M610 250 Q650 350 760 390"/>
                <path d="M110 330 Q280 460 520 470"/><path d="M875 285 Q890 390 990 470"/>
              </g>
              <g className="earth-route-points">
                <circle cx="110" cy="330" r="5"/><circle cx="365" cy="290" r="5"/><circle cx="610" cy="250" r="5"/>
                <circle cx="875" cy="285" r="5"/><circle cx="1100" cy="350" r="5"/><circle cx="520" cy="470" r="5"/>
                <circle cx="760" cy="390" r="5"/><circle cx="990" cy="470" r="5"/>
              </g>
              <g className="earth-travel-lights">
                <circle r="4"><animateMotion dur="7s" repeatCount="indefinite" path="M110 330 Q235 160 365 290"/></circle>
                <circle r="3.5"><animateMotion dur="8s" begin="-2s" repeatCount="indefinite" path="M365 290 Q500 130 610 250"/></circle>
                <circle r="3.5"><animateMotion dur="9s" begin="-4s" repeatCount="indefinite" path="M610 250 Q760 120 875 285"/></circle>
                <circle r="3.5"><animateMotion dur="8s" begin="-5s" repeatCount="indefinite" path="M875 285 Q1010 190 1100 350"/></circle>
                <circle r="3"><animateMotion dur="10s" begin="-3s" repeatCount="indefinite" path="M365 290 Q440 420 520 470"/></circle>
              </g>
            </svg>
          </div>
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
      <footer><Link className="brand" href="/"><span className="brand-mark brand-seal"><span>FAIRUZA</span></span></Link><span>© {new Date().getFullYear()} FAIRUZA. Built for everyone.</span><div><Link href="/login">Log in</Link><Link href="mailto:hello@fairuza.com">Contact</Link></div></footer>
    </main>
  );
}
