// console-app.jsx — shell, nav rail, theme, tweaks

const QA_AGENTS_ONLINE = [
  { name: "Robert Williams", preview: "Hey", when: "02/19", session: { contact: "Amanda White", channel: "SMS", duration: "04:12", lastMsg: "Amanda, I am waiting for your response, please let me know if I could help you with any of your query?" } },
  { name: "Amol Saraf", preview: "Hi Raj, Good morning!", when: "08/05", session: { contact: "Yash Bavra", channel: "Web", duration: "01:48", lastMsg: "Sure, let me pull that up for you right now." } },
  { name: "Rajendra Biyani", preview: "On my way to the desk", when: "07/02", session: null },
];
const QA_AGENTS_OFFLINE = [
  { name: "Ravi Sharma", preview: "Last seen 2 hours ago", when: "" },
  { name: "Sachin J", preview: "Last seen yesterday", when: "" },
];
const QA_KB_GROUPS = [
  { name: "BOA", docs: [
    { name: "Global-PA-Payments", type: "PDF" },
    { name: "Fees Schedule", type: "PDF" },
  ] },
  { name: "Others", docs: [
    { name: "RetailZPOS", type: "DOC" },
  ] },
];

function QuickAccessBar() {
  const [open, setOpen] = React.useState(null); // 'knowledge' | 'agents' | 'assistant' | null
  const [q, setQ] = React.useState("");
  const ref = React.useRef(null);
  React.useEffect(() => {
    const onDoc = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(null); };
    const onKey = (e) => { if (e.key === "Escape") setOpen(null); };
    document.addEventListener("mousedown", onDoc);
    document.addEventListener("keydown", onKey);
    return () => { document.removeEventListener("mousedown", onDoc); document.removeEventListener("keydown", onKey); };
  }, []);
  React.useEffect(() => { setQ(""); }, [open]);

  const TOOLS = [
    { id: "knowledge", label: "Knowledge", icon: "knowledge" },
    { id: "agents", label: "Operator", icon: "headset" },
    { id: "assistant", label: "Assistant", icon: "spark" },
  ];

  const [sessionAgent, setSessionAgent] = React.useState(null);
  const filteredOnline = QA_AGENTS_ONLINE.filter((a) => a.name.toLowerCase().includes(q.toLowerCase()));
  const filteredOffline = QA_AGENTS_OFFLINE.filter((a) => a.name.toLowerCase().includes(q.toLowerCase()));
  const filteredGroups = QA_KB_GROUPS
    .map((g) => ({ ...g, docs: g.docs.filter((d) => d.name.toLowerCase().includes(q.toLowerCase())) }))
    .filter((g) => g.docs.length > 0);

  return (
    <div className="qa-bar" ref={ref}>
      {open === "assistant" && (
        <div className="qa-panel">
          <div className="qa-panel-head">
            <span>Assistant</span>
            <button className="qa-panel-close" onClick={() => setOpen(null)} aria-label="Close">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M6 6l12 12M18 6 6 18" /></svg>
            </button>
          </div>
          <div className="qa-assistant">
            <div className="qa-assistant-ico">{I.spark}</div>
            <div className="nm">Ask the AI Assistant</div>
            <p>Draft replies, summarize tickets, or get quick answers without leaving your workspace.</p>
            <a className="btn btn-primary btn-sm" href="auroCX Assistant.html" style={{ textDecoration: "none" }}>Open Assistant</a>
          </div>
        </div>
      )}

      {open === "agents" && (
        <div className="kb-drawer">
          <div className="kb-drawer-head">
            <span>Operator</span>
            <button className="qa-panel-close" onClick={() => setOpen(null)} aria-label="Close">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M6 6l12 12M18 6 6 18" /></svg>
            </button>
          </div>
          <div className="qa-search">{I.search}<input placeholder="Search operators" value={q} onChange={(e) => setQ(e.target.value)} /></div>
          <div className="qa-list kb-drawer-list">
            <div className="qa-kb-group-head" style={{ paddingTop: 2 }}><span>Online</span><span className="qa-kb-count">{filteredOnline.length}</span></div>
            {filteredOnline.map((a) => (
              <div className="qa-agent-row" key={a.name}>
                <div className="av-wrap">
                  <Avatar name={a.name} size={36} fontSize={13} />
                  <span className="qa-dot" style={{ background: "var(--ok)" }}></span>
                </div>
                <div className="qa-ct">
                  <div className="nm">{a.name}</div>
                  <div className="pv">{a.preview}</div>
                </div>
                {a.session ? (
                  <button className="qa-view-session" title="View active session" onClick={() => setSessionAgent(a)}>{I.monitor}</button>
                ) : (
                  <span className="qa-when">{a.when}</span>
                )}
              </div>
            ))}
            {filteredOnline.length === 0 && <div className="qa-empty" style={{ padding: "10px 12px 16px" }}>{I.info}No agents online</div>}

            <div className="qa-kb-group-head" style={{ paddingTop: 12 }}><span>Offline</span><span className="qa-kb-count">{filteredOffline.length}</span></div>
            {filteredOffline.map((a) => (
              <div className="qa-agent-row offline" key={a.name}>
                <div className="av-wrap">
                  <Avatar name={a.name} size={36} fontSize={13} />
                  <span className="qa-dot" style={{ background: "var(--ink-ghost)" }}></span>
                </div>
                <div className="qa-ct">
                  <div className="nm">{a.name}</div>
                  <div className="pv">{a.preview}</div>
                </div>
              </div>
            ))}
            {filteredOnline.length === 0 && filteredOffline.length === 0 && <div className="qa-empty">{I.info}No operators found</div>}
          </div>
        </div>
      )}

      {open === "knowledge" && (
        <div className="kb-drawer">
          <div className="kb-drawer-head">
            <span>Knowledge</span>
            <button className="qa-panel-close" onClick={() => setOpen(null)} aria-label="Close">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M6 6l12 12M18 6 6 18" /></svg>
            </button>
          </div>
          <div className="qa-search"><span style={{ display: "grid", placeItems: "center" }}>{I.search}</span><input placeholder="Search resources" value={q} onChange={(e) => setQ(e.target.value)} /></div>
          <div className="qa-list qa-kb-list kb-drawer-list">
            {filteredGroups.map((g) => (
              <div className="qa-kb-group" key={g.name}>
                <div className="qa-kb-group-head">
                  <span>{g.name}</span>
                  <span className="qa-kb-count">{g.docs.length}</span>
                </div>
                {g.docs.map((d) => (
                  <button className="qa-doc-row" key={d.name}>
                    <span className="qa-doc-ico">{I.pdf}</span>
                    <span className="qa-doc-ct">
                      <span className="nm">{d.name}</span>
                      <span className="tp">{d.type}</span>
                    </span>
                    <span className="qa-doc-go">{I.arrowRight}</span>
                  </button>
                ))}
              </div>
            ))}
            {filteredGroups.length === 0 && <div className="qa-empty">{I.info}No articles found</div>}
          </div>
          <div className="qa-panel-foot">
            <a href="#" onClick={(e) => e.preventDefault()}>Open full Knowledge Base{I.arrowRight}</a>
          </div>
        </div>
      )}

      <div className="qa-row">
        {TOOLS.map((t) => (
          <button key={t.id} className={"qa-btn" + (open === t.id ? " active" : "")} title={t.label} onClick={() => setOpen((o) => (o === t.id ? null : t.id))}>
            {I[t.icon]}
          </button>
        ))}
      </div>

      <SessionViewerModal agent={sessionAgent} onClose={() => setSessionAgent(null)} />
    </div>
  );
}

