// assistant-app.jsx — auroCX Assistant (mocked AI chat for agents)
const { useState, useRef, useEffect } = React;

/* ---------------- tiny markdown renderer (bold, code, lists, paragraphs) ---------------- */
function renderInline(text) {
  const parts = text.split(/(`[^`]+`|\*\*[^*]+\*\*)/g);
  return parts.map((p, i) => {
    if (p.startsWith("**") && p.endsWith("**")) return <strong key={i}>{p.slice(2, -2)}</strong>;
    if (p.startsWith("`") && p.endsWith("`")) return <code key={i}>{p.slice(1, -1)}</code>;
    return p;
  });
}
function Markdown({ text }) {
  // First split into an ordered sequence of {type:'code'|'text', content} using the fence
  // regex directly on the raw string — this must happen BEFORE any blank-line splitting,
  // otherwise a fenced block containing blank lines gets shredded across paragraphs.
  const segments = [];
  const fenceRe = /```[a-z]*\n?([\s\S]*?)```/g;
  let last = 0, m;
  while ((m = fenceRe.exec(text))) {
    if (m.index > last) segments.push({ type: "text", content: text.slice(last, m.index) });
    segments.push({ type: "code", content: m[1].replace(/\n$/, "") });
    last = fenceRe.lastIndex;
  }
  if (last < text.length) segments.push({ type: "text", content: text.slice(last) });

  let key = 0;
  return (
    <>
      {segments.map((seg) => {
        if (seg.type === "code") return <pre key={key++}><code>{seg.content}</code></pre>;
        return seg.content.split(/\n\n+/).filter((b) => b.trim()).map((block) => {
          const lines = block.split("\n").filter(Boolean);
          if (lines.every((l) => /^[-•]\s/.test(l))) {
            return <ul key={key++}>{lines.map((l, li) => <li key={li}>{renderInline(l.replace(/^[-•]\s/, ""))}</li>)}</ul>;
          }
          return <p key={key++}>{renderInline(block)}</p>;
        });
      })}
    </>
  );
}

/* ---------------- mock data ---------------- */
const HISTORY = {
  Today: [
    { id: "t1", title: "Draft reply — printer issue #130" },
    { id: "t2", title: "Summarize ticket #129" },
  ],
  Yesterday: [
    { id: "y1", title: "Sentiment check — Amanda White" },
    { id: "y2", title: "Refund policy lookup" },
  ],
  "Previous 7 Days": [
    { id: "p1", title: "Escalation email draft" },
    { id: "p2", title: "Weekly ticket trends" },
    { id: "p3", title: "SLA breach explanation" },
  ],
};

const SUGGESTIONS = [
  { icon: "edit", title: "Draft a reply", sub: "Turn ticket context into a customer-ready response" },
  { icon: "reports", title: "Summarize a ticket", sub: "Get the key facts from a long thread" },
  { icon: "spark", title: "Check sentiment", sub: "Read the tone of a customer conversation" },
  { icon: "knowledge", title: "Search knowledge base", sub: "Find the right article or policy answer" },
];

const QUICK_CHIPS = [
  { icon: "edit", label: "Draft reply" },
  { icon: "reports", label: "Summarize ticket" },
  { icon: "spark", label: "Sentiment" },
  { icon: "knowledge", label: "Find article" },
];

// scripted reply keyed by rough intent — falls back to generic
function mockReply(userText) {
  const t = userText.toLowerCase();
  if (t.includes("summar")) {
    return "Here's a summary of **ticket #129**:\n\n- Customer: Amanda White, contacted via SMS\n- Issue: Printer not connecting to office Wi-Fi after firmware update\n- Attempts so far: restarted printer, reinstalled driver\n- Sentiment: neutral, slightly frustrated after 2nd follow-up\n\nSuggested next step: send the network-reset guide and offer a callback if it persists.";
  }
  if (t.includes("draft") || t.includes("reply")) {
    return "Here's a draft reply for **ticket #130**:\n\n```\nHi Amanda,\n\nThanks for your patience — I can see the printer isn't picking up\nyour office network after the recent update. Could you try a full\npower cycle (unplug for 30 seconds) and reconnect it from Settings\n> Network? If that doesn't resolve it, I'll get a technician to\ncall you directly.\n\nBest,\nRaj\n```\n\nWant me to make this shorter, or add the callback link?";
  }
  if (t.includes("sentiment")) {
    return "Sentiment for this thread trends **neutral → slightly negative** over the last 3 messages — mostly driven by response delay, not the issue itself. No angry language detected. Recommend acknowledging the wait time in your reply.";
  }
  if (t.includes("knowledge") || t.includes("article") || t.includes("polic")) {
    return "Found a match in **Knowledge → Resources**: **\"Bill Questions\"** covers refund windows and proration. The relevant line:\n\n> Refunds are issued within 5–7 business days for cancellations made inside the 14-day window.\n\nWant me to paste this into your reply?";
  }
  return "Got it — here's what I found:\n\n- Reviewed the linked ticket context\n- Cross-checked recent similar cases\n- No blockers on your end\n\nLet me know if you'd like this turned into a customer-facing reply, or summarized for a teammate.";
}

