// assistant-v2-app.jsx — auroCX Assistant "Workbench" variation
// Command bar + structured work cards instead of a chat thread.
const { useState, useRef, useEffect } = React;

/* ---- markdown (fences first, then paragraphs/lists/quotes) ---- */
function wbInline(text) {
  const parts = text.split(/(`[^`]+`|\*\*[^*]+\*\*)/g);
  return parts.map((p, i) => {
    if (p.startsWith("**") && p.endsWith("**")) return <strong key={i}>{p.slice(2, -2)}</strong>;
    if (p.startsWith("`") && p.endsWith("`")) return <code key={i}>{p.slice(1, -1)}</code>;
    return p;
  });
}
function WbMarkdown({ text }) {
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
          if (lines.every((l) => /^>\s?/.test(l))) {
            return <blockquote key={key++}>{wbInline(lines.map((l) => l.replace(/^>\s?/, "")).join(" "))}</blockquote>;
          }
          if (lines.every((l) => /^[-•]\s/.test(l))) {
            return <ul key={key++}>{lines.map((l, li) => <li key={li}>{wbInline(l.replace(/^[-•]\s/, ""))}</li>)}</ul>;
          }
          return <p key={key++}>{wbInline(block)}</p>;
        });
      })}
    </>
  );
}

/* ---- task kinds ---- */
const KINDS = {
  draft:     { label: "Draft",     icon: "edit" },
  summary:   { label: "Summary",   icon: "reports" },
  sentiment: { label: "Sentiment", icon: "spark" },
  kb:        { label: "Knowledge", icon: "knowledge" },
  general:   { label: "Answer",    icon: "chat" },
};

function classify(t) {
  const s = t.toLowerCase();
  if (s.includes("draft") || s.includes("reply") || s.includes("respond")) return "draft";
  if (s.includes("summar")) return "summary";
  if (s.includes("sentiment") || s.includes("tone") || s.includes("mood")) return "sentiment";
  if (s.includes("knowledge") || s.includes("article") || s.includes("polic") || s.includes("find")) return "kb";
  return "general";
}

function wbReply(kind) {
  if (kind === "summary") {
    return "Summary of **ticket #130** (Amanda White, via SMS):\n\n- Printer stopped connecting to office Wi-Fi after firmware update\n- Customer already restarted printer and reinstalled the driver\n- Two follow-ups sent; response delay is the main friction\n- No SLA breach yet — **4h 20m** remaining on first-response target\n\n**Suggested next step:** send the network-reset guide and offer a direct callback.";
  }
  if (kind === "draft") {
    return "Draft reply for **ticket #130**, matched to your tone settings:\n\n```\nHi Amanda,\n\nThanks for your patience — I can see the printer isn't picking up\nyour office network after the recent update. Could you try a full\npower cycle (unplug for 30 seconds) and reconnect it from Settings\n> Network? If that doesn't fix it, I'll arrange a technician\ncallback at a time that suits you.\n\nBest,\nRaj\n```";
  }
  if (kind === "sentiment") {
    return "Tone across the last 6 messages is **neutral, trending negative** — driven by wait time rather than the issue itself. No hostile language detected. Acknowledging the delay in your next reply should recover it.";
  }
  if (kind === "kb") {
    return "Best match in **Knowledge → Resources**: **\"Bill Questions\"** (updated 20 Feb 2026).\n\n> Refunds are issued within 5–7 business days for cancellations made inside the 14-day window.\n\nOne-tap insert will add this with a source link.";
  }
  return "Here's what I found:\n\n- Reviewed the linked ticket context and recent similar cases\n- Nothing blocking on your side\n\nAsk me to turn this into a **draft reply** or a **summary** for a teammate.";
}

const RECENTS = [
  { kind: "draft", title: "Reply draft — printer issue #130", when: "2h ago" },
  { kind: "summary", title: "Ticket #129 summary for handoff", when: "Yesterday" },
  { kind: "kb", title: "Refund policy — Bill Questions", when: "Mon" },
];

