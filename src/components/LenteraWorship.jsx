import { useEffect, useState } from "react";
import { FaGithub } from "react-icons/fa6";
const REPO = "Kornelius1/lentera-worship";
const IMG = `https://raw.githubusercontent.com/${REPO}/main/docs/images`;
const FALLBACK = `https://github.com/${REPO}/releases/latest`;

const INCLUDED = [
  ["Song lyrics", "Show each song slide by slide."],
  ["Bible verses", "Put scripture on screen during the service."],
  ["Slide editor", "Arrange text, media, and props with guide lines."],
  ["Screens", "Choose which display the congregation sees."],
  ["Stage timer", "Keep the stage team on time with a countdown."],
  ["Remote web", "Change slides from a phone on the same Wi-Fi."],
  ["NDI output", "Send the picture to OBS over your network."],
  ["Spout output", "Share the picture with other apps on the same PC."],
];

const CSS = `
@import url("https://fonts.googleapis.com/css2?family=Sora:wght@400;600;800&display=swap");

.lw { background: #fff; color: #0a1f3d; font-family: "Sora", system-ui, sans-serif; }
.lw-wrap { max-width: 1120px; margin: 0 auto; padding: 0 24px; }
.lw h1, .lw h2, .lw h3, .lw p { margin: 0; color: inherit; }

.lw-hero { padding-top: 140px; text-align: center; background: radial-gradient(ellipse 60% 45% at 50% 100%, rgba(240,190,95,.35), transparent 70%); }
.lw-logo { display: block; margin: 0 auto 24px; width: 88px; }
.lw h1 { font-size: clamp(2.4rem, 6vw, 4.5rem); font-weight: 800; line-height: 1.08; letter-spacing: -.02em; max-width: 14ch; margin: 0 auto; }
.lw-lead { max-width: 46ch; margin: 24px auto 0 !important; font-size: 1.1rem; line-height: 1.7; opacity: .85; }
.lw-btn { display: inline-block; margin-top: 32px; padding: 16px 36px; border-radius: 6px; background: #ea2227; color: #fff !important; font-weight: 600; text-decoration: none; }
.lw-actions { display: flex; justify-content: center; align-items: center; flex-wrap: wrap; gap: 16px; margin-top: 32px; }
.lw-actions .lw-btn { margin-top: 0; }
.lw-icon { display: inline-flex; padding: 12px; border-radius: 6px; background: #0a1f3d; color: #fff !important; }
.lw-icon:hover { background: #16335f; }
.lw-btn:hover { background: #c9151a; }
.lw-btn-support { background: #e5a64b; color: #0a1f3d !important; }
.lw-btn-support:hover { background: #d29238; }
.lw a:focus-visible { outline: 3px solid #0a1f3d; outline-offset: 3px; }
.lw-meta { margin-top: 12px !important; font-size: .9rem; opacity: .65; }
.lw-shot { display: block; width: 100%; border-radius: 10px; box-shadow: 0 30px 70px rgba(10,31,61,.22); }
.lw-hero .lw-shot { margin-top: 56px; }

.lw-section { padding-top: 112px; }
.lw-video { margin-top: 32px; }
.lw h2 { font-size: clamp(1.6rem, 3vw, 2.4rem); font-weight: 800; line-height: 1.2; }
.lw-list { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(420px, 100%), 1fr)); column-gap: 64px; margin-top: 32px; }
.lw-item { border-top: 1px solid rgba(10,31,61,.15); padding: 20px 0; }
.lw-item h3 { font-size: 1.1rem; font-weight: 600; color: #0a1f3d; }
.lw-item p { margin-top: 6px; line-height: 1.6; opacity: .8; }

.lw-split { display: flex; flex-wrap: wrap; align-items: center; gap: 48px; }
.lw-split > div { flex: 1 1 280px; }
.lw-split > img, .lw-split > video { flex: 2 1 420px; min-width: 0; }
.lw-split > video { margin-top: 0; }
.lw-split p { margin-top: 16px; line-height: 1.7; opacity: .8; }

.lw-close { text-align: center; padding-top: 128px; padding-bottom: 96px; }
.lw-note { max-width: 46ch; margin: 16px auto 0 !important; line-height: 1.7; opacity: .75; }
`;

export default function LenteraWorship() {
  const [release, setRelease] = useState({ url: FALLBACK, version: "" });

  useEffect(() => {
    fetch(`https://api.github.com/repos/${REPO}/releases/latest`)
      .then((res) => (res.ok ? res.json() : Promise.reject(res.status)))
      .then((data) => {
        const asset = data.assets.find((a) => a.name.endsWith("-setup.exe"));
        if (asset) {
          setRelease({
            url: asset.browser_download_url,
            version: data.tag_name,
          });
        }
      })
      .catch(() => {});
  }, []);

  const download = (
    <>
      <a className="lw-btn" href={release.url}>
        Download for Windows
      </a>
      <p className="lw-meta">
        Free for noncommercial use on Windows 10 and 11
        {release.version && `, version ${release.version.slice(1)}`}
      </p>
    </>
  );

  return (
    <main className="lw">
      <style>{CSS}</style>

      <header className="lw-hero">
        <div className="lw-wrap">
          <img className="lw-logo" src={`${IMG}/logo.png`} alt="" />
          <h1>Lyrics and verses, ready for Sunday</h1>
          <p className="lw-lead">
            Lentera Worship is presentation software for your church service,
            free for noncommercial use.
          </p>
          {download}
          <img
            className="lw-shot"
            src={`${IMG}/Screenshot2.png`}
            alt="Lentera Worship workspace with songs and verses"
          />
        </div>
      </header>

      <section className="lw-wrap lw-section">
        <h2>What you get</h2>
        <div className="lw-list">
          {INCLUDED.map(([title, text]) => (
            <div className="lw-item" key={title}>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="lw-wrap lw-section lw-split">
        <div>
          <h2>A clean screen for the congregation</h2>
          <p>
            You prepare and control everything in your own window. The projector
            shows only the slide.
          </p>
        </div>
        <video
          className="lw-shot lw-video"
          src="/videos/LenteraWorshipDemo.mp4"
          controls
          playsInline
          preload="metadata"
        />
      </section>

      <section className="lw-wrap lw-close">
        <h2>Help keep Lentera Worship growing</h2>
        <p className="lw-note">
          Lentera Worship is free. Your support helps me keep improving it.
        </p>
        <div className="lw-actions">
          <a
            className="lw-btn lw-btn-support"
            href="https://saweria.co/lenteraworship"
          >
            Support this project
          </a>
          <a
            className="lw-icon"
            href={`https://github.com/${REPO}`}
            aria-label="Source code on GitHub"
            title="Source code on GitHub"
          >
            <FaGithub size={28} />
          </a>
        </div>
      </section>
    </main>
  );
}
