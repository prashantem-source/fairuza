import Link from "next/link";
const nav = ["Home", "Videos", "Live", "Messages", "Communities", "Discover", "Business", "Creator Studio"];

const features = [
  { number: "01", title: "Discover", text: "Explore creators, communities and ideas from around the world." },
  { number: "02", title: "Connect", text: "Bring conversations, groups and calls together in one place." },
  { number: "03", title: "Create", text: "Share short videos, long-form stories and meaningful moments." },
  { number: "04", title: "Grow", text: "Build your audience with creator tools and transparent monetisation." },
];

export default function Home() {
  return (
    <main>
      <header className="topbar">
        <Link className="brand" href="/" aria-label="FAIRUZA home">
          <span className="brand-mark">F</span><span>FAIRUZA</span>
        </Link>
        <nav aria-label="Main navigation">{nav.map((item) => <Link key={item} href="#explore">{item}</Link>)}</nav>
        <Link className="login-link" href="/login">Log in <span>↗</span></Link>
      </header>

      <section className="hero">
        <div className="hero-glow" />
        <div className="eyebrow"><span className="pulse" /> A WORLD OF POSSIBILITIES</div>
        <h1>One world.<br /><span>Every connection.</span></h1>
        <p className="hero-copy">A place to discover, connect and create. Share your world, find your people and turn what you love into something more.</p>
        <div className="hero-actions" id="join">
          <Link className="primary-button" href="/register">Get started <span>↗</span></Link>
          <Link className="secondary-button" href="#explore">Explore FAIRUZA <span>↓</span></Link>
        </div>
        <div className="hero-foot"><span>CONNECT WITHOUT LIMITS</span><span>CREATE WITH PURPOSE</span><span>GROW TOGETHER</span></div>
      </section>

      <section className="intro" id="explore">
        <div className="section-kicker">THE FAIRUZA EXPERIENCE</div>
        <div className="intro-heading"><h2>Your people.<br />Your platform.</h2><p>More than a feed. More than a chat. FAIRUZA brings the experiences you use every day into one connected space.</p></div>
        <div className="feature-grid">{features.map((feature) => <article className="feature" key={feature.number}><span className="feature-number">{feature.number}</span><h3>{feature.title}</h3><p>{feature.text}</p><span className="feature-arrow">↗</span></article>)}</div>
      </section>

      <section className="closing">
        <div className="section-kicker">YOUR NEXT CHAPTER STARTS HERE</div>
        <h2>Make room for<br /><span>what’s next.</span></h2>
        <Link className="primary-button" href="mailto:hello@fairuza.com?subject=FAIRUZA%20early%20access">Join the journey <span>↗</span></Link>
      </section>
      <footer><Link className="brand" href="/"><span className="brand-mark">F</span><span>FAIRUZA</span></Link><span>© {new Date().getFullYear()} FAIRUZA. Built for everyone.</span><Link href="mailto:hello@fairuza.com">Contact</Link></footer>
    </main>
  );
}
