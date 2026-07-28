// ds-bridge.jsx — plain-script bridge exposing components/core/ primitives
// to the console prototype (which loads via <script type="text/babel"> tags,
// not ES modules, so the canonical `export function` files can't be script-tagged
// directly). Logic here mirrors components/core/*.jsx 1:1; keep them in sync.
const { useState, useRef, useEffect } = React;

function DSButton({ children, variant = "filled", size = "sm", color = "aurocx", leftSection, rightSection, disabled = false, onClick, style }) {
  const heights = { xs: 30, sm: 34, md: 42, lg: 50, xl: 58 };
  const fontSizes = { xs: 12, sm: 13, md: 14.5, lg: 16, xl: 17.5 };
  const paddings = { xs: 10, sm: 13, md: 18, lg: 22, xl: 26 };
  const h = heights[size] || heights.md;
  const iconWrap = (node) => node ? <span style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", width: 16, height: 16, flex: "none", lineHeight: 0 }}>{React.cloneElement(node, { width: 16, height: 16, style: { display: "block", width: 16, height: 16 } })}</span> : node;
  const isRed = color === "red";
  const base = isRed ? "var(--danger)" : `var(--mantine-color-${color}-6, var(--accent))`;
  const baseStrong = isRed ? "var(--danger)" : `var(--mantine-color-${color}-7, var(--accent-strong))`;
  const baseSoft = isRed ? "var(--danger-soft, oklch(0.96 0.03 25))" : `var(--mantine-color-${color}-0, var(--accent-soft))`;
  const variants = {
    filled: { background: base, color: "#fff", border: "1.5px solid transparent" },
    light: { background: baseSoft, color: baseStrong, border: "1.5px solid transparent" },
    outline: { background: "transparent", color: base, border: `1.5px solid ${base}` },
    subtle: { background: "transparent", color: baseStrong, border: "1.5px solid transparent" },
  };
  const v = variants[variant] || variants.filled;
  return (
    <button disabled={disabled} onClick={onClick} style={{
      height: h, padding: `0 ${paddings[size] || paddings.md}px`, borderRadius: "var(--radius-md)",
      fontFamily: "var(--font-ui)", fontSize: fontSizes[size] || fontSizes.md, fontWeight: 600, lineHeight: 1,
      display: "inline-flex", alignItems: "center", justifyContent: "center", gap: 8,
      cursor: disabled ? "default" : "pointer", opacity: disabled ? 0.5 : 1,
      transition: "background 0.14s, border-color 0.14s, transform 0.1s", whiteSpace: "nowrap", ...v, ...style,
    }}
      onMouseEnter={(e) => {
        if (disabled) return;
        if (variant === "filled") e.currentTarget.style.background = baseStrong;
        if (variant === "light" || variant === "outline" || variant === "subtle") e.currentTarget.style.background = baseSoft;
      }}
      onMouseLeave={(e) => { e.currentTarget.style.background = v.background; }}
    >{iconWrap(leftSection)}{children}{iconWrap(rightSection)}</button>
  );
}

function DSIconButton({ children, title, onClick, size = 34 }) {
  return (
    <button title={title} onClick={onClick} className="icon-btn" style={{ width: size, height: size }}>{children}</button>
  );
}

function DSTabs({ items, value, defaultValue, onChange }) {
  const [internal, setInternal] = useState(defaultValue || (items[0] && items[0].value));
  const active = value != null ? value : internal;
  const select = (v) => { setInternal(v); onChange && onChange(v); };
  return (
    <div className="tabs">
      {items.map((it) => (
        <button key={it.value} className={"tab" + (it.value === active ? " active" : "")} onClick={() => select(it.value)}>
          {it.label}{it.count != null && <span className="count">{it.count}</span>}
        </button>
      ))}
    </div>
  );
}

