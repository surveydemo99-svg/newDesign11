// console-flow-designer.jsx — Flow designer canvas (opened when a flow card is clicked)

const NODE_CATALOG = {
  CORE: [
    { id: "start", name: "Start", icon: "arrowRight", desc: "Initialize the workflow." },
    { id: "prompt", name: "Prompt", icon: "chat", desc: "Shape model prompts and variable bindings." },
    { id: "aggregator", name: "Aggregator", icon: "org", desc: "Combine and summarize data from multiple inputs." },
    { id: "collector", name: "Collector", icon: "inbox", desc: "Gather multiple upstream inputs." },
    { id: "end", name: "End", icon: "check", desc: "Publish the final output of the workflow." },
  ],
  LOGIC: [
    { id: "condition", name: "Condition", icon: "swap", desc: "Add any condition with custom logic." },
    { id: "if", name: "If", icon: "flag", desc: "Add condition with boolean expression." },
    { id: "for", name: "For", icon: "sortLines", desc: "Expand arrays into item-by-item steps." },
    { id: "delay", name: "Delay", icon: "clock", desc: "Introduce a delay in the workflow." },
  ],
  "DATA TYPES": [
    { id: "string", name: "String", icon: "fields", desc: "Introduce string manipulation." },
    { id: "number", name: "Number", icon: "reports", desc: "Introduce number manipulation." },
    { id: "boolean", name: "Boolean", icon: "toggle", desc: "Return a boolean value (true or false)." },
    { id: "now", name: "Now", icon: "clock", desc: "Return the current timestamp." },
    { id: "date", name: "Date", icon: "meeting", desc: "Pick a specific date." },
    { id: "date_time", name: "Date_Time", icon: "meeting", desc: "Pick a specific date and time." },
    { id: "record", name: "Record", icon: "org", desc: "Return an object with specified keys." },
    { id: "json", name: "JSON", icon: "pdf", desc: "Serialize an object to JSON text." },
    { id: "markdown", name: "Markdown", icon: "canned", desc: "Convert HTML input into Markdown." },
  ],
  AI: [
    { id: "agent", name: "Agent", icon: "spark", desc: "Run a configured agent with instructions.", ai: true },
    { id: "text_summarize", name: "Text_Summarize", icon: "canned", desc: "Summarize text into concise insights.", ai: true },
    { id: "text_extraction", name: "Text_Extraction", icon: "fields", desc: "Extract specific information from text.", ai: true },
    { id: "sentiment", name: "Sentiment_Analysis", icon: "satisfaction", desc: "Analyze the sentiment of text.", ai: true },
    { id: "classify", name: "Classify", icon: "widget", desc: "Classify data into predefined categories.", ai: true },
    { id: "translate", name: "Translate", icon: "translate", desc: "Translate text from one language to another.", ai: true },
    { id: "knowledge", name: "Knowledge", icon: "knowledge", desc: "Access knowledge base information.", ai: true },
  ],
  INTEGRATION: [
    { id: "webhook_pull", name: "Webhook_Pull", icon: "webhook", desc: "Fetch data from external services.", ai: true },
    { id: "webhook_push", name: "Webhook_Push", icon: "webhook", desc: "Trigger external services with data.", ai: true },
    { id: "http", name: "HTTP", icon: "swap", desc: "Call http endpoints with defined methods.", ai: true },
  ],
};

const VERSIONS = [
  { id: "draft", label: "DRAFT", meta: "Last edited: 2 days ago", tag: null },
  { id: "v1", label: "V1", meta: "Last edited: 3 days ago", tag: "PUBLISHED" },
];