function SessionViewerModal({ agent, onClose }) {
  if (!agent || !agent.session) return null;
  const s = agent.session;
  return (
    <div className="ac-overlay" onClick={onClose} style={{ zIndex: 900 }}>
      <div className="ac-modal" style={{ maxWidth: 460 }} onClick={(e) => e.stopPropagation()}>
        <div className="ac-head">
          <h3>Active Session</h3>
          <button className="ac-close" onClick={onClose} aria-label="Close">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M6 6l12 12M18 6 6 18" /></svg>
          </button>
        </div>
        <div className="ac-body" style={{ paddingTop: 18 }}>
          <div className="sv-agent-row">
            <Avatar name={agent.name} size={44} fontSize={16} ring />
            <div className="ct">
              <div className="nm">{agent.name}</div>
              <div className="role"><span className="qa-dot-inline"></span>On an active chat</div>
            </div>
            <span className="sv-timer">{s.duration}</span>
          </div>
          <div className="sv-with">
            <span>Chatting with</span>
            <div className="sv-with-row">
              <Avatar name={s.contact} size={30} fontSize={11} />
              <span className="nm">{s.contact}</span>
              <Badge kind="accent" dot={false}>{s.channel}</Badge>
            </div>
          </div>
          <div className="sv-transcript">
            <div className="lbl">Latest message</div>
            <div className="bubble">{s.lastMsg}</div>
          </div>
        </div>
        <div className="ac-foot">
          <DSButton variant="outline" onClick={onClose}>Close</DSButton>
          <DSButton leftSection={I.eye} onClick={onClose}>Join Session</DSButton>
        </div>
      </div>
    </div>
  );
}


