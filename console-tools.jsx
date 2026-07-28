// console-tools.jsx — Tools module: installed tools gallery + catalog picker + create/configure modal

const CORE_TOOLS = [
  { id: "livechat", name: "Live Chat", icon: "chat", desc: "This is used to do agent transfer on aws connect", status: "Active", core: true },
  { id: "defresp", name: "Default Response", icon: "info", desc: "This is function which is called when none of the intent matches any other function", status: "Active", core: true, configurable: true },
  { id: "knowledge", name: "Knowledge", icon: "knowledge", desc: "This is used whenever the user asks for something the assistant is not trained to handle.", status: "Active", core: true },
  { id: "meetings", name: "Meetings", icon: "cam", desc: "Meetings allow to schedule live support sessions with experts, capturing availability, booking with the right team, and sharing recap notes.", status: "Active", core: true },
  { id: "ticketing", name: "Ticketing", icon: "tickets", desc: "This is an mcp tool which is used to create Ticketing", status: "Active", core: true },
];

const AI_TOOLS = [
  { id: "sentiment", name: "Sentiment-Analysis", icon: "satisfaction", desc: "Analyze sentiment to understand feedback.", status: "Connected" },
  { id: "lead-summary", name: "Lead-Summary", icon: "canned", desc: "Generate a concise executive summary for internal processing. Maximum: 60 words. Include: • Customer Name • Company • …", status: "Connected" },
  { id: "complaint-string", name: "complaint-string", icon: "pdf", desc: "Extract structured information from the complaint.", status: "Connected" },
  { id: "ticket-summary", name: "Ticket-Summary", icon: "canned", desc: "Summarize text into concise insights.", status: "Connected" },
  { id: "passport", name: "PassportExtraction", icon: "fields", desc: "Extract structured data efficiently.", status: "Connected" },
  { id: "payslip", name: "PayslipExtraction", icon: "fields", desc: "Extract structured employment and salary information from the last three months of payslips.", status: "Connected" },
  { id: "bankstatement", name: "BankStatementExtraction", icon: "fields", desc: "Extract financial information from the applicant's last 3 months of bank statements.", status: "Connected" },
  { id: "classification", name: "Classification-36414", icon: "widget", desc: "Classify information into categories.", status: "Connected" },
];

const API_TOOLS = [
  { id: "searchflights", name: "SearchFlights", icon: "swap", desc: "This API is used to search the flights from all over the world.", status: "Live" },
  { id: "searchhotels", name: "SearchHotels", icon: "swap", desc: "Search nearby hotels based on destination coordinates and return hotel details.", status: "Live" },
  { id: "getweather", name: "GetWeather", icon: "swap", desc: "Retrieve the current weather conditions and travel advice for a destination city.", status: "Live" },
  { id: "zipcode", name: "ZipCode", icon: "swap", desc: "Fetch the zip code details for United States using the zipcode provided", status: "Live" },
  { id: "addressverify", name: "AddressVerification", icon: "swap", desc: "Validate the customer's address using OpenStreetMap Nominatim. Verify the address exists and can be geocoded. Set…", status: "Live" },
  { id: "validateemail", name: "ValidateEmail", icon: "swap", desc: "Validate the customer's email using MailValidate. Verify format, domain, and non-disposable status. Set emailVerified to true…", status: "Live" },
  { id: "statementextraction", name: "StatementExtraction", icon: "swap", desc: "Extract financial information from the applicant's last 3 months of bank statements from the API.", status: "Live" },
];

const INTEGRATIONS = [
  { id: "salesforce", name: "SalesForce", emoji: "☁️", desc: "Enables LLMs to interact with SalesForce to create, update, search issues, manage workflows, and access CRM data securely vi…", status: "Connected" },
  { id: "calendly", name: "Calendly", emoji: "🗓️", desc: "Enables LLMs to interact with Calendly to create and manage events, set reminders, and access calendly data securely.", status: "Connected" },
  { id: "aurocx", name: "AuroCX", emoji: "🅰️", desc: "Enables LLMs to interact with AuroCX's native MCP for managing multi-agent workflows and coordinating complex tasks securely…", status: "Connected" },
  { id: "slack", name: "Slack", emoji: "💬", desc: "Enables LLMs to interact with Slack to send and receive messages, manage channels, automate workflows, respond to events, an…", status: "Connected" },
];