function DSSelect({ label, data, value, onChange, placeholder = "Select", tone }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  useEffect(() => {
    const onDoc = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    const onKey = (e) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("mousedown", onDoc);
    document.addEventListener("keydown", onKey);
    return () => { document.removeEventListener("mousedown", onDoc); document.removeEventListener("keydown", onKey); };
  }, []);
  const selected = data.find((d) => d.value === value);
  return (
    <div ref={ref} style={{ position: "relative", flex: label ? "none" : 1 }}>
      {label && <label style={{ display: "block", fontSize: 11.5, fontWeight: 800, letterSpacing: "0.04em", textTransform: "uppercase", color: "var(--ink-ghost)", marginBottom: 6 }}>{label}</label>}
      <button type="button" onClick={() => setOpen((o) => !o)} className={"select" + (tone ? " " + tone : "")} style={{ width: "100%", justifyContent: "space-between" }}>
        <span>{selected ? selected.label : placeholder}</span>{I.chevDown}
      </button>
      {open && (
        <div style={{ position: "absolute", top: "calc(100% + 6px)", left: 0, right: 0, zIndex: 20, background: "var(--surface)", border: "1px solid var(--line)", borderRadius: "var(--radius-md)", boxShadow: "var(--shadow-md)", padding: 4, maxHeight: 240, overflowY: "auto" }}>
          {data.map((d) => {
            const isSel = d.value === value;
            return (
              <div key={d.value} onClick={() => { onChange && onChange(d.value); setOpen(false); }}
                style={{ padding: "9px 12px", borderRadius: "var(--radius-sm)", cursor: "pointer", fontSize: 13.5, fontWeight: isSel ? 700 : 500, color: isSel ? "var(--accent-strong)" : "var(--ink)", background: isSel ? "var(--accent-soft)" : "transparent" }}
                onMouseEnter={(e) => { if (!isSel) e.currentTarget.style.background = "var(--surface-3)"; }}
                onMouseLeave={(e) => { if (!isSel) e.currentTarget.style.background = "transparent"; }}
              >{d.label}</div>
            );
          })}
        </div>
      )}
    </div>
  );
}

function DSMenu({ trigger, items, align = "end" }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  useEffect(() => {
    const onDoc = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    const onKey = (e) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("mousedown", onDoc);
    document.addEventListener("keydown", onKey);
    return () => { document.removeEventListener("mousedown", onDoc); document.removeEventListener("keydown", onKey); };
  }, []);
  return (
    <div ref={ref} style={{ position: "relative", display: "inline-block" }}>
      <div onClick={() => setOpen((o) => !o)}>{trigger}</div>
      {open && (
        <div style={{ position: "absolute", top: "calc(100% + 6px)", [align === "end" ? "right" : "left"]: 0, zIndex: 30, minWidth: 180, background: "var(--surface)", border: "1px solid var(--line)", borderRadius: "var(--radius-md)", boxShadow: "var(--shadow-md)", padding: 5 }}>
          {items.map((it, i) => {
            if (it.divider) return <div key={i} style={{ height: 1, background: "var(--line-soft)", margin: "5px 4px" }} />;
            const danger = it.color === "red";
            return (
              <button key={i} onClick={() => { it.onClick && it.onClick(); setOpen(false); }}
                style={{ width: "100%", display: "flex", alignItems: "center", gap: 9, textAlign: "left", padding: "9px 11px", borderRadius: "var(--radius-sm)", border: "none", background: "transparent", fontSize: 13, fontWeight: 600, color: danger ? "var(--danger)" : "var(--ink)", cursor: "pointer" }}
                onMouseEnter={(e) => { e.currentTarget.style.background = danger ? "var(--danger-soft, oklch(0.96 0.03 25))" : "var(--surface-3)"; }}
                onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; }}
              >{it.icon && <span style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", flex: "none", width: 15, height: 15, lineHeight: 0 }}>{React.cloneElement(it.icon, { width: 15, height: 15, style: { display: "block", width: 15, height: 15 } })}</span>}{it.label}</button>
            );
          })}
        </div>
      )}
    </div>
  );
}