const THEMES = {
  slate:   { label: "Slate",   rail: ["oklch(0.26 0.025 248)","oklch(0.31 0.035 235)","oklch(0.40 0.05 215)"], accent: ["oklch(0.58 0.12 200)","oklch(0.52 0.13 205)","oklch(0.95 0.025 200)","oklch(0.86 0.04 200)"] },
  aurora:  { label: "Aurora",  rail: ["oklch(0.30 0.10 290)","oklch(0.38 0.13 300)","oklch(0.50 0.14 320)"], accent: ["oklch(0.56 0.19 296)","oklch(0.50 0.20 296)","oklch(0.95 0.03 300)","oklch(0.87 0.06 300)"] },
  dawn:    { label: "Dawn",    rail: ["oklch(0.30 0.09 20)","oklch(0.40 0.13 24)","oklch(0.55 0.15 40)"], accent: ["oklch(0.60 0.17 32)","oklch(0.54 0.18 30)","oklch(0.95 0.03 40)","oklch(0.88 0.06 40)"] },
  forest:  { label: "Forest",  rail: ["oklch(0.27 0.04 165)","oklch(0.33 0.06 160)","oklch(0.42 0.08 155)"], accent: ["oklch(0.55 0.13 162)","oklch(0.49 0.14 162)","oklch(0.95 0.03 160)","oklch(0.86 0.06 160)"] },
};

function applyTheme(el, key, dark) {
  const t = THEMES[key] || THEMES.slate;
  el.style.setProperty("--rail-1", t.rail[0]);
  el.style.setProperty("--rail-2", t.rail[1]);
  el.style.setProperty("--rail-3", t.rail[2]);
  el.style.setProperty("--accent", t.accent[0]);
  el.style.setProperty("--accent-strong", dark ? `color-mix(in oklch, ${t.accent[0]} 80%, white)` : t.accent[1]);
  el.style.setProperty("--accent-soft", dark ? `color-mix(in oklch, ${t.accent[0]} 22%, oklch(0.21 0.018 255))` : t.accent[2]);
  el.style.setProperty("--accent-line", dark ? `color-mix(in oklch, ${t.accent[0]} 45%, oklch(0.25 0.02 255))` : t.accent[3]);
}

const NAV = [
  { id: "livechats", label: "LiveChats", icon: "chat" },
  { id: "consult", label: "Consult", icon: "consult" },
  { id: "meeting", label: "Meeting", icon: "meeting" },
  { id: "assistant", label: "Assistant", icon: "spark", href: "auroCX Assistant.html" },
  { id: "knowledge", label: "Knowledge", icon: "knowledge" },
  { id: "history", label: "History", icon: "history" },
  { id: "reports", label: "Reports", icon: "reports" },
  { id: "teams", label: "Teams", icon: "teams" },
  { id: "tickets", label: "Tickets", icon: "tickets" },
  { id: "flow", label: "Flow", icon: "spark" },
  { id: "settings", label: "Settings", icon: "settings" },
];

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "theme": "slate",
  "darkMode": false,
  "density": "comfortable",
  "fontScale": 100,
  "spacingScale": 100,
  "radiusScale": 100
}/*EDITMODE-END*/;

// Base Mantine token scales (must match tokens/*.css) — sliders scale these live.
const FONT_BASE = { xs: 12, sm: 13.5, md: 15, lg: 17, xl: 20 };
const SPACING_BASE = { xs: 10, sm: 14, md: 18, lg: 24, xl: 34 };
const RADIUS_BASE = { xs: 4, sm: 6, md: 9, lg: 12, xl: 16 };

function applyScales(el, fontScale, spacingScale, radiusScale) {
  if (!el) return;
  const round = (n) => Math.round(n * 100) / 100;
  for (const [k, v] of Object.entries(FONT_BASE)) el.style.setProperty(`--mantine-font-size-${k}`, round(v * fontScale / 100) + "px");
  for (const [k, v] of Object.entries(SPACING_BASE)) el.style.setProperty(`--mantine-spacing-${k}`, round(v * spacingScale / 100) + "px");
  // --density multiplier drives calc()-based paddings throughout console.css
  el.style.setProperty("--density", round(spacingScale / 100));
  for (const [k, v] of Object.entries(RADIUS_BASE)) el.style.setProperty(`--mantine-radius-${k}`, round(v * radiusScale / 100) + "px");
  // App-alias radius vars are resolved at :root, so override them on .console too
  // (same base→alias mapping as tokens/radius-shadows.css: sm←xs, md←sm, lg←md, xl←lg)
  el.style.setProperty("--radius-sm", round(RADIUS_BASE.xs * radiusScale / 100) + "px");
  el.style.setProperty("--radius-md", round(RADIUS_BASE.sm * radiusScale / 100) + "px");
  el.style.setProperty("--radius-lg", round(RADIUS_BASE.md * radiusScale / 100) + "px");
  el.style.setProperty("--radius-xl", round(RADIUS_BASE.lg * radiusScale / 100) + "px");
}

