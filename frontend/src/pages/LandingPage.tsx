import { useState } from "react";

const css = `
@import url("https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@500;800&family=Literata:wght@400;500&display=swap");

.nb { --ink:#16233f; --paper:#fbfcfe; --rule:#c9d8f0; --margin:#e0445a; --mark:#ffe45c;
  min-height:100vh; background:var(--paper); color:var(--ink); font-family:Literata,Georgia,serif; }
.nb * { box-sizing:border-box; }
.nb a { color:inherit; }
.nb a:focus-visible, .nb input:focus-visible, .nb textarea:focus-visible { outline:3px solid var(--margin); outline-offset:3px; }
.nb-wrap { max-width:1120px; margin:0 auto; padding:0 24px; }
.nb nav { display:flex; justify-content:space-between; align-items:center; padding-top:24px; padding-bottom:24px; }
.nb h1, .nb h2, .nb-logo { font-family:"Bricolage Grotesque",system-ui,sans-serif; margin:0; }
.nb-logo { font-size:1.4rem; font-weight:800; text-decoration:none; }
.nb-links { display:flex; gap:20px; align-items:center; }
.nb-btn { display:inline-block; background:var(--ink); color:#fff !important; padding:12px 22px; border-radius:6px; text-decoration:none; }
.nb-hero { display:grid; grid-template-columns:1fr 1.1fr; gap:56px; align-items:center; padding-top:48px; padding-bottom:88px; }
.nb h1 { font-size:clamp(2.6rem,6vw,4.6rem); line-height:1; font-weight:800; letter-spacing:-.02em; }
.nb p { line-height:1.7; max-width:46ch; }
.nb-actions { display:flex; gap:24px; align-items:center; margin-top:28px; flex-wrap:wrap; }
.nb-page { position:relative; background:#fff; border:1px solid var(--rule); border-radius:4px 14px 14px 4px;
  padding:28px 24px 20px 72px; box-shadow:8px 8px 0 var(--rule); }
.nb-page::before { content:""; position:absolute; left:52px; top:0; bottom:0; width:2px; background:var(--margin); }
.nb-page input, .nb-page textarea { width:100%; border:0; background:transparent; color:var(--ink); font-family:inherit; }
.nb-page input { font-size:1.35rem; font-weight:500; line-height:32px; }
.nb-page textarea { display:block; resize:none; height:256px; font-size:1rem; line-height:32px;
  background:repeating-linear-gradient(transparent 0 31px, var(--rule) 31px 32px); background-attachment:local; }
.nb-foot { display:flex; justify-content:space-between; gap:12px; margin-top:16px; font-size:.9rem; }
.nb-steps { border-top:2px solid var(--ink); display:grid; grid-template-columns:repeat(3,1fr); gap:40px; padding-top:40px; padding-bottom:72px; }
.nb h2 { font-size:1.5rem; }
.nb mark { background:var(--mark); color:inherit; padding:0 4px; }
.nb footer { padding-top:24px; padding-bottom:32px; font-size:.9rem; }
@media (max-width:820px) {
  .nb-hero, .nb-steps { grid-template-columns:1fr; }
}
`;

export default function LandingPage() {
  const [title, setTitle] = useState("");
  const [text, setText] = useState("");
  const words = text.trim() ? text.trim().split(/\s+/).length : 0;

  return (
    <div className="nb">
      <style>{css}</style>

      <nav className="nb-wrap">
        <a className="nb-logo" href="/">Notebook</a>
        <div className="nb-links">
          <a href="/signin">Sign in</a>
          <a className="nb-btn" href="/signup">Start writing</a>
        </div>
      </nav>

      <main>
        <section className="nb-wrap nb-hero">
          <div>
            <h1>Write it down before it slips away.</h1>
            <p>
              Notebook is a simple place to publish your blog. Open a page,
              write what you know, and share it under your own name.
            </p>
            <div className="nb-actions">
              <a className="nb-btn" href="/signup">Create your account</a>
              {/* <a href="/blogs">Read the blogs</a> */}
            </div>
          </div>

          <div className="nb-page">
            <input
              aria-label="Title"
              placeholder="Give it a title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
            <textarea
              aria-label="Your post"
              placeholder="Try a first line here. What did you learn today?"
              value={text}
              onChange={(e) => setText(e.target.value)}
            />
            <div className="nb-foot">
              <span>{words} {words === 1 ? "word" : "words"}. This practice page isn’t saved.</span>
              <a href="/signup">Sign up to publish</a>
            </div>
          </div>
        </section>

        <section className="nb-wrap nb-steps">
          <div>
            <h2>Write</h2>
            <p>A title and a blank page. <mark>Nothing else in the way.</mark></p>
          </div>
          <div>
            <h2>Publish</h2>
            <p>Post it when you're ready, and come back to edit it later.</p>
          </div>
          <div>
            <h2>Read</h2>
            <p>Browse what other people are writing, with each author’s name on their work.</p>
          </div>
        </section>
      </main>

      <footer className="nb-wrap">Notebook, a place for your writing.</footer>
    </div>
  );
}