// console-settings.jsx — Settings module (nested nav + many sub-pages)

const SETTINGS_NAV = [
  { id: "channels", label: "Channels", icon: "channelPhone", group: true, children: [
    { id: "channel-text", label: "Text" },
    { id: "channel-voice", label: "Voice" },
    { id: "channel-email", label: "Email" },
    { id: "channel-whatsapp", label: "WhatsApp" },
  ] },
  { id: "livechats", label: "LiveChats", icon: "chat", group: true, children: [
    { id: "lc-planner", label: "Planner" },
    { id: "lc-autoresp", label: "Auto Responses" },
    { id: "lc-canned", label: "Canned Responses" },
  ] },
  { id: "integrations", label: "All Integrations", icon: "integrations", group: true, children: [
    { id: "int-apikey", label: "API Key" },
    { id: "int-contacts", label: "Contacts" },
    { id: "int-webhooks", label: "Webhooks" },
  ] },
  { id: "organization", label: "Organization", icon: "org" },
  { id: "department", label: "Department", icon: "dept" },
  { id: "notifications", label: "Notifications", icon: "bell" },
  { id: "languages", label: "Languages", icon: "language" },
  { id: "others", label: "Others", icon: "puzzle", group: true, children: [
    { id: "oth-widgets", label: "Widgets" },
    { id: "oth-csat", label: "Customer Satisfaction" },
    { id: "oth-email", label: "Email Settings" },
    { id: "oth-fields", label: "Custom fields" },
  ] },
];

const PAGE_TITLES = {
  "channel-text": "Text", "channel-voice": "Voice", "channel-email": "Email", "channel-whatsapp": "WhatsApp",
  "lc-planner": "Planner", "lc-autoresp": "Auto Responses", "lc-canned": "Canned Response",
  "int-apikey": "API Key", "int-contacts": "Contacts", "int-webhooks": "Webhooks",
  "organization": "Organization", "department": "Department", "notifications": "Notifications",
  "languages": "Languages", "oth-widgets": "Widgets", "oth-csat": "Customer Satisfaction",
  "oth-email": "Email Settings", "oth-fields": "Custom Fields",
};

