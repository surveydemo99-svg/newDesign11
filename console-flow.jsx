// console-flow.jsx — Flow module: card-grid gallery + drill-in builder

const FLOWS = [
  { id: "fl1", name: "Refund Request Automation", desc: "Triage refund requests, check eligibility, process or draft a reply, and notify the customer.", status: "active", nodes: 7, runs: 1284, success: "98.2%", updated: "2h ago", by: "Priya S." },
  { id: "fl2", name: "Onboarding KYC Verification", desc: "Verify identity and income documents, run compliance checks, and route to manual review.", status: "active", nodes: 11, runs: 842, success: "96.5%", updated: "Yesterday", by: "Marcus L." },
  { id: "fl3", name: "Support Ticket Triage", desc: "Classify inbound tickets by intent and urgency, then assign to the right team or auto-resolve.", status: "paused", nodes: 6, runs: 3901, success: "99.1%", updated: "3 days ago", by: "Ana R." },
  { id: "fl4", name: "Lead Enrichment & Routing", desc: "Enrich new leads from CRM, score them, and route hot leads to sales via Slack.", status: "draft", nodes: 5, runs: 0, success: "—", updated: "5 days ago", by: "You" },
  { id: "fl5", name: "Weekly NPS Digest", desc: "Aggregate NPS responses, summarize sentiment themes, and email a digest to leadership.", status: "active", nodes: 8, runs: 52, success: "100%", updated: "1 week ago", by: "Devon K." },
];

const FLOW_STEPS = {
  fl1: [
    { kind: "trigger", icon: "chat", title: "Refund request received", sub: "Any channel" },
    { kind: "condition", icon: "sortLines", title: "Check eligibility", sub: "order age & policy" },
    { kind: "action", icon: "spark", title: "Draft reply", sub: "AI-generated" },
    { kind: "action", icon: "mail", title: "Notify customer", sub: "email + SMS" },
  ],
  fl2: [
    { kind: "trigger", icon: "userIcon", title: "New signup", sub: "onboarding started" },
    { kind: "condition", icon: "pdf", title: "Verify documents", sub: "ID + income proof" },
    { kind: "condition", icon: "check", title: "Compliance check", sub: "automated screen" },
    { kind: "action", icon: "assignee", title: "Route to manual review", sub: "if flagged" },
  ],
  fl3: [
    { kind: "trigger", icon: "tickets", title: "Ticket created", sub: "any source" },
    { kind: "condition", icon: "sortLines", title: "Classify intent & urgency", sub: "AI classifier" },
    { kind: "action", icon: "assignee", title: "Assign to team", sub: "or auto-resolve" },
  ],
  fl4: [
    { kind: "trigger", icon: "userIcon", title: "New lead in CRM", sub: "any source" },
    { kind: "action", icon: "spark", title: "Enrich lead", sub: "firmographic data" },
    { kind: "condition", icon: "flag", title: "Score lead", sub: "hot / warm / cold" },
    { kind: "action", icon: "chat", title: "Notify sales", sub: "via Slack" },
  ],
  fl5: [
    { kind: "trigger", icon: "clock", title: "Every Monday, 9am", sub: "scheduled" },
    { kind: "action", icon: "star", title: "Aggregate NPS responses", sub: "last 7 days" },
    { kind: "action", icon: "spark", title: "Summarize themes", sub: "AI-generated" },
    { kind: "action", icon: "mail", title: "Email digest", sub: "to leadership" },
  ],
};

const STATUS_META = {
  active: { label: "Live", kind: "pub" },
  paused: { label: "Paused", kind: "muted" },
  draft: { label: "Draft", kind: "accent" },
};

