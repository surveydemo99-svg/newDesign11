// login-app.jsx — auroCX sign-in
const { useState } = React;

/* ---------- icons ---------- */
const Ico = {
  user: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-7 8-7s8 3 8 7"/></svg>,
  lock: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="4.5" y="10.5" width="15" height="10" rx="2.5"/><path d="M8 10.5V7a4 4 0 0 1 8 0v3.5"/></svg>,
  eye: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>,
  eyeOff: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M3 3l18 18"/><path d="M10.6 10.6a3 3 0 0 0 4.2 4.2"/><path d="M9.4 5.2A9.8 9.8 0 0 1 12 5c6.5 0 10 7 10 7a16 16 0 0 1-3 3.7M6.3 6.3A16 16 0 0 0 2 12s3.5 7 10 7a9.7 9.7 0 0 0 3.4-.6"/></svg>,
  check: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5"/></svg>,
  alert: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 8v4.5M12 16h.01"/></svg>,
  key: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="8" cy="15" r="5"/><path d="M11.5 11.5 21 2M17 6l3 3M14 9l2 2"/></svg>,
  arrow: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>,
  info: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 7.5h.01"/></svg>,
  close: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 6l12 12M18 6 6 18"/></svg>,
  browser: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18 14 14 0 0 1 0-18Z"/></svg>,
  puzzle: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M10 4.5a1.5 1.5 0 0 1 3 0c0 .6.4 1 1 1h2a1 1 0 0 1 1 1v2c0 .6.4 1 1 1a1.5 1.5 0 0 1 0 3c-.6 0-1 .4-1 1v2a1 1 0 0 1-1 1h-2c-.6 0-1 .4-1 1a1.5 1.5 0 0 1-3 0c0-.6-.4-1-1-1H6a1 1 0 0 1-1-1v-2c0-.6-.4-1-1-1a1.5 1.5 0 0 1 0-3c.6 0 1-.4 1-1V6.5a1 1 0 0 1 1-1h2c.6 0 1-.4 1-1Z"/></svg>,
  refresh: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M20 11a8 8 0 0 0-14.3-4.5M4 5v3.5h3.5"/><path d="M4 13a8 8 0 0 0 14.3 4.5M20 19v-3.5h-3.5"/></svg>,
  integrate: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="9" height="9" rx="2"/><rect x="12" y="12" width="9" height="9" rx="2"/><path d="M12 7.5h3.5a2 2 0 0 1 2 2V12M12 16.5H8.5a2 2 0 0 1-2-2V12"/></svg>,
  channels: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="2.5"/><circle cx="5" cy="5" r="2"/><circle cx="19" cy="5" r="2"/><circle cx="5" cy="19" r="2"/><circle cx="19" cy="19" r="2"/><path d="M10.2 10.2 6.4 6.4M13.8 10.2l3.8-3.8M10.2 13.8l-3.8 3.8M13.8 13.8l3.8 3.8"/></svg>,
  analytics: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/></svg>,
  spark: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8Z"/><path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8Z"/></svg>,
  sso: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3 5 6v5c0 4.2 2.9 7.6 7 9 4.1-1.4 7-4.8 7-9V6l-7-3Z"/><path d="m9.2 11.8 1.9 1.9 3.7-3.7"/></svg>,
};

