// console-consult.jsx — Consult screen (expert consult queue + session)

const CONSULTS = [
  { id: 0, contact: "Priya Nair", topic: "Billing dispute — enterprise plan", status: "waiting", waitFor: "6m", channel: "Voice" },
  { id: 1, contact: "Marcus Webb", topic: "Integration failing — Salesforce sync", status: "active", waitFor: null, channel: "Video" },
  { id: 2, contact: "Dana Kim", topic: "Contract renewal terms", status: "waiting", waitFor: "2m", channel: "Voice" },
  { id: 3, contact: "Ola Fischer", topic: "Data migration question", status: "scheduled", waitFor: "Today, 4:30 PM", channel: "Video" },
];

const CONSULT_DETAIL = {
  0: { specialist: "Unassigned", requestedBy: "Raj Biyani", reason: "Customer disputes a duplicate charge on the enterprise plan and needs billing sign-off.", history: "3 prior consults" },
  1: { specialist: "Jordan Lee (Solutions Eng.)", requestedBy: "Raj Biyani", reason: "Salesforce sync has failed for 40+ minutes; customer needs an engineer to confirm root cause live.", history: "1 prior consult" },
  2: { specialist: "Unassigned", requestedBy: "Sam Ortiz", reason: "Enterprise customer wants to renegotiate renewal terms before signing.", history: "No prior consults" },
  3: { specialist: "Priya Shah (Data Team)", requestedBy: "Raj Biyani", reason: "Customer wants a walkthrough of the data migration process before committing.", history: "No prior consults" },
};

const STATUS_META = {
  waiting: { label: "Waiting", kind: "open" },
  active: { label: "In progress", kind: "pub" },
  scheduled: { label: "Scheduled", kind: "accent" },
};

function Consult() {
  const [active, setActive] = React.useState(1);
  const [call, setCall] = React.useState(null);
  const toasts = useToasts();
  const loading = useLoading();
  const sel = CONSULTS[active];
  const det = CONSULT_DETAIL[sel.id];
  const meta = STATUS_META[sel.status];

  React.useEffect(() => {
    if (call && call.stage === "connecting") {
      const t = setTimeout(() => setCall((c) => c && { ...c, stage: "active" }), 1600);
      return () => clearTimeout(t);
    }
  }, [call && call.stage, call && call.contact]);

  return (
    <div className="screen cn fade">
      <toasts.Stack />

      {/* queue list */}
      <div className="panel flush">
        <div className="panel-head">
          <span className="panel-title">Consult</span>
          <button className="icon-btn" title="Collapse">{I.chevL}</button>
        </div>
        <div className="toolbar">
          <div className="search">{I.search}<input placeholder="Search consult requests" /></div>
        </div>
        <div className="list-scroll">
          {loading ? <SkelRows rows={7} /> : <>
          {CONSULTS.length === 0 && <EmptyState icon="consult" title="No consult requests" desc="When agents need an expert, their consult requests will queue up here." />}
          {CONSULTS.map((c, i) => {
            const m = STATUS_META[c.status];
            return (
              <div key={c.id} className={"contact-item" + (i === active ? " active" : "")} onClick={() => setActive(i)}>
                <Avatar name={c.contact} size={40} />
                <div className="meta">
                  <div className="nm">{c.contact}</div>
                  <div className="sub">{c.topic}</div>
                </div>
                <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 6 }}>
                  <Badge kind={m.kind}>{m.label}</Badge>
                  {c.waitFor && <span className="when">{c.status === "scheduled" ? c.waitFor : c.waitFor + " wait"}</span>}
                </div>
              </div>
            );
          })}
          </>}
        </div>
      </div>

      {/* session */}
      <div className="thread-wrap">
        {call && call.stage === "active" ? (
          <CallStage contact={{ name: sel.contact }} onMinimize={() => setCall((c) => c && { ...c, stage: "connecting" })} onHangup={() => setCall(null)} />
        ) : (
          <>
            <div className="thread-head">
              <Avatar name={sel.contact} size={40} />
              <div className="who">
                <div className="nm">{sel.contact}</div>
                <div className="st"><span className="live" style={{ background: meta.kind === "pub" ? "var(--ok)" : "var(--ink-ghost)" }}></span>{sel.topic}</div>
              </div>
              <Badge kind={meta.kind}>{meta.label}</Badge>
            </div>

            <div className="thread-scroll" style={{ justifyContent: "center" }}>
              <div style={{ maxWidth: 460, margin: "40px auto", textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center", gap: 16 }}>
                <span style={{ width: 64, height: 64, borderRadius: 18, background: "var(--accent-soft)", color: "var(--accent-strong)", display: "grid", placeItems: "center" }}>{I.handshake}</span>
                <div>
                  <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 19, color: "var(--ink)", marginBottom: 6 }}>{sel.topic}</div>
                  <div style={{ fontSize: 13.5, color: "var(--ink-soft)", lineHeight: 1.5 }}>{det.reason}</div>
                </div>
                {sel.status === "waiting" && (
                  <DSButton leftSection={sel.channel === "Video" ? I.cam : I.phone} onClick={() => setCall({ contact: sel.contact, stage: "connecting" })}>
                    Start {sel.channel.toLowerCase()} consult
                  </DSButton>
                )}
                {sel.status === "active" && (
                  <DSButton leftSection={I.cam} onClick={() => setCall({ contact: sel.contact, stage: "active" })}>Rejoin consult</DSButton>
                )}
                {sel.status === "scheduled" && (
                  <DSButton variant="outline" leftSection={I.calendar} onClick={() => toasts.push({ title: "Reminder set", message: "You'll be notified 5 minutes before.", color: "aurocx" })}>Set reminder</DSButton>
                )}
              </div>
            </div>

            {call && call.stage === "connecting" && (
              <CallMini contact={{ name: sel.contact }} onExpand={() => setCall((c) => c && { ...c, stage: "active" })} onHangup={() => setCall(null)} />
            )}
          </>
        )}
      </div>

      {/* detail */}
      <div className="detail">
        <div className="detail-scroll">
          <div className="detail-hero">
            <Avatar name={sel.contact} size={76} ring fontSize={26} />
            <div className="nm">{sel.contact}</div>
            <div className="role">Requested by {det.requestedBy}</div>
          </div>
          <div className="section">
            <div className="section-head"><h4>Consult Details</h4></div>
            <div className="kv"><span className="k">Specialist</span><span className="v">{det.specialist}</span></div>
            <div className="kv"><span className="k">Channel</span><span className="v"><Badge kind="accent" dot={false}>{sel.channel}</Badge></span></div>
            <div className="kv"><span className="k">Status</span><span className="v"><Badge kind={meta.kind}>{meta.label}</Badge></span></div>
            <div className="kv"><span className="k">History</span><span className="v">{det.history}</span></div>
          </div>
          <div className="section" style={{ borderBottom: "none" }}>
            <div className="section-head"><h4>Reason for consult</h4></div>
            <p style={{ fontSize: 13, color: "var(--ink-soft)", lineHeight: 1.55 }}>{det.reason}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

window.Consult = Consult;