/* ---------- sidebar ---------- */
function SettingsSidebar({ active, onSelect }) {
  const [openGroups, setOpenGroups] = React.useState({ channels: true, livechats: false, integrations: false, others: false });
  const toggle = (id) => setOpenGroups((p) => ({ ...p, [id]: !p[id] }));

  return (
    <div className="st-sidebar">
      <div className="st-sb-head"><div className="title">Settings</div></div>
      <div className="st-sb-scroll">
        {SETTINGS_NAV.map((n) => n.group ? (
          <div className="st-group" key={n.id}>
            <button className={"st-group-head" + (openGroups[n.id] ? " open" : "")} onClick={() => toggle(n.id)}>
              {I[n.icon]}<span className="lbl">{n.label}</span>{I.chevDown}
            </button>
            {openGroups[n.id] && (
              <div className="st-group-body">
                {n.children.map((c) => (
                  <button key={c.id} className={"st-leaf" + (active === c.id ? " active" : "")} onClick={() => onSelect(c.id)}>{c.label}</button>
                ))}
              </div>
            )}
          </div>
        ) : (
          <button key={n.id} className={"st-flat" + (active === n.id ? " active" : "")} onClick={() => onSelect(n.id)}>
            {I[n.icon]}<span style={{ flex: 1 }}>{n.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

/* ---------- pages ---------- */
function TextPage() {
  return (
    <div className="st-table-wrap">
      <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: 14 }}>
        <DSButton leftSection={I.plus}>New Number</DSButton>
      </div>
      <table className="st-table">
        <thead><tr><th>Number</th><th>Capabilities</th><th>Number Type</th><th>Provider</th><th>Status</th></tr></thead>
        <tbody>
          <tr>
            <td>+1 225 396 5366 <Badge kind="accent" dot={false}>DEFAULT</Badge></td>
            <td>MMS SMS</td><td>10DLC</td><td>Twilio</td><td><Badge kind="pub">Active</Badge></td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}

function ChannelConnectedCard({ name, sub, onDisconnect }) {
  return (
    <div className="st-card">
      <div className="st-card-head">
        <span className="st-card-logo">CX</span>
        <div>
          <div className="st-card-name">{name}</div>
        </div>
        <Badge kind="accent" dot={false} style={{ marginLeft: "auto" }}>DEFAULT</Badge>
      </div>
      <p>{sub}</p>
      <DSButton color="red" onClick={onDisconnect}>Disconnect</DSButton>
    </div>
  );
}

function VoicePage() {
  return <ChannelConnectedCard name="AuroCX" sub="+1 855 577 8122 is your Calling phone number." />;
}

function EmailPage() {
  return (
    <>
      <div className="st-card" style={{ marginBottom: 20 }}>
        <div className="st-card-head">
          <span className="st-card-logo">CX</span>
          <div className="st-card-name">AuroCX</div>
          <Badge kind="accent" dot={false} style={{ marginLeft: "auto" }}>DEFAULT</Badge>
        </div>
        <p>Amazon SES is now connected. You can now send and receive emails seamlessly.</p>
        <div style={{ display: "flex", gap: 10 }}>
          <DSButton variant="outline">Add Custom SMTP</DSButton>
          <DSButton variant="filled">Test</DSButton>
        </div>
      </div>
      <div className="tabs" style={{ marginBottom: 18, maxWidth: 620 }}>
        <span className="tab active">Mailbox</span><span className="tab">Sender Mail</span><span className="tab">Domain</span>
      </div>
      <p style={{ maxWidth: 700, fontSize: 13.5, color: "var(--ink-soft)", marginBottom: 16 }}>
        Automatically forward emails from other providers directly to the auroCX Inbox. Receive all your incoming emails in auroCX as tickets, and manage them through the Tickets.
      </p>
      <div style={{ display: "flex", justifyContent: "flex-end", maxWidth: 700, marginBottom: 10 }}>
        <DSButton leftSection={I.plus}>Connect Mailbox</DSButton>
      </div>
      <div className="st-table-wrap" style={{ maxWidth: 700 }}>
        <table className="st-table">
          <thead><tr><th>Email</th><th>Status</th></tr></thead>
          <tbody><tr><td colSpan="2" style={{ textAlign: "center", color: "var(--ink-faint)" }}>You haven't added any email account yet</td></tr></tbody>
        </table>
      </div>
    </>
  );
}

function WhatsAppPage() {
  return (
    <div className="st-empty" style={{ maxWidth: 620, margin: "6vh auto 0" }}>
      <div className="glyph">{I.whatsapp}</div>
      <h3>WhatsApp integration</h3>
      <p>Handle your WhatsApp conversations directly in your inbox and quickly answer your customers' questions. Less distraction with switching platforms, more productivity.</p>
      <DSButton>Integrate WhatsApp</DSButton>
    </div>
  );
}

const DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
function PlannerPage() {
  const [tab, setTab] = React.useState("schedule");
  const toasts = useToasts();
  return (
    <>
      <toasts.Stack />
      <div className="tabs" style={{ marginBottom: 20, maxWidth: 700 }}>
        <DSTabs value={tab} onChange={setTab} items={[{ value: "schedule", label: "Schedule" }, { value: "shifts", label: "Shifts" }, { value: "holidays", label: "Holidays" }]} />
      </div>
      {tab === "schedule" && (
        <>
          <p style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 15, color: "var(--accent-strong)", marginBottom: 14 }}>Add your organization schedule for the week</p>
          {DAYS.map((d) => (
            <div className="st-planner-row" key={d}>
              <div className="day">{d}</div>
              <div><label>Start time</label><DSSelect data={[{ value: "12:00 AM", label: "12:00 AM" }]} value="12:00 AM" onChange={() => {}} /></div>
              <div><label>End time</label><DSSelect data={[{ value: "11:59 PM", label: "11:59 PM" }]} value="11:59 PM" onChange={() => {}} /></div>
              <label className="st-checkbox-lbl"><input type="checkbox" />Day off</label>
            </div>
          ))}
          <div style={{ display: "flex", gap: 10, marginTop: 18 }}>
            <DSButton onClick={() => toasts.push({ title: "Schedule saved", color: "aurocx" })}>Save</DSButton>
            <DSButton variant="outline">Reset</DSButton>
          </div>
        </>
      )}
      {tab === "shifts" && (
        <div className="st-table-wrap" style={{ maxWidth: 900 }}>
          <table className="st-table">
            <thead><tr><th>Day</th><th>Operating Hours</th><th></th></tr></thead>
            <tbody>
              {DAYS.map((d, i) => (
                <tr key={d}><td>{d.toUpperCase()}</td><td>12 AM - 11:59 PM {i === 1 && <Badge kind="accent" dot={false} style={{ marginLeft: 10 }}>1 Shift</Badge>}</td><td><DSButton size="sm" variant="outline">+ Shift</DSButton></td></tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {tab === "holidays" && (
        <div className="st-empty">
          <div className="glyph">{I.meeting}</div>
          <h3>Start planning your holidays</h3>
          <p>Add your organization holiday now</p>
          <DSButton leftSection={I.plus}>Holiday</DSButton>
        </div>
      )}
    </>
  );
}

const AUTORESP = [
  { title: "Business Off Hours and Weekly Off's", body: "Thank you for reaching out to us. We are currently outside of our office hours. We will get back to you as soon as we are back.", count: "127/500" },
  { title: "Waiting for agents to connect", body: "Our support agents are currently busy. Please bear with us by staying on the line or feel free to reach out to us at a later time. We appreciate your patience!", count: "160/500" },
  { title: "Agents are unavailable", body: "Thank you for reaching out to us. Our support team is currently unavailable or busy. They will be reaching out to you at the earliest.", count: "134/500" },
  { title: "Agents are busy", body: "Our support agents are currently a bit busier than usual, We'll get back to you as soon as possible.", count: "100/500" },
  { title: "Transferring to agents", body: "We are transferring you to one of our support agent. They will be with you shortly to assist with your query.", count: "109/500" },
  { title: "Holiday", body: "Thanks for reaching out! Our team is currently on a holiday break and will get back to you once we're back. We appreciate your patience!", count: "112/500" },
];
function AutoRespPage() {
  return (
    <>
      {AUTORESP.map((a) => (
        <div className="st-autoresp-card" key={a.title}>
          <h4>{a.title}</h4>
          <div className="body">{a.body}</div>
          <div className="foot">
            <span>{a.count}</span>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <DSSelect data={[{ value: "en", label: "English" }]} value="en" onChange={() => {}} />
              <button className="icon-btn" title="Edit">{I.edit}</button>
            </div>
          </div>
        </div>
      ))}
    </>
  );
}

const CANNED = [
  { msg: "Hello there {{Attributes.customerName}}!!!!!!!", tags: ["#hi"], time: "07/15/2024 - 04:44 AM" },
  { msg: "Hello there {{Attributes.customerName}}! What's going on in your life???", tags: ["#Hello", "#Life"], time: "07/15/2024 - 04:09 AM" },
  { msg: "Hello there {{Attributes.customerName}}! How can I help you today???", tags: ["#GREETING1"], time: "07/10/2024 - 01:35 PM" },
  { msg: "Hello there, {{Attributes.customerName}}! I am so happy to connect with you and so nice to meet you! How are you today?", tags: ["#GREETING2"], time: "07/10/2024 - 01:35 PM" },
  { msg: "Good Morning {{Attributes.customerName}}, how can I help?", tags: ["#GREETING3"], time: "07/10/2024 - 01:35 PM" },
  { msg: "{{Attributes.customerName}}! How can I assist you today?", tags: ["#GREETING4"], time: "07/10/2024 - 01:35 PM" },
];
function CannedPage() {
  const toasts = useToasts();
  return (
    <>
      <toasts.Stack />
      <div style={{ display: "flex", gap: 12, marginBottom: 16, maxWidth: 900 }}>
        <div className="search" style={{ flex: 1 }}>{I.search}<input placeholder="Tags" /></div>
        <DSButton leftSection={I.plus}>New</DSButton>
      </div>
      <div className="st-table-wrap" style={{ maxWidth: 900 }}>
        <table className="st-table">
          <thead><tr><th>Message</th><th style={{ width: 170 }}>Updated At</th><th style={{ width: 90 }}></th></tr></thead>
          <tbody>
            {CANNED.map((c, i) => (
              <tr key={i}>
                <td>
                  <div>{c.msg}</div>
                  <div style={{ display: "flex", gap: 6, marginTop: 8 }}>
                    {c.tags.map((t) => <Badge key={t} kind="muted" dot={false}>{t}</Badge>)}
                  </div>
                </td>
                <td style={{ color: "var(--ink-faint)" }}>{c.time}</td>
                <td>
                  <div style={{ display: "flex", gap: 4 }}>
                    <button className="icon-btn" title="Edit">{I.edit}</button>
                    <button className="icon-btn" title="Delete" onClick={() => toasts.push({ title: "Canned response deleted", color: "red" })}>{I.userX}</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

function ApiKeyPage() {
  const toasts = useToasts();
  return (
    <>
      <toasts.Stack />
      <div className="st-card">
        <p style={{ marginBottom: 14 }}>Use this key to authenticate requests to the auroCX API from your own systems.</p>
        <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
          <code style={{ flex: 1, background: "var(--surface-3)", padding: "10px 13px", borderRadius: "var(--radius-md)", fontSize: 12.5, color: "var(--ink-soft)" }}>1FKACN••••••••••••••••••••</code>
          <button className="icon-btn" title="Copy" onClick={() => toasts.push({ title: "API key copied", color: "aurocx" })}>{I.copy}</button>
          <DSButton variant="outline">Regenerate</DSButton>
        </div>
      </div>
    </>
  );
}

const CONTACT_SOURCES = [
  { name: "Salesforce", sub: "Import your contacts from Salesforce CRM", action: "Connect" },
  { name: "Zoho", sub: "Import your contacts from Zoho CRM", action: "Connect" },
  { name: "Other Applications", sub: "Our smart wizard will help you to import contacts from any of your application", action: "Connect" },
  { name: "Files", sub: "Last synced at 06/12/2024 - 05:58 AM", action: "Upload File" },
];
function ContactsPage() {
  return (
    <>
      {CONTACT_SOURCES.map((c) => (
        <div className="st-int-row" key={c.name}>
          <span className="st-int-ico">{c.name[0]}</span>
          <div className="it"><b>{c.name}</b><span>{c.sub}</span></div>
          <DSButton>{c.action}</DSButton>
        </div>
      ))}
    </>
  );
}

const WEBHOOK_EVENTS = ["Ticket Events", "Meeting Events", "Notes Events", "Conversation", "Feedback"];
function WebhooksPage() {
  return (
    <div className="st-table-wrap" style={{ maxWidth: 900 }}>
      <table className="st-table">
        <thead><tr><th>Event</th><th style={{ width: 160 }}></th></tr></thead>
        <tbody>
          {WEBHOOK_EVENTS.map((e) => (
            <tr key={e}><td>{e}</td><td><DSButton size="sm" variant="outline" leftSection={I.plus}>Webhook</DSButton></td></tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function OrganizationPage() {
  const [tab, setTab] = React.useState("active");
  const [modalOpen, setModalOpen] = React.useState(false);
  const toasts = useToasts();
  return (
    <>
      <toasts.Stack />
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16, maxWidth: 900 }}>
        <DSTabs value={tab} onChange={setTab} items={[{ value: "active", label: "Active", count: 1 }, { value: "inactive", label: "Inactive" }]} />
        <DSButton leftSection={I.plus} onClick={() => setModalOpen(true)}>Organization</DSButton>
      </div>
      <div className="st-table-wrap" style={{ maxWidth: 900 }}>
        <table className="st-table">
          <thead><tr><th>Name</th><th>Description</th><th>Domain</th><th>Updated At</th><th></th></tr></thead>
          <tbody>
            {tab === "active" ? (
              <tr>
                <td>{React.cloneElement(I.org, { style: { width: 16, height: 16, marginRight: 6, verticalAlign: "-3px" } })} Aurionpro</td><td>--</td>
                <td><a href="#" style={{ color: "var(--accent-strong)" }}>https://www.aurionpro.com</a></td>
                <td>07/06/2026 - 04:02 PM</td>
                <td><button className="row-more">{I.more}</button></td>
              </tr>
            ) : (
              <tr><td colSpan="5" style={{ textAlign: "center", color: "var(--ink-faint)" }}>No inactive organizations</td></tr>
            )}
          </tbody>
        </table>
      </div>
      <DSModal opened={modalOpen} onClose={() => setModalOpen(false)} title="Add organization"
        footer={<><DSButton variant="subtle" onClick={() => setModalOpen(false)}>Cancel</DSButton><DSButton onClick={() => { setModalOpen(false); toasts.push({ title: "Organization added", color: "aurocx" }); }}>Save</DSButton></>}>
        <div className="st-field"><label>Name</label><input type="text" placeholder="Organization name" /></div>
        <div className="st-field"><label>Domain</label><input type="text" placeholder="https://example.com" /></div>
      </DSModal>
    </>
  );
}

const DEPARTMENTS = [
  { name: "Marketing", desc: "All marketing related request will be done by this department.", updated: "02/19/2026 - 05:32 PM" },
  { name: "Sales", desc: "All sales requests will be routed to this department.", updated: "02/19/2026 - 05:31 PM" },
  { name: "General Support", desc: "This is the default department, created automatically. You can modify or assign a new default anytime.", updated: "10/03/2025 - 11:51 AM", isDefault: true },
];
function DepartmentPage() {
  const [tab, setTab] = React.useState("active");
  return (
    <>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16, maxWidth: 900 }}>
        <DSTabs value={tab} onChange={setTab} items={[{ value: "active", label: "Active", count: 3 }, { value: "inactive", label: "Inactive" }]} />
        <DSButton leftSection={I.plus}>Department</DSButton>
      </div>
      <div className="st-table-wrap" style={{ maxWidth: 900 }}>
        <table className="st-table">
          <thead><tr><th>Name</th><th>Description</th><th>Updated At</th><th></th></tr></thead>
          <tbody>
            {DEPARTMENTS.map((d) => (
              <tr key={d.name}>
                <td>{React.cloneElement(I.dept, { style: { width: 16, height: 16, marginRight: 6, verticalAlign: "-3px" } })} {d.name}{d.isDefault && <Badge kind="accent" dot={false} style={{ marginLeft: 8 }}>DEFAULT</Badge>}</td>
                <td style={{ maxWidth: 340 }}>{d.desc}</td>
                <td>{d.updated}</td>
                <td><button className="row-more">{I.more}</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

const NOTIF_ROWS = [
  { title: "Created", desc: "Triggered when a new ticket is created." },
  { title: "Assigned", desc: "Triggered when ticket ownership changes to another user." },
  { title: "Tagged", desc: "Triggered when an user is mentioned in a ticket comment." },
  { title: "Status Changed", desc: "Triggered when the ticket status is updated." },
  { title: "Priority Changed", desc: "Triggered when the ticket priority is updated." },
];
function NotificationsPage() {
  const [tab, setTab] = React.useState("ticket");
  const [role, setRole] = React.useState("users");
  const toasts = useToasts();
  return (
    <>
      <toasts.Stack />
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 18, maxWidth: 1000 }}>
        <DSTabs value={tab} onChange={setTab} items={[{ value: "ticket", label: "Ticket" }, { value: "meeting", label: "Meeting" }, { value: "notes", label: "Notes" }, { value: "conversation", label: "Conversation" }, { value: "feedback", label: "Feedback" }]} />
        <DSSelect label="Role" data={[{ value: "users", label: "Users" }, { value: "admins", label: "Admins" }]} value={role} onChange={setRole} />
      </div>
      <div className="st-table-wrap" style={{ maxWidth: 1000 }}>
        <table className="st-table">
          <thead><tr><th>Notification Type</th><th style={{ width: 100, textAlign: "center" }}>Email</th><th style={{ width: 100, textAlign: "center" }}>Text</th></tr></thead>
          <tbody>
            {NOTIF_ROWS.map((n) => (
              <tr key={n.title}>
                <td><b>{n.title}</b><div style={{ fontSize: 12.5, color: "var(--ink-faint)", marginTop: 3 }}>{n.desc}</div></td>
                <td style={{ textAlign: "center" }}><input type="checkbox" /></td>
                <td style={{ textAlign: "center" }}><input type="checkbox" /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div style={{ display: "flex", gap: 10, marginTop: 16 }}>
        <DSButton onClick={() => toasts.push({ title: "Notification preferences saved", color: "aurocx" })}>Save</DSButton>
        <DSButton variant="outline">Reset</DSButton>
      </div>
    </>
  );
}

function LanguagesPage() {
  const [langs, setLangs] = React.useState(["French", "Spanish"]);
  const toasts = useToasts();
  return (
    <>
      <toasts.Stack />
      <div className="st-card" style={{ maxWidth: 620, marginBottom: 20 }}>
        <div className="section-head" style={{ marginBottom: 6 }}>
          <h4 style={{ display: "flex", alignItems: "center", gap: 9 }}>
            <span style={{ width: 18, height: 18, display: "inline-flex", color: "var(--accent-strong)" }}>{I.globe}</span>
            Your default language
          </h4>
        </div>
        <p style={{ marginBottom: 0 }}>This is the primary language your workspace and auto-responses use.</p>
        <div style={{ display: "inline-flex", alignItems: "center", gap: 9, marginTop: 4 }}>
          <Badge kind="accent" dot={false}>English</Badge>
        </div>
      </div>

      <div className="st-card" style={{ maxWidth: 620 }}>
        <div className="section-head" style={{ marginBottom: 6 }}>
          <h4 style={{ display: "flex", alignItems: "center", gap: 9 }}>
            <span style={{ width: 18, height: 18, display: "inline-flex", color: "var(--accent-strong)" }}>{I.language}</span>
            Other supported languages
          </h4>
        </div>
        <p>Customers can switch conversations into any of these languages; auroCX auto-translates on the fly.</p>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 18 }}>
          {langs.map((l) => (
            <span className="st-lang-chip" key={l}>{l}<button onClick={() => setLangs(langs.filter((x) => x !== l))}>✕</button></span>
          ))}
          {langs.length === 0 && <span style={{ fontSize: 13, color: "var(--ink-ghost)" }}>No additional languages added yet.</span>}
        </div>
        <DSButton onClick={() => toasts.push({ title: "Languages saved", color: "aurocx" })}>Save</DSButton>
      </div>
    </>
  );
}

function WidgetsPage() {
  const [tab, setTab] = React.useState("livechats");
  const toasts = useToasts();
  return (
    <>
      <toasts.Stack />
      <div className="tabs" style={{ marginBottom: 20, maxWidth: 700 }}>
        <DSTabs value={tab} onChange={setTab} items={[{ value: "livechats", label: "LiveChats" }, { value: "coassist", label: "Co-Assist" }]} />
      </div>
      <p style={{ fontWeight: 700, color: "var(--ink)", marginBottom: 16 }}>Show agent chat on your website</p>
      <p style={{ fontWeight: 700, fontSize: 13, color: "var(--ink-soft)", marginBottom: 10 }}>Steps to add agent chat manually</p>
      <p style={{ fontSize: 13, marginBottom: 10 }}>① Copy and paste this code before the closing &lt;/body&gt; tag on top of your application.</p>
      <div className="st-widget-code">
        <button className="icon-btn ghost copy" title="Copy" onClick={() => toasts.push({ title: "Code copied to clipboard", color: "aurocx" })} style={{ color: "#e6edf3" }}>{I.copy}</button>
        {"<!-- Start of AuroCX code -->\n<script\n  src=\"https://d3456o84k58z8b.cloudfront.net/assets/aurocx.js\"\n  data-aurocx-apikey=\"1FKACN********************\"\n></script>\n<!-- End of AuroCX code -->"}
      </div>
      <p style={{ fontSize: 13, margin: "18px 0 10px" }}>② Add the website URL where you would like to integrate the agent chat widget.</p>
      <div style={{ display: "flex", gap: 10, maxWidth: 500 }}>
        <input type="text" placeholder="Enter URL" style={{ flex: 1, height: 40, borderRadius: "var(--radius-md)", border: "1.5px solid var(--line)", padding: "0 13px", background: "var(--surface)" }} />
        <DSButton leftSection={I.plus} />
      </div>
      <p style={{ fontSize: 13, marginTop: 16 }}>③ Reload your application. The agent widget should now appear on the application at right bottom.</p>
    </>
  );
}

function CsatPage() {
  const toasts = useToasts();
  return (
    <>
      <toasts.Stack />
      <div className="st-split">
        <div className="st-card">
          <div className="section-head" style={{ marginBottom: 14 }}><h4>Feedback prompt</h4></div>
          <div className="st-field">
            <label>After ticket is closed request for feedback *</label>
            <DSSelect data={[{ value: "immediate", label: "Ticket closed immediately" }]} value="immediate" onChange={() => {}} />
          </div>
          <div className="st-field">
            <label>Feedback Title *</label>
            <textarea rows="2" defaultValue="Your feedback matters! Help us make the auroCX ticketing system even better by sharing your thoughts and suggestions." />
            <div className="count">119/150</div>
          </div>
          <div className="st-field">
            <label>Feedback Body *</label>
            <textarea rows="2" defaultValue="How would you rate the support you received?" />
            <div className="count">44/150</div>
          </div>
          <div style={{ display: "flex", gap: 10, paddingTop: 4, borderTop: "1px solid var(--line-soft)", marginTop: 4 }}>
            <DSButton onClick={() => toasts.push({ title: "Feedback settings saved", color: "aurocx" })}>Save</DSButton>
            <DSButton variant="outline">Reset</DSButton>
          </div>
        </div>
        <div>
          <div className="section-head" style={{ marginBottom: 10 }}><h4 style={{ fontSize: 12.5, color: "var(--ink-faint)", textTransform: "uppercase", letterSpacing: "0.04em" }}>Live Preview</h4></div>
          <div className="st-preview-panel">
          <div className="st-preview-hero">
            <div className="logo" style={{ fontSize: 14, marginBottom: 12 }}>Your feedback matters! Help us make the auroCX ticketing system even better by sharing your thoughts and suggestions.</div>
            <div style={{ fontSize: 13, color: "rgba(255,255,255,0.85)", marginBottom: 14 }}>How would you rate the support you received?</div>
            <div style={{ display: "flex", justifyContent: "center", gap: 20 }}>
              <span style={{ color: "#fff", width: 26, height: 26, display: "inline-flex" }}>{I.thumbUp}</span><span style={{ color: "#fff", width: 26, height: 26, display: "inline-flex" }}>{I.thumbDown}</span>
            </div>
          </div>
          <div className="st-preview-body">
            <div style={{ fontSize: 12.5, color: "var(--ink-faint)", marginBottom: 8 }}>Share your feedback below and help us improve!</div>
            <div style={{ height: 70, borderRadius: "var(--radius-md)", background: "var(--surface-3)", marginBottom: 14 }}></div>
            <DSButton style={{ width: "100%" }}>Submit</DSButton>
          </div>
        </div>
        </div>
      </div>
    </>
  );
}

function EmailBrandingPage() {
  const [tab, setTab] = React.useState("appearance");
  const toasts = useToasts();
  return (
    <>
      <toasts.Stack />
      <div className="tabs" style={{ marginBottom: 22, maxWidth: 1100 }}>
        <DSTabs value={tab} onChange={setTab} items={[{ value: "appearance", label: "Appearance" }, { value: "templates", label: "Templates" }]} />
      </div>
      {tab === "appearance" ? (
        <div className="st-split" style={{ maxWidth: 1100 }}>
          <div className="st-card">
            <div className="section-head" style={{ marginBottom: 14 }}><h4>Branding</h4></div>
            <div className="st-field"><label>Company Logo</label>
              <div style={{ width: 220, height: 130, borderRadius: "var(--radius-md)", border: "1.5px solid var(--line)", background: "var(--surface-2)", display: "grid", placeItems: "center", fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 20, color: "var(--ink)" }}>Aurionpro</div>
            </div>
            <div className="st-field"><label>Background Color</label>
              <div style={{ display: "flex", alignItems: "center", gap: 10, height: 40, padding: "0 13px", border: "1.5px solid var(--line)", borderRadius: "var(--radius-md)", background: "var(--surface-2)", maxWidth: 200 }}>
                <span style={{ width: 20, height: 20, borderRadius: "50%", background: "#038f8a", flex: "none" }}></span>
                <span style={{ fontSize: 13.5, color: "var(--ink)", fontWeight: 600 }}>#038f8a</span>
              </div>
            </div>
            <div className="st-field"><label>Hero Text</label><input type="text" placeholder="Add hero text" /></div>

            <div className="section-head" style={{ margin: "22px 0 14px", paddingTop: 18, borderTop: "1px solid var(--line-soft)" }}><h4>Site Links</h4></div>
            <div style={{ display: "flex", gap: 10, marginBottom: 12 }}>
              <input type="text" defaultValue="Aurionpro" placeholder="Name" style={{ flex: 1 }} />
              <input type="text" defaultValue="https://www.aurionpro.com" placeholder="URL" style={{ flex: 1.4 }} />
            </div>
            <DSButton variant="outline" leftSection={I.plus} size="sm">Add Link</DSButton>

            <div style={{ display: "flex", gap: 10, marginTop: 24, paddingTop: 18, borderTop: "1px solid var(--line-soft)" }}>
              <DSButton onClick={() => toasts.push({ title: "Email branding saved", color: "aurocx" })}>Save</DSButton>
              <DSButton variant="outline">Reset</DSButton>
            </div>
          </div>

          <div>
            <div className="section-head" style={{ marginBottom: 10 }}><h4 style={{ fontSize: 12.5, color: "var(--ink-faint)", textTransform: "uppercase", letterSpacing: "0.04em" }}>Live Preview</h4></div>
            <div className="st-preview-panel" style={{ border: "1px solid var(--line)" }}>
              <div className="st-preview-hero" style={{ background: "#038f8a" }}>
                <div className="logo">auro<span style={{ background: "#fff", color: "#0f8390", padding: "1px 8px", borderRadius: 7, fontWeight: 800, marginLeft: 2 }}>CX</span></div>
              </div>
              <div className="st-preview-body">
                {[...Array(9)].map((_, i) => <div className={"sk " + (i % 3 === 0 ? "w60" : i % 3 === 1 ? "w80" : "w40")} key={i}></div>)}
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="st-empty" style={{ maxWidth: 620 }}>
          <div className="glyph">{I.mail}</div>
          <h3>No custom templates yet</h3>
          <p>Design reusable email templates for tickets, notifications, and receipts.</p>
          <DSButton leftSection={I.plus}>Template</DSButton>
        </div>
      )}
    </>
  );
}

const CUSTOM_FIELDS = { contact: [{ name: "City", type: "Text" }, { name: "DOB", type: "Date" }], organization: [], ticket: [] };
function CustomFieldsPage() {
  const [tab, setTab] = React.useState("contact");
  const rows = CUSTOM_FIELDS[tab];
  return (
    <>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 18, maxWidth: 800 }}>
        <DSTabs value={tab} onChange={setTab} items={[{ value: "contact", label: "Contact" }, { value: "organization", label: "Organization" }, { value: "ticket", label: "Ticket" }]} />
        {rows.length > 0 && <DSButton leftSection={I.plus}>Field</DSButton>}
      </div>
      {rows.length === 0 ? (
        <div className="st-empty">
          <div className="glyph">{I.puzzle}</div>
          <h3>Start creating custom {tab} fields</h3>
          <p>Enhance your {tab} profiles with custom data fields</p>
          <DSButton leftSection={I.plus}>Field</DSButton>
        </div>
      ) : (
        <div className="st-table-wrap" style={{ maxWidth: 800 }}>
          <table className="st-table">
            <thead><tr><th>Name</th><th>Type</th><th></th></tr></thead>
            <tbody>
              {rows.map((f) => <tr key={f.name}><td>{f.name}</td><td>{f.type}</td><td><button className="icon-btn" title="Edit">{I.edit}</button></td></tr>)}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}

const PAGE_MAP = {
  "channel-text": TextPage, "channel-voice": VoicePage, "channel-email": EmailPage, "channel-whatsapp": WhatsAppPage,
  "lc-planner": PlannerPage, "lc-autoresp": AutoRespPage, "lc-canned": CannedPage,
  "int-apikey": ApiKeyPage, "int-contacts": ContactsPage, "int-webhooks": WebhooksPage,
  "organization": OrganizationPage, "department": DepartmentPage, "notifications": NotificationsPage,
  "languages": LanguagesPage, "oth-widgets": WidgetsPage, "oth-csat": CsatPage, "oth-email": EmailBrandingPage, "oth-fields": CustomFieldsPage,
};

function Settings() {
  const [active, setActive] = React.useState("channel-text");
  const Page = PAGE_MAP[active] || TextPage;

  return (
    <div className="screen st fade">
      <SettingsSidebar active={active} onSelect={setActive} />
      <div className="st-main">
        <div className="st-topbar">
          <button className="icon-btn" title="Collapse">{I.collapse}</button>
          <h2>{PAGE_TITLES[active]}</h2>
          <span className="st-online"><span className="dot" style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--ok)" }}></span>Go Online</span>
          <Avatar name="Raj Biyani" size={34} fontSize={12} />
          <button className="icon-btn" title="More">{I.chevDown}</button>
        </div>
        <div className="st-content"><Page /></div>
      </div>
    </div>
  );
}

window.Settings = Settings;