function FlowCard({ f, onOpen, onToggle, onDelete, onCopyLink }) {
  const meta = STATUS_META[f.status];
  return (
    <div className="flowg-card" onClick={onOpen}>
      <div className="flowg-top">
        <span className="flowg-logo">{I.spark}</span>
        <div className="flowg-name-wrap">
          <span className="flowg-name" title={f.name}>{f.name}</span>
          <Badge kind={meta.kind}>{meta.label}</Badge>
        </div>
        <DSMenu align="end" trigger={<button className="icon-btn" onClick={(e) => e.stopPropagation()} title="More">{I.more}</button>}
          items={[
            { label: "Open builder", icon: I.edit, onClick: onOpen },
            { label: "Duplicate", icon: I.copy },
            { divider: true },
            { label: "Delete flow", color: "red", icon: I.trash, onClick: onDelete },
          ]} />
      </div>
      <p className="flowg-desc">{f.desc}</p>
      <div className="flowg-stats">
        <div><b>{f.nodes}</b><span>Nodes</span></div>
        <div><b>{f.runs.toLocaleString()}</b><span>Runs</span></div>
        <div><b>{f.success}</b><span>Success</span></div>
      </div>
      <div className="flowg-foot">
        <span className="flowg-meta">Updated {f.updated} · {f.by}</span>
        <div className="flowg-actions" onClick={(e) => e.stopPropagation()}>
          <button className="icon-btn" title={f.status === "active" ? "Pause" : "Activate"} onClick={onToggle}>{f.status === "active" ? I.pause : I.play}</button>
          <button className="icon-btn" title="Copy link" onClick={onCopyLink}>{I.link}</button>
          <button className="icon-btn danger" title="Delete" onClick={onDelete}>{I.trash}</button>
        </div>
      </div>
    </div>
  );
}

const FLOW_TEMPLATES = [
  { id: "t1", icon: "chat", name: "Welcome & Route", desc: "Greet new chats, detect language and intent, then route to the right queue." },
  { id: "t2", icon: "tickets", name: "After-hours Ticket", desc: "Auto-create a ticket with confirmation when no agent is available." },
  { id: "t3", icon: "star", name: "CSAT Follow-up", desc: "Send a satisfaction survey a few minutes after a chat ends." },
  { id: "t4", icon: "flag", name: "VIP Escalation", desc: "Detect high-value accounts and route straight to a senior agent." },
  { id: "t5", icon: "spark", name: "Lead Enrichment", desc: "Enrich new CRM leads and notify sales of hot leads via Slack." },
  { id: "t6", icon: "mail", name: "Billing Triage", desc: "Classify billing emails with AI and create a ticket in the right department." },
  { id: "t7", icon: "userIcon", name: "KYC Verification", desc: "Verify identity documents and route flagged cases to manual review." },
  { id: "t8", icon: "spark", name: "Blank Flow", desc: "Start from scratch with an empty canvas." },
];