const VERBS = [
  { kind: "draft", cls: "v-draft", label: "Draft a reply", prompt: "Draft a reply for the current ticket" },
  { kind: "summary", cls: "v-sum", label: "Summarize ticket", prompt: "Summarize ticket #130" },
  { kind: "sentiment", cls: "v-sent", label: "Read sentiment", prompt: "What's the sentiment of this conversation?" },
  { kind: "kb", cls: "v-kb", label: "Find in knowledge", prompt: "Find the refund policy article" },
];

/* ---- work card ---- */
function WorkCard({ card, onDismiss }) {
  const k = KINDS[card.kind];
  return (
    <div className="wcard wb-in" data-kind={card.kind}>
      <div className="wcard-head">
        <span className="wk">{I[k.icon]}{k.label}</span>
        <span className="wq" title={card.prompt}>{card.prompt}</span>
        <span className="wt">{card.time}</span>
        <span className="wx"><button className="icon-btn" title="Dismiss" onClick={onDismiss}>{I.plus && <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" style={{width:15,height:15,transform:"rotate(45deg)"}}><path d="M12 5v14M5 12h14"/></svg>}</button></span>
      </div>
      <div className="wcard-body">
        {card.kind === "sentiment" && (
          <div className="senti-meter">
            <div className="senti-track"><span className="senti-pin" style={{ left: "42%" }}></span></div>
            <div className="senti-labels"><span>Negative</span><span>Neutral</span><span>Positive</span></div>
          </div>
        )}
        <WbMarkdown text={card.text} />
      </div>
      <div className="wcard-foot">
        {card.kind === "draft" && <button className="wact primary">{I.send} Insert into reply</button>}
        {card.kind === "kb" && <button className="wact primary">{I.send} Insert with source</button>}
        {(card.kind === "summary" || card.kind === "sentiment" || card.kind === "general") && <button className="wact primary">{I.copy} Copy</button>}
        <button className="wact ghost">{I.spark} Regenerate</button>
        {card.kind === "draft" && <button className="wact ghost">Shorter</button>}
        <span className="spacer"></span>
        <span className="meta">Based on ticket #130 · KB v2.4</span>
      </div>
    </div>
  );
}

/* ---- theming (mirrors console-app.jsx) ---- */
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

/* ---- main ---- */
function Workbench() {
  const [cards, setCards] = useState([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [dark, setDark] = useState(() => localStorage.getItem("aurocx-dark") === "1");
  const [theme, setTheme] = useState(() => localStorage.getItem("aurocx-theme") || "slate");
  const [themeOpen, setThemeOpen] = useState(false);
  const canvasRef = useRef(null);
  const inputRef = useRef(null);
  const shellRef = useRef(null);
  const themeRef = useRef(null);

  const toggleDark = () => {
    const v = !dark;
    setDark(v);
    localStorage.setItem("aurocx-dark", v ? "1" : "0");
  };
  const pickTheme = (k) => { setTheme(k); localStorage.setItem("aurocx-theme", k); };

  useEffect(() => { if (shellRef.current) applyTheme(shellRef.current, theme, dark); }, [theme, dark]);
  useEffect(() => {
    const onDoc = (e) => { if (themeRef.current && !themeRef.current.contains(e.target)) setThemeOpen(false); };
    document.addEventListener("mousedown", onDoc);
    return () => document.removeEventListener("mousedown", onDoc);
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") { e.preventDefault(); inputRef.current?.focus(); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (canvasRef.current) canvasRef.current.scrollTop = 0;
  }, [cards.length, busy]);

  const run = (text) => {
    const t = (text ?? input).trim();
    if (!t || busy) return;
    setInput("");
    setBusy(true);
    const kind = classify(t);
    setTimeout(() => {
      setBusy(false);
      const now = new Date();
      const time = now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
      setCards((prev) => [{ id: Date.now(), kind, prompt: t, text: wbReply(kind), time }, ...prev]);
    }, 950);
  };

  return (
    <div className={"console wb-shell" + (dark ? " dark" : "")} ref={shellRef}>
      <ConsoleRail active="assistant" />

      <div className="wb-main">
        <div className="wb-cmdwrap">
          <div className="wb-cmd">
            <span className="lead" style={{display:"grid",placeItems:"center"}}>{I.spark}</span>
            <input
              ref={inputRef}
              placeholder="Ask, draft, summarize, or find anything…"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => { if (e.key === "Enter") run(); }}
            />
            <span className="kbd">⌘K</span>
            <button className="go" disabled={!input.trim() || busy} onClick={() => run()}>{I.send}</button>
          </div>
          <div className="wb-context">
            <span className="cdot"></span>
            Working on&nbsp;<b>Ticket #130</b>&nbsp;· Amanda White
            <button className="swap-btn" title="Change context">{I.swap}</button>
            <span className="wb-theme" ref={themeRef} style={{ position: "relative", display: "inline-flex" }}>
              <button className="swap-btn" title="Theme" onClick={() => setThemeOpen((o) => !o)}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3a9 9 0 1 0 0 18c1 0 1.6-.8 1.6-1.7 0-.5-.2-.9-.5-1.2-.3-.3-.5-.7-.5-1.1 0-.9.7-1.6 1.6-1.6H16a5 5 0 0 0 5-5c0-4.4-4-7.4-9-7.4Z"/><circle cx="7.5" cy="11" r="1" fill="currentColor" stroke="none"/><circle cx="12" cy="7.5" r="1" fill="currentColor" stroke="none"/><circle cx="16.5" cy="11" r="1" fill="currentColor" stroke="none"/></svg>
              </button>
              {themeOpen && (
                <div className="asst-theme-pop" style={{ top: "calc(100% + 8px)", right: 0 }}>
                  <div className="atp-label">Theme</div>
                  <div className="atp-swatches">
                    {Object.entries(THEMES).map(([k, v]) => (
                      <button key={k} className={"atp-sw" + (theme === k ? " active" : "")} onClick={() => pickTheme(k)}>
                        <span className="atp-dot" style={{ background: v.accent[0] }}></span>{v.label}
                      </button>
                    ))}
                  </div>
                  <div className="atp-row"><span>Dark mode</span>
                    <button className={"atp-toggle" + (dark ? " on" : "")} onClick={toggleDark} aria-label="Toggle dark mode"><i></i></button>
                  </div>
                </div>
              )}
            </span>
            <button className="swap-btn" title={dark ? "Light mode" : "Dark mode"} onClick={toggleDark}>{dark ? I.sun : I.moon}</button>
          </div>
        </div>

        <div className="wb-verbs">
          {VERBS.map((v) => (
            <button key={v.kind} className={"verb " + v.cls} onClick={() => run(v.prompt)}>{I[KINDS[v.kind].icon]}{v.label}</button>
          ))}
        </div>

        <div className="wb-canvas" ref={canvasRef}>
          <div className="wb-canvas-inner">
            {busy && (
              <div className="wcard thinking wb-in" data-kind="general">
                <div className="wcard-body"><span className="pulse-ring"></span>Working on it — pulling ticket context…</div>
              </div>
            )}

            {cards.map((c) => (
              <WorkCard key={c.id} card={c} onDismiss={() => setCards((prev) => prev.filter((x) => x.id !== c.id))} />
            ))}

            {cards.length === 0 && !busy && (
              <div className="wb-hero">
                <div className="glyph">{I.spark}</div>
                <h1>What are we getting done?</h1>
                <p>Every task lands as a card — insert drafts straight into your reply, no scrolling through chat.</p>
                <div className="hint">Recent work</div>
                <div className="wb-recent">
                  {RECENTS.map((r) => {
                    const k = KINDS[r.kind];
                    return (
                      <button key={r.title} className="recent-card" onClick={() => run(r.title)}>
                        <span className="rk" style={{ color: "var(--accent-strong)" }}>{I[k.icon]}{k.label}</span>
                        <span className="rt">{r.title}</span>
                        <span className="rd">{r.when}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<Workbench />);
