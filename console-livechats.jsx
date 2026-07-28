// console-livechats.jsx — LiveChats screen

const CONTACTS = [
  { name: "Nikunj1234", email: "Nikunj1234@yopmail.com", when: "10:42" },
  { name: "Amanda White", email: "amanda.white1225@yopmail.com", when: "10:10" },
  { name: "Andy K", email: "a_young@dickenson.com", when: "Mon" },
  { name: "Andy Young", email: "a_young@dickenson.com", when: "Mon" },
  { name: "Andy White", email: "andymiles9087@yopmail.com", when: "Sun" },
  { name: "Arthur Song", email: "asong@uog.com", when: "Sun" },
  { name: "Ashish Kumar", email: "yash1212@yopmail.com", when: "Fri" },
  { name: "Ashley James", email: "ajames@uog.com", when: "Fri" },
  { name: "Avi Green", email: "agreen@uog.com", when: "Thu" },
  { name: "David Smith", email: "david1995@yopmail.com", when: "Thu" },
];

const THREAD = [
  { side: "out", name: "Raj Biyani", time: "04/14 10:05 PM", text: "Amanda, I am waiting for your response, please let me know if I could help you with any of your query?" },
  { side: "out", name: "Raj Biyani", time: "04/14 10:10 PM", text: "Amanda, I am waiting for your response, please let me know if I could help you with any of your query?" },
  { sys: "Chat Ended 10:10 pm", summarize: true },
  { day: "Monday, 04 May, 2026" },
  { sys: "Chat Started 03:30 pm" },
  { side: "in", name: "Amanda White", time: "05/04 03:30 PM", text: "Hey can you resolve the printer issue" },
  { sys: "Chat Ended 03:30 pm" },
  { sys: "Chat Started 03:31 pm" },
  { side: "in", name: "Amanda White", time: "05/04 03:31 PM", text: "Hey can you resolve the printer issue" },
  { sys: "Chat Ended 03:31 pm" },
];

const SENTIMENTS = ["angry", "sad", "neutral", "ok", "happy"];

