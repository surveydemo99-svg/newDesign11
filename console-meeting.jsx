// console-meeting.jsx — Meeting screen (Details / History / Recordings)

const MEETINGS = [
  { id: 0, contact: "Ava Thompson", subject: "Payment Failure", date: "02/19" },
  { id: 1, contact: "Ava Thompson", subject: "Payment Products", date: "02/19" },
];

const MEETING_DETAILS = {
  0: {
    topic: "Payment Failure",
    when: "Thursday, Feb 19, 11:54 AM – 11:55 AM",
    participants: "Raj Biyani & Ava Thompson",
    type: "Meeting",
    notify: "Text, Email",
  },
  1: {
    topic: "Payment Products",
    when: "Thursday, Feb 19, 12:00 PM – 12:30 PM",
    participants: "Raj Biyani & Ava Thompson",
    type: "Meeting",
    notify: "Text, Email",
  },
};

const MEETING_HISTORY = [
  { day: "Wednesday, 18 February, 2026" },
  { time: "02/19 11:54 AM", icon: "personCheck", text: <><b>Ava Thompson</b> was invited to the meeting</> },
  { time: "02/19 11:54 AM", icon: "cam", text: <><b>Meeting Started</b></> },
  { time: "02/19 11:54 AM", icon: "personPlus", text: <><b>Raj Biyani</b> joined the meeting</> },
  { time: "02/19 11:54 AM", icon: "personPlus", text: <><b>Ava Thompson</b> joined the meeting</> },
  { time: "02/19 11:55 AM", icon: "personMinus", text: <><b>Ava Thompson</b> left the meeting</> },
  { time: "02/19 11:55 AM", icon: "record", text: <><b>Recording Ended</b></> },
  { recap: { title: "Payment Products", range: "Feb 19, 2026 11:55 AM – 11:55 AM" } },
  { time: "02/19 11:55 AM", icon: "personMinus", text: <><b>Raj Biyani</b> left the meeting</> },
  { time: "02/19 11:55 AM", icon: "camOff", text: <><b>Meeting Ended</b></>, dur: "01m 28s" },
  { time: "02/19 12:00 PM", icon: "cam", text: <><b>Meeting Started</b></> },
  { time: "02/19 12:06 PM", icon: "camOff", text: <><b>Meeting Ended</b></>, dur: "05m 28s" },
];

function Meeting() {
  const [active, setActive] = React.useState(1);
  const [tab, setTab] = React.useState("details");
  const toasts = useToasts();
  const loading = useLoading();
  const sel = MEETINGS[active];
  const det = MEETING_DETAILS[sel.id];

  return (
    <div className="screen mt fade">
      <toasts.Stack />
      {/* meeting list */}
      <div className="panel flush">
        <div className="panel-head">
          <span className="panel-title">Meeting</span>
          <DSButton size="sm" leftSection={I.plus} onClick={() => toasts.push({ title: "Meeting scheduled", color: "aurocx" })}>New</DSButton>
        </div>
        <div className="toolbar">
          <div className="search">{I.search}<input placeholder="Search meetings" /></div>
        </div>
        <div className="list-scroll">
          {loading ? <SkelRows rows={7} /> : <>
          {MEETINGS.length === 0 && <EmptyState icon="meeting" title="No meetings scheduled" desc="Book a meeting with a customer and it will show up here." action="New meeting" onAction={() => toasts.push({ title: "Meeting scheduled", color: "aurocx" })} />}
          {MEETINGS.map((m, i) => (
            <div key={m.id} className={"contact-item" + (i === active ? " active" : "")} onClick={() => { setActive(i); setTab("details"); }}>
              <Avatar name={m.contact} size={40} />
              <div className="meta">
                <div className="nm">{m.contact}</div>
                <div className="sub">{m.subject}</div>
              </div>
              <div className="when">{m.date}</div>
            </div>
          ))}
          </>}
        </div>
      </div>

      {/* main */}
      <div className="mt-main">
        <div className="thread-head">
          <Avatar name={sel.contact} size={40} />
          <div className="who">
            <div className="nm">{sel.contact}</div>
            <div className="st">{det.topic}</div>
          </div>
          <DSButton size="sm" variant="outline" leftSection={I.cam} onClick={() => toasts.push({ title: "Meeting started", message: sel.contact + " was notified.", color: "aurocx" })}>Start meeting</DSButton>
        </div>

        <div className="tabs" style={{ padding: "8px 26px 0", background: "var(--surface)" }}>
          <DSTabs value={tab} onChange={setTab} items={[
            { value: "details", label: "Details" },
            { value: "history", label: "History" },
            { value: "recordings", label: "Recordings" },
          ]} />
        </div>

        <div className="mt-scroll">
          {tab === "details" && (
            <div className="mt-details">
              <div className="mt-row"><span className="mi">{I.folder}</span><span className="mv">{det.topic}</span></div>
              <div className="mt-row"><span className="mi">{I.meeting}</span><span className="mv">{det.when}</span></div>
              <div className="mt-row"><span className="mi">{I.assignee}</span><span className="mv">{det.participants}</span></div>
              <div className="mt-row"><span className="mi">{I.dialpad}</span><span className="mv">{det.type}</span></div>
              <div className="mt-row"><span className="mi">{I.bell}</span><span className="mv">{det.notify}</span></div>
            </div>
          )}

          {tab === "history" && (
            <div className="mt-history">
              {MEETING_HISTORY.map((h, i) => {
                if (h.day) return <div className="day-sep" key={i}><span>{h.day}</span></div>;
                if (h.recap) return (
                  <div className="recap-card" key={i}>
                    <div className="recap-head">
                      <div>
                        <div className="recap-title">{h.recap.title}</div>
                        <div className="recap-range">{I.meeting} {h.recap.range}</div>
                      </div>
                      <button className="btn btn-ghost btn-sm">{I.eye} View recap</button>
                    </div>
                    <div className="recap-thumb">
                      <span className="rt-label">{h.recap.title}</span>
                      <span className="rt-dot"></span>
                    </div>
                  </div>
                );
                return (
                  <div className="hist-row" key={i}>
                    <span className="hi">{I[h.icon]}</span>
                    <span className="ht">{h.time}</span>
                    <span className="hx">{h.text}{h.dur && <span className="hd">{h.dur}</span>}</span>
                  </div>
                );
              })}
            </div>
          )}

          {tab === "recordings" && (
            <div className="mt-recordings">
              {sel.id === 1 ? (
                <div className="rec-item">
                  <div className="rec-info">
                    <div className="rec-title">Payment Products Recording 1</div>
                    <div className="rec-range">{I.meeting} Feb 19, 2026 11:55 AM – 11:55 AM</div>
                  </div>
                  <div className="rec-actions">
                    <span className="rec-chip"><i></i>Recording</span>
                    <button className="icon-btn" title="More">{I.more}</button>
                  </div>
                </div>
              ) : (
                <div className="rec-empty">
                  <div className="rec-empty-ico">{I.cam}</div>
                  <div className="rec-empty-t">No recordings</div>
                  <div className="rec-empty-s">Recordings from this meeting will appear here.</div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

window.Meeting = Meeting;