/* ---------------- components ---------------- */
function Sidebar({ activeId, onSelect, onNew }) {
  const [q, setQ] = useState("");
  return (
    <aside className="asst-sidebar">
      <div className="asst-sb-head">
        <div className="title">{I.spark}Assistant</div>
        <button className="new-chat-btn" onClick={onNew}>{I.plus} New chat</button>
      </div>
      <div className="asst-search">
        {I.search}
        <input placeholder="Search chats" value={q} onChange={(e) => setQ(e.target.value)} />
      </div>
      <div className="asst-history">
        {Object.entries(HISTORY).map(([group, items]) => {
          const filtered = items.filter((it) => it.title.toLowerCase().includes(q.toLowerCase()));
          if (!filtered.length) return null;
          return (
            <div key={group}>
              <div className="hist-group-label">{group}</div>
              {filtered.map((it) => (
                <button key={it.id} className={"hist-item" + (it.id === activeId ? " active" : "")} onClick={() => onSelect(it.id, it.title)}>
                  <span className="txt">{it.title}</span>
                </button>
              ))}
            </div>
          );
        })}
      </div>
      <div className="asst-sb-foot">
        <Avatar name="Raj Biyani" size={32} fontSize={12} />
        <div className="who">
          <div className="nm">Raj Biyani</div>
          <div className="role">Support Agent</div>
        </div>
        <button className="icon-btn" title="Settings">{I.settings}</button>
      </div>
    </aside>
  );
}

function EmptyState({ onPick }) {
  return (
    <div className="empty-state fade-in">
      <div className="ico">{I.spark}</div>
      <h2>How can I help, Raj?</h2>
      <p>Ask me to draft a reply, summarize a ticket, or search the knowledge base.</p>
      <div className="suggest-grid">
        {SUGGESTIONS.map((s) => (
          <button key={s.title} className="suggest-card" onClick={() => onPick(s.title)}>
            <span className="si">{I[s.icon]}</span>
            <span className="st"><b>{s.title}</b><span>{s.sub}</span></span>
          </button>
        ))}
      </div>
    </div>
  );
}

function Message({ role, text, streaming }) {
  const [shown, setShown] = useState(streaming ? "" : text);
  useEffect(() => {
    if (!streaming) return;
    let i = 0;
    const id = setInterval(() => {
      i += 3;
      setShown(text.slice(0, i));
      if (i >= text.length) clearInterval(id);
    }, 12);
    return () => clearInterval(id);
  }, [streaming, text]);

  return (
    <div className={"cmsg " + role}>
      <span className="cav">{role === "ai" ? I.spark : I.userIcon}</span>
      <div className="cbody">
        <div className="cname">{role === "ai" ? "auroCX Assistant" : "You"}</div>
        <div className="ctext">
          <Markdown text={shown} />
          {streaming && shown.length < text.length && <span className="caret"></span>}
        </div>
        {role === "ai" && (!streaming || shown.length >= text.length) && (
          <div className="msg-actions">
            <button title="Copy">{I.copy}</button>
            <button title="Good response">{I.check}</button>
            <button title="Insert into reply">{I.send}</button>
          </div>
        )}
      </div>
    </div>
  );
}

/* ---------------- theming (mirrors console-app.jsx THEMES/applyTheme) ---------------- */
const THEMES = {
  slate:   { label: "Slate",   accent: ["oklch(0.58 0.12 200)","oklch(0.52 0.13 205)","oklch(0.95 0.025 200)","oklch(0.86 0.04 200)"], rail: ["oklch(0.26 0.025 248)","oklch(0.31 0.035 235)","oklch(0.40 0.05 215)"] },
  aurora:  { label: "Aurora",  accent: ["oklch(0.56 0.19 296)","oklch(0.50 0.20 296)","oklch(0.95 0.03 300)","oklch(0.87 0.06 300)"], rail: ["oklch(0.30 0.10 290)","oklch(0.38 0.13 300)","oklch(0.50 0.14 320)"] },
  dawn:    { label: "Dawn",    accent: ["oklch(0.60 0.17 32)","oklch(0.54 0.18 30)","oklch(0.95 0.03 40)","oklch(0.88 0.06 40)"], rail: ["oklch(0.30 0.09 20)","oklch(0.40 0.13 24)","oklch(0.55 0.15 40)"] },
  forest:  { label: "Forest",  accent: ["oklch(0.55 0.13 162)","oklch(0.49 0.14 162)","oklch(0.95 0.03 160)","oklch(0.86 0.06 160)"], rail: ["oklch(0.27 0.04 165)","oklch(0.33 0.06 160)","oklch(0.42 0.08 155)"] },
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

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "theme": "slate",
  "darkMode": false,
  "fontScale": 100,
  "spacingScale": 100,
  "radiusScale": 100
}/*EDITMODE-END*/;

