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
              <g className="earth-continents">
                {/* Cleaner world silhouettes in a consistent equirectangular projection. */}
                <path className="continent" d="M118 185 L142 160 176 150 198 129 231 125 254 105 286 111 307 127 335 133 357 154 382 163 397 183 382 201 357 204 342 222 317 226 302 247 279 253 260 274 237 267 224 246 202 241 184 221 160 218 143 201 Z M286 252 L307 252 326 266 341 286 357 299 366 317 354 326 338 315 322 298 306 286 294 269 Z"/>
                <path className="continent" d="M358 315 L383 307 408 315 430 333 446 357 450 381 440 406 429 431 421 459 407 489 391 520 375 508 365 480 352 455 346 428 333 405 331 378 340 350 Z"/>
                <path className="continent" d="M389 92 L414 75 445 78 464 96 459 122 439 141 413 139 394 119 Z"/>
                <path className="continent" d="M632 173 L652 155 676 151 694 137 720 143 738 157 758 155 778 169 770 187 749 193 734 207 712 201 696 214 675 205 658 211 642 196 Z"/>
                <path className="continent" d="M680 211 L706 202 735 210 759 229 773 255 768 282 756 309 744 339 725 367 708 391 693 376 683 350 668 328 663 299 650 275 657 246 Z"/>
                <path className="continent" d="M770 164 L793 145 820 148 845 132 875 140 898 127 925 138 951 128 978 143 1004 137 1030 151 1057 148 1081 163 1108 168 1130 185 1158 190 1178 211 1162 229 1137 226 1119 243 1095 235 1075 250 1051 241 1030 255 1008 243 985 255 962 240 939 247 918 230 895 237 875 220 850 224 831 207 809 211 792 194 776 195 Z"/>
                <path className="continent" d="M872 232 L895 229 915 243 927 263 922 283 910 302 897 295 887 274 876 255 Z"/>
                <path className="continent" d="M1011 251 L1032 256 1049 273 1068 281 1081 298 1070 309 1053 300 1035 290 1019 274 Z M1085 309 L1101 314 1111 327 1102 338 1088 331 Z"/>
                <path className="continent" d="M1156 246 L1167 253 1165 268 1156 276 1150 264 Z"/>
                <path className="continent" d="M1080 367 L1105 353 1134 358 1160 375 1174 398 1161 421 1139 435 1114 430 1094 415 1080 394 Z"/>
                <path className="continent" d="M759 365 L768 375 766 396 757 411 751 395 Z"/>
              </g>
              <path d="M70 318H1370 M130 235Q720 370 1310 235 M220 155Q720 305 1220 155 M330 80Q720 215 1110 80" />
              <path d="M720 40Q440 150 440 590 M720 40Q570 150 570 590 M720 40Q870 150 870 590 M720 40Q1000 150 1000 590" />
              <g className="earth-connections">
                {/* Routes terminate at illuminated land hubs. */}
                <path d="M270 190 Q470 95 700 180"/>
                <path d="M700 180 Q820 135 960 215"/>
                <path d="M960 215 Q1040 180 1110 220"/>
                <path d="M700 180 Q735 275 710 365"/>
                <path d="M270 190 Q330 285 390 390"/>
                <path d="M960 215 Q900 310 760 370"/>
                <path d="M960 215 Q1050 285 1120 390"/>
              </g>
              <g className="earth-nodes">
                <circle cx="190" cy="205" r="3"/><circle cx="530" cy="238" r="3.5"/><circle cx="700" cy="170" r="3.5"/>
                <circle cx="860" cy="210" r="3.5"/><circle cx="1120" cy="190" r="3.5"/><circle cx="900" cy="285" r="3"/>
                <circle cx="390" cy="390" r="3"/><circle cx="1120" cy="390" r="3"/>
              </g>
              <g className="earth-packets">
                <circle r="3"><animateMotion dur="7s" repeatCount="indefinite" path="M190 205 Q350 95 530 238"/></circle>
                <circle r="2.7"><animateMotion dur="8.5s" begin="-2.8s" repeatCount="indefinite" path="M700 170 Q790 125 860 210"/></circle>
                <circle r="2.6"><animateMotion dur="9s" begin="-4s" repeatCount="indefinite" path="M860 210 Q1010 120 1120 190"/></circle>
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