const CATALOG = {
  Recent: [{ id: "calendly", name: "Calendly", icon: "meeting", sub: "Schedule" }],
  Common: [
    { id: "api-tool", name: "API Tool", icon: "swap", sub: "Connect and fetch data via APIs" },
    { id: "data-store", name: "Data Store", icon: "org", sub: "Store and retrieve structured data" },
    { id: "custom-mcp", name: "Custom MCP", icon: "widget", sub: "Connect and manage MCP workflows" },
  ],
  Core: [
    { id: "aurocx-core", name: "AuroCX", icon: "spark", sub: "Connect and manage AuroCX's native MCP" },
    { id: "reports", name: "Reports", icon: "reports", sub: "View analytics and usage reports" },
    { id: "short-url", name: "Short Url", icon: "link", sub: "Generate and manage short URLs" },
    { id: "send-email", name: "Send Email", icon: "mail", sub: "Send emails from AuroCX" },
    { id: "send-text", name: "Send Text", icon: "chat", sub: "Send text messages from AuroCX" },
  ],
  "AI Tools": [
    { id: "classification", name: "Classification", icon: "widget", sub: "Classify information into categories" },
    { id: "customer-ticketing", name: "Customer Ticketing", icon: "search", sub: "Retrieve support ticket details" },
    { id: "document-extraction", name: "Document Extraction", icon: "fields", sub: "Extract structured data efficiently." },
    { id: "document-summarize", name: "Document Summarize", icon: "canned", sub: "Summarize data into concise insights" },
    { id: "text-extraction", name: "Text Extraction", icon: "pdf", sub: "Extract text into structured data." },
    { id: "text-summarize", name: "Text Summarize", icon: "canned", sub: "Summarize text into concise insights…" },
    { id: "transcription", name: "Transcription", icon: "mic", sub: "Transcribe information." },
    { id: "translation", name: "Translation", icon: "translate", sub: "Translate text across languages." },
    { id: "sentiment-analysis", name: "Sentiment Analysis", icon: "satisfaction", sub: "Analyze sentiment to understand f…" },
  ],
  AI: [{ id: "hugging-face", name: "Hugging Face", emoji: "🤗", sub: "Connect AI models and workflows" }],
  Automation: [
    { id: "zapier", emoji: "⚡", name: "Zapier", sub: "Automate cross-app workflows" },
    { id: "browserless", emoji: "◤", name: "Browserless", sub: "Automate browser workflows" },
  ],
  Content: [{ id: "notion", emoji: "N", name: "Notion", sub: "Connect and manage Notion pages" }],
  CRM: [
    { id: "salesforce-c", emoji: "☁️", name: "Salesforce", sub: "Integrate with Salesforce CRM" },
    { id: "zoho", emoji: "Ⓩ", name: "Zoho", sub: "Integrate with Zoho CRM" },
    { id: "hubspot", emoji: "🧡", name: "HubSpot", sub: "Integrate with HubSpot CRM" },
  ],
  Database: [{ id: "supabase", emoji: "⚡", name: "Supabase", sub: "Connect and manage Supabase data" }],
  "Developer Tools": [
    { id: "postman", emoji: "🚀", name: "Postman", sub: "Manage API collections and requests" },
    { id: "github", icon: "puzzle", name: "Github", sub: "Triage PRs, issues, CI, and publish fl…" },
  ],
  Events: [{ id: "calendly2", name: "Calendly", icon: "meeting", sub: "Schedule" }],
  "Project Management": [
    { id: "jira", emoji: "🔷", name: "Jira", sub: "Integrate with Jira Project Management" },
    { id: "linear", emoji: "◐", name: "Linear", sub: "Integrate with Linear Issue Tracking" },
  ],
  Messaging: [
    { id: "slack2", emoji: "💬", name: "Slack", sub: "Connect and manage Slack channels" },
    { id: "intercom", emoji: "💠", name: "Intercom", sub: "Integrate with Intercom Messaging" },
    { id: "vapi", emoji: "▲", name: "Vapi", sub: "Send and manage messages through…" },
  ],
  Payments: [{ id: "stripe", emoji: "S", name: "Stripe", sub: "Integrate with Stripe Payment System" }],
  Storage: [{ id: "box", emoji: "📦", name: "Box", sub: "Integrate with Box Cloud Storage" }],
  Web: [
    { id: "webflow", emoji: "W", name: "Webflow", sub: "AI-powered design and management" },
    { id: "apify", emoji: "🕷️", name: "Apify", sub: "Integrate with Apify Web Scraping" },
  ],
};

