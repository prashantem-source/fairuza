"use client";

import "./workspace.css";
import Link from "next/link";
import { useMemo, useState } from "react";

type Tab = "For You" | "Following" | "Trending" | "Latest";
type Post = {id:number;name:string;handle:string;avatar:string;time:string;location:string;body:string;tag:string;likes:number;comments:number;art:string};
const seedPosts:Post[]=[
 {id:1,name:"Maya Chen",handle:"mayacreates",avatar:"MC",time:"18 min ago",location:"Creator",body:"A little reminder to make room for the things that make you feel alive. What are you creating this week?",tag:"CREATIVITY",likes:248,comments:32,art:"sunrise"},
 {id:2,name:"Daniel Brooks",handle:"danielb",avatar:"DB",time:"1 hr ago",location:"Photography",body:"Chasing the last light of the day. Sometimes the best plan is simply to slow down and look around.",tag:"PHOTOGRAPHY",likes:186,comments:18,art:"coast"},
 {id:3,name:"Aisha Rahman",handle:"aishareads",avatar:"AR",time:"3 hrs ago",location:"Community",body:"Books, coffee and a quiet corner. Sharing the small rituals that keep the big ideas moving.",tag:"LIFESTYLE",likes:96,comments:11,art:"books"}
];
const suggestions=[["JL","Jordan Lee","Product designer"],["SK","Sara Khan","Travel creator"],["NO","Noah Ortiz","Photographer"]];
export default function AppPage(){
 const [tab,setTab]=useState<Tab>("For You");
 const [liked,setLiked]=useState<number[]>([]);
 const [saved,setSaved]=useState<number[]>([]);
 const [comment,setComment]=useState<Record<number,string>>({});
 const [commentsOpen,setCommentsOpen]=useState<number[]>([]);
 const [active,setActive]=useState<"Feed"|"Profile">("Feed");
 const [following,setFollowing]=useState<string[]>([]);
 const [draft,setDraft]=useState("");
 const [posts,setPosts]=useState(seedPosts);
 const [profileTab,setProfileTab]=useState("Posts");
 const filtered=useMemo(()=>tab==="Latest"?[...posts].reverse():tab==="Trending"?[...posts].sort((a,b)=>b.likes-a.likes):posts,[tab,posts]);
 function publish(){if(!draft.trim())return;setPosts([{id:Date.now(),name:"Your profile",handle:"yourusername",avatar:"YU",time:"Just now",location:"Your post",body:draft.trim(),tag:"NEW POST",likes:0,comments:0,art:"none"},...posts]);setDraft("");setTab("Latest");setActive("Feed")}
 return <main className="social-shell">
  <aside className="social-left">
   <Link href="/" className="social-logo"><img src="/fairuza-final-logo.webp" alt="FAIRUZA"/></Link>
   <div className="social-nav-label">YOUR SPACE</div>
   <button className={active==="Feed"?"social-nav active":"social-nav"} onClick={()=>setActive("Feed")}><span>⌂</span> Home feed</button>
   <button className={active==="Profile"?"social-nav active":"social-nav"} onClick={()=>setActive("Profile")}><span>◉</span> My profile</button>
   <button className="social-nav" onClick={()=>setActive("Feed")}><span>⌕</span> Discover</button>
   <button className="social-nav" onClick={()=>setActive("Feed")}><span>♡</span> Saved posts</button>
   <div className="social-left-bottom"><div className="social-user"><b>YU</b><span><strong>Your profile</strong><small>@yourusername</small></span><i>•••</i></div><Link href="/">Back to FAIRUZA website ↗</Link></div>
  </aside>
  <section className="social-main">
   <header className="social-top"><div><span>FAIRUZA / SOCIAL</span><strong>{active==="Feed"?"Home feed":"Your profile"}</strong></div><div className="social-top-right"><span className="social-preview"><i/> INTERFACE PREVIEW</span><button onClick={()=>setActive("Profile")}>YU</button></div></header>
   {active==="Feed"? <div className="social-layout">
    <section className="social-feed">
     <div className="social-heading"><div><span className="social-kicker">YOUR COMMUNITY</span><h1>Your world, <em>in motion.</em></h1><p>Discover ideas, people and moments from your community.</p></div><span className="social-live-dot">●</span></div>
     <div className="social-tabs">{(["For You","Following","Trending","Latest"] as Tab[]).map(t=><button key={t} onClick={()=>setTab(t)} className={tab===t?"selected":""}>{t}</button>)}</div>
     <div className="social-composer"><div className="social-avatar self">YU</div><div className="social-compose-main"><textarea value={draft} onChange={e=>setDraft(e.target.value)} placeholder="Share something with your community..." rows={2}/><div><span>＋ Photo&nbsp;&nbsp; ▷ Video&nbsp;&nbsp; ◉ Feeling</span><button disabled={!draft.trim()} onClick={publish}>Share post <b>↗</b></button></div></div></div>
     <div className="social-posts">{filtered.map(post=><article className="social-post" key={post.id}>
      <header><div className="social-avatar">{post.avatar}</div><div className="social-author"><strong>{post.name}</strong><span>@{post.handle} · {post.time}</span></div><button className="post-more" aria-label="More">•••</button></header>
      <p className="post-copy">{post.body}</p>
      {post.art!=="none"&&<div className={"post-art "+post.art}><span>{post.tag}</span></div>}
      <div className="post-metrics"><span>{post.likes+(liked.includes(post.id)?1:0)} likes</span><span>{post.comments} comments</span></div>
      <div className="post-actions"><button className={liked.includes(post.id)?"is-liked":""} onClick={()=>setLiked(v=>v.includes(post.id)?v.filter(x=>x!==post.id):[...v,post.id])}>♡ Like</button><button onClick={()=>setCommentsOpen(v=>v.includes(post.id)?v.filter(x=>x!==post.id):[...v,post.id])}>◯ Comment</button><button onClick={()=>setSaved(v=>v.includes(post.id)?v.filter(x=>x!==post.id):[...v,post.id])}>{saved.includes(post.id)?"✓ Saved":"♧ Save"}</button><button onClick={()=>navigator.clipboard?.writeText(window.location.href)}>↗ Share</button></div>
      {commentsOpen.includes(post.id)&&<div className="post-comment"><input value={comment[post.id]||""} onChange={e=>setComment(v=>({...v,[post.id]:e.target.value}))} placeholder="Write a comment..."/><button onClick={()=>setComment(v=>({...v,[post.id]:""}))}>Send</button><small>Comments are a local interface preview.</small></div>}
     </article>)}</div>
    </section>
    <aside className="social-right"><div className="social-card"><span className="social-kicker">YOUR PROFILE</span><div className="profile-mini"><div className="social-avatar self">YU</div><div><strong>Your profile</strong><small>@yourusername</small></div></div><div className="profile-stats"><span><b>0</b>Posts</span><span><b>0</b>Followers</span><span><b>0</b>Following</span></div><button className="profile-view" onClick={()=>setActive("Profile")}>View profile ↗</button></div>
     <div className="social-card"><span className="social-kicker">PEOPLE TO DISCOVER</span>{suggestions.map(([initial,name,role])=><div className="suggestion" key={name}><div className="social-avatar small">{initial}</div><div><strong>{name}</strong><small>{role}</small></div><button className={following.includes(name)?"followed":""} onClick={()=>setFollowing(v=>v.includes(name)?v.filter(x=>x!==name):[...v,name])}>{following.includes(name)?"Following":"Follow"}</button></div>)}</div>
     <div className="social-footnote">A PLACE TO CREATE<br/>A SPACE TO CONNECT<br/><small>FAIRUZA · STAGING PREVIEW</small></div>
    </aside>
   </div>:<div className="profile-page"><div className="profile-cover"><span>YOUR SPACE TO CREATE & CONNECT</span></div><div className="profile-head"><div className="social-avatar profile-avatar">YU</div><div className="profile-title"><h1>Your profile</h1><span>@yourusername</span><p>Add a bio to tell your community a little about yourself.</p></div><button className="edit-profile" onClick={()=>setProfileTab("Edit profile")}>Edit profile</button></div><div className="profile-numbers"><span><b>{posts.filter(p=>p.handle==="yourusername").length}</b> Posts</span><span><b>0</b> Followers</span><span><b>{following.length}</b> Following</span></div><div className="profile-tabs">{["Posts","Replies","Media","Likes"].map(t=><button className={profileTab===t?"selected":""} onClick={()=>setProfileTab(t)} key={t}>{t}</button>)}</div>{profileTab==="Edit profile"?<div className="profile-empty"><h2>Profile editing</h2><p>Profile editing will be connected to verified account settings in the next backend stage.</p></div>:<div className="profile-empty"><h2>Your story starts here.</h2><p>Your published posts and media will appear here.</p><button onClick={()=>{setActive("Feed");}}>Create your first post ↗</button></div>}</div>}
  </section>
 </main>
}
