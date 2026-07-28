// console-tickets.jsx — Tickets screen

const FILTERS = [
  { id: "inbox", label: "Inbox", icon: "inbox", count: 28 },
  { id: "unassigned", label: "Unassigned", icon: "userX", count: 24 },
  { id: "high", label: "High Priority", icon: "flag", count: 6 },
  { id: "closed", label: "Closed", icon: "check", count: 102 },
  { id: "leads", label: "Leads", icon: "leads", count: 9 },
];
const FILTER_GROUPS = [
  { label: "Source", icon: "source" },
  { label: "Department", icon: "dept" },
  { label: "Organization", icon: "org" },
  { label: "Status", icon: "toggle" },
  { label: "Assignee", icon: "assignee" },
];

const TICKETS = [
  { id: "#130", subj: "Auto-Created · Agents offline", time: "05/04/2026 · 03:31 PM", assignee: "Raj Biyani", status: "open", auto: true },
  { id: "#129", subj: "Chat from: sachin jesukamoorthi", time: "04/14/2026 · 10:06 PM", assignee: null, status: "open" },
  { id: "#128", subj: "Chat from: Yash Bavra", time: "03/16/2026 · 05:14 PM", assignee: null, status: "open" },
  { id: "#127", subj: "Chat from: Yash Bavra", time: "03/16/2026 · 05:06 PM", assignee: null, status: "open" },
  { id: "#126", subj: "Chat from: Yash Bavra", time: "03/16/2026 · 04:50 PM", assignee: null, status: "open" },
  { id: "#125", subj: "Chat from: Yash Bavra", time: "03/16/2026 · 04:34 PM", assignee: null, status: "open" },
  { id: "#124", subj: "Chat from: soham@yopmail.com", time: "03/16/2026 · 04:33 PM", assignee: null, status: "open" },
  { id: "#123", subj: "Chat from: yash.bavra@uog.com", time: "03/16/2026 · 04:21 PM", assignee: null, status: "open" },
  { id: "#122", subj: "Auto-Created · Agents offline", time: "02/26/2026 · 04:23 AM", assignee: null, status: "open", auto: true },
  { id: "#121", subj: "Chat from: sachin jesukamoorthi", time: "02/19/2026 · 10:32 PM", assignee: null, status: "open" },
];