/* static node layout for the designer canvas (illustrative graph) */
const NODES = [
  { id: "start", x: 20, y: 210, w: 168, title: "Start", sub: "Initialize the workflow.", icon: "arrowRight", out: [{ k: "Input", t: "String" }] },
  { id: "customer", x: 224, y: 60, w: 178, title: "CustomerProfile", sub: "Run a configured agent with in…", icon: "spark", ai: true, inp: [{ k: "Input", t: "String" }], out: [{ k: "Response", t: "String" }] },
  { id: "identity", x: 438, y: 20, w: 178, title: "IdentityVerification", sub: "Run a configured agent with in…", icon: "spark", ai: true, inp: [{ k: "Input", t: "String" }], out: [{ k: "Response", t: "String" }] },
  { id: "income", x: 438, y: 218, w: 178, title: "IncomeVerification", sub: "Run a configured agent with in…", icon: "spark", ai: true, inp: [{ k: "Input", t: "String" }], out: [{ k: "Response", t: "String" }] },
  { id: "bank", x: 438, y: 414, w: 178, title: "BankAnalysis", sub: "Run a configured agent with in…", icon: "spark", ai: true, inp: [{ k: "Input", t: "String" }], out: [{ k: "Response", t: "String" }] },
  { id: "aggregator", x: 662, y: 174, w: 178, title: "Aggregator", sub: "Combine and summarize data f…", icon: "org", inp: [{ k: "input", t: "String" }, { k: "input1", t: "String" }, { k: "inputs3", t: "String" }], addInputs: true, out: [{ k: "Response", t: "String" }] },
  { id: "loaneligibility", x: 884, y: 190, w: 178, title: "LoanEligiblity", sub: "Run a configured agent with in…", icon: "spark", ai: true, inp: [{ k: "Input", t: "String" }], out: [{ k: "Response", t: "String" }] },
  { id: "condition", x: 1100, y: 108, w: 178, title: "Condition", sub: "Add any condition with custom…", icon: "swap", inp: [{ k: "conditionInput", t: "String" }], conditions: ["Eligible", "Manual_Review", "Default"] },
  { id: "end1", x: 1320, y: 20, w: 168, title: "End", sub: "Publish the final output of the …", icon: "check", inp: [{ k: "Result", t: "String" }] },
  { id: "end2", x: 1320, y: 172, w: 168, title: "End2", sub: "Publish the final output of the …", icon: "check", inp: [{ k: "Result", t: "String" }] },
  { id: "end3", x: 1320, y: 324, w: 168, title: "End3", sub: "Publish the final output of the …", icon: "check", inp: [{ k: "Result", t: "String" }] },
];
const EDGES = [
  ["start", "customer"], ["start", "income"], ["start", "bank"],
  ["customer", "identity"], ["identity", "aggregator"], ["income", "aggregator"], ["bank", "aggregator"],
  ["aggregator", "loaneligibility"], ["loaneligibility", "condition"],
  ["condition", "end1"], ["condition", "end2"], ["condition", "end3"],
];

function Port({ side }) {
  return <span className={"fnode-port " + side}></span>;
}

function FlowNodeCard({ n, onEdit, trigger }) {
  return (
    <div className="fnode" style={{ left: n.x, top: n.y, width: n.w }} id={"n-" + n.id}>
      {n.inp && <Port side="left" />}
      <div className="fnode-head">
        <span className="fnode-ico">{I[n.icon] || I.spark}</span>
        <div className="fnode-title-wrap">
          <span className="fnode-title">{n.title}{n.ai && <Badge kind="accent" dot={false}>AI</Badge>}</span>
          {trigger && <span className="fnode-trigger-badge">{trigger.icon}{trigger.label}</span>}
        </div>
        <button className="fnode-edit" onClick={() => onEdit(n)} title="Edit node">{I.edit}</button>
      </div>
      <p className="fnode-sub">{n.sub}</p>
      {n.inp && (
        <div className="fnode-io">
          <div className="fnode-io-label">INPUTS</div>
          {n.inp.map((f) => <div className="fnode-row" key={f.k}><span className="fdot in"></span>{f.k}<span className="ftype">{f.t}</span></div>)}
          {n.addInputs && <div className="fnode-addinputs">+ Inputs</div>}
        </div>
      )}
      {n.conditions && (
        <div className="fnode-io">
          <div className="fnode-io-label">CONDITIONS</div>
          {n.conditions.map((c, i) => <div className="fnode-row cond" key={c}><span className={"fdot " + (i === n.conditions.length - 1 ? "default" : "out")}></span>{c}<Port side={"right c" + i} /></div>)}
        </div>
      )}
      {n.out && (
        <div className="fnode-io">
          <div className="fnode-io-label">OUTPUT</div>
          {n.out.map((f) => <div className="fnode-row" key={f.k}><span className="fdot out"></span>{f.k}<span className="ftype">{f.t}</span><Port side="right" /></div>)}
        </div>
      )}
    </div>
  );
}

function centerRight(n) { return { x: n.x + n.w, y: n.y + 46 }; }
function centerLeft(n) { return { x: n.x, y: n.y + 46 }; }