function ToolCard({ t, kind, onConfigure, onDelete }) {
  return (
    <div className="tlc-card">
      <div className="tlc-top">
        <span className="tlc-ico">{t.emoji ? <span className="tlc-emoji">{t.emoji}</span> : I[t.icon] || I.puzzle}</span>
        {kind === "core" && <Badge kind="muted" dot={false}>CORE</Badge>}
      </div>
      <div className="tlc-name">{t.name}</div>
      <p className="tlc-desc">{t.desc}</p>
      <div className="tlc-foot">
        <Badge kind={t.status === "Active" || t.status === "Connected" || t.status === "Live" ? "pub" : "muted"}>{t.status}</Badge>
        <div className="tlc-actions">
          {t.configurable && <button className="icon-btn" title="Configure" onClick={onConfigure}>{I.settings}</button>}
          {kind !== "core" && <button className="icon-btn" title="Edit" onClick={onConfigure}>{I.edit}</button>}
          {kind !== "core" && <button className="icon-btn danger" title="Delete" onClick={onDelete}>{I.trash}</button>}
          {kind === "integration" && <button className="icon-btn" title="Refresh">{I.refresh}</button>}
          {kind === "integration" && <button className="icon-btn" title="Workflow">{I.widget}</button>}
        </div>
      </div>
    </div>
  );
}

function ToolRow({ t, kind, onConfigure, onDelete }) {
  return (
    <div className="tlr-row">
      <span className="tlr-ico">{t.emoji ? <span className="tlc-emoji sm">{t.emoji}</span> : I[t.icon] || I.puzzle}</span>
      <div className="tlr-main">
        <div className="tlr-top"><span className="tlr-name">{t.name}</span>{kind === "core" && <Badge kind="muted" dot={false}>CORE</Badge>}</div>
        <p className="tlr-desc">{t.desc}</p>
      </div>
      <Badge kind={t.status === "Active" || t.status === "Connected" || t.status === "Live" ? "pub" : "muted"}>{t.status}</Badge>
      <div className="tlc-actions">
        {t.configurable && <button className="icon-btn" title="Configure" onClick={onConfigure}>{I.settings}</button>}
        {kind !== "core" && <button className="icon-btn" title="Edit" onClick={onConfigure}>{I.edit}</button>}
        {kind !== "core" && <button className="icon-btn danger" title="Delete" onClick={onDelete}>{I.trash}</button>}
        {kind === "integration" && <button className="icon-btn" title="Refresh">{I.refresh}</button>}
        {kind === "integration" && <button className="icon-btn" title="Workflow">{I.widget}</button>}
      </div>
    </div>
  );
}

function ToolSection({ title, desc, items, kind, view, onConfigure, onDelete }) {
  if (items.length === 0) return null;
  return (
    <div className="tls-section">
      <div className="tls-head"><h2>{title}</h2><p>{desc}</p></div>
      {view === "card" ? (
        <div className="tlc-grid">
          {items.map((t) => <ToolCard key={t.id} t={t} kind={kind} onConfigure={() => onConfigure(t)} onDelete={() => onDelete(t)} />)}
        </div>
      ) : (
        <div className="tlr-list">
          {items.map((t) => <ToolRow key={t.id} t={t} kind={kind} onConfigure={() => onConfigure(t)} onDelete={() => onDelete(t)} />)}
        </div>
      )}
    </div>
  );
}

function CatalogItem({ item, onPick }) {
  return (
    <button className="cat-item" onClick={() => onPick(item)}>
      <span className="cat-ico">{item.emoji ? <span className="tlc-emoji sm">{item.emoji}</span> : I[item.icon] || I.puzzle}</span>
      <span className="cat-text"><b>{item.name}</b><span>{item.sub}</span></span>
    </button>
  );
}