function App() {
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);
  const [screen, setScreen] = React.useState("livechats");
  const consoleRef = React.useRef(null);

  React.useEffect(() => {
    if (consoleRef.current) applyTheme(consoleRef.current, t.theme, t.darkMode);
  }, [t.theme, t.darkMode]);

  React.useEffect(() => {
    applyScales(consoleRef.current, t.fontScale, t.spacingScale, t.radiusScale);
  }, [t.fontScale, t.spacingScale, t.radiusScale]);

  const wired = { livechats: true, consult: true, knowledge: true, tickets: true, meeting: true, teams: true, history: true, settings: true, reports: true, flow: true };

  return (
    <div className={"console" + (t.darkMode ? " dark" : "")} ref={consoleRef}>
      <nav className="rail">
        <div className="rail-logo">CX</div>
        <div className="rail-nav">
          {NAV.map((n) => (
            n.href ? (
              <a key={n.id} className="rail-item" href={n.href} title={n.label} style={{ textDecoration: "none" }}>
                {I[n.icon]}<span>{n.label}</span>
              </a>
            ) : (
            <button key={n.id}
              className={"rail-item" + (screen === n.id ? " active" : "")}
              onClick={() => wired[n.id] && setScreen(n.id)}
              style={{ opacity: wired[n.id] ? 1 : 0.55, cursor: wired[n.id] ? "pointer" : "default" }}
              title={wired[n.id] ? n.label : n.label + " (preview)"}>
              {I[n.icon]}<span>{n.label}</span>
            </button>
            )
          ))}
        </div>
        <div className="rail-spacer"></div>
      </nav>

      <div style={{ minWidth: 0, minHeight: 0 }}>
        {screen === "livechats" && <LiveChats />}
        {screen === "consult" && <Consult />}
        {screen === "tickets" && <Tickets />}
        {screen === "knowledge" && <Knowledge />}
        {screen === "meeting" && <Meeting />}
        {screen === "teams" && <Teams />}
        {screen === "history" && <HistoryScreen />}
        {screen === "settings" && <Settings />}
        {screen === "reports" && <Reports />}
        {screen === "flow" && <Flow onOpenTools={() => setScreen("tools")} />}
        {screen === "tools" && <Tools onBack={() => setScreen("flow")} />}
      </div>

      <TweaksPanel>
        <TweakSection label="Color theme" />
        <TweakToggle label="Dark mode" value={t.darkMode} onChange={(v) => setTweak("darkMode", v)} />
        <TweakRadio label="Theme" value={t.theme}
          options={["slate", "aurora", "dawn", "forest"]}
          onChange={(v) => setTweak("theme", v)} />
        <p style={{ margin: "2px 2px 0", fontSize: 11.5, color: "#94a3b8", lineHeight: 1.4 }}>
          Switches the rail gradient & accent across every screen.
        </p>

        <TweakSection label="Navigate" />
        <TweakRadio label="Screen" value={screen}
          options={["livechats", "tickets", "knowledge", "meeting", "teams", "history", "settings", "flow"]}
          onChange={(v) => setScreen(v)} />

        <TweakSection label="Density & scale" />
        <TweakSlider label="Font size" value={t.fontScale} min={80} max={130} step={2} unit="%"
          onChange={(v) => setTweak("fontScale", v)} />
        <TweakSlider label="Spacing" value={t.spacingScale} min={70} max={130} step={2} unit="%"
          onChange={(v) => setTweak("spacingScale", v)} />
        <TweakSlider label="Corner radius" value={t.radiusScale} min={0} max={180} step={5} unit="%"
          onChange={(v) => setTweak("radiusScale", v)} />
        <p style={{ margin: "2px 2px 0", fontSize: 11.5, color: "#94a3b8", lineHeight: 1.4 }}>
          Scales the Mantine font-size / spacing / radius token ramps live across every screen.
        </p>
        <TweakSection label="Reset" />
        <TweakButton label="Reset all tweaks" secondary onClick={() => {
          Object.entries(TWEAK_DEFAULTS).forEach(([k, v]) => setTweak(k, v));
        }} />
      </TweaksPanel>

      <QuickAccessBar />
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
