// console-history.jsx — History screen (past sessions: calls & chats)

const HISTORY_SESSIONS = [
  { id: 0, kind: "voice", label: "+1 909 588 5345", when: "14 days ago" },
  { id: 1, kind: "web", label: "New Contact", when: "17 days ago" },
  { id: 2, kind: "web", label: "New Contact", when: "17 days ago" },
  { id: 3, kind: "voice", label: "+1 213 491 6832", when: "17 days ago" },
  { id: 4, kind: "voice", label: "+1 520 325 3931", when: "18 days ago" },
  { id: 5, kind: "web", label: "New Contact", when: "19 days ago" },
  { id: 6, kind: "chat", label: "Ava", when: "5 months ago" },
  { id: 7, kind: "voice", label: "Sachin Jesukaran", when: "5 months ago" },
  { id: 8, kind: "web", label: "New Contact", when: "5 months ago" },
];

const KIND_ICON = { voice: "phone", web: "globe", chat: "chat" };

const AVA_TRANSCRIPT = [
  { side: "in", name: "Ava", time: "5 months ago", text: "Hi any one to help" },
  { side: "out", name: "Agent", time: "5 months ago", text: "We are transferring you to one of our support agent. They will be with you shortly to assist with your query." },
  { side: "out", name: "Robert Williams", time: "5 months ago", text: "Ava, I am waiting for your response, please let me know if I could help you with any of your query?" },
  { side: "out", name: "Robert Williams", time: "5 months ago", text: "Ava, I am waiting for your response, please let me know if I could help you with any of your query?" },
  { side: "out", name: "Robert Williams", time: "5 months ago", text: "Ava, It seems like you are not online anymore, so I will close this conversation for now. Please feel free to reopen the conversation, either me or one of my colleague will be there to assist you. Thank you for chatting with me today and have a great day!" },
];

function Collapse({ title, right, children, defaultOpen = true }) {
  const [open, setOpen] = React.useState(defaultOpen);
  return (
    <div className="hy-card">
      <button className="hy-card-head" onClick={() => setOpen(!open)}>
        <span className="hy-card-title">{title}</span>
        <span className="hy-card-right">{right}{open ? I.chevUp : I.chevDown}</span>
      </button>
      {open && <div className="hy-card-body">{children}</div>}
    </div>
  );
}

const KV = ({ k, v }) => (
  <div className="kv"><span className="k">{k}</span><span className="v">{v}</span></div>
);

function VoiceDetail() {
  return (
    <>
      <div className="hy-stage">
        <div className="player-card">
          <div className="pc-title">Call Recording +1 909 588 5345</div>
          <div className="pc-sub">Missed Call</div>
          <div className="pc-track"><span className="pc-progress" style={{ width: "0%" }}></span></div>
          <div className="pc-times"><span>00:00</span><span>00:00</span></div>
          <div className="pc-controls">
            <button className="pc-btn" title="Back 10s">{I.history}</button>
            <button className="pc-btn play" title="Play">{I.play}</button>
            <button className="pc-btn flip" title="Forward 10s">{I.history}</button>
          </div>
        </div>
      </div>
      <div className="hy-side">
        <Collapse title="Session Details">
          <KV k="Phone" v="+1 909 588 5345" />
          <KV k="IP Address" v="—" />
          <KV k="Channel" v={<Badge kind="accent" dot={false}>Voice</Badge>} />
          <KV k="OS / Device" v="—" />
          <KV k="Mobile" v="No" />
          <KV k="Browser" v="—" />
          <KV k="Language" v="English" />
          <KV k="Start Time" v="06/22/2026 · 11:02 AM" />
        </Collapse>
        <Collapse title="Ticket #228" right={<Badge kind="open">Open</Badge>}>
          <div className="hy-field"><div className="fk">Subject</div><div className="fv">Auto-Created · Agents offline</div></div>
          <div className="hy-field"><div className="fk">Description</div><div className="fv muted">—</div></div>
          <KV k="Created On" v="Jun 22, 2026 at 11:02 AM" />
          <KV k="Priority" v="—" />
          <KV k="Assigned to" v="Unassigned" />
          <KV k="Assigned by" v="Raj Biyani" />
          <KV k="Created by" v="Raj Biyani" />
          <div style={{ textAlign: "right", marginTop: 10 }}>
            <button className="btn btn-ghost btn-sm">{I.eye} View detail</button>
          </div>
        </Collapse>
      </div>
    </>
  );
}

