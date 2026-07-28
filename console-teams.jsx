// console-teams.jsx — Teams screen (user management table, from reference)

const TEAM_USERS = [
  {
    name: "Robert Williams", tag: "ROBE4715", email: "robertwilliams2026@yopmail.com",
    alias: "--", role: "Manager", depts: ["Marketing"], status: "active", login: "02/20/2026 07:56 AM",
  },
  {
    name: "Amol Saraf", tag: "AMOL4967", email: "amol.saraf2025@yopmail.com",
    alias: "Amol", role: "Agent", depts: ["Sales"], status: "active", login: "08/05/2025 12:53 AM",
  },
  {
    name: "Raj biyani", tag: "ADMIN", tagKind: "admin", email: "bank-raj@acmebank.com",
    alias: "Support@Acme", role: "Admin", depts: ["General Support", "Sales"], status: "active", login: "07/06/2026 04:37 AM",
  },
];

function Teams() {
  const [tab, setTab] = React.useState("all");
  const [q, setQ] = React.useState("");
  const toasts = useToasts();
  const loading = useLoading();

  const activeUsers = TEAM_USERS.filter((u) => u.status === "active");
  const pool = tab === "deactivated" ? [] : tab === "active" ? activeUsers : TEAM_USERS;
  const rows = pool.filter((u) =>
    u.name.toLowerCase().includes(q.toLowerCase()) ||
    u.email.toLowerCase().includes(q.toLowerCase()) ||
    u.alias.toLowerCase().includes(q.toLowerCase())
  );

  return (
    <div className="screen tm fade">
      <toasts.Stack />
      <div className="kb-main">
        <div className="kb-main-head">
          <span className="panel-title">Teams</span>
        </div>

        <div className="tabs" style={{ padding: "16px 30px 0" }}>
          <DSTabs value={tab} onChange={setTab} items={[
            { value: "all", label: "All", count: TEAM_USERS.length },
            { value: "active", label: "Active", count: activeUsers.length },
            { value: "deactivated", label: "Deactivated" },
          ]} />
        </div>

        <div className="kb-toolbar">
          <div className="search" style={{ maxWidth: 320 }}>
            {I.search}
            <input placeholder="Search users" value={q} onChange={(e) => setQ(e.target.value)} />
          </div>
          <button className="icon-btn" style={{ border: "1.5px solid var(--line)", marginLeft: "auto" }} title="Filter">{I.filter}</button>
          <DSButton leftSection={I.personPlus} onClick={() => toasts.push({ title: "Invite sent", message: "An invite email was sent.", color: "aurocx" })}>User</DSButton>
        </div>

        <div className="kb-table-wrap">
          {loading ? <SkelTable rows={6} cols={6} /> : <>
          <table className="kb-table">
            <thead>
              <tr>
                <th><span className="sort">User {I.sortLines}</span></th>
                <th><span className="sort">Alias Name {I.sortLines}</span></th>
                <th><span className="sort">Role {I.sortLines}</span></th>
                <th><span className="sort">Department {I.sortLines}</span></th>
                <th><span className="sort">Status {I.sortLines}</span></th>
                <th><span className="sort">Last Login {I.sortLines}</span></th>
                <th style={{ width: 44 }}></th>
              </tr>
            </thead>
            <tbody>
              {rows.map((u) => (
                <tr key={u.email}>
                  <td>
                    <div className="doc-name">
                      <Avatar name={u.name} size={40} />
                      <div>
                        <div className="nm">
                          {u.name}
                          <span className={"user-tag" + (u.tagKind === "admin" ? " admin" : "")}>{u.tag}</span>
                        </div>
                        <div className="member-email">{u.email}</div>
                      </div>
                    </div>
                  </td>
                  <td className="col-date">{u.alias}</td>
                  <td className="col-date" style={{ fontWeight: 700, color: "var(--ink)" }}>{u.role}</td>
                  <td>
                    <div className="dept-chips">
                      {u.depts.map((d) => <span key={d} className="dept-chip">{d}</span>)}
                    </div>
                  </td>
                  <td><Badge kind="pub">Active</Badge></td>
                  <td className="col-date" style={{ fontVariantNumeric: "tabular-nums" }}>{u.login}</td>
                  <td>
                    <DSMenu align="end" trigger={<button className="row-more" title="More">{I.more}</button>}
                      items={[
                        { label: "Edit user", icon: I.edit },
                        { label: "Deactivate", icon: I.userX, onClick: () => toasts.push({ title: "User deactivated", message: u.name + " was deactivated.", color: "aurocx" }) },
                        { divider: true },
                        { label: "Delete user", color: "red", icon: I.userX, onClick: () => toasts.push({ title: "User deleted", message: u.name + " was removed.", color: "red" }) },
                      ]} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {rows.length === 0 && (
            tab === "deactivated"
              ? <EmptyState icon="userX" title="No deactivated users" desc="Team members you deactivate will appear here for review or re-activation." />
              : q
                ? <EmptyState icon="search" title="No users match your search" desc="Try a different name, email, or alias." />
                : <EmptyState icon="teams" title="No team members yet" desc="Invite your first agent to start handling conversations together." action="Invite user" onAction={() => toasts.push({ title: "Invite sent", message: "An invite email was sent.", color: "aurocx" })} />
          )}
          </>}
        </div>
      </div>
    </div>
  );
}

window.Teams = Teams;
