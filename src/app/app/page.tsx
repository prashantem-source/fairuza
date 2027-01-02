"use client";

import "./workspace.css";

import Link from "next/link";
import { useMemo, useState } from "react";

const sections = [
  ["home","Home","Your feed, updates and people","⌂"],
  ["profiles","Profiles","Your identity and creator pages","◉"],
  ["shorts","Short videos","Quick stories and vertical clips","▷"],
  ["videos","Long videos","Watch, publish and organise videos","▣"],
  ["live","Live","Live rooms, streams and events","●"],
  ["messages","Messages & calls","Private chats and conversations","✉"],
  ["communities","Communities","Groups, channels and discussions","◎"],
  ["discover","Discover & search","Find people, topics and content","⌕"],
  ["creator","Creator Studio","Manage posts and creator activity","✧"],
  ["ai","AI Creation Studio","Create and enhance media with AI","✳"],
  ["memberships","Memberships","Subscriptions and exclusive content","◇"],
  ["wallet","Wallet & Gems","Balances, gifts and transactions","◈"],
  ["business","Business Marketplace","Discover businesses and services","▤"],
  ["ads","Advertising Centre","Campaigns and promotion tools","↗"],
  ["settings","Notifications & settings","Preferences, privacy and security","⚙"],
] as const;

type SectionId = typeof sections[number][0];

const details: Record<SectionId,{eyebrow:string;title:string;description:string;items:string[];status:string}> = {
  home:{eyebrow:"YOUR SPACE",title:"Your world, in one place.",description:"A connected home for the people, creators and conversations you care about.",items:["For You feed","Following","Trending now","Latest posts"],status:"Feed service not connected"},
  profiles:{eyebrow:"YOUR IDENTITY",title:"Make your profile yours.",description:"Your profile brings your posts, stories, interests and creator identity together.",items:["Profile details","Profile photo and cover","Followers and following","Privacy and visibility"],status:"Profile storage not connected"},
  shorts:{eyebrow:"WATCH & CREATE",title:"Short videos.",description:"A vertical video experience for quick discoveries and creative moments.",items:["For You videos","Following creators","Saved videos","Upload a short video"],status:"Video delivery not connected"},
  videos:{eyebrow:"WATCH & PUBLISH",title:"Long-form video.",description:"Explore longer stories, channels and creator playlists.",items:["Recommended videos","Your library","Playlists","Publish a video"],status:"Video processing not connected"},
  live:{eyebrow:"HAPPENING NOW",title:"Live, together.",description:"A home for live creators, conversations and community events.",items:["Explore live rooms","Upcoming sessions","Your scheduled lives","Live creator tools"],status:"Live streaming provider not connected"},
  messages:{eyebrow:"STAY CLOSE",title:"Messages & calls.",description:"Private conversations, group chats and calls belong in one place.",items:["Inbox","Message requests","Group conversations","Voice and video calls"],status:"Realtime messaging not connected"},
  communities:{eyebrow:"FIND YOUR PEOPLE",title:"Communities.",description:"Join public spaces or manage private groups and channels.",items:["Explore communities","Your groups","Channels","Community moderation"],status:"Community service not connected"},
  discover:{eyebrow:"EXPLORE FAIRUZA",title:"Discover something new.",description:"Search people, creators, videos, communities and businesses.",items:["People and creators","Topics and hashtags","Videos and live","Businesses"],status:"Search index not connected"},
  creator:{eyebrow:"YOUR CREATIVE WORKSPACE",title:"Creator Studio.",description:"A future workspace for publishing, audience insights and creator tools.",items:["Content library","Publishing calendar","Audience insights","Monetisation overview"],status:"Creator analytics not connected"},
  ai:{eyebrow:"IMAGINE WHAT'S NEXT",title:"AI Creation Studio.",description:"A dedicated place for AI-assisted images, video, audio and creative editing.",items:["Generate an image","Enhance a photo","Create a video concept","Voice and subtitle tools"],status:"AI generation provider not connected"},
  memberships:{eyebrow:"SUPPORT CREATORS",title:"Memberships.",description:"Discover creator memberships and manage exclusive content access.",items:["Explore memberships","Your subscriptions","Exclusive posts","Member benefits"],status:"Subscription billing not connected"},
  wallet:{eyebrow:"YOUR FAIRUZA BALANCE",title:"Wallet & Gems.",description:"A clear view of gifts, balances and transaction activity.",items:["Wallet overview","Purchased Gems","Creator earnings","Transaction history"],status:"Wallet and payment services not connected"},
  business:{eyebrow:"BUSINESS DISCOVERY",title:"Business Marketplace.",description:"Find businesses, explore their offerings and contact them directly.",items:["Explore businesses","Categories","Saved businesses","Manage business profile"],status:"Business directory not connected"},
  ads:{eyebrow:"REACH YOUR AUDIENCE",title:"Advertising Centre.",description:"A workspace for advertisers to plan, review and measure campaigns.",items:["Campaign overview","Create a campaign","Audience and placement","Campaign reports"],status:"Advertising and billing not connected"},
  settings:{eyebrow:"YOUR ACCOUNT",title:"Notifications & settings.",description:"Manage your preferences, account security and privacy controls.",items:["Notifications","Account details","Privacy and safety","Security and devices"],status:"Account services not connected"},
};