function FlowCanvasSvg({ nodes }) {
  const map = Object.fromEntries(nodes.map((n) => [n.id, n]));
  return (
    <svg className="fnode-svg" width="1520" height="520">
      {EDGES.map(([a, b], i) => {
        const from = centerRight(map[a]); const to = centerLeft(map[b]);
        const midX = (from.x + to.x) / 2;
        return <path key={i} d={`M${from.x},${from.y} C${midX},${from.y} ${midX},${to.y} ${to.x},${to.y}`} className="fedge" />;
      })}
    </svg>
  );
}

function AddNodeModal({ onClose, onAdd }) {
  const [q, setQ] = React.useState("");
  const query = q.trim().toLowerCase();
  const groups = Object.entries(NODE_CATALOG).map(([label, items]) => [label, query ? items.filter((i) => i.name.toLowerCase().includes(query)) : items]).filter(([, items]) => items.length);
  return (
    <div className="ac-overlay" onClick={onClose}>
      <div className="ac-modal addnode-modal" onClick={(e) => e.stopPropagation()}>
        <div className="ac-head" style={{ paddingBottom: 4 }}>
          <h3>Add Node</h3>
          <button className="ac-close" onClick={onClose} aria-label="Close">{I.close}</button>
        </div>
        <p className="addnode-hint">Drag and drop or Click a node to add it to the canvas.</p>
        <div className="addnode-search"><div className="search">{I.search}<input placeholder="Search nodes…" value={q} onChange={(e) => setQ(e.target.value)} autoFocus /></div></div>
        <div className="addnode-scroll">
          {groups.length === 0 && <EmptyState icon="search" title="No nodes match" desc="Try a different search term." />}
          {groups.map(([label, items]) => (
            <div className="addnode-group" key={label}>
              <div className="addnode-label">{label}</div>
              {items.map((it) => (
                <button key={it.id} className="addnode-item" onClick={() => onAdd(it)}>
                  <span className="addnode-ico">{I[it.icon] || I.spark}</span>
                  <span className="addnode-text"><b>{it.name}</b><span>{it.desc}</span></span>
                </button>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function NodeVisual({ n }) {
  return (
    <div className="nep-visual">
      <div className="fnode nep-fnode" style={{ position: "static", width: 220 }}>
        <div className="fnode-head">
          <span className="fnode-ico">{I[n.icon] || I.spark}</span>
          <div className="fnode-title-wrap"><span className="fnode-title">{n.title}{n.ai && <Badge kind="accent" dot={false}>AI</Badge>}</span></div>
        </div>
        <p className="fnode-sub">{n.sub}</p>
        {n.inp && (
          <div className="fnode-io">
            <div className="fnode-io-label">INPUTS</div>
            {n.inp.map((f) => <div className="fnode-row" key={f.k}><span className="fdot in"></span>{f.k}<span className="ftype">{f.t}</span></div>)}
          </div>
        )}
        {n.out && (
          <div className="fnode-io">
            <div className="fnode-io-label">OUTPUT</div>
            {n.out.map((f) => <div className="fnode-row" key={f.k}><span className="fdot out"></span>{f.k}<span className="ftype">{f.t}</span></div>)}
          </div>
        )}
      </div>
    </div>
  );
}

function NodeEditPanel({ node, onClose, onApply, toasts }) {
  const [tab, setTab] = React.useState("instructions");
  const [files, setFiles] = React.useState([]);
  const [instructions, setInstructions] = React.useState(
    node.instructions || `You are the ${node.title} Agent responsible for handling this step accurately.\n\nThis workflow executes in SINGLE-SHOT mode.\n\nNever ask follow-up questions.\nNever request additional documents.\nNever ask for clarification.\nNever assume missing values.`
  );
  const [attachedTools, setAttachedTools] = React.useState(node.tools || []);
  const dropRef = React.useRef(null);

  const addFiles = (list) => {
    const next = [...files];
    Array.from(list).slice(0, 3 - files.length).forEach((f) => next.push({ name: f.name, size: f.size }));
    setFiles(next.slice(0, 3));
  };

  const toggleTool = (t) => setAttachedTools((ts) => ts.some((x) => x.id === t.id) ? ts.filter((x) => x.id !== t.id) : [...ts, t]);

  const allTools = [...CORE_TOOLS_MINI, ...AI_TOOLS_MINI];

  return (
    <div className="ac-overlay" onClick={onClose}>
      <div className="ac-modal nep-modal" onClick={(e) => e.stopPropagation()}>
        <div className="nep-head">
          <div className="nep-head-top">
            <span className="nep-title">{node.title}{node.ai && <Badge kind="accent" dot={false}>AI</Badge>}</span>
            <button className="ac-close" onClick={onClose} aria-label="Close">{I.close}</button>
          </div>
          <p className="nep-sub">Refine the AI's persona and logic bounds for this specific step.</p>
        </div>

        <div className="nep-body">
          <div className="nep-left">
            <NodeVisual n={node} />
            <div className="nep-tool-list nep-mini-tools">
              <div className="nep-mini-label">Attached tools</div>
              {attachedTools.length === 0 && <p className="nep-hint" style={{ margin: 0 }}>No tools attached yet — use the Tools tab.</p>}
              {attachedTools.map((t) => (
                <div className="nep-tool on" key={t.id} style={{ cursor: "default" }}>
                  <span className="nt-ico">{I[t.icon] || I.puzzle}</span>
                  <span className="nt-text"><b>{t.name}</b></span>
                </div>
              ))}
            </div>
          </div>

          <div className="nep-right">
            <div className="nep-tabs">
              <button className={"nep-tab" + (tab === "instructions" ? " active" : "")} onClick={() => setTab("instructions")}>INSTRUCTIONS</button>
              <button className={"nep-tab" + (tab === "tools" ? " active" : "")} onClick={() => setTab("tools")}>TOOLS</button>
              <button className={"nep-tab" + (tab === "knowledge" ? " active" : "")} onClick={() => setTab("knowledge")}>KNOWLEDGE</button>
            </div>

            <div className="nep-scroll">
              {tab === "instructions" ? (
                <div className="nep-field">
                  <div className="nep-label-row">
                    <label>Instructions <span className="req">*</span> <span className="info-i" title="The prompt this step's agent follows">{I.info}</span></label>
                    <button className="nep-enhance" onClick={() => toasts.push({ title: "Instructions enhanced", message: "AI tightened the prompt for clarity.", color: "aurocx" })}>{I.spark} Enhance</button>
                  </div>
                  <textarea className="nep-textarea" rows={16} value={instructions} onChange={(e) => setInstructions(e.target.value)}></textarea>
                </div>
              ) : tab === "tools" ? (
                <div className="nep-field">
                  <label>Attached Tools <span className="info-i" title="Tools this step's agent can call">{I.info}</span></label>
                  <p className="nep-hint" style={{ marginTop: -4 }}>Pick the tools this node is allowed to call while executing.</p>
                  <div className="nep-tool-list">
                    {allTools.map((t) => {
                      const on = attachedTools.some((x) => x.id === t.id);
                      return (
                        <button key={t.id} className={"nep-tool" + (on ? " on" : "")} onClick={() => toggleTool(t)}>
                          <span className="nt-ico">{I[t.icon] || I.puzzle}</span>
                          <span className="nt-text"><b>{t.name}</b><span>{t.desc}</span></span>
                          <span className="nt-check">{on ? I.check : I.plus}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ) : (
                <div className="nep-field">
                  <label>Contextual Knowledge <span className="req">*</span> <span className="info-i" title="Files the agent can reference while running this step">{I.info}</span></label>
                  <div className="nep-drop" onClick={() => dropRef.current.click()}
                    onDragOver={(e) => e.preventDefault()} onDrop={(e) => { e.preventDefault(); addFiles(e.dataTransfer.files); }}>
                    <span className="nep-drop-ico">{I.upload}</span>
                    <span className="nep-drop-text">Drag &amp; drop files here or click to browse</span>
                  </div>
                  <input ref={dropRef} type="file" multiple style={{ display: "none" }} onChange={(e) => addFiles(e.target.files)} />
                  <p className="nep-hint">Upload up to 3 files (max 4MB per file &amp; 10MB total). Supported formats: Csv, Excel, Word, PDF, JSON, YAML, Markdown, HTML and Text files.</p>
                  {files.length > 0 && (
                    <div className="nep-files">
                      {files.map((f, i) => (
                        <div className="nep-file" key={i}><span className="fico">{I.pdf}</span><span className="fname">{f.name}</span><button className="fremove" onClick={() => setFiles(files.filter((_, j) => j !== i))}>{I.close}</button></div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="nep-foot">
          <p className="nep-foot-hint" style={{ margin: 0 }}>{I.info} Agent will use the instructions to generate responses.</p>
          <div className="nep-foot-actions">
            <DSButton variant="subtle" onClick={onClose}>Cancel</DSButton>
            <DSButton onClick={() => { onApply({ instructions, tools: attachedTools, files }); toasts.push({ title: "Node updated", message: node.title + " changes applied.", color: "aurocx" }); onClose(); }}>Save</DSButton>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------- auroCX event catalog (trigger sources) ---------- */
const EVENT_CATEGORIES = [
  { id: "ticket", label: "Ticket", events: [
    { name: "Created", desc: "Triggered when a new ticket is created." },
    { name: "Assigned", desc: "Triggered when ticket ownership changes to another user." },
    { name: "Tagged", desc: "Triggered when an user is mentioned in a ticket comment." },
    { name: "Status Changed", desc: "Triggered when the ticket status is updated." },
    { name: "Priority Changed", desc: "Triggered when the ticket priority is updated." },
  ]},
  { id: "meeting", label: "Meeting", events: [
    { name: "Status Changed", desc: "This event is triggered when the meeting status is changed." },
    { name: "Reminder", desc: "This event is triggered when the meeting is about to start" },
    { name: "Follow Up", desc: "This event is triggered after the meeting is ended for follow up" },
  ]},
  { id: "notes", label: "Notes", events: [
    { name: "Tagged", desc: "This event is triggered when an agent is tagged in notes." },
  ]},
  { id: "conversation", label: "Conversation", events: [
    { name: "Missed Conversation", desc: "This event is triggered when there is any conversation has been missed" },
  ]},
  { id: "feedback", label: "Feedback", events: [
    { name: "Agent Feedback", desc: "This event is triggered when live chat session is ended" },
  ]},
];

function EventBrowser({ selected, onSelect }) {
  const [cat, setCat] = React.useState("ticket");
  const active = EVENT_CATEGORIES.find((c) => c.id === cat);
  return (
    <div className="evt-browser">
      <div className="evt-tabs">
        {EVENT_CATEGORIES.map((c) => (
          <button key={c.id} className={"evt-tab" + (cat === c.id ? " active" : "")} onClick={() => setCat(c.id)}>{c.label.toUpperCase()}</button>
        ))}
      </div>
      <div className="evt-list-card">
        <div className="evt-list-head">NOTIFICATION TYPE</div>
        {active.events.map((e) => {
          const key = cat + ":" + e.name;
          const on = selected === key;
          return (
            <button key={e.name} className={"evt-row" + (on ? " on" : "")} onClick={() => onSelect(key, active.label, e.name)}>
              <span className="evt-radio">{on && <span className="evt-radio-dot"></span>}</span>
              <span className="evt-row-text"><b>{e.name}</b><span>{e.desc}</span></span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

function TriggerModal({ onClose, toasts, initialTab = "event", onSave }) {
  const [tab, setTab] = React.useState(initialTab);
  const [selectedEvent, setSelectedEvent] = React.useState(null);
  const [freq, setFreq] = React.useState("daily");
  const [time, setTime] = React.useState("09:00");
  const webhookUrl = "https://d3vy7aa919944f.cloudfront.net/v1/webhook/merchant/5KM7f2";
  const scriptSnippet = `<script\n  src="https://d3456o84k58z8.cloudfront.net/assets/flow.js"\n  data-aurocx-flowtag="eyJ1c2VySWQiONTgtNjAwZi04..."\n></script>`;
  const TITLES = { event: "On auroCX Event", external: "Trigger Externally", schedule: "Schedule Trigger" };

  return (
    <div className="ac-overlay" onClick={onClose}>
      <div className="ac-modal trg-modal" onClick={(e) => e.stopPropagation()}>
        <div className="ac-head">
          <h3>{TITLES[tab]}</h3>
          <button className="ac-close" onClick={onClose} aria-label="Close">{I.close}</button>
        </div>
        <div className="trg-body" style={{ marginTop: 14 }}>
          {tab === "event" && (
            <EventBrowser selected={selectedEvent} onSelect={(key, cat, name) => { setSelectedEvent(key); toasts.push({ title: "Trigger set", message: cat + " \u2192 " + name, color: "aurocx" }); }} />
          )}

          {tab === "external" && (
            <div className="trg-ext">
              <div className="trg-note">
                <h4>Quick steps</h4>
                <ol>
                  <li>Send a <b>POST</b> request to the URL below, or embed the script snippet in your portal.</li>
                  <li>Set <b>executionName</b> — unique per execution, letters/numbers/underscores only.</li>
                  <li>Provide the workflow input in the <b>input</b> field.</li>
                </ol>
              </div>
              <div className="trg-field">
                <label>{I.link} Request URL <Badge kind="accent" dot={false}>POST</Badge></label>
                <div className="trg-copybox"><span>{webhookUrl}</span><button onClick={() => toasts.push({ title: "Copied to clipboard", color: "aurocx" })}>{I.copy}</button></div>
              </div>
              <div className="trg-field">
                <label>{I.puzzle} Embed snippet</label>
                <pre className="trg-code">{scriptSnippet}</pre>
                <button className="nep-enhance" style={{ marginTop: 10 }} onClick={() => toasts.push({ title: "Snippet copied", color: "aurocx" })}>{I.copy} Copy snippet</button>
              </div>
            </div>
          )}

          {tab === "schedule" && (
            <div className="trg-schedule">
              <div className="nep-field">
                <label>Repeat</label>
                <div className="trg-freq-row">
                  {["hourly", "daily", "weekly", "monthly"].map((f) => (
                    <button key={f} className={"trg-freq" + (freq === f ? " on" : "")} onClick={() => setFreq(f)}>{f[0].toUpperCase() + f.slice(1)}</button>
                  ))}
                </div>
              </div>
              <div className="nep-field">
                <label>Time of day</label>
                <input type="time" className="trg-time" value={time} onChange={(e) => setTime(e.target.value)} />
              </div>
              <p className="nep-hint">Next run: tomorrow at {time}, then every {freq === "hourly" ? "hour" : freq.replace("ly", "")} after that.</p>
            </div>
          )}
        </div>

        <div className="nep-foot">
          <p className="nep-foot-hint" style={{ margin: 0 }}>{I.info} Only one trigger source is active at a time.</p>
          <div className="nep-foot-actions">
            <DSButton variant="subtle" onClick={onClose}>Cancel</DSButton>
            <DSButton onClick={() => {
              const label = tab === "event" ? (selectedEvent ? selectedEvent.split(":")[1] : "Event") : tab === "external" ? "External" : "Schedule (" + freq + ")";
              const icon = tab === "event" ? I.spark : tab === "external" ? I.link : I.clock;
              onSave && onSave({ label, icon });
              toasts.push({ title: "Trigger saved", message: "Workflow will now launch via " + tab + ".", color: "aurocx" }); onClose();
            }}>Save</DSButton>
          </div>
        </div>
      </div>
    </div>
  );
}

const CORE_TOOLS_MINI = [
  { id: "knowledge", name: "Knowledge", icon: "knowledge", desc: "Search the connected knowledge base." },
  { id: "ticketing", name: "Ticketing", icon: "tickets", desc: "Create or update support tickets." },
  { id: "meetings", name: "Meetings", icon: "cam", desc: "Schedule a live support session." },
];
const AI_TOOLS_MINI = [
  { id: "sentiment", name: "Sentiment-Analysis", icon: "satisfaction", desc: "Analyze sentiment to understand feedback." },
  { id: "getweather", name: "GetWeather", icon: "swap", desc: "Retrieve current weather conditions." },
  { id: "validateemail", name: "ValidateEmail", icon: "swap", desc: "Validate an email address." },
];

function FlowDesigner({ flow, onBack, toasts }) {
  const [versionOpen, setVersionOpen] = React.useState(false);
  const [addOpen, setAddOpen] = React.useState(false);
  const [zoom, setZoom] = React.useState(1);
  const [unsaved, setUnsaved] = React.useState(false);
  const [nodes, setNodes] = React.useState(NODES);
  const [editNode, setEditNode] = React.useState(null);
  const [triggerOpen, setTriggerOpen] = React.useState(null);
  const [execMenuOpen, setExecMenuOpen] = React.useState(false);
  const [activeTrigger, setActiveTrigger] = React.useState(null);

  const addNode = (spec) => {
    const id = spec.id + "_" + Date.now();
    setNodes((ns) => [...ns, { id, x: 40 + (ns.length * 24) % 600, y: 460, w: 178, title: spec.name, sub: spec.desc, icon: spec.icon, ai: spec.ai, inp: [{ k: "Input", t: "String" }], out: [{ k: "Response", t: "String" }] }]);
    setAddOpen(false);
    setUnsaved(true);
    toasts.push({ title: "Node added", message: spec.name + " was added to the canvas.", color: "aurocx" });
  };

  return (
    <div className="screen flowd fade">
      <toasts.Stack />
      <div className="flowd-crumb">
        <button className="icon-btn" title="Back to Flows" onClick={onBack}>{I.collapse}</button>
        <span className="fc-flow">Flow</span><span className="fc-sep">/</span><span className="fc-name">{flow.name}</span>
        <button className="icon-btn" title="Rename">{I.edit}</button>
      </div>

      <div className="flowd-bar">
        {unsaved && <span className="flowd-unsaved">{I.edit} Unsaved</span>}
        <div className="flowd-bar-actions">
          <div className="flowd-version">
            <DSButton variant="outline" leftSection={I.history} rightSection={I.chevDown} onClick={() => setVersionOpen((o) => !o)}>DRAFT</DSButton>
            {versionOpen && (
              <div className="flowd-version-panel">
                {VERSIONS.map((v) => (
                  <div className="fv-row" key={v.id}>
                    <div className="fv-top"><b>{v.label}</b>{v.tag && <Badge kind="pub" dot={false}>{v.tag}</Badge>}</div>
                    <div className="fv-meta">{v.meta}</div>
                  </div>
                ))}
              </div>
            )}
          </div>
          {unsaved && <DSButton leftSection={I.check} onClick={() => { setUnsaved(false); toasts.push({ title: "Draft saved", color: "aurocx" }); }}>Save</DSButton>}
          {!unsaved && <DSButton leftSection={I.upload} onClick={() => toasts.push({ title: "Flow published", message: "A new version was created from DRAFT.", color: "aurocx" })} style={{ background: "var(--ok)", boxShadow: "none" }}>Publish</DSButton>}
          <div className="flowd-exec-split">
            <DSButton leftSection={I.play} onClick={() => toasts.push({ title: "Flow executed", message: "Running " + flow.name + " with test input.", color: "aurocx" })} style={{ borderRadius: "var(--radius-md) 0 0 var(--radius-md)" }}>Execute</DSButton>
            <button className="flowd-exec-chev" onClick={() => setExecMenuOpen((o) => !o)} title="Launch options">{I.chevDown}</button>
            {execMenuOpen && (
              <div className="flowd-exec-menu">
                <button onClick={() => { setExecMenuOpen(false); setTriggerOpen("event"); }}>{I.spark} On auroCX Event</button>
                <button onClick={() => { setExecMenuOpen(false); setTriggerOpen("external"); }}>{I.link} Externally</button>
                <button onClick={() => { setExecMenuOpen(false); setTriggerOpen("schedule"); }}>{I.clock} Schedule</button>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="flowd-canvas">
        <div className="flowd-canvas-inner" style={{ transform: `scale(${zoom})` }}>
          <FlowCanvasSvg nodes={nodes} />
          {nodes.map((n) => <FlowNodeCard key={n.id} n={n} trigger={n.id === "start" ? activeTrigger : null} onEdit={(node) => node.id === "start" ? setTriggerOpen("event") : setEditNode(node)} />)}
        </div>
      </div>

      <div className="flowd-toolbar">
        <DSButton variant="light" leftSection={I.plus} onClick={() => setAddOpen(true)} style={{ borderRadius: 999 }}>Node</DSButton>
        <div className="flowd-zoom">
          <button title="Zoom in" onClick={() => setZoom((z) => Math.min(1.6, +(z + 0.1).toFixed(2)))}>{I.zoomIn}</button>
          <button title="Zoom out" onClick={() => setZoom((z) => Math.max(0.5, +(z - 0.1).toFixed(2)))}>{I.zoomOut}</button>
          <button title="Fit to screen" onClick={() => setZoom(1)}>{I.expand}</button>
        </div>
      </div>

      {addOpen && <AddNodeModal onClose={() => setAddOpen(false)} onAdd={addNode} />}
      {editNode && (
        <NodeEditPanel node={editNode} toasts={toasts} onClose={() => setEditNode(null)}
          onApply={(data) => setNodes((ns) => ns.map((n) => n.id === editNode.id ? { ...n, ...data } : n))} />
      )}
      {triggerOpen && <TriggerModal initialTab={triggerOpen} toasts={toasts} onClose={() => setTriggerOpen(null)} onSave={setActiveTrigger} />}
    </div>
  );
}

window.FlowDesigner = FlowDesigner;