function CatalogDrawer({ onClose, onPick }) {
  const [q, setQ] = React.useState("");
  const query = q.trim().toLowerCase();
  const groups = Object.entries(CATALOG).map(([label, items]) => [label, query ? items.filter((i) => i.name.toLowerCase().includes(query)) : items]).filter(([, items]) => items.length);
  return (
    <div className="cat-overlay" onClick={onClose}>
      <div className="cat-drawer" onClick={(e) => e.stopPropagation()}>
        <div className="cat-head">
          <h3>Tools</h3>
          <button className="ac-close" onClick={onClose} aria-label="Close">{I.close}</button>
        </div>
        <div className="cat-search"><div className="search">{I.search}<input placeholder="Tools" value={q} onChange={(e) => setQ(e.target.value)} autoFocus /></div></div>
        <div className="cat-scroll">
          {groups.length === 0 && <EmptyState icon="search" title="No tools match" desc="Try a different search term." />}
          {groups.map(([label, items]) => (
            <div className="cat-group" key={label}>
              <div className="cat-label">{label.toUpperCase()}</div>
              <div className="cat-list">{items.map((it) => <CatalogItem key={it.id} item={it} onPick={onPick} />)}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function CreateToolModal({ tool, onClose, onCreate }) {
  const [name, setName] = React.useState(tool && tool.name !== "API Tool" && tool.name !== "Custom MCP" ? tool.name : "");
  const [desc, setDesc] = React.useState(tool ? tool.sub : "");
  const [url, setUrl] = React.useState("");
  const [sessionReq, setSessionReq] = React.useState(false);
  const [schemaMode, setSchemaMode] = React.useState("param");
  const [method, setMethod] = React.useState("GET");
  const [contentType, setContentType] = React.useState("json");

  return (
    <div className="ac-overlay" onClick={onClose}>
      <div className="ac-modal tool-modal" onClick={(e) => e.stopPropagation()}>
        <div className="ac-head">
          <h3>{tool ? "Configure " + tool.name : "Create Tool"}</h3>
          <button className="ac-close" onClick={onClose} aria-label="Close">{I.close}</button>
        </div>
        <div className="tool-form">
          <div className="tf-field">
            <label>Name <span className="req">*</span></label>
            <input maxLength={30} placeholder="Enter name" value={name} onChange={(e) => setName(e.target.value)} />
            <span className="tf-count">{name.length}/30</span>
          </div>
          <div className="tf-field">
            <label>Description <span className="info-i" title="Explain what this tool does and when the AI should call it">{I.info}</span> <span className="req">*</span></label>
            <textarea maxLength={200} rows={3} placeholder="Enter description" value={desc} onChange={(e) => setDesc(e.target.value)}></textarea>
            <span className="tf-count">{desc.length}/200</span>
          </div>

          <div className="tf-block">
            <h4>API Configuration</h4>
            <div className="tf-field">
              <label>API URL <span className="req">*</span></label>
              <input placeholder="https://api.example.com/endpoint" value={url} onChange={(e) => setUrl(e.target.value)} />
            </div>
            <label className="tf-check">
              <input type="checkbox" checked={sessionReq} onChange={(e) => setSessionReq(e.target.checked)} />
              <span className="box">{I.check}</span> Session Required in Body? <span className="info-i" title="Include the session ID in the request body">{I.info}</span>
            </label>

            <div className="tf-field">
              <label>Schema Configuration</label>
              <div className="tf-radios">
                <label className="tf-radio"><input type="radio" checked={schemaMode === "param"} onChange={() => setSchemaMode("param")} /><span className="rd"></span>Parameter</label>
                <label className="tf-radio"><input type="radio" checked={schemaMode === "json"} onChange={() => setSchemaMode("json")} /><span className="rd"></span>Schema JSON</label>
              </div>
            </div>

            <div className="tf-row2">
              <div className="tf-field">
                <label>HTTP Method <span className="req">*</span></label>
                <DSSelect data={[{ value: "GET", label: "GET" }, { value: "POST", label: "POST" }, { value: "PUT", label: "PUT" }, { value: "DELETE", label: "DELETE" }]} value={method} onChange={setMethod} />
              </div>
              <div className="tf-field">
                <label>Content Type <span className="req">*</span></label>
                <DSSelect data={[{ value: "json", label: "application/json" }, { value: "form", label: "form-data" }]} value={contentType} onChange={setContentType} />
              </div>
            </div>
          </div>
        </div>
        <div className="ac-foot">
          <DSButton variant="subtle" onClick={onClose}>Cancel</DSButton>
          <DSButton disabled={!name || !desc || !url} onClick={() => onCreate({ name, desc })}>{tool ? "Save" : "Create"}</DSButton>
        </div>
      </div>
    </div>
  );
}

function Tools({ onBack }) {
  const [q, setQ] = React.useState("");
  const [catalogOpen, setCatalogOpen] = React.useState(false);
  const [modalTool, setModalTool] = React.useState(null);
  const [showModal, setShowModal] = React.useState(false);
  const toasts = useToasts();
  const loading = useLoading();
  const [view, setView] = React.useState("card");

  const filterList = (items) => q ? items.filter((i) => i.name.toLowerCase().includes(q.toLowerCase())) : items;

  const openConfigure = (t) => { setModalTool(t); setShowModal(true); };
  const pickFromCatalog = (item) => { setCatalogOpen(false); setModalTool(item); setShowModal(true); };
  const handleCreate = (data) => {
    setShowModal(false);
    toasts.push({ title: modalTool && modalTool.core === undefined && modalTool.sub === undefined ? "Tool updated" : "Tool created", message: (data.name || "Tool") + " is ready to use.", color: "aurocx" });
    setModalTool(null);
  };
  const handleDelete = (t) => toasts.push({ title: "Tool removed", message: t.name + " was disconnected.", color: "red" });

  return (
    <div className="screen tls fade">
      <toasts.Stack />
      <div className="tls-topbar">
        {onBack && <button className="icon-btn" title="Back to Flow" onClick={onBack}>{I.collapse}</button>}
        <h1 className="tls-title">Tools</h1>
        <div className="search tls-search">{I.search}<input placeholder="Search tools" value={q} onChange={(e) => setQ(e.target.value)} /></div>
        <div className="view-toggle">
          <button className={view === "card" ? "active" : ""} title="Card view" onClick={() => setView("card")}>{I.dialpad}</button>
          <button className={view === "list" ? "active" : ""} title="List view" onClick={() => setView("list")}>{I.source}</button>
        </div>
        <DSButton leftSection={I.plus} onClick={() => setCatalogOpen(true)}>Tool</DSButton>
      </div>
      <div className="tls-scroll">
        {loading ? (
          <div className="tls-loading"><SkelRows rows={2} variant="card" /></div>
        ) : (
          <>
            <ToolSection title="Essentials" desc="Essential baseline capabilities for agent logic and flow management."
              items={filterList(CORE_TOOLS)} kind="core" view={view} onConfigure={openConfigure} onDelete={handleDelete} />
            <ToolSection title="AI Tools" desc="Advanced AI capabilities for enhanced agent performance."
              items={filterList(AI_TOOLS)} kind="ai" view={view} onConfigure={openConfigure} onDelete={handleDelete} />
            <ToolSection title="API Tools" desc="Custom endpoints the assistant can call to fetch or update data."
              items={filterList(API_TOOLS)} kind="api" view={view} onConfigure={openConfigure} onDelete={handleDelete} />
            <ToolSection title="Integration" desc="Native protocol servers and Model Context Protocol (MCP) handlers."
              items={filterList(INTEGRATIONS)} kind="integration" view={view} onConfigure={openConfigure} onDelete={handleDelete} />
            {q && [...CORE_TOOLS, ...AI_TOOLS, ...API_TOOLS, ...INTEGRATIONS].every((t) => !t.name.toLowerCase().includes(q.toLowerCase())) && (
              <EmptyState icon="search" title="No tools match your search" desc="Try a different name or clear the search." />
            )}
          </>
        )}
      </div>

      {catalogOpen && <CatalogDrawer onClose={() => setCatalogOpen(false)} onPick={pickFromCatalog} />}
      {showModal && <CreateToolModal tool={modalTool} onClose={() => { setShowModal(false); setModalTool(null); }} onCreate={handleCreate} />}
    </div>
  );
}

window.Tools = Tools;