/* ---------- Create Ticket stepper modal ---------- */
function CreateTicketModal({ open, onClose, contact, onCreate }) {
  const [step, setStep] = React.useState(1);
  const [form, setForm] = React.useState({
    subject: "", description: "", department: "general", assignee: "Raj Biyani", priority: "low",
    contact: "", email: "", phone: "",
  });
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  React.useEffect(() => {
    if (open) {
      setStep(1);
      setForm((f) => ({ ...f, contact: contact?.name || "", email: contact?.email || "" }));
    }
  }, [open, contact]);
  if (!open) return null;

  const canNext = form.subject.trim() && form.department;

  return (
    <div className="ac-overlay" onClick={onClose}>
      <div className="ac-modal" onClick={(e) => e.stopPropagation()}>
        <div className="ac-head">
          <h3>Create Ticket</h3>
          <button className="ac-close" onClick={onClose} aria-label="Close">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M6 6l12 12M18 6 6 18" /></svg>
          </button>
        </div>

        <div className="ac-stepper">
          <div className={"ac-step" + (step === 1 ? " active" : step > 1 ? " done" : "")}>
            <span className="ac-step-num">{step > 1 ? I.check : "1"}</span>
            <span className="ac-step-label">Ticket</span>
          </div>
          <span className={"ac-step-line" + (step > 1 ? " done" : "")}></span>
          <div className={"ac-step" + (step === 2 ? " active" : "")}>
            <span className="ac-step-num">2</span>
            <span className="ac-step-label">Contact</span>
          </div>
        </div>

        <div className="ac-body">
          {step === 1 ? (
            <div className="ac-grid">
              <div className="ac-field full">
                <label>Subject<span className="req">*</span></label>
                <div className="ac-input-wrap"><span className="lead">{I.edit}</span><input placeholder="Transaction Failed" value={form.subject} onChange={set("subject")} /></div>
              </div>
              <div className="ac-field full">
                <label>Description</label>
                <textarea className="ac-textarea" maxLength={1000} placeholder="Describe the issue…" value={form.description} onChange={set("description")}></textarea>
                <div className="ac-count">{form.description.length}/1000</div>
              </div>
              <div className="ac-field">
                <label>Department<span className="req">*</span></label>
                <div className="ac-input-wrap">
                  <span className="lead">{I.dept}</span>
                  <select value={form.department} onChange={set("department")}>
                    <option value="general">General Support</option>
                    <option value="sales">Sales</option>
                    <option value="marketing">Marketing</option>
                  </select>
                </div>
              </div>
              <div className="ac-field">
                <label>Assigned to</label>
                <div className="ac-input-wrap"><span className="lead">{I.assignee}</span><input placeholder="Search agent" value={form.assignee} onChange={set("assignee")} /></div>
              </div>
              <div className="ac-field">
                <label>Priority</label>
                <div className="ac-input-wrap">
                  <span className="lead">{I.flag}</span>
                  <select value={form.priority} onChange={set("priority")}>
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                  </select>
                </div>
              </div>
            </div>
          ) : (
            <div className="ac-grid">
              <div className="ac-field">
                <label>Contact<span className="req">*</span></label>
                <div className="ac-input-wrap"><span className="lead">{I.userIcon}</span><input placeholder="Contact name" value={form.contact} onChange={set("contact")} /></div>
              </div>
              <div className="ac-field">
                <label>Email</label>
                <div className="ac-input-wrap"><span className="lead">{I.mail}</span><input placeholder="Email" value={form.email} onChange={set("email")} /></div>
              </div>
              <div className="ac-field">
                <label>Phone</label>
                <div className="ac-phone-wrap">
                  <span className="ac-phone-flag">🇺🇸 +1{I.chevDown}</span>
                  <input placeholder="Phone number" value={form.phone} onChange={set("phone")} />
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="ac-foot">
          {step === 1 ? (
            <>
              <DSButton variant="outline" onClick={onClose}>Cancel</DSButton>
              <DSButton disabled={!canNext} onClick={() => setStep(2)}>Next</DSButton>
            </>
          ) : (
            <>
              <DSButton variant="outline" onClick={() => setStep(1)}>Previous</DSButton>
              <DSButton disabled={!form.contact.trim()} onClick={() => { onCreate(form); onClose(); }}>Create</DSButton>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

/* ---------- Call widgets (mini connecting card + expanded in-call stage) ---------- */
function useCallTimer(active) {
  const [secs, setSecs] = React.useState(0);
  React.useEffect(() => {
    if (!active) { setSecs(0); return; }
    const id = setInterval(() => setSecs((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, [active]);
  const mm = String(Math.floor(secs / 60)).padStart(2, "0");
  const ss = String(secs % 60).padStart(2, "0");
  return `${mm}:${ss}`;
}

function CallMini({ contact, onExpand, onHangup }) {
  return (
    <div className="call-mini" onClick={onExpand}>
      <div className="call-mini-head">
        <span>{contact.name}</span>
        <button className="call-mini-min" onClick={(e) => { e.stopPropagation(); onExpand(); }} title="Expand" aria-label="Expand">{I.expand}</button>
      </div>
      <div className="call-mini-body">
        <Avatar name={contact.name} size={64} fontSize={22} />
        <div className="nm">{contact.name}</div>
        <div className="status">Calling…</div>
      </div>
      <button className="call-mini-hangup" onClick={(e) => { e.stopPropagation(); onHangup(); }} title="Hang up" aria-label="Hang up">{I.hangup}</button>
    </div>
  );
}

function CallStage({ contact, onMinimize, onHangup, toasts }) {
  const timer = useCallTimer(true);
  const [muted, setMuted] = React.useState(false);
  const [held, setHeld] = React.useState(false);
  const [recording, setRecording] = React.useState(false);
  const toggleRecording = () => {
    setRecording((r) => {
      const next = !r;
      toasts && toasts.push({ title: next ? "Recording started" : "Recording stopped", message: next ? "The customer has been notified this call is being recorded." : "Recording saved to call history.", color: "aurocx" });
      return next;
    });
  };
  return (
    <div className="call-stage">
      <button className="call-stage-min" onClick={onMinimize} title="Minimize" aria-label="Minimize">{I.minimize2}</button>
      <div className="call-stage-body">
        <Avatar name={contact.name} size={128} fontSize={44} ring />
        <div className="nm">{contact.name}</div>
        <div className="call-stage-meta">
          <div className="timer">{held ? "On hold" : timer}</div>
          {recording && <div className="rec-badge"><span className="rec-dot"></span>REC</div>}
        </div>
      </div>
      <div className="call-stage-controls">
        <button className="call-ctl" title="Add participant">{I.personPlus}</button>
        <button className="call-ctl" title="Transfer">{I.swap}</button>
        <button className={"call-ctl" + (held ? " on" : "")} onClick={() => setHeld((h) => !h)} title={held ? "Resume" : "Hold"}>{held ? I.play : I.pause}</button>
        <button className={"call-ctl" + (muted ? " on" : "")} onClick={() => setMuted((m) => !m)} title={muted ? "Unmute" : "Mute"}>{I.mic}{I.chevDown}</button>
        <button className={"call-ctl" + (recording ? " rec-on" : "")} onClick={toggleRecording} title={recording ? "Stop recording" : "Start recording"}>{I.record}</button>
        <button className="call-ctl danger" onClick={onHangup} title="Hang up" aria-label="Hang up">{I.hangup}</button>
      </div>
    </div>
  );
}

/* ---------- Agent profile menu ---------- */
function AgentProfileMenu({ agent }) {
  const [open, setOpen] = React.useState(false);
  const [status, setStatus] = React.useState("available");
  const ref = React.useRef(null);
  React.useEffect(() => {
    const onDoc = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    const onKey = (e) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("mousedown", onDoc);
    document.addEventListener("keydown", onKey);
    return () => { document.removeEventListener("mousedown", onDoc); document.removeEventListener("keydown", onKey); };
  }, []);
  const STATUSES = { available: { label: "Available", color: "var(--ok)" }, away: { label: "Away", color: "var(--warn)" }, offline: { label: "Offline", color: "var(--ink-ghost)" } };
  return (
    <div className="agent-menu-wrap" ref={ref}>
      <button className="agent-trigger" onClick={() => setOpen((o) => !o)}>
        <Avatar name={agent.name} size={32} fontSize={12} />
        <span className="dot" style={{ background: STATUSES[status].color }}></span>
        {I.chevDown}
      </button>
      {open && (
        <div className="agent-menu">
          <div className="agent-menu-head">
            <Avatar name={agent.name} size={44} fontSize={16} />
            <div className="ct">
              <div className="nm">{agent.name}</div>
              <div className="sub">{agent.id}</div>
              <div className="sub">{agent.email}</div>
              <div className="login">Last login at {agent.lastLogin}</div>
            </div>
          </div>
          <div className="agent-status-row">
            <span className="status-dot" style={{ background: STATUSES[status].color }}></span>
            <span className="status-lbl">{STATUSES[status].label}</span>
            <div className="status-opts">
              {Object.entries(STATUSES).map(([k, v]) => (
                <button key={k} className={"status-opt" + (status === k ? " on" : "")} onClick={() => setStatus(k)}>
                  <span className="status-dot" style={{ background: v.color }}></span>{v.label}
                </button>
              ))}
            </div>
          </div>
          <div className="agent-menu-items">
            <button className="agent-menu-item">{I.eye} View Profile</button>
            <button className="agent-menu-item">{I.lockIcon} Change Password</button>
            <button className="agent-menu-item">{I.info} Report a problem</button>
          </div>
          <div className="agent-menu-items">
            <button className="agent-menu-item danger">{I.logout} Log out</button>
          </div>
        </div>
      )}
    </div>
  );
}

/* ---------- Transfer Chat modal ---------- */
const TRANSFER_AGENTS = [
  { name: "Robert Williams", role: "Manager · Marketing", status: "available" },
  { name: "Amol Saraf", role: "Agent · Sales", status: "available" },
  { name: "Rajendra Biyani", role: "Agent · General Support", status: "away" },
  { name: "Ravi Sharma", role: "Agent · Sales", status: "offline" },
  { name: "Sachin J", role: "Agent · General Support", status: "available" },
];
function TransferChatModal({ open, onClose, contact, onTransfer }) {
  const [q, setQ] = React.useState("");
  const [picked, setPicked] = React.useState(null);
  React.useEffect(() => { if (open) { setQ(""); setPicked(null); } }, [open]);
  if (!open) return null;
  const filtered = TRANSFER_AGENTS.filter((a) => a.name.toLowerCase().includes(q.toLowerCase()));
  const STATUS_COLOR = { available: "var(--ok)", away: "var(--warn)", offline: "var(--ink-ghost)" };
  return (
    <div className="ac-overlay" onClick={onClose}>
      <div className="ac-modal" style={{ maxWidth: 420 }} onClick={(e) => e.stopPropagation()}>
        <div className="ac-head">
          <h3>Transfer Chat</h3>
          <button className="ac-close" onClick={onClose} aria-label="Close">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M6 6l12 12M18 6 6 18" /></svg>
          </button>
        </div>
        <div className="ac-body" style={{ paddingTop: 16 }}>
          <div className="ac-field full" style={{ marginBottom: 14 }}>
            <div className="ac-input-wrap"><span className="lead">{I.search}</span><input placeholder="Search agents" value={q} onChange={(e) => setQ(e.target.value)} /></div>
          </div>
          <div className="transfer-list">
            {filtered.map((a) => (
              <button key={a.name} className={"transfer-item" + (picked === a.name ? " picked" : "")} onClick={() => setPicked(a.name)}>
                <Avatar name={a.name} size={38} fontSize={13} />
                <span className="ta-status" style={{ background: STATUS_COLOR[a.status] }}></span>
                <div className="ta-ct">
                  <div className="nm">{a.name}</div>
                  <div className="role">{a.role}</div>
                </div>
                {picked === a.name && <span className="ta-check">{I.check}</span>}
              </button>
            ))}
            {filtered.length === 0 && <div style={{ padding: "24px 4px", textAlign: "center", color: "var(--ink-faint)", fontSize: 13.5 }}>No agents found.</div>}
          </div>
        </div>
        <div className="ac-foot">
          <DSButton variant="outline" onClick={onClose}>Cancel</DSButton>
          <DSButton disabled={!picked} onClick={() => { onTransfer(picked); onClose(); }}>Transfer</DSButton>
        </div>
      </div>
    </div>
  );
}

/* ---------- Summary modal ---------- */
const SUMMARY_LINES = [
  "User (Ava) initiated contact with support but did not provide any specific query or issue details",
  "Support agent Robert joined the conversation and requested clarification on how to assist",
  "Agent made multiple attempts to elicit a response from the user, repeating the same assistance offer three times",
  "User did not respond to agent's inquiries",
  "Agent closed the conversation due to user inactivity/offline status",
  "Agent invited user to reopen the conversation at any time for future assistance",
];
function SummaryModal({ open, onClose, contact, onCreateTicket }) {
  const [copied, setCopied] = React.useState(false);
  React.useEffect(() => { if (open) setCopied(false); }, [open]);
  if (!open) return null;
  const summaryText = SUMMARY_LINES.map((l) => "• " + l).join("\n")
    + "\n\n• Outcome: No issue was identified, discussed, or resolved; conversation ended without substantive interaction"
    + "\n• Action Items: None agreed upon; user may reinitiate contact if needed";
  const copy = () => {
    if (navigator.clipboard) navigator.clipboard.writeText(summaryText).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };
  return (
    <div className="ac-overlay" onClick={onClose}>
      <div className="ac-modal" style={{ maxWidth: 640 }} onClick={(e) => e.stopPropagation()}>
        <div className="ac-head" style={{ paddingBottom: 18, borderBottom: "1px solid var(--line-soft)" }}>
          <h3>Summary</h3>
          <button className="ac-close" onClick={onClose} aria-label="Close">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M6 6l12 12M18 6 6 18" /></svg>
          </button>
        </div>
        <div className="ac-body" style={{ paddingTop: 18 }}>
          <div className="summary-banner">{I.info}Summary has been generated using the images (if any) in the attached files</div>
          <ul className="summary-list">
            {SUMMARY_LINES.map((l, i) => <li key={i}>{l}</li>)}
            <li><b>Outcome:</b> No issue was identified, discussed, or resolved; conversation ended without substantive interaction</li>
            <li><b>Action Items:</b> None agreed upon; user may reinitiate contact if needed</li>
          </ul>
        </div>
        <div className="ac-foot" style={{ justifyContent: "space-between" }}>
          <DSButton variant="light" leftSection={I.copy} onClick={copy}>{copied ? "Copied!" : "Copy"}</DSButton>
          <DSButton leftSection={I.plus} onClick={() => { onClose(); onCreateTicket(); }}>Add Ticket</DSButton>
        </div>
      </div>
    </div>
  );
}

/* ---------- Dialer modal ---------- */
const DIAL_KEYS = [
  { d: "1", s: "" }, { d: "2", s: "ABC" }, { d: "3", s: "DEF" },
  { d: "4", s: "GHI" }, { d: "5", s: "JKL" }, { d: "6", s: "MNO" },
  { d: "7", s: "PQRS" }, { d: "8", s: "TUV" }, { d: "9", s: "WXYZ" },
  { d: "*", s: "" }, { d: "0", s: "+" }, { d: "#", s: "" },
];
function DialerModal({ open, onClose, onCall }) {
  const [num, setNum] = React.useState("");
  React.useEffect(() => { if (open) setNum(""); }, [open]);
  if (!open) return null;
  return (
    <div className="dl-overlay" onClick={onClose}>
      <div className="dl-modal" onClick={(e) => e.stopPropagation()}>
        <div className="dl-close-row">
          <button className="dl-close" onClick={onClose} aria-label="Close">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M6 6l12 12M18 6 6 18" /></svg>
          </button>
        </div>
        <div className="dl-country-row">
          <span className="flagwrap">🇺🇸 +1{I.chevDown}</span>
          <span className="sep"></span>
          <div className={"dl-display" + (!num ? " empty" : "")}>{num || "Enter a number"}</div>
        </div>
        <div className="dl-grid">
          {DIAL_KEYS.map((k) => (
            <button key={k.d} className="dl-key" onClick={() => setNum((n) => n + k.d)}>
              {k.d}{k.s && <span className="sub">{k.s}</span>}
            </button>
          ))}
        </div>
        <div className="dl-actions">
          <button className="dl-back" disabled={!num} onClick={() => setNum((n) => n.slice(0, -1))} title="Backspace">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M9 4.5H20a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1H9L3 12Z" /><path d="m10.5 9.5 5 5m0-5-5 5" /></svg>
          </button>
          <button className="dl-call" disabled={!num} onClick={() => { onCall(num); onClose(); }}>{I.phone} Call</button>
        </div>
      </div>
    </div>
  );
}

/* ---------- Add Contact stepper modal ---------- */
function AddContactModal({ open, onClose, onSave }) {
  const [step, setStep] = React.useState(1);
  const [form, setForm] = React.useState({
    firstName: "", lastName: "", email: "", mobile: "", phone: "", org: "", notes: "",
    addr1: "", addr2: "", country: "", state: "", city: "", zip: "",
  });
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  React.useEffect(() => { if (open) { setStep(1); } }, [open]);
  if (!open) return null;

  const canNext = form.firstName.trim() && form.email.trim();

  return (
    <div className="ac-overlay" onClick={onClose}>
      <div className="ac-modal" onClick={(e) => e.stopPropagation()}>
        <div className="ac-head">
          <h3>Add Contact</h3>
          <button className="ac-close" onClick={onClose} aria-label="Close">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M6 6l12 12M18 6 6 18" /></svg>
          </button>
        </div>

        <div className="ac-stepper">
          <div className={"ac-step" + (step === 1 ? " active" : step > 1 ? " done" : "")}>
            <span className="ac-step-num">{step > 1 ? I.check : "1"}</span>
            <span className="ac-step-label">Personal</span>
          </div>
          <span className={"ac-step-line" + (step > 1 ? " done" : "")}></span>
          <div className={"ac-step" + (step === 2 ? " active" : "")}>
            <span className="ac-step-num">2</span>
            <span className="ac-step-label">Address</span>
          </div>
        </div>

        <div className="ac-body">
          {step === 1 ? (
            <div className="ac-grid">
              <div className="ac-field">
                <label>First name<span className="req">*</span></label>
                <div className="ac-input-wrap"><span className="lead">{I.userIcon}</span><input placeholder="First name" value={form.firstName} onChange={set("firstName")} /></div>
              </div>
              <div className="ac-field">
                <label>Last name</label>
                <div className="ac-input-wrap"><span className="lead">{I.userIcon}</span><input placeholder="Last name" value={form.lastName} onChange={set("lastName")} /></div>
              </div>
              <div className="ac-field">
                <label>Email<span className="req">*</span></label>
                <div className="ac-input-wrap"><span className="lead">{I.mail}</span><input placeholder="Email" value={form.email} onChange={set("email")} /></div>
              </div>
              <div className="ac-field">
                <label>Mobile</label>
                <div className="ac-phone-wrap">
                  <span className="ac-phone-flag">🇺🇸 +1{I.chevDown}</span>
                  <input placeholder="Mobile number" value={form.mobile} onChange={set("mobile")} />
                </div>
              </div>
              <div className="ac-field">
                <label>Phone</label>
                <div className="ac-phone-wrap">
                  <span className="ac-phone-flag">🇺🇸 +1{I.chevDown}</span>
                  <input placeholder="Phone number" value={form.phone} onChange={set("phone")} />
                </div>
              </div>
              <div className="ac-field">
                <label>Organization</label>
                <div className="ac-input-wrap"><span className="lead">{I.dept}</span><input placeholder="Select organizations" value={form.org} onChange={set("org")} /></div>
              </div>
              <div className="ac-field full">
                <label>Additional Details</label>
                <textarea className="ac-textarea" maxLength={500} placeholder="Additional details" value={form.notes} onChange={set("notes")}></textarea>
                <div className="ac-count">{form.notes.length}/500</div>
              </div>
            </div>
          ) : (
            <div className="ac-grid">
              <div className="ac-field full">
                <label>Address Line 1</label>
                <div className="ac-input-wrap"><span className="lead">{I.dept}</span><input placeholder="Enter Address Line 1" value={form.addr1} onChange={set("addr1")} /></div>
              </div>
              <div className="ac-field full">
                <label>Address Line 2</label>
                <div className="ac-input-wrap"><span className="lead">{I.dept}</span><input placeholder="Enter Address Line 2" value={form.addr2} onChange={set("addr2")} /></div>
              </div>
              <div className="ac-field">
                <label>Country</label>
                <div className="ac-input-wrap"><span className="lead">{I.globe}</span><input placeholder="Select Country" value={form.country} onChange={set("country")} /></div>
              </div>
              <div className="ac-field">
                <label>State</label>
                <div className="ac-input-wrap"><span className="lead">{I.flag}</span><input placeholder="Select State" value={form.state} onChange={set("state")} /></div>
              </div>
              <div className="ac-field">
                <label>City</label>
                <div className="ac-input-wrap"><span className="lead">{I.dept}</span><input placeholder="Enter City" value={form.city} onChange={set("city")} /></div>
              </div>
              <div className="ac-field">
                <label>Zip</label>
                <div className="ac-input-wrap"><span className="lead">{I.flag}</span><input placeholder="Enter Zip" value={form.zip} onChange={set("zip")} /></div>
              </div>
            </div>
          )}
        </div>

        <div className="ac-foot">
          {step === 1 ? (
            <>
              <DSButton variant="outline" onClick={onClose}>Cancel</DSButton>
              <DSButton disabled={!canNext} onClick={() => setStep(2)}>Next</DSButton>
            </>
          ) : (
            <>
              <DSButton variant="outline" onClick={() => setStep(1)}>Previous</DSButton>
              <DSButton onClick={() => { onSave(form); onClose(); }}>Add</DSButton>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

function LiveChats() {
  const [active, setActive] = React.useState(1);
  const [tab, setTab] = React.useState("contacts");
  const [addOpen, setAddOpen] = React.useState(false);
  const [dialOpen, setDialOpen] = React.useState(false);
  const [panelOpen, setPanelOpen] = React.useState(true);
  const [call, setCall] = React.useState(null); // { contact, stage: 'connecting'|'active' }
  const [ticketOpen, setTicketOpen] = React.useState(false);
  const [summaryOpen, setSummaryOpen] = React.useState(false);
  const [transferOpen, setTransferOpen] = React.useState(false);
  const sel = CONTACTS[active];
  const toasts = useToasts();
  const loading = useLoading();

  React.useEffect(() => {
    if (call && call.stage === "connecting") {
      const t = setTimeout(() => setCall((c) => c && { ...c, stage: "active" }), 1800);
      return () => clearTimeout(t);
    }
  }, [call && call.stage, call && call.contact]);

  return (
    <div className={"screen lc fade" + (!panelOpen ? " no-detail" : "")}>
      <toasts.Stack />
      <AddContactModal open={addOpen} onClose={() => setAddOpen(false)}
        onSave={(form) => toasts.push({ title: "Contact added", message: (form.firstName + " " + form.lastName).trim() + " was added to Contacts.", color: "aurocx" })} />
      <DialerModal open={dialOpen} onClose={() => setDialOpen(false)}
        onCall={(num) => toasts.push({ title: "Calling +1 " + num, color: "aurocx" })} />
      <CreateTicketModal open={ticketOpen} onClose={() => setTicketOpen(false)} contact={sel}
        onCreate={(form) => toasts.push({ title: "Ticket created", message: form.subject + " was assigned to " + form.assignee + ".", color: "aurocx" })} />
      <SummaryModal open={summaryOpen} onClose={() => setSummaryOpen(false)} contact={sel}
        onCreateTicket={() => setTicketOpen(true)} />
      <TransferChatModal open={transferOpen} onClose={() => setTransferOpen(false)} contact={sel}
        onTransfer={(agent) => toasts.push({ title: "Chat transferred", message: sel.name + "'s conversation was transferred to " + agent + ".", color: "aurocx" })} />
      {/* list panel */}
      <div className="panel flush">
        <div className="panel-head">
          <span className="panel-title">LiveChats</span>
          <button className="icon-btn" title="Collapse">{I.chevL}</button>
        </div>
        <div style={{ display: "flex", alignItems: "flex-end" }}>
          <DSTabs items={[{ value: "chats", label: "Chats" }, { value: "contacts", label: "Contacts" }]} value={tab} onChange={setTab} />
          <DSIconButton title="Dialpad" onClick={() => setDialOpen(true)}>{I.dialpad}</DSIconButton>
        </div>
        <div className="toolbar">
          <div className="search">{I.search}<input placeholder="Search contacts" /></div>
          <DSButton size="sm" leftSection={I.plus} onClick={() => setAddOpen(true)}>New</DSButton>
        </div>
        <div className="list-scroll">
          {loading ? <SkelRows rows={8} /> : <>
          {CONTACTS.length === 0 && <EmptyState icon="chat" title="No conversations yet" desc="New customer chats will show up here as they come in." action="New chat" onAction={() => setAddOpen(true)} />}
          {CONTACTS.map((c, i) => (
            <div key={i} className={"contact-item" + (i === active ? " active" : "")} onClick={() => setActive(i)}>
              <Avatar name={c.name} size={40} />
              <div className="meta">
                <div className="nm">{c.name}</div>
                <div className="sub">{c.email}</div>
              </div>
              <div className="when">{c.when}</div>
            </div>
          ))}
          </>}
        </div>
      </div>

      {/* thread */}
      <div className="thread-wrap">
        <div className="thread-head">
          <Avatar name={sel.name} size={40} />
          <div className="who">
            <div className="nm">{sel.name}</div>
            <div className="st"><span className="live"></span>Active now · via SMS</div>
          </div>
          <AgentProfileMenu agent={{ name: "Raj Biyani", id: "RAJB8338", email: "bank-raj@acmebank.com", lastLogin: "07/07/2026 - 01:25 AM" }} />
          <button className="icon-btn" title={panelOpen ? "Hide details" : "Show details"} onClick={() => setPanelOpen((o) => !o)}>{panelOpen ? I.collapseR : I.collapseL}</button>
        </div>

        {call && call.stage === "active" ? (
          <CallStage contact={call.contact} toasts={toasts}
            onMinimize={() => setCall((c) => c && { ...c, stage: "connecting" })}
            onHangup={() => setCall(null)} />
        ) : (
          <>
            <div className="thread-scroll">
              {THREAD.map((m, i) => {
                if (m.day) return <div className="day-sep" key={i}><span>{m.day}</span></div>;
                if (m.sys) return (
                  <React.Fragment key={i}>
                    <div className="sys-line">{m.sys}</div>
                    {m.summarize && (
                      <div className="summarize-row">
                        <button className="chip-action" onClick={() => setSummaryOpen(true)}>{I.spark} Summarize</button>
                        <button className="icon-btn" title="Expand">{I.sortLines}</button>
                      </div>
                    )}
                  </React.Fragment>
                );
                return (
                  <div className={"msg " + (m.side === "out" ? "out" : "")} key={i}>
                    {m.side === "in" && <Avatar name={m.name} size={34} />}
                    <div className="body">
                      <div className="top">
                        <span className="nm">{m.name}</span>
                        <span className="tm">{m.time}</span>
                      </div>
                      <div className="bubble">{m.text}</div>
                      <div className="via">{I.chat} via Text</div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="composer">
              <div className="composer-box">
                <textarea rows="1" placeholder="Type a message…  (go online to start the conversation)"></textarea>
                <div className="composer-foot">
                  <span className="composer-chan">{I.chat} Text</span>
                  <div className="composer-tools">
                    <button className="icon-btn" title="Meeting">{I.cam}</button>
                    <button className="icon-btn" title="Escalate">{I.handRaise}</button>
                    <button className="icon-btn" title="Transfer Chat" onClick={() => setTransferOpen(true)}>{I.transferArrows}</button>
                    <button className="icon-btn" title="Translate">{I.translate}</button>
                    <button className="icon-btn" title="Add Attachment">{I.paperclip}</button>
                    <button className="icon-btn" title="Emoji">{I.emoji}</button>
                    <button className="send-btn" title="Send">{I.send}</button>
                  </div>
                </div>
              </div>
            </div>
          </>
        )}
      </div>

      {call && call.stage === "connecting" && (
        <CallMini contact={call.contact} onExpand={() => setCall((c) => c && { ...c, stage: "active" })} onHangup={() => setCall(null)} />
      )}

      {/* detail */}
      {panelOpen && <ContactDetail contact={sel} toasts={toasts} onCall={(contact) => setCall({ contact, stage: "connecting" })}
        ticketOpen={ticketOpen} setTicketOpen={setTicketOpen} />}
    </div>
  );
}

function ContactDetail({ contact, toasts, onCall, ticketOpen, setTicketOpen }) {
  const [sentiment] = React.useState(2);
  return (
    <div className="detail">
      <div className="detail-scroll">
        <div className="detail-hero">
          <Avatar name={contact.name} size={76} ring fontSize={26} />
          <div className="nm">{contact.name}<button className="icon-btn" title="Edit">{I.edit}</button></div>
          <div className="role">Customer · Acme Health</div>
        </div>

        <div className="section">
          <div className="section-head"><h4>Contact Details</h4></div>
          <div className="contact-line">
            <span className="ci">{I.mail}</span>
            <div className="ct"><div className="lbl">Email</div><div className="val">{contact.email}</div></div>
            <button className="icon-btn" title="Copy">{I.copy}</button>
          </div>
          <div className="contact-line">
            <span className="ci">{I.phone}</span>
            <div className="ct"><div className="lbl">Mobile</div><div className="val">+91 84540 58979</div></div>
            <DSButton size="sm" variant="outline" leftSection={I.phone} onClick={() => onCall(contact)}>Call</DSButton>
          </div>
        </div>

        <div className="section">
          <div className="section-head"><h4>Session Details</h4></div>
          <div className="kv"><span className="k">Channel</span><span className="v"><Badge kind="accent" dot={false}>SMS</Badge></span></div>
          <div className="kv"><span className="k">Language</span><span className="v">English</span></div>
          <div className="kv"><span className="k">Mobile</span><span className="v">No</span></div>
          <div className="kv"><span className="k">OS / Device</span><span className="v">—</span></div>
          <div className="kv"><span className="k">Browser</span><span className="v">—</span></div>
          <div className="kv"><span className="k">Start Time</span><span className="v">05/04/2026 · 03:31 PM</span></div>
          <div className="section-head" style={{ marginTop: 10 }}><h4 style={{ fontSize: 12.5, color: "var(--ink-faint)" }}>Sentiment Score</h4></div>
          <div className="sentiment">
            {SENTIMENTS.map((s, i) => (
              <span key={s} className={"face" + (i === sentiment ? " on" : "")}><Face type={s} /></span>
            ))}
          </div>
        </div>

        <div className="section">
          <div className="section-head"><h4>Tickets</h4><button className="add" onClick={() => setTicketOpen(true)}>{I.plus} Add</button></div>
          <div className="mini-ticket">
            <div className="mt-top">
              <span className="mt-title">Auto-Created · Agents offline</span>
              <Badge kind="open">Open</Badge>
            </div>
            <div className="mt-time"><span className="mt-id">#130</span>{I.clock} 04 May, 2026 · 03:31 pm</div>
          </div>
        </div>

        <div className="section" style={{ borderBottom: "none" }}>
          <div className="section-head"><h4>Notes</h4><button className="add">{I.plus} Add</button></div>
          <div className="note">
            <div className="nt-title">Escalation</div>
            <div className="nt-body"><b>@Jimmy Page</b> Can you look into this issue?</div>
            <div className="nt-time">02 Apr, 2025 · 08:02 pm</div>
          </div>
        </div>
      </div>
    </div>
  );
}

window.LiveChats = LiveChats;
