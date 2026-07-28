// console-knowledge.jsx — Knowledge screen

const DOCS = [
  { name: "Direction and Location", updated: "02/20/2026 · 05:17 PM", visibility: "Public", status: "Published" },
  { name: "Bill Questions", updated: "02/20/2026 · 05:18 PM", visibility: "Public", status: "Published" },
  { name: "Amenities", updated: "02/20/2026 · 05:18 PM", visibility: "Public", status: "Published" },
  { name: "Visiting Hours", updated: "02/20/2026 · 05:19 PM", visibility: "Public", status: "Published" },
  { name: "Patient Information", updated: "02/20/2026 · 05:20 PM", visibility: "Public", status: "Published" },
];

function Knowledge() {
  const [sub, setSub] = React.useState("resources");
  const [tab, setTab] = React.useState("documents");
  const [tagFilter, setTagFilter] = React.useState("all");
  const toasts = useToasts();
  const loading = useLoading();

  return (
    <div className="screen kb fade">
      <toasts.Stack />
      {/* sub nav */}
      <div className="kb-sub">
        <div className="panel-head" style={{ borderBottom: "1px solid var(--line)", paddingBottom: 18 }}>
          <span className="panel-title">Knowledge</span>
        </div>
        <div className="kb-sub-list">
          <button className={"kb-sub-item" + (sub === "faq" ? " active" : "")} onClick={() => setSub("faq")}>
            {I.chat} FAQ
          </button>
          <button className={"kb-sub-item" + (sub === "resources" ? " active" : "")} onClick={() => setSub("resources")}>
            {I.knowledge} Resources
          </button>
        </div>
      </div>

      {/* main */}
      <div className="kb-main">
        <div className="kb-main-head">
          <span className="panel-title">{sub === "faq" ? "FAQ" : "Resources"}</span>
        </div>
        <div className="tabs" style={{ padding: "16px 30px 0" }}>
          <DSTabs value={tab} onChange={setTab} items={[
            { value: "documents", label: "Documents", count: 5 },
            { value: "websites", label: "Websites" },
          ]} />
        </div>

        <div className="kb-toolbar">
          <div className="search" style={{ maxWidth: 320 }}>{I.search}<input placeholder="Search documents" /></div>
          <DSSelect data={[{ value: "all", label: "All tags" }, { value: "billing", label: "Billing" }, { value: "facility", label: "Facility" }]} value={tagFilter} onChange={setTagFilter} placeholder="Tags" />
          <button className="icon-btn" style={{ border: "1.5px solid var(--line)", marginLeft: "auto" }} title="Filter">{I.filter}</button>
          <DSButton leftSection={I.upload} onClick={() => toasts.push({ title: "Document uploaded", message: "Processing for search indexing.", color: "aurocx" })}>Upload</DSButton>
        </div>

        <div className="kb-table-wrap">
          {loading ? <SkelTable rows={5} cols={5} /> : (
          tab === "documents" ? (
            DOCS.length === 0 ? (
              <EmptyState icon="pdf" title="No documents yet"
                desc="Upload PDFs, guides, or policies so auroCX can answer from your knowledge base."
                action="Upload document" onAction={() => toasts.push({ title: "Document uploaded", message: "Processing for search indexing.", color: "aurocx" })} />
            ) : (
            <table className="kb-table">
              <thead>
                <tr>
                  <th><span className="sort">Name {I.sortLines}</span></th>
                  <th><span className="sort">Type {I.sortLines}</span></th>
                  <th><span className="sort">Updated At {I.sortLines}</span></th>
                  <th><span className="sort">Visibility {I.sortLines}</span></th>
                  <th><span className="sort">Status {I.sortLines}</span></th>
                  <th style={{ width: 44 }}></th>
                </tr>
              </thead>
              <tbody>
                {DOCS.map((d) => (
                  <tr key={d.name}>
                    <td>
                      <div className="doc-name">
                        <span className="doc-ico">{I.pdf}</span>
                        <span className="nm">{d.name}</span>
                      </div>
                    </td>
                    <td><span className="tag-pdf">PDF</span></td>
                    <td className="col-date">{d.updated}</td>
                    <td><span className="col-vis">{I.globe} {d.visibility}</span></td>
                    <td><Badge kind="pub">Published</Badge></td>
                    <td>
                      <DSMenu align="end" trigger={<button className="row-more" title="More">{I.more}</button>}
                        items={[
                          { label: "Preview", icon: I.eye },
                          { label: "Download", icon: I.upload },
                          { divider: true },
                          { label: "Delete", color: "red", icon: I.more, onClick: () => toasts.push({ title: "Document deleted", message: d.name + " was removed.", color: "red" }) },
                        ]} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            )
          ) : (
            <EmptyState icon="globe" title="No websites connected"
              desc="Connect a URL to let auroCX learn from your site and answer customers automatically."
              action="Add website" onAction={() => toasts.push({ title: "Website added", message: "auroCX will start indexing shortly.", color: "aurocx" })} />
          )
          )}
        </div>
      </div>
    </div>
  );
}

window.Knowledge = Knowledge;