const FONT_BASE = { xs: 12, sm: 13.5, md: 15, lg: 17, xl: 20 };
const SPACING_BASE = { xs: 10, sm: 14, md: 18, lg: 24, xl: 34 };
const RADIUS_BASE = { xs: 4, sm: 6, md: 9, lg: 12, xl: 16 };

function applyScales(el, fontScale, spacingScale, radiusScale) {
  if (!el) return;
  const round = (n) => Math.round(n * 100) / 100;
  for (const [k, v] of Object.entries(FONT_BASE)) el.style.setProperty(`--mantine-font-size-${k}`, round(v * fontScale / 100) + "px");
  for (const [k, v] of Object.entries(SPACING_BASE)) el.style.setProperty(`--mantine-spacing-${k}`, round(v * spacingScale / 100) + "px");
  el.style.setProperty("--density", round(spacingScale / 100));
  for (const [k, v] of Object.entries(RADIUS_BASE)) el.style.setProperty(`--mantine-radius-${k}`, round(v * radiusScale / 100) + "px");
  el.style.setProperty("--radius-sm", round(RADIUS_BASE.xs * radiusScale / 100) + "px");
  el.style.setProperty("--radius-md", round(RADIUS_BASE.sm * radiusScale / 100) + "px");
  el.style.setProperty("--radius-lg", round(RADIUS_BASE.md * radiusScale / 100) + "px");
  el.style.setProperty("--radius-xl", round(RADIUS_BASE.lg * radiusScale / 100) + "px");
}