/* ---------- swap login icons to the real Lucide set (inline SVG kept as fallback) ---------- */
const ICO_LU = {
  user: "User", lock: "Lock", eye: "Eye", eyeOff: "EyeOff", check: "Check", alert: "CircleAlert",
  key: "Key", arrow: "ArrowRight", info: "Info", close: "X", browser: "Globe", puzzle: "Puzzle",
  refresh: "RefreshCw", integrate: "Blocks", channels: "Share2", analytics: "BarChart3",
  spark: "Sparkles", sso: "ShieldCheck",
};
(function applyLucideIco() {
  const L = (typeof lucide !== "undefined" && lucide) || (typeof window !== "undefined" && window.lucide) || {};
  const get = (n) => L[n] || (L.icons && L.icons[n]);
  const make = (node) => React.createElement("svg",
    { viewBox: "0 0 24 24", width: 24, height: 24, fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" },
    (node[2] || []).map((c, i) => React.createElement(c[0], Object.assign({ key: i }, c[1]))));
  for (const k in ICO_LU) {
    const node = get(ICO_LU[k]);
    if (node && Array.isArray(node)) Ico[k] = make(node);
  }
})();

/* ---------- accent themes for the dark immersive design (oklch) ---------- */
const THEMES = {
  slate: {
    label: "Slate",
    vars: {
      "--glow-1":"oklch(0.50 0.11 210)","--glow-2":"oklch(0.48 0.10 180)",
      "--accent":"oklch(0.58 0.12 200)","--accent-2":"oklch(0.52 0.13 220)","--accent-strong":"oklch(0.52 0.13 205)",
      "--accent-soft":"oklch(0.58 0.12 200 / 0.14)","--accent-line":"oklch(0.58 0.12 200 / 0.35)",
    },
  },
  aurora: {
    label: "Aurora",
    vars: {
      "--glow-1":"oklch(0.50 0.18 300)","--glow-2":"oklch(0.48 0.16 260)",
      "--accent":"oklch(0.60 0.19 296)","--accent-2":"oklch(0.54 0.17 270)","--accent-strong":"oklch(0.54 0.20 296)",
      "--accent-soft":"oklch(0.60 0.19 296 / 0.14)","--accent-line":"oklch(0.60 0.19 296 / 0.35)",
    },
  },
  dawn: {
    label: "Dawn",
    vars: {
      "--glow-1":"oklch(0.50 0.13 30)","--glow-2":"oklch(0.52 0.12 55)",
      "--accent":"oklch(0.62 0.16 32)","--accent-2":"oklch(0.58 0.15 55)","--accent-strong":"oklch(0.56 0.17 30)",
      "--accent-soft":"oklch(0.62 0.16 32 / 0.14)","--accent-line":"oklch(0.62 0.16 32 / 0.35)",
    },
  },
  forest: {
    label: "Forest",
    vars: {
      "--glow-1":"oklch(0.48 0.10 165)","--glow-2":"oklch(0.50 0.09 140)",
      "--accent":"oklch(0.58 0.13 162)","--accent-2":"oklch(0.52 0.12 185)","--accent-strong":"oklch(0.52 0.14 162)",
      "--accent-soft":"oklch(0.58 0.13 162 / 0.14)","--accent-line":"oklch(0.58 0.13 162 / 0.35)",
    },
  },
};

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "theme": "slate",
  "headline": "Where AI and your teams work as one.",
  "showBubbles": true,
  "panelWidth": 56
}/*EDITMODE-END*/;

// The three auroCX pillars: Engage · Automate · Operate
const FEATURES = [
  { icon: "channels", title: "Engage", sub: "Omnichannel — chat, voice, email & SMS in one experiience" },
  { icon: "spark", title: "Automate", sub: "Agentic AI that acts across systems, not just answers" },
  { icon: "integrate", title: "Operate", sub: "Unified workspace — tickets, context & insights in real time" },
];

function Wordmark() {
  return (
    <div className="wordmark">
      <span className="name">auro<span className="cx">CX</span></span>
    </div>
  );
}

function BrandPanel({ t }) {
  return (
    <aside className="brand" style={{ display: window.innerWidth <= 900 ? "none" : "flex" }}>
      <div className="blob a"></div>
      <div className="blob b"></div>
      <div className="grain"></div>

      <div className="brand-top"><Wordmark /></div>

      <div className="brand-mid">
        <span className="eyebrow"><span className="dot"></span>AI-Powered · Omnichannel · Agentic</span>
        <h2 className="headline">{t.headline}</h2>
        <p className="subline">auroCX combines agentic AI, omnichannel communication, and a unified agent workspace — built for the complex, multi-step workflows traditional helpdesks can't handle.</p>

        {t.showBubbles && (
          <div className="bubbles" aria-hidden="true">
            <div className="bubble b1"><span className="av">M</span>My POS setup is stuck…</div>
            <div className="bubble b2"><span className="av ai">✦</span>Config validated · payments enabled</div>
            <div className="bubble b3"><span className="av">RB</span>All set — you're live!</div>
          </div>
        )}
      </div>

      <div className="features pillars">
        {FEATURES.map((f) => (
          <div className="feature" key={f.title}>
            <span className="ico">{Ico[f.icon]}</span>
            <span className="ftext"><b>{f.title}</b><span>{f.sub}</span></span>
          </div>
        ))}
      </div>
    </aside>
  );
}

function Field({ id, label, type, value, onChange, placeholder, lead, error, trailing }) {
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <div className={"input-wrap" + (error ? " err" : "")}>
        <span className="lead">{lead}</span>
        <input id={id} type={type} value={value} placeholder={placeholder}
          onChange={(e) => onChange(e.target.value)} autoComplete={id === "password" ? "current-password" : "username"} />
        {trailing}
      </div>
      {error && <div className="err-msg">{Ico.alert}{error}</div>}
    </div>
  );
}

const INFO_ITEMS = [
  { icon: "browser", title: "Recommended Browser", body: "For the best experience, we recommend using auroCX in Google Chrome running the latest version." },
  { icon: "puzzle", title: "Browser Extensions", body: "Some extensions — especially ad blockers, script blockers, or privacy tools — may interfere with the app. We recommend disabling them if you experience issues." },
  { icon: "refresh", title: "Troubleshooting", body: "If you encounter unexpected behavior or loading problems, try refreshing the page or clearing your browser cache." },
];