function DSModal({ opened, onClose, title, children, footer, size = "md" }) {
  useEffect(() => {
    if (!opened) return;
    const onKey = (e) => { if (e.key === "Escape") onClose && onClose(); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [opened, onClose]);
  if (!opened) return null;
  const widths = { xs: 340, sm: 420, md: 520, lg: 640, xl: 780 };
  return (
    <div onClick={onClose} style={{ position: "fixed", inset: 0, zIndex: 1000, background: "oklch(0.15 0.01 260 / 0.55)", backdropFilter: "blur(2px)", display: "flex", alignItems: "center", justifyContent: "center", padding: 24 }}>
      <div onClick={(e) => e.stopPropagation()} style={{ width: "100%", maxWidth: widths[size] || widths.md, background: "var(--surface)", borderRadius: "var(--radius-lg)", boxShadow: "var(--shadow-lg)", border: "1px solid var(--line)", display: "flex", flexDirection: "column", maxHeight: "85vh" }}>
        {title && (
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "16px 20px", borderBottom: "1px solid var(--line-soft)" }}>
            <span style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 16.5, letterSpacing: "-0.01em", color: "var(--ink)" }}>{title}</span>
            <button onClick={onClose} aria-label="Close" style={{ width: 30, height: 30, borderRadius: "var(--radius-sm)", border: "none", background: "transparent", color: "var(--ink-faint)", cursor: "pointer", display: "grid", placeItems: "center", fontSize: 15 }}>✕</button>
          </div>
        )}
        <div style={{ padding: 20, overflowY: "auto", fontSize: 14, lineHeight: 1.6, color: "var(--ink-soft)" }}>{children}</div>
        {footer && <div style={{ display: "flex", alignItems: "center", justifyContent: "flex-end", gap: 8, padding: "14px 20px", borderTop: "1px solid var(--line-soft)", background: "var(--surface-2)" }}>{footer}</div>}
      </div>
    </div>
  );
}

function DSNotification({ title, message, color = "aurocx", onClose, autoClose = 0 }) {
  useEffect(() => {
    if (!autoClose || !onClose) return;
    const t = setTimeout(onClose, autoClose);
    return () => clearTimeout(t);
  }, [autoClose, onClose]);
  const tones = {
    green: { bar: "var(--ok)", bg: "var(--ok-soft)" },
    red: { bar: "var(--danger)", bg: "var(--danger-soft, oklch(0.96 0.03 25))" },
    aurocx: { bar: "var(--accent)", bg: "var(--accent-soft)" },
  };
  const tone = tones[color] || tones.aurocx;
  return (
    <div style={{ position: "relative", display: "flex", gap: 12, alignItems: "flex-start", width: 340, maxWidth: "100%", padding: "13px 15px 13px 17px", background: "var(--surface)", border: "1px solid var(--line)", borderRadius: "var(--radius-md)", boxShadow: "var(--shadow-md)", overflow: "hidden" }}>
      <span style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: 4, background: tone.bar }} />
      <div style={{ flex: 1, minWidth: 0 }}>
        {title && <div style={{ fontSize: 13.5, fontWeight: 700, color: "var(--ink)", marginBottom: message ? 3 : 0 }}>{title}</div>}
        {message && <div style={{ fontSize: 12.5, color: "var(--ink-faint)", lineHeight: 1.45 }}>{message}</div>}
      </div>
      {onClose && <button onClick={onClose} aria-label="Dismiss" style={{ width: 22, height: 22, borderRadius: "var(--radius-sm)", border: "none", background: "transparent", color: "var(--ink-ghost)", cursor: "pointer", display: "grid", placeItems: "center", fontSize: 12, flex: "none" }}>✕</button>}
    </div>
  );
}

// simple stack manager for toasts triggered from any screen
function useToasts() {
  const [toasts, setToasts] = useState([]);
  const push = (t) => setToasts((prev) => [...prev, { id: Date.now() + Math.random(), ...t }]);
  const dismiss = (id) => setToasts((prev) => prev.filter((t) => t.id !== id));
  const Stack = () => (
    <div style={{ position: "fixed", bottom: 22, right: 22, zIndex: 2000, display: "flex", flexDirection: "column", gap: 10 }}>
      {toasts.map((t) => <DSNotification key={t.id} {...t} onClose={() => dismiss(t.id)} autoClose={t.autoClose ?? 3200} />)}
    </div>
  );
  return { push, Stack };
}

Object.assign(window, { DSButton, DSIconButton, DSTabs, DSSelect, DSMenu, DSModal, DSNotification, useToasts });