export default function AppPage(){
 const [active,setActive]=useState<SectionId>("home");
 const [query,setQuery]=useState("");
 const current=details[active];
 const filtered=useMemo(()=>sections.filter(s=>s[1].toLowerCase().includes(query.toLowerCase())||s[2].toLowerCase().includes(query.toLowerCase())),[query]);
 return <main className="workspace">
  <aside className="workspace-sidebar">
   <Link className="workspace-brand" href="/"><img className="brand-logo workspace-brand-logo" src="/fairuza-final-logo.webp" alt="FAIRUZA" /></Link>
   <div className="workspace-label">YOUR PLATFORM</div>
   <label className="workspace-search"><span>⌕</span><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Find a section"/></label>
   <nav className="workspace-nav" aria-label="FAIRUZA sections">{filtered.map(s=><button key={s[0]} className={active===s[0]?"selected":""} onClick={()=>setActive(s[0])}><span className="workspace-icon">{s[3]}</span><span>{s[1]}</span>{active===s[0]&&<i/>}</button>)}</nav>
   <div className="sidebar-bottom"><div className="sidebar-note">A PLACE TO CREATE<br/>A SPACE TO CONNECT</div><Link href="/">← Back to website</Link></div>
  </aside>
  <section className="workspace-main">
   <header className="workspace-top"><div><span className="workspace-top-kicker">FAIRUZA / WORKSPACE</span><span className="workspace-top-title">{sections.find(s=>s[0]===active)?.[1]}</span></div><div className="workspace-top-actions"><span className="preview-pill"><i/> STAGING PREVIEW</span><Link href="/login">Log in ↗</Link></div></header>
   <div className="workspace-content">
    <div className="workspace-welcome"><div className="workspace-eyebrow"><span/> {current.eyebrow}</div><h1>{current.title}</h1><p>{current.description}</p></div>
    <div className="workspace-section-heading"><span>EXPLORE THIS SECTION</span><span>01 — 04</span></div>
    <div className="workspace-feature-list">{current.items.map((item,i)=><button key={item} className="workspace-feature" onClick={()=>{}}><span className="workspace-feature-no">0{i+1}</span><span>{item}</span><span className="workspace-feature-arrow">↗</span></button>)}</div>
    <div className="workspace-status"><div><span className="status-dot"/> INTEGRATION STATUS</div><h2>{current.status}</h2><p>This section is included in the FAIRUZA product workspace. Its interface is a staging foundation; live account data and actions will be enabled only after the relevant backend and provider integration is implemented and tested.</p></div>
    <div className="workspace-all"><div><span className="workspace-eyebrow">THE FULL PLATFORM</span><h2>Everything connected.</h2><p>Move between all 15 areas of FAIRUZA from this workspace.</p></div><div className="workspace-mini-grid">{sections.filter(s=>s[0]!==active).map(s=><button key={s[0]} onClick={()=>setActive(s[0])}><span>{s[3]}</span>{s[1]}<b>↗</b></button>)}</div></div>
   </div>
  </section>
 </main>
}