function InfoModal({ onClose }) {
  const [dontShow, setDontShow] = useState(false);
  return (
    <div className="info-overlay" onClick={onClose}>
      <div className="info-modal" onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true" aria-label="Important information">
        <div className="info-head">
          <span className="info-badge">{Ico.info}</span>
          <h2>Important Information</h2>
          <button className="info-x" onClick={onClose} aria-label="Close">{Ico.close}</button>
        </div>
        <div className="info-body">
          {INFO_ITEMS.map((it) => (
            <div className="info-item" key={it.title}>
              <span className="info-item-ico">{Ico[it.icon]}</span>
              <div className="info-item-text">
                <b>{it.title}</b>
                <p>{it.body}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="info-foot">
          <label className="remember">
            <input type="checkbox" checked={dontShow} onChange={(e) => setDontShow(e.target.checked)} />
            <span className="box">{Ico.check}</span>
            Don't show this again
          </label>
          <button className="btn-primary info-continue" onClick={onClose}>Got it, continue {Ico.arrow}</button>
        </div>
      </div>
    </div>
  );
}

function App() {
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);
  const [user, setUser] = useState("");
  const [pass, setPass] = useState("");
  const [show, setShow] = useState(false);
  const [remember, setRemember] = useState(true);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [showInfo, setShowInfo] = useState(true);

  // build theme css vars
  const theme = THEMES[t.theme] || THEMES.slate;
  const rootVars = { ...theme.vars };

  const submit = (e) => {
    e.preventDefault();
    const err = {};
    if (!user.trim()) err.user = "Enter your username or email";
    if (!pass) err.pass = "Enter your password";
    else if (pass.length < 6) err.pass = "Password must be at least 6 characters";
    setErrors(err);
    if (Object.keys(err).length) return;
    setLoading(true);
    setTimeout(() => setLoading(false), 1600);
  };

  const cols = `${t.panelWidth}fr ${100 - t.panelWidth}fr`;

  return (
    <div className="stage" style={{ ...rootVars, gridTemplateColumns: window.innerWidth <= 900 ? "1fr" : cols }}>
      <BrandPanel t={t} />

      {showInfo && <InfoModal onClose={() => setShowInfo(false)} />}

      <main className="form-side">
        <form className="form-card enter" onSubmit={submit} noValidate>
          <div className="mobile-brand">
            <span className="name">auro<span className="cx">CX</span></span>
          </div>

          <div className="form-head">
            <h1>Welcome back</h1>
            <p>Sign in to your auroCX workspace.</p>
          </div>

          <Field id="username" label="Username or email" type="text" value={user}
            onChange={(v) => { setUser(v); if (errors.user) setErrors({ ...errors, user: null }); }}
            placeholder="you@company.com" lead={Ico.user} error={errors.user} />

          <Field id="password" label="Password" type={show ? "text" : "password"} value={pass}
            onChange={(v) => { setPass(v); if (errors.pass) setErrors({ ...errors, pass: null }); }}
            placeholder="Enter your password" lead={Ico.lock} error={errors.pass}
            trailing={
              <button type="button" className="reveal" onClick={() => setShow(!show)} aria-label={show ? "Hide password" : "Show password"}>
                {show ? Ico.eyeOff : Ico.eye}
              </button>
            } />

          <div className="row-between">
            <label className="remember">
              <input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} />
              <span className="box">{Ico.check}</span>
              Remember me
            </label>
            <a className="link">Forgot password?</a>
          </div>

          <button type="submit" className="btn-primary" disabled={loading}>
            {loading ? <><span className="spinner"></span>Signing in…</> : <>Sign in {Ico.arrow}</>}
          </button>

          <p className="form-foot">New to auroCX? <a>Talk to sales</a></p>
        </form>

        <div className="legal">Protected by enterprise-grade encryption · <a>Terms</a> · <a>Privacy</a></div>
      </main>

      <TweaksPanel>
        <TweakSection label="Color direction" />
        <TweakRadio label="Theme" value={t.theme}
          options={["slate","aurora","dawn","forest"]}
          onChange={(v) => setTweak("theme", v)} />

        <TweakSection label="Layout" />
        <TweakSlider label="Brand panel width" value={t.panelWidth} min={45} max={62} unit="%"
          onChange={(v) => setTweak("panelWidth", v)} />
        <TweakToggle label="Chat bubble motif" value={t.showBubbles} onChange={(v) => setTweak("showBubbles", v)} />

        <TweakSection label="Copy" />
        <TweakText label="Headline" value={t.headline} onChange={(v) => setTweak("headline", v)} />
      </TweaksPanel>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