function TemplateModal({ onClose, onPick }) {
  return (
    <div className="ac-overlay" onClick={onClose}>
      <div className="ac-modal tpl-modal" onClick={(e) => e.stopPropagation()}>
        <div className="ac-head">
          <h3>Choose a template</h3>
          <button className="ac-close" onClick={onClose} aria-label="Close">{I.close}</button>
        </div>
        <div className="tpl-grid">
          {FLOW_TEMPLATES.map((t) => (
            <button key={t.id} className="tpl-card" onClick={() => onPick(t)}>
              <span className="tpl-ico">{I[t.icon]}</span>
              <span className="tpl-name">{t.name}</span>
              <span className="tpl-desc">{t.desc}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

function FlowRow({ f, onOpen, onToggle, onDelete, onCopyLink }) {
  const meta = STATUS_META[f.status];
  return (
    <div className="flowl-row" onClick={onOpen}>
      <span className="flowg-logo sm">{I.spark}</span>
      <div className="flowl-main">
        <div className="flowl-top"><span className="flowl-name">{f.name}</span><Badge kind={meta.kind}>{meta.label}</Badge></div>
        <div className="flowl-desc">{f.desc}</div>
      </div>
      <div className="flowl-stats">
        <div><b>{f.nodes}</b><span>Nodes</span></div>
        <div><b>{f.runs.toLocaleString()}</b><span>Runs</span></div>
        <div><b>{f.success}</b><span>Success</span></div>
      </div>
      <span className="flowl-meta">Updated {f.updated}<br />{f.by}</span>
      <div className="flowg-actions" onClick={(e) => e.stopPropagation()}>
        <button className="icon-btn" title={f.status === "active" ? "Pause" : "Activate"} onClick={onToggle}>{f.status === "active" ? I.pause : I.play}</button>
        <button className="icon-btn" title="Copy link" onClick={onCopyLink}>{I.link}</button>
        <button className="icon-btn danger" title="Delete" onClick={onDelete}>{I.trash}</button>
      </div>
    </div>
  );
}

function FlowNode({ step, isLast }) {
  const kindLabel = { trigger: "Trigger", condition: "Condition", action: "Action" }[step.kind];
  return (
    <div className="flow-node-wrap">
      <div className={"flow-node " + step.kind}>
        <span className="fn-kind">{kindLabel}</span>
        <div className="fn-body">
          <span className="fn-ico">{I[step.icon]}</span>
          <div className="fn-text"><b>{step.title}</b><span>{step.sub}</span></div>
        </div>
      </div>
      {!isLast && <div className="flow-connector"><span className="fc-line"></span><span className="fc-arrow">{I.chevDown}</span></div>}
    </div>
  );
}

function FlowBuilder({ flow, onBack, toasts, setStatus }) {
  const steps = FLOW_STEPS[flow.id] || [];
  return (
    <div className="flow-canvas">
      <div className="flow-canvas-head">
        <div className="fh-titlewrap">
          <button className="icon-btn" title="Back to flows" onClick={onBack}>{I.collapse}</button>
          <div>
            <div className="fh-name">{flow.name}</div>
            <div className="fh-desc">{flow.desc}</div>
          </div>
        </div>
        <div className="fh-actions">
          <Badge kind={STATUS_META[flow.status].kind}>{STATUS_META[flow.status].label}</Badge>
          <DSButton size="sm" variant="outline" leftSection={I.edit} onClick={() => toasts.push({ title: "Edit mode", message: "Drag to add or rearrange steps.", color: "aurocx" })}>Edit</DSButton>
          <DSButton size="sm" variant={flow.status === "active" ? "outline" : "filled"} leftSection={flow.status === "active" ? I.pause : I.play}
            onClick={() => setStatus(flow.status === "active" ? "paused" : "active")}>
            {flow.status === "active" ? "Pause" : "Activate"}
          </DSButton>
        </div>
      </div>
      <div className="flow-canvas-scroll">
        <div className="flow-track">
          {steps.map((s, i) => <FlowNode key={i} step={s} isLast={i === steps.length - 1} />)}
          <button className="flow-add-step" onClick={() => toasts.push({ title: "Add a step", message: "Choose a trigger, condition, or action.", color: "aurocx" })}>{I.plus} Add step</button>
        </div>
      </div>
    </div>
  );
}

function FlowDetail({ flow, steps }) {
  return (
    <div className="detail">
      <div className="detail-scroll">
        <div className="section">
          <div className="section-head"><h4>Flow Details</h4></div>
          <div className="kv"><span className="k">Status</span><span className="v"><Badge kind={STATUS_META[flow.status].kind}>{STATUS_META[flow.status].label}</Badge></span></div>
          <div className="kv"><span className="k">Total runs</span><span className="v">{flow.runs.toLocaleString()}</span></div>
          <div className="kv"><span className="k">Success rate</span><span className="v">{flow.success}</span></div>
          <div className="kv"><span className="k">Last updated</span><span className="v">{flow.updated}</span></div>
          <div className="kv"><span className="k">Steps</span><span className="v">{steps.length}</span></div>
        </div>
        <div className="section">
          <div className="section-head"><h4>Channels</h4></div>
          <div className="kv"><span className="k">Web</span><span className="v"><Badge kind="pub" dot={false}>On</Badge></span></div>
          <div className="kv"><span className="k">SMS</span><span className="v"><Badge kind="pub" dot={false}>On</Badge></span></div>
          <div className="kv"><span className="k">WhatsApp</span><span className="v"><Badge kind="muted" dot={false}>Off</Badge></span></div>
        </div>
        <div className="section" style={{ borderBottom: "none" }}>
          <div className="section-head"><h4>Recent Activity</h4></div>
          <div className="note"><div className="nt-title">Triggered</div><div className="nt-body">Ran successfully for <b>Amanda White</b></div><div className="nt-time">Today · 10:42 am</div></div>
          <div className="note"><div className="nt-title">Triggered</div><div className="nt-body">Ran successfully for <b>Andy Young</b></div><div className="nt-time">Today · 09:15 am</div></div>
        </div>
      </div>
    </div>
  );
}

function Flow({ onOpenTools }) {
  const [flows, setFlows] = React.useState(FLOWS);
  const [q, setQ] = React.useState("");
  const [openId, setOpenId] = React.useState(null);
  const [view, setView] = React.useState("card");
  const [tplOpen, setTplOpen] = React.useState(false);
  const toasts = useToasts();
  const loading = useLoading();
  const filtered = flows.filter((f) => f.name.toLowerCase().includes(q.toLowerCase()));
  const openFlow = flows.find((f) => f.id === openId);

  const toggleStatus = (id, next) => setFlows((fs) => fs.map((f) => f.id === id ? { ...f, status: next || (f.status === "active" ? "paused" : "active") } : f));
  const deleteFlow = (f) => { setFlows((fs) => fs.filter((x) => x.id !== f.id)); toasts.push({ title: "Flow deleted", message: f.name + " was removed.", color: "red" }); };
  const copyLink = (f) => toasts.push({ title: "Link copied", message: f.name + " share link copied to clipboard.", color: "aurocx" });
  const newFlow = () => {
    const f = { id: "fl" + Date.now(), name: "Untitled Flow", desc: "Describe what this flow does.", status: "draft", nodes: 0, runs: 0, success: "—", updated: "Just now", by: "You" };
    setFlows((fs) => [f, ...fs]);
    toasts.push({ title: "New flow created", message: "Draft flow added — start building.", color: "aurocx" });
  };
  const useTemplate = (t) => {
    const f = { id: "fl" + Date.now(), name: t.name, desc: t.desc, status: "draft", nodes: 3, runs: 0, success: "—", updated: "Just now", by: "You" };
    setFlows((fs) => [f, ...fs]);
    setTplOpen(false);
    toasts.push({ title: "Flow created from template", message: t.name + " is ready to customize.", color: "aurocx" });
  };

  if (openFlow) {
    return <FlowDesigner flow={openFlow} onBack={() => setOpenId(null)} toasts={toasts} />;
  }

  return (
    <div className="screen flg fade">
      <toasts.Stack />
      <div className="flowg-head">
        <h1>Flows</h1>
        <p>Design, run and monitor your automation workflows.</p>
      </div>
      <div className="flowg-search">
        <div className="search">{I.search}<input placeholder="Search flows…" value={q} onChange={(e) => setQ(e.target.value)} /></div>
        <div className="view-toggle">
          <button className={view === "card" ? "active" : ""} title="Card view" onClick={() => setView("card")}>{I.dialpad}</button>
          <button className={view === "list" ? "active" : ""} title="List view" onClick={() => setView("list")}>{I.source}</button>
        </div>
        <div className="flowg-head-actions">
          <DSButton variant="outline" leftSection={I.puzzle} onClick={onOpenTools}>Tools</DSButton>
          <DSMenu align="end" trigger={<DSButton leftSection={I.plus} rightSection={I.chevDown}>New flow</DSButton>}
            items={[
              { label: "Blank flow", icon: I.spark, onClick: newFlow },
              { label: "Use a template", icon: I.puzzle, onClick: () => setTplOpen(true) },
            ]} />
        </div>
      </div>
      <div className="flowg-scroll">
        {loading ? (
          <div className={view === "card" ? "flowg-grid" : "flowl-list"}>{[...Array(5)].map((_, i) => <div key={i} className="skel-card" style={{ height: view === "card" ? 210 : 88 }}></div>)}</div>
        ) : filtered.length === 0 ? (
          <EmptyState icon="spark" title="No flows found" desc="Try a different search, or build your first automation." action="New flow" onAction={newFlow} />
        ) : view === "card" ? (
          <div className="flowg-grid">
            {filtered.map((f) => (
              <FlowCard key={f.id} f={f} onOpen={() => setOpenId(f.id)}
                onToggle={() => toggleStatus(f.id)} onDelete={() => deleteFlow(f)} onCopyLink={() => copyLink(f)} />
            ))}
          </div>
        ) : (
          <div className="flowl-list">
            {filtered.map((f) => (
              <FlowRow key={f.id} f={f} onOpen={() => setOpenId(f.id)}
                onToggle={() => toggleStatus(f.id)} onDelete={() => deleteFlow(f)} onCopyLink={() => copyLink(f)} />
            ))}
          </div>
        )}
      </div>

      {tplOpen && <TemplateModal onClose={() => setTplOpen(false)} onPick={useTemplate} />}
    </div>
  );
}

window.Flow = Flow;