function Assistant() {
  const [activeId, setActiveId] = useState(null);
  const [thread, setThread] = useState([]);
  const [input, setInput] = useState("");
  const [thinking, setThinking] = useState(false);
  const [tw, setTweak] = useTweaks(TWEAK_DEFAULTS);
  const dark = tw.darkMode;
  const theme = tw.theme;
  const [themeOpen, setThemeOpen] = useState(false);
  const scrollRef = useRef(null);
  const shellRef = useRef(null);
  const themeRef = useRef(null);

  const toggleDark = () => setTweak("darkMode", !tw.darkMode);
  const pickTheme = (k) => setTweak("theme", k);

  useEffect(() => {
    if (shellRef.current) { applyTheme(shellRef.current, theme, dark); applyScales(shellRef.current, tw.fontScale, tw.spacingScale, tw.radiusScale); }
  }, [theme, dark, tw.fontScale, tw.spacingScale, tw.radiusScale]);

  useEffect(() => {
    const onDoc = (e) => { if (themeRef.current && !themeRef.current.contains(e.target)) setThemeOpen(false); };
    const onKey = (e) => { if (e.key === "Escape") setThemeOpen(false); };
    document.addEventListener("mousedown", onDoc);
    document.addEventListener("keydown", onKey);
    return () => { document.removeEventListener("mousedown", onDoc); document.removeEventListener("keydown", onKey); };
  }, []);

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [thread, thinking]);

  const send = (text) => {
    const t = (text ?? input).trim();
    if (!t) return;
    setInput("");
    setThread((prev) => [...prev, { role: "user", text: t }]);
    setThinking(true);
    setTimeout(() => {
      setThinking(false);
      setThread((prev) => [...prev, { role: "ai", text: mockReply(t), streaming: true }]);
    }, 900);
  };

  const startNew = () => { setActiveId(null); setThread([]); setInput(""); };
  const openHistory = (id, title) => {
    setActiveId(id); setThinking(false);
    setThread([{ role: "user", text: title }, { role: "ai", text: mockReply(title), streaming: false }]);
  };

  return (
    <div className={"console asst-shell" + (dark ? " dark" : "")} ref={shellRef}>
      <ConsoleRail active="assistant" />
      <Sidebar activeId={activeId} onSelect={openHistory} onNew={startNew} />

      <div className="asst-main">
        <div className="asst-topbar">
          <div className="persona">
            <span className="badgeic">{I.spark}</span>
            <div>
              <div className="nm">Assistant</div>
              <div className="ctx">Trained on your knowledge base & ticket history</div>
            </div>
          </div>
          <div className="spacer"></div>
          <div className="asst-theme" ref={themeRef}>
            <button className="icon-btn" title="Theme" onClick={() => setThemeOpen((o) => !o)}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3a9 9 0 1 0 0 18c1 0 1.6-.8 1.6-1.7 0-.5-.2-.9-.5-1.2-.3-.3-.5-.7-.5-1.1 0-.9.7-1.6 1.6-1.6H16a5 5 0 0 0 5-5c0-4.4-4-7.4-9-7.4Z"/><circle cx="7.5" cy="11" r="1" fill="currentColor" stroke="none"/><circle cx="12" cy="7.5" r="1" fill="currentColor" stroke="none"/><circle cx="16.5" cy="11" r="1" fill="currentColor" stroke="none"/></svg>
            </button>
            {themeOpen && (
              <div className="asst-theme-pop">
                <div className="atp-label">Theme</div>
                <div className="atp-swatches">
                  {Object.entries(THEMES).map(([k, v]) => (
                    <button key={k} className={"atp-sw" + (theme === k ? " active" : "")} onClick={() => pickTheme(k)}>
                      <span className="atp-dot" style={{ background: v.accent[0] }}></span>{v.label}
                    </button>
                  ))}
                </div>
                <div className="atp-row">
                  <span>Dark mode</span>
                  <button className={"atp-toggle" + (dark ? " on" : "")} onClick={toggleDark} aria-label="Toggle dark mode"><i></i></button>
                </div>
              </div>
            )}
          </div>
          <button className="icon-btn" title={dark ? "Light mode" : "Dark mode"} onClick={toggleDark}>{dark ? I.sun : I.moon}</button>
          <button className="icon-btn" title="Clear chat" onClick={startNew}>{I.plus}</button>
        </div>

        <div className="asst-scroll" ref={scrollRef}>
          {thread.length === 0 ? (
            <EmptyState onPick={send} />
          ) : (
            <div className="asst-thread">
              {thread.map((m, i) => <Message key={i} role={m.role} text={m.text} streaming={!!m.streaming} />)}
              {thinking && (
                <div className="cmsg ai">
                  <span className="cav">{I.spark}</span>
                  <div className="cbody"><div className="cname">auroCX Assistant</div><div className="typing-dots"><i></i><i></i><i></i></div></div>
                </div>
              )}
            </div>
          )}
        </div>

        <div className="asst-composer-wrap">
          <div className="asst-composer">
            <div className="quick-chips">
              {QUICK_CHIPS.map((c) => (
                <button key={c.label} className="qchip" onClick={() => send(c.label + " for the current ticket")}>{I[c.icon]}{c.label}</button>
              ))}
            </div>
            <div className="cbox">
              <textarea
                rows="1"
                placeholder="Message the assistant…"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(); } }}
              ></textarea>
              <div className="cbox-foot">
                <div className="cbox-tools">
                  <button className="icon-btn" title="Attach">{I.upload}</button>
                  <button className="icon-btn" title="Emoji">{I.emoji}</button>
                </div>
                <button className="cbox-send" disabled={!input.trim()} onClick={() => send()}>{I.send}</button>
              </div>
            </div>
            <div className="disclaimer">auroCX Assistant can make mistakes. Verify important information before sending to customers.</div>
          </div>
        </div>
      </div>

      <TweaksPanel>
        <TweakSection label="Color theme" />
        <TweakToggle label="Dark mode" value={tw.darkMode} onChange={(v) => setTweak("darkMode", v)} />
        <TweakRadio label="Theme" value={tw.theme}
          options={["slate", "aurora", "dawn", "forest"]}
          onChange={(v) => setTweak("theme", v)} />

        <TweakSection label="Density & scale" />
        <TweakSlider label="Font size" value={tw.fontScale} min={80} max={130} step={2} unit="%"
          onChange={(v) => setTweak("fontScale", v)} />
        <TweakSlider label="Spacing" value={tw.spacingScale} min={70} max={130} step={2} unit="%"
          onChange={(v) => setTweak("spacingScale", v)} />
        <TweakSlider label="Corner radius" value={tw.radiusScale} min={0} max={180} step={5} unit="%"
          onChange={(v) => setTweak("radiusScale", v)} />

        <TweakSection label="Reset" />
        <TweakButton label="Reset all tweaks" secondary onClick={() => {
          Object.entries(TWEAK_DEFAULTS).forEach(([k, v]) => setTweak(k, v));
        }} />
      </TweaksPanel>
    </div>
  );
}

window.Assistant = Assistant;