function Tickets() {
  const [filter, setFilter] = React.useState("inbox");
  const [active, setActive] = React.useState(0);
  const [status, setStatus] = React.useState("open");
  const [priority, setPriority] = React.useState("high");
  const [dept, setDept] = React.useState("general");
  const [deleteOpen, setDeleteOpen] = React.useState(false);
  const toasts = useToasts();
  const loading = useLoading();
  const t = TICKETS[active];

  return (
    <div className="screen tk fade">
      <toasts.Stack />
      {/* filter rail */}
      <div className="filter-rail">
        <div className="panel-head" style={{ borderBottom: "1px solid var(--line)", paddingBottom: 18 }}>
          <span className="panel-title">Tickets</span>
        </div>
        <div className="filter-scroll">
          {FILTERS.map((f) => (
            <button key={f.id} className={"filter-item" + (filter === f.id ? " active" : "")} onClick={() => setFilter(f.id)}>
              {I[f.icon]}<span>{f.label}</span><span className="ct">{f.count}</span>
            </button>
          ))}
          <div className="filter-or">or filter by</div>
          {FILTER_GROUPS.map((g) => (
            <button key={g.label} className="filter-group">
              <span className="lead">{I[g.icon]}</span><span className="lbl">{g.label}</span>{I.chevDown}
            </button>
          ))}
        </div>
      </div>

      {/* ticket list */}
      <div className="panel" style={{ background: "var(--surface)" }}>
        <div className="panel-head" style={{ paddingBottom: 14, borderBottom: "1px solid var(--line)" }}>
          <span className="panel-title sm">Inbox</span>
          <DSButton size="sm" leftSection={I.plus} onClick={() => toasts.push({ title: "Ticket created", message: "A new blank ticket was added to Inbox.", color: "aurocx" })}>New</DSButton>
        </div>
        <div className="toolbar" style={{ paddingBottom: 10 }}>
          <DSIconButton title="Switch view" onClick={() => {}}>{I.swap}</DSIconButton>
          <div className="search">{I.search}<input placeholder="Search by subject" /></div>
        </div>
        <div className="tk-list">
          {loading ? <SkelRows rows={7} variant="card" /> : <>
          {TICKETS.length === 0 && <EmptyState icon="tickets" title="No tickets here" desc="When customers reach out or agents raise issues, tickets land in this queue." action="New ticket" onAction={() => toasts.push({ title: "Ticket created", message: "A new blank ticket was added to Inbox.", color: "aurocx" })} />}
          {TICKETS.map((tk, i) => (
            <button key={tk.id} className={"ticket-card" + (i === active ? " active" : "")} onClick={() => setActive(i)}>
              <div className="tc-top">
                <span className="tc-id">{tk.id}</span>
                <span className="tc-subj">{tk.subj}</span>
                <Badge kind="open">Open</Badge>
              </div>
              <div className="tc-bot">
                <span className="tc-time">{tk.time}</span>
                {tk.assignee
                  ? <span className="tc-assignee"><Avatar name={tk.assignee} size={18} fontSize={8} />{tk.assignee}</span>
                  : <span className="tc-assignee" style={{ color: "var(--ink-ghost)" }}>Unassigned</span>}
              </div>
            </button>
          ))}
          </>}
        </div>
      </div>

      {/* ticket detail */}
      <div className="tk-detail">
        <div className="tk-detail-head">
          <div className="row1">
            <span className="tid">{t.id}</span>
            <span className="tt">{t.subj}</span>
            <button className="icon-btn" title="Edit">{I.edit}</button>
            <DSMenu align="end" trigger={<span className="icon-btn" style={{ marginLeft: "auto" }} title="More">{I.collapseR}</span>}
              items={[
                { label: "Reassign ticket", icon: I.assignee },
                { label: "Change priority", icon: I.flag },
                { divider: true },
                { label: "Delete ticket", color: "red", icon: I.more, onClick: () => setDeleteOpen(true) },
              ]} />
          </div>
          <div className="row2">
            <span><Badge kind="accent" dot={false}>SMS</Badge></span>
            <span className="sep"></span>
            <span>{t.time}</span>
            <span className="sep"></span>
            <Badge kind="open">Open</Badge>
          </div>
        </div>

        {t.auto && (
          <div className="tk-banner">{I.info} This ticket was auto-generated when all agents were offline.</div>
        )}

        <div className="tk-conv">
          <div className="msg in">
            <Avatar name="Amanda White" size={34} />
            <div className="body">
              <div className="top"><span className="nm">Amanda White</span><span className="tm">05/04 03:31 PM</span></div>
              <div className="bubble">Hey can you resolve the printer issue</div>
              <div className="via">{I.chat} via Text</div>
            </div>
          </div>
        </div>

        <div className="note-composer">
          <div className="note-bar">
            <span className="seg">{I.edit} Internal Note {I.chevDown}</span>
            <span className="divider-v"></span>
            <button className="fmt" title="Bold">{I.bold}</button>
            <button className="fmt" title="Italic">{I.italic}</button>
            <button className="fmt" title="Underline">{I.underline}</button>
            <button className="fmt" title="List">{I.listUl}</button>
            <button className="fmt" title="Link">{I.link}</button>
          </div>
          <div className="note-area">
            <textarea rows="2" placeholder="Add an internal note for your team…"></textarea>
            <button className="send-btn" title="Send">{I.send}</button>
          </div>
        </div>
      </div>

      {/* right details */}
      <div className="detail">
        <div className="detail-scroll">
          <div className="section">
            <div className="section-head"><h4>Contact Details</h4></div>
            <div className="kv"><span className="k">Name</span><span className="v">Amanda White</span></div>
            <div className="kv"><span className="k">Email</span><span className="v link">amanda.white1225@…</span></div>
            <div className="kv"><span className="k">Mobile</span><span className="v">+91 84540 58979</span></div>
            <div className="kv"><span className="k">Phone</span><span className="v">—</span></div>
          </div>

          <div className="section">
            <div className="section-head"><h4>Ticket Details</h4></div>
            <div className="field-row"><span className="fk">Status</span><DSSelect tone={status === "open" ? "open-v" : undefined} data={[{ value: "open", label: "Open" }, { value: "pending", label: "Pending" }, { value: "closed", label: "Closed" }]} value={status} onChange={setStatus} /></div>
            <div className="kv"><span className="k">Open Since</span><span className="v">41d 5h 39m</span></div>
            <div className="kv"><span className="k">Source</span><span className="v">SMS</span></div>
            <div className="field-row"><span className="fk">Priority</span><DSSelect tone={priority === "high" ? "high-v" : undefined} data={[{ value: "low", label: "Low" }, { value: "medium", label: "Medium" }, { value: "high", label: "High" }]} value={priority} onChange={setPriority} /></div>
            <div className="field-row"><span className="fk">Department</span><DSSelect data={[{ value: "general", label: "General Support" }, { value: "sales", label: "Sales" }, { value: "marketing", label: "Marketing" }]} value={dept} onChange={setDept} /></div>
          </div>

          <div className="section" style={{ borderBottom: "none" }}>
            <div className="section-head"><h4>Assignment</h4></div>
            <div className="contact-line">
              <Avatar name="Raj Biyani" size={32} fontSize={12} />
              <div className="ct"><div className="lbl">Assigned to</div><div className="val">Raj Biyani</div></div>
            </div>
            <div className="kv"><span className="k">Assigned by</span><span className="v">Raj Biyani</span></div>
          </div>
        </div>
      </div>

      <DSModal opened={deleteOpen} onClose={() => setDeleteOpen(false)} title="Delete this ticket?"
        footer={<>
          <DSButton variant="subtle" onClick={() => setDeleteOpen(false)}>Cancel</DSButton>
          <DSButton color="red" variant="filled" onClick={() => { setDeleteOpen(false); toasts.push({ title: "Ticket deleted", message: t.id + " was permanently removed.", color: "red" }); }}>Delete</DSButton>
        </>}>
        This can't be undone. {t.id} and its conversation history will be permanently removed.
      </DSModal>
    </div>
  );
}

window.Tickets = Tickets;