function ChatDetail({ toasts }) {
  return (
    <>
      <div className="hy-stage chat">
        <div className="hy-transcript">
          {AVA_TRANSCRIPT.map((m, i) => (
            <div className={"msg " + (m.side === "out" ? "out" : "")} key={i}>
              {m.side === "in" && <Avatar name="Ava Thompson" size={34} />}
              <div className="body">
                <div className="top"><span className="nm">{m.name}</span><span className="tm">{m.time}</span></div>
                <div className="bubble">{m.text}</div>
              </div>
              {m.side === "out" && <Avatar name={m.name === "Agent" ? "Auro Agent" : m.name} size={34} />}
            </div>
          ))}
          <div className="sys-line">No more messages</div>
        </div>
      </div>
      <div className="hy-side">
        <div className="hy-card">
          <div className="hy-contact">
            <Avatar name="Ava Thompson" size={44} />
            <div className="hc-meta">
              <div className="hc-nm">Ava Thompson</div>
              <div className="hc-em">ava.thompson45@yopmail.com</div>
            </div>
          </div>
        </div>
        <div className="hy-card">
          <div className="hy-summarize">
            <span className="hy-card-title">Chat Summarization</span>
            <button className="btn btn-primary btn-sm" onClick={() => toasts.push({ title: "Summary generated", message: "Sentiment: neutral, driven by wait time.", color: "aurocx" })}>{I.spark} Summarize</button>
          </div>
        </div>
        <Collapse title="Session Details">
          <KV k="Name" v="Ava" />
          <KV k="Phone" v="+1 877 934 8899" />
          <KV k="IP Address" v="—" />
          <KV k="Channel" v={<Badge kind="accent" dot={false}>SMS</Badge>} />
          <KV k="OS / Device" v="—" />
          <KV k="Mobile" v="No" />
          <KV k="Browser" v="—" />
          <KV k="Language" v="English" />
          <KV k="Start Time" v="02/19/2026 · 11:42 AM" />
          <div className="kv"><span className="k">Sentiment Score</span></div>
          <div className="sentiment" style={{ paddingTop: 2 }}>
            {["angry", "sad", "neutral", "ok", "happy"].map((s, i) => (
              <span key={s} className={"face" + (i === 2 ? " on" : "")}><Face type={s} /></span>
            ))}
          </div>
        </Collapse>
      </div>
    </>
  );
}

function HistoryScreen() {
  const [active, setActive] = React.useState(0);
  const [period, setPeriod] = React.useState("Last 3 Months");
  const [channel, setChannel] = React.useState("All");
  const sel = HISTORY_SESSIONS[active];
  const toasts = useToasts();
  const loading = useLoading();

  return (
    <div className="screen hy fade">
      <toasts.Stack />
      {/* session list */}
      <div className="panel flush">
        <div className="panel-head">
          <span className="panel-title">History</span>
          <button className="icon-btn" title="Filters">{I.filter}</button>
        </div>
        <div className="hy-filters">
          <DSSelect label="Period" data={[{ value: "Last 3 Months", label: "Last 3 Months" }, { value: "Last 30 Days", label: "Last 30 Days" }, { value: "Last 7 Days", label: "Last 7 Days" }]} value={period} onChange={setPeriod} />
          <DSSelect label="Channels" data={[{ value: "All", label: "All" }, { value: "Voice", label: "Voice" }, { value: "Web", label: "Web" }, { value: "SMS", label: "SMS" }]} value={channel} onChange={setChannel} />
        </div>
        <div className="list-scroll">
          {loading ? <SkelRows rows={8} /> : <>
          {HISTORY_SESSIONS.length === 0 && <EmptyState icon="history" title="No session history" desc="Past chats and calls will appear here once conversations wrap up." />}
          {HISTORY_SESSIONS.map((s, i) => (
            <div key={i} className={"contact-item" + (i === active ? " active" : "")} onClick={() => setActive(i)}>
              <Avatar name={s.label} size={40} />
              <div className="meta">
                <div className="nm">{s.label}</div>
                <div className="sub hy-kind">{I[KIND_ICON[s.kind]]} {s.when}</div>
              </div>
            </div>
          ))}
          <div className="hy-loadmore">
            <button className="btn btn-ghost btn-sm">{I.history} Load more</button>
          </div>
          </>}
        </div>
      </div>

      {/* main + side */}
      <div className="hy-body">
        <div className="thread-head">
          <Avatar name={sel.label} size={40} />
          <div className="who">
            <div className="nm">{sel.label}</div>
            <div className="st">{sel.kind === "voice" ? "Voice session" : sel.kind === "chat" ? "SMS conversation" : "Web session"} · {sel.when}</div>
          </div>
        </div>
        <div className="hy-cols">
          {sel.kind === "chat" ? <ChatDetail toasts={toasts} /> : <VoiceDetail />}
        </div>
      </div>
    </div>
  );
}

window.HistoryScreen = HistoryScreen;
