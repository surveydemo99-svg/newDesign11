// console-reports.jsx — Reports module (multi-view: real-time dashboard, chat/agent/ticket reports)

/* ---------- local icons specific to reports ---------- */
const RI = {
  grid: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><rect x="3.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="13.5" width="7" height="7" rx="1.5"/></svg>,
  refresh: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M20 11a8 8 0 0 0-14.3-4.5M4 5v3.5h3.5"/><path d="M4 13a8 8 0 0 0 14.3 4.5M20 19v-3.5h-3.5"/></svg>,
  session: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M21 11.5a8.4 8.4 0 0 1-11.9 7.6L3 21l1.9-6.1A8.4 8.4 0 1 1 21 11.5Z"/></svg>,
  queue: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M4 7h16M4 12h16M4 17h10"/></svg>,
  star: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3.5l2.6 5.3 5.9.9-4.2 4.1 1 5.8-5.3-2.8-5.3 2.8 1-5.8-4.2-4.1 5.9-.9Z"/></svg>,
  noData: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><rect x="3.5" y="4.5" width="17" height="15" rx="2.5"/><path d="m3.5 5 17 14"/></svg>,
};
(function applyLucideRI() {
  const L = (typeof lucide !== "undefined" && lucide) || (typeof window !== "undefined" && window.lucide) || {};
  const get = (n) => L[n] || (L.icons && L.icons[n]);
  const make = (node) => React.createElement("svg",
    { viewBox: "0 0 24 24", width: 24, height: 24, fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" },
    (node[2] || []).map((c, i) => React.createElement(c[0], Object.assign({ key: i }, c[1]))));
  const names = { grid: "LayoutGrid", refresh: "RefreshCw", session: "MessageSquare", queue: "AlignJustify", star: "Star", noData: "FileX2" };
  for (const k in names) { const node = get(names[k]); if (node && Array.isArray(node)) RI[k] = make(node); }
})();

/* ---------- chart palette (semantic, token-friendly) ---------- */
const CH = {
  web: "oklch(0.60 0.13 245)",
  sms: "oklch(0.72 0.02 250)",
  whatsapp: "oklch(0.60 0.15 152)",
  email: "oklch(0.68 0.13 55)",
  voice: "oklch(0.52 0.16 295)",
  liked: "oklch(0.55 0.14 150)",
  disliked: "oklch(0.58 0.19 25)",
  open: "oklch(0.62 0.13 155)",
  closed: "oklch(0.58 0.19 25)",
  escalated: "oklch(0.52 0.16 295)",
  onhold: "oklch(0.72 0.14 70)",
};

/* ---------- reusable card shell (title + info + refresh) ---------- */
function RpCard({ title, children, wide, onRefresh }) {
  return (
    <div className={"rpc" + (wide ? " wide" : "")}>
      <div className="rpc-head">
        <span className="rpc-title">{title}<span className="rpc-info" title="About this metric">{I.info}</span></span>
        <button className="rpc-refresh" title="Refresh" onClick={onRefresh}>{RI.refresh}</button>
      </div>
      {children}
    </div>
  );
}

function NoData({ label = "No Data Found" }) {
  return <div className="rp-nodata">{RI.noData}<span>{label}</span></div>;
}

/* ---------- period / channel filter row ---------- */
function RpFilters({ period, setPeriod, channel, setChannel, channelLabel = "Channels" }) {
  return (
    <div className="rp-filters">
      <div className="rp-filter"><label>Period</label>
        <DSSelect data={[{ value: "year", label: "This Year" }, { value: "qtr", label: "This Quarter" }, { value: "month", label: "This Month" }, { value: "week", label: "This Week" }]} value={period} onChange={setPeriod} /></div>
      <div className="rp-filter"><label>{channelLabel}</label>
        <DSSelect data={[{ value: "all", label: "All" }, { value: "web", label: "Web" }, { value: "sms", label: "SMS" }, { value: "whatsapp", label: "Whatsapp" }]} value={channel} onChange={setChannel} /></div>
    </div>
  );
}

/* ---------- grouped vertical bar chart ---------- */
function GroupedBars({ categories, series, yMax, yStep, xLabel, yLabel }) {
  const max = yMax || Math.max(1, ...series.flatMap((s) => s.data));
  const step = yStep || Math.ceil(max / 4);
  const ticks = [];
  for (let v = 0; v <= max; v += step) ticks.push(v);
  return (
    <div className="gb">
      <div className="gb-plot">
        {yLabel && <span className="gb-ylabel">{yLabel}</span>}
        <div className="gb-yaxis">{[...ticks].reverse().map((t) => <span key={t}>{t}</span>)}</div>
        <div className="gb-area">
          <div className="gb-grid">{ticks.map((t) => <div key={t} className="gb-gridline"></div>)}</div>
          <div className="gb-cats">
            {categories.map((cat, ci) => (
              <div className="gb-cat" key={ci}>
                <div className="gb-bars">
                  {series.map((s) => (
                    <div key={s.label} className="gb-bar"
                      style={{ height: (s.data[ci] / max) * 100 + "%", background: s.color }}
                      title={`${cat} · ${s.label}: ${s.data[ci]}`}></div>
                  ))}
                </div>
                <span className="gb-cat-lbl">{cat}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
      {xLabel && <div className="gb-xlabel">{xLabel}</div>}
      <div className="gb-legend">
        {series.map((s) => <span key={s.label} className="gb-leg"><i style={{ background: s.color }}></i>{s.label}</span>)}
      </div>
    </div>
  );
}

/* ---------- stacked vertical bars (assignee by channel/status) ---------- */
function StackedBars({ categories, series, yMax, yLabel }) {
  const totals = categories.map((_, ci) => series.reduce((sum, s) => sum + s.data[ci], 0));
  const max = yMax || Math.max(1, ...totals);
  const step = Math.ceil(max / 4);
  const ticks = [];
  for (let v = 0; v <= max; v += step) ticks.push(v);
  return (
    <div className="gb">
      <div className="gb-plot">
        {yLabel && <span className="gb-ylabel">{yLabel}</span>}
        <div className="gb-yaxis">{[...ticks].reverse().map((t) => <span key={t}>{t}</span>)}</div>
        <div className="gb-area">
          <div className="gb-grid">{ticks.map((t) => <div key={t} className="gb-gridline"></div>)}</div>
          <div className="gb-cats">
            {categories.map((cat, ci) => (
              <div className="gb-cat" key={ci}>
                <div className="gb-stack" title={`${cat}: ${totals[ci]}`}>
                  {series.map((s) => s.data[ci] > 0 && (
                    <div key={s.label} className="gb-seg" style={{ height: (s.data[ci] / max) * 100 + "%", background: s.color }}></div>
                  ))}
                </div>
                <span className="gb-cat-lbl">{cat}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="gb-legend">
        {series.map((s) => <span key={s.label} className="gb-leg"><i style={{ background: s.color }}></i>{s.label}</span>)}
      </div>
    </div>
  );
}

/* ---------- donut chart ---------- */
function Donut({ segments, size = 180 }) {
  const total = segments.reduce((s, x) => s + x.value, 0) || 1;
  const r = 58, c = 2 * Math.PI * r;
  let offset = 0;
  return (
    <div className="donut-wrap">
      <svg viewBox="0 0 160 160" width={size} height={size} className="donut">
        {segments.map((seg, i) => {
          const frac = seg.value / total;
          const dash = frac * c;
          const el = (
            <circle key={i} cx="80" cy="80" r={r} fill="none" stroke={seg.color} strokeWidth="20"
              strokeDasharray={`${dash} ${c - dash}`} strokeDashoffset={-offset}
              transform="rotate(-90 80 80)"><title>{seg.label}: {seg.value}</title></circle>
          );
          offset += dash;
          return el;
        })}
        <text x="80" y="75" textAnchor="middle" className="donut-num">{total}</text>
        <text x="80" y="93" textAnchor="middle" className="donut-cap">Total</text>
      </svg>
      <div className="donut-legend">
        {segments.map((seg) => (
          <div className="donut-leg" key={seg.label}>
            <span className="dot" style={{ background: seg.color }}></span>
            <span className="lbl">{seg.label}</span>
            <span className="val">{seg.value}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------- horizontal bars ---------- */
function HBars({ rows }) {
  const max = Math.max(1, ...rows.map((r) => r.value));
  return (
    <div className="hbars">
      {rows.map((r) => (
        <div className="hbar-row" key={r.label}>
          <span className="hbar-lbl">{r.label}</span>
          <div className="hbar-track"><div className="hbar-fill" style={{ width: (r.value / max) * 100 + "%", background: r.color || "var(--accent)" }}>
            <span className="hbar-val">{r.value}</span>
          </div></div>
        </div>
      ))}
    </div>
  );
}

/* =========================================================
   VIEW: Real-time Dashboard
   ========================================================= */
function ViewDashboard({ refresh }) {
  return (
    <div className="rp-dash">
      <RpCard title="All Sessions" onRefresh={refresh}>
        <div className="stat-hero"><span className="big">0</span><span className="big-cap ok">Active</span></div>
        <div className="stat-sub">0 Session's Today</div>
        <div className="rpc-foot"><span className="foot-num neutral">0%</span> Agent Transfers</div>
      </RpCard>

      <RpCard title="Agents" onRefresh={refresh}>
        <div className="triple">
          <div className="triple-c"><span className="big">0</span><span className="tri-cap"><i className="d busy"></i>Busy</span></div>
          <div className="triple-c"><span className="big">1</span><span className="tri-cap"><i className="d online"></i>Online</span></div>
          <div className="triple-c"><span className="big">2</span><span className="tri-cap"><i className="d offline"></i>Offline</span></div>
        </div>
        <div className="rpc-foot"><span className="foot-num bad">↘ 0</span> Missed Conversation</div>
      </RpCard>

      <RpCard title="Queue" onRefresh={refresh}>
        <div className="pair">
          <div className="pair-c"><span className="big">0</span><span className="tri-cap"><i className="d inqueue"></i>In Queue</span></div>
          <div className="pair-c"><span className="big">0</span><span className="tri-cap"><i className="d abandoned"></i>Abandoned</span></div>
        </div>
        <div className="rpc-foot"><span className="foot-num bad">0 Min 0 Sec</span> Average Wait Time</div>
      </RpCard>

      <RpCard title="Ratings" onRefresh={refresh}><NoData /></RpCard>

      <RpCard title="Agents Sessions" onRefresh={refresh}>
        <div className="pair">
          <div className="pair-c"><span className="big">0</span><span className="tri-cap">Chats</span></div>
          <div className="pair-c"><span className="big">0</span><span className="tri-cap">Voice</span></div>
        </div>
        <div className="stat-mid"><span className="mid-num ok">0 Sec</span><span className="mid-cap">Total Session Duration</span></div>
        <div className="rpc-foot split">
          <span><b>0 Min 0 Sec</b><br />Avg Session Time</span>
          <span><b>0 Sec</b><br />Avg Response Time</span>
        </div>
      </RpCard>

      <RpCard title="Tickets" onRefresh={refresh}>
        <div className="pair">
          <div className="pair-c"><span className="big">0</span><span className="tri-cap"><i className="d closed"></i>Opened</span></div>
          <div className="pair-c"><span className="big">0</span><span className="tri-cap"><i className="d online"></i>Resolved</span></div>
        </div>
        <div className="rpc-foot"><span className="foot-num bad">0</span> Total Tickets</div>
      </RpCard>

      <RpCard title="Tickets Averages" onRefresh={refresh}>
        <div className="stat-mid"><span className="mid-num"><b>0</b> Min <b>0</b> Sec</span><span className="mid-cap">Avg Resolution Time</span></div>
        <div className="rpc-foot"><span className="foot-num neutral">0%</span> Resolution percentage</div>
      </RpCard>

      <RpCard title="Tickets By Channel" onRefresh={refresh}><NoData /></RpCard>
      <RpCard title="Website To Chat" onRefresh={refresh}><NoData /></RpCard>
    </div>
  );
}

/* =========================================================
   VIEW: Chat By Channels
   ========================================================= */
function StatCard({ title, value, delta, deltaKind, note }) {
  return (
    <div className="rp-stat">
      <div className="rp-stat-title">{title}</div>
      <div className="rp-stat-val">{value}</div>
      <div className={"rp-stat-delta " + (deltaKind || "neutral")}>{delta}</div>
      <div className="rp-stat-note">{note}</div>
    </div>
  );
}

const MONTHS = ["Dec", "Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul"];

function ViewChatChannels({ period, setPeriod, channel, setChannel }) {
  return (
    <div className="rp-view">
      <div className="rp-topgrid">
        <StatCard title="Web" value="207" delta="28.57%" deltaKind="good" note="vs last year" />
        <StatCard title="SMS" value="19" delta="100%" deltaKind="good" note="vs last year" />
        <StatCard title="Whatsapp" value="0" delta="No change" note="vs last year" />
        <RpFilters period={period} setPeriod={setPeriod} channel={channel} setChannel={setChannel} />
      </div>
      <div className="chart-card">
        <GroupedBars categories={MONTHS} yMax={80} yStep={20} xLabel="Channels" yLabel="No. Of Chats"
          series={[
            { label: "Web", color: CH.web, data: [68, 34, 77, 0, 25, 0, 0, 0] },
            { label: "SMS", color: CH.sms, data: [0, 19, 0, 0, 0, 0, 0, 0] },
            { label: "Whatsapp", color: CH.whatsapp, data: [0, 0, 0, 0, 0, 0, 0, 0] },
          ]} />
      </div>
    </div>
  );
}

/* =========================================================
   VIEW: Chat Satisfaction
   ========================================================= */
function ViewChatSatisfaction({ period, setPeriod, channel, setChannel }) {
  return (
    <div className="rp-view">
      <div className="rp-topgrid two">
        <div className="rp-stat icon"><span className="rp-stat-ico up">{I.thumbUp}</span><div className="rp-stat-val">3</div><div className="rp-stat-delta good">100%</div><div className="rp-stat-note">vs last year</div></div>
        <div className="rp-stat icon"><span className="rp-stat-ico down">{I.thumbDown}</span><div className="rp-stat-val">0</div><div className="rp-stat-delta">No change</div><div className="rp-stat-note">vs last year</div></div>
        <RpFilters period={period} setPeriod={setPeriod} channel={channel} setChannel={setChannel} channelLabel="Channel" />
      </div>
      <div className="chart-card">
        <GroupedBars categories={MONTHS} yMax={4} yStep={1} xLabel="Satisfaction" yLabel="Liked / Disliked"
          series={[
            { label: "Liked", color: CH.liked, data: [1, 1, 1, 0, 0, 0, 0, 0] },
            { label: "Disliked", color: CH.disliked, data: [0, 0, 0, 0, 0, 0, 0, 0] },
          ]} />
      </div>
    </div>
  );
}

/* =========================================================
   VIEW: All Chats (volume trend)
   ========================================================= */
function ViewAllChats({ period, setPeriod, channel, setChannel }) {
  return (
    <div className="rp-view">
      <div className="rp-topgrid two">
        <StatCard title="Total Chats" value="226" delta="31.4%" deltaKind="good" note="vs last year" />
        <StatCard title="Avg / Day" value="7.2" delta="12%" deltaKind="good" note="vs last year" />
        <RpFilters period={period} setPeriod={setPeriod} channel={channel} setChannel={setChannel} />
      </div>
      <div className="chart-card">
        <GroupedBars categories={MONTHS} yMax={80} yStep={20} xLabel="Month" yLabel="No. Of Chats"
          series={[{ label: "Chats", color: CH.web, data: [68, 53, 77, 0, 25, 0, 0, 3] }]} />
      </div>
    </div>
  );
}

/* =========================================================
   VIEW: Chat By Duration
   ========================================================= */
function ViewChatDuration({ period, setPeriod, channel, setChannel }) {
  return (
    <div className="rp-view">
      <div className="rp-topgrid two">
        <StatCard title="Avg Duration" value="4m 12s" delta="8%" deltaKind="good" note="vs last year" />
        <StatCard title="Longest" value="21m 04s" delta="—" note="this year" />
        <RpFilters period={period} setPeriod={setPeriod} channel={channel} setChannel={setChannel} />
      </div>
      <div className="chart-card">
        <GroupedBars categories={["<1m", "1-3m", "3-5m", "5-10m", "10-20m", "20m+"]} yMax={60} yStep={15} xLabel="Duration" yLabel="No. Of Chats"
          series={[{ label: "Chats", color: CH.voice, data: [42, 58, 34, 21, 9, 3] }]} />
      </div>
    </div>
  );
}

/* =========================================================
   VIEW: Chat By Sentiment
   ========================================================= */
function ViewChatSentiment({ period, setPeriod, channel, setChannel }) {
  return (
    <div className="rp-view">
      <div className="rp-topgrid">
        <StatCard title="Positive" value="61%" delta="6%" deltaKind="good" note="vs last year" />
        <StatCard title="Neutral" value="28%" delta="2%" deltaKind="neutral" note="vs last year" />
        <StatCard title="Negative" value="11%" delta="4%" deltaKind="good" note="vs last year" />
        <RpFilters period={period} setPeriod={setPeriod} channel={channel} setChannel={setChannel} />
      </div>
      <div className="chart-card">
        <StackedBars categories={MONTHS} yMax={80} yLabel="No. Of Chats"
          series={[
            { label: "Positive", color: CH.liked, data: [40, 30, 46, 0, 15, 0, 0, 2] },
            { label: "Neutral", color: CH.sms, data: [20, 15, 22, 0, 7, 0, 0, 1] },
            { label: "Negative", color: CH.disliked, data: [8, 8, 9, 0, 3, 0, 0, 0] },
          ]} />
      </div>
    </div>
  );
}

/* =========================================================
   VIEW: Agent Satisfaction
   ========================================================= */
const AGENT_SAT = [
  { name: "Raj Biyani", up: 3, down: 0, sessions: 10, sat: "30%" },
  { name: "Robert Williams", up: 0, down: 0, sessions: 2, sat: "0%" },
];

function ViewAgentSatisfaction({ period, setPeriod, channel, setChannel }) {
  return (
    <div className="rp-view">
      <div className="rp-topgrid three">
        <div className="rp-stat icon"><span className="rp-stat-ico up">{I.thumbUp}</span><div className="rp-stat-val">3</div><div className="rp-stat-delta good">100%</div><div className="rp-stat-note">vs last year</div></div>
        <div className="rp-stat icon"><span className="rp-stat-ico down">{I.thumbDown}</span><div className="rp-stat-val">0</div><div className="rp-stat-delta">No change</div><div className="rp-stat-note">vs last year</div></div>
        <div className="rp-stat"><div className="rp-stat-title">Chat Satisfaction</div><div className="rp-stat-val">25%</div><div className="rp-stat-delta good">{I.thumbUp} 25%</div><div className="rp-stat-note">vs last year</div></div>
        <RpFilters period={period} setPeriod={setPeriod} channel={channel} setChannel={setChannel} channelLabel="Channel" />
      </div>
      <div className="chart-card pad0">
        <table className="rp-table">
          <thead><tr><th>Agent</th><th className="c">{I.thumbUp}</th><th className="c">{I.thumbDown}</th><th className="c">Total Sessions</th><th className="c">Satisfaction (%)</th></tr></thead>
          <tbody>
            {AGENT_SAT.map((a) => (
              <tr key={a.name}>
                <td><div className="doc-name"><Avatar name={a.name} size={32} fontSize={12} /><span className="nm">{a.name}</span></div></td>
                <td className="c">{a.up}</td>
                <td className="c">{a.down}</td>
                <td className="c">{a.sessions}</td>
                <td className="c"><Badge kind={a.sat === "0%" ? "muted" : "pub"} dot={false}>{a.sat}</Badge></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/* =========================================================
   VIEW: Agent Availability (timeline)
   ========================================================= */
const HOURS = ["12 AM", "3 AM", "6 AM", "9 AM", "12 PM", "3 PM", "6 PM", "9 PM", "12 AM"];
const AVAIL = [
  { name: "Raj Biyani", segs: [{ s: 33, w: 20, k: "available" }, { s: 53, w: 8, k: "busy" }, { s: 61, w: 14, k: "available" }] },
  { name: "Amol Saraf", segs: [{ s: 40, w: 12, k: "available" }, { s: 60, w: 10, k: "busy" }] },
  { name: "Robert Williams", segs: [{ s: 38, w: 6, k: "busy" }, { s: 46, w: 18, k: "available" }] },
];

function ViewAgentAvailability() {
  const [agent, setAgent] = React.useState("all");
  const [period, setPeriod] = React.useState("today");
  return (
    <div className="rp-view">
      <div className="rp-avail-filters">
        <div className="rp-filter"><label>Agent</label>
          <DSSelect data={[{ value: "all", label: "All" }, { value: "raj", label: "Raj Biyani" }, { value: "amol", label: "Amol Saraf" }, { value: "robert", label: "Robert Williams" }]} value={agent} onChange={setAgent} /></div>
        <div className="rp-filter"><label>Period</label>
          <DSSelect data={[{ value: "today", label: "12 Mar 26" }, { value: "yest", label: "11 Mar 26" }]} value={period} onChange={setPeriod} /></div>
      </div>
      <div className="chart-card">
        <div className="avail-head">
          <span className="avail-title">Agent</span>
          <div className="avail-legend">
            <span><i className="d available"></i>Available</span>
            <span><i className="d busy"></i>Busy</span>
            <span><i className="d offlinebox"></i>Offline</span>
          </div>
        </div>
        <div className="avail-scale">{HOURS.map((h) => <span key={h}>{h}</span>)}</div>
        <div className="avail-rows">
          {AVAIL.map((a) => (
            <div className="avail-row" key={a.name}>
              <div className="avail-agent"><Avatar name={a.name} size={32} fontSize={12} /><span>{a.name}</span></div>
              <div className="avail-track">
                {[...Array(8)].map((_, i) => <div key={i} className="avail-gl" style={{ left: (i / 8) * 100 + "%" }}></div>)}
                {a.segs.map((seg, i) => (
                  <div key={i} className={"avail-seg " + seg.k} style={{ left: seg.s + "%", width: seg.w + "%" }}
                    title={`${a.name}: ${seg.k}`}></div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* =========================================================
   VIEW: Ticket Reports Dashboard
   ========================================================= */
const TICKET_KPIS = [
  { label: "Total Tickets", value: "186" },
  { label: "Open", value: "185" },
  { label: "Closed", value: "1" },
  { label: "On Hold", value: "0" },
  { label: "Escalated", value: "0" },
  { label: "Unassigned", value: "182" },
  { label: "Avg Resolution Time", value: "0m 9s" },
  { label: "Resolution %", value: "0.54%" },
];

function ViewTicketDashboard({ refresh }) {
  const [f1, setF1] = React.useState("all");
  const [f2, setF2] = React.useState("all");
  const [f3, setF3] = React.useState("all");
  const [period, setPeriod] = React.useState("year");
  return (
    <div className="rp-view">
      <div className="rp-tkfilters">
        <DSSelect data={[{ value: "all", label: "All Agents" }, { value: "raj", label: "Raj Biyani" }, { value: "amol", label: "Amol Saraf" }]} value={f1} onChange={setF1} />
        <DSSelect data={[{ value: "all", label: "All Status" }, { value: "open", label: "Open" }, { value: "closed", label: "Closed" }]} value={f2} onChange={setF2} />
        <DSSelect data={[{ value: "all", label: "All Channels" }, { value: "email", label: "Email" }, { value: "web", label: "Web" }]} value={f3} onChange={setF3} />
        <DSSelect data={[{ value: "year", label: "This Year" }, { value: "qtr", label: "This Quarter" }, { value: "month", label: "This Month" }]} value={period} onChange={setPeriod} />
      </div>

      <div className="rp-tkkpis">
        {TICKET_KPIS.map((k) => (
          <div className="tk-kpi" key={k.label}><div className="tk-kpi-label">{k.label}</div><div className="tk-kpi-val">{k.value}</div></div>
        ))}
      </div>

      <div className="rp-charts2">
        <RpCard title="Assignee By Channels" wide onRefresh={refresh}>
          <StackedBars categories={["unassigned", "Raj biyani", "Amol Saraf"]} yMax={182} yLabel="Count Of Tickets"
            series={[
              { label: "Web", color: CH.disliked, data: [14, 0, 1] },
              { label: "Email", color: CH.email, data: [150, 2, 0] },
              { label: "SMS", color: CH.sms, data: [1, 0, 0] },
              { label: "Voice", color: CH.web, data: [0, 0, 0] },
              { label: "WhatsApp", color: CH.whatsapp, data: [17, 0, 0] },
            ]} />
        </RpCard>
        <RpCard title="Assignee By Status" wide onRefresh={refresh}>
          <StackedBars categories={["unassigned", "Raj biyani", "Amol Saraf"]} yMax={182} yLabel="Count Of Tickets"
            series={[
              { label: "Open", color: CH.open, data: [182, 2, 1] },
              { label: "Closed", color: CH.closed, data: [0, 1, 0] },
              { label: "Escalated", color: CH.escalated, data: [0, 0, 0] },
              { label: "On Hold", color: CH.onhold, data: [0, 0, 0] },
            ]} />
        </RpCard>
        <RpCard title="Assignee By Priority" wide onRefresh={refresh}>
          <Donut segments={[
            { label: "High", value: 85, color: CH.onhold },
            { label: "Medium", value: 48, color: "oklch(0.85 0.09 75)" },
            { label: "Low", value: 53, color: CH.sms },
          ]} />
        </RpCard>
        <RpCard title="Tickets by Channels" wide onRefresh={refresh}>
          <HBars rows={[
            { label: "Email", value: 144, color: "oklch(0.34 0.04 220)" },
            { label: "Web", value: 17, color: "oklch(0.34 0.04 220)" },
            { label: "SMS", value: 1, color: "oklch(0.34 0.04 220)" },
            { label: "WhatsApp", value: 24, color: "oklch(0.34 0.04 220)" },
          ]} />
        </RpCard>
      </div>
    </div>
  );
}

/* =========================================================
   Export helpers (CSV + PDF)
   ========================================================= */
function toCSV(headers, rows) {
  const esc = (v) => { v = String(v == null ? "" : v); return /[",\n]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v; };
  return [headers, ...rows].map((r) => r.map(esc).join(",")).join("\n");
}
function downloadCSV(filename, csv) {
  const blob = new Blob(["\ufeff" + csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url; a.download = filename; document.body.appendChild(a); a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1500);
}
function getExport(view) {
  switch (view) {
    case "dashboard": return { name: "realtime-dashboard", headers: ["Metric", "Value"], rows: [
      ["Active Sessions", 0], ["Sessions Today", 0], ["Agent Transfers", "0%"],
      ["Agents Busy", 0], ["Agents Online", 1], ["Agents Offline", 2], ["Missed Conversation", 0],
      ["In Queue", 0], ["Abandoned", 0], ["Average Wait Time", "0 Min 0 Sec"],
      ["Chats", 0], ["Voice", 0], ["Total Session Duration", "0 Sec"],
      ["Tickets Opened", 0], ["Tickets Resolved", 0], ["Total Tickets", 0],
      ["Avg Resolution Time", "0 Min 0 Sec"], ["Resolution %", "0%"],
    ] };
    case "all-chats": return { name: "all-chats", headers: ["Month", "Chats"], rows: MONTHS.map((m, i) => [m, [68, 53, 77, 0, 25, 0, 0, 3][i]]) };
    case "chat-channels": return { name: "chat-by-channels", headers: ["Month", "Web", "SMS", "Whatsapp"], rows: MONTHS.map((m, i) => [m, [68, 34, 77, 0, 25, 0, 0, 0][i], [0, 19, 0, 0, 0, 0, 0, 0][i], 0]) };
    case "chat-duration": return { name: "chat-by-duration", headers: ["Duration", "Chats"], rows: [["<1m", 42], ["1-3m", 58], ["3-5m", 34], ["5-10m", 21], ["10-20m", 9], ["20m+", 3]] };
    case "chat-sentiment": return { name: "chat-by-sentiment", headers: ["Month", "Positive", "Neutral", "Negative"], rows: MONTHS.map((m, i) => [m, [40, 30, 46, 0, 15, 0, 0, 2][i], [20, 15, 22, 0, 7, 0, 0, 1][i], [8, 8, 9, 0, 3, 0, 0, 0][i]]) };
    case "chat-satisfaction": return { name: "chat-satisfaction", headers: ["Month", "Liked", "Disliked"], rows: MONTHS.map((m, i) => [m, [1, 1, 1, 0, 0, 0, 0, 0][i], 0]) };
    case "agent-satisfaction": return { name: "agent-satisfaction", headers: ["Agent", "Liked", "Disliked", "Total Sessions", "Satisfaction %"], rows: AGENT_SAT.map((a) => [a.name, a.up, a.down, a.sessions, a.sat]) };
    case "agent-availability": return { name: "agent-availability", headers: ["Agent", "Available windows", "Busy windows"], rows: AVAIL.map((a) => [a.name, a.segs.filter((s) => s.k === "available").length, a.segs.filter((s) => s.k === "busy").length]) };
    case "ticket-dashboard": return { name: "ticket-dashboard", headers: ["Metric", "Value"], rows: [
      ...TICKET_KPIS.map((k) => [k.label, k.value]),
      ["Email tickets", 144], ["Web tickets", 17], ["SMS tickets", 1], ["WhatsApp tickets", 24],
    ] };
    default: return null;
  }
}

/* =========================================================
   Reports shell — sub-nav + view switching
   ========================================================= */
const RP_NAV = [
  { type: "item", id: "dashboard", label: "Dashboard", icon: RI.grid },
  { type: "group", id: "chat", label: "Chat Reports", icon: I.chat, children: [
    { id: "all-chats", label: "All Chats" },
    { id: "chat-channels", label: "Chat By Channels" },
    { id: "chat-duration", label: "Chat By Duration" },
    { id: "chat-sentiment", label: "Chat By Sentiment" },
    { id: "chat-satisfaction", label: "Chat Satisfaction" },
  ] },
  { type: "group", id: "agent", label: "Agent Reports", icon: I.headset, children: [
    { id: "agent-satisfaction", label: "Agent Satisfaction" },
    { id: "agent-availability", label: "Agent Availability" },
  ] },
  { type: "group", id: "ticket", label: "Ticket Reports", icon: I.tickets, children: [
    { id: "ticket-dashboard", label: "Dashboard" },
  ] },
];

const RP_TITLES = {
  "dashboard": "Dashboard", "all-chats": "All Chats", "chat-channels": "Chat By Channels",
  "chat-duration": "Chat By Duration", "chat-sentiment": "Chat By Sentiment", "chat-satisfaction": "Chat by Satisfaction",
  "agent-satisfaction": "Agent Satisfaction", "agent-availability": "Agent Availability", "ticket-dashboard": "Dashboard",
};

function Reports() {
  const [view, setView] = React.useState("dashboard");
  const [open, setOpen] = React.useState({ chat: true, agent: true, ticket: true });
  const [period, setPeriod] = React.useState("year");
  const [channel, setChannel] = React.useState("all");
  const toasts = useToasts();
  const refresh = () => toasts.push({ title: "Refreshed", message: "Report data is up to date.", color: "aurocx" });

  const exportCSV = () => {
    const e = getExport(view);
    if (!e) { toasts.push({ title: "Nothing to export", message: "This view has no tabular data.", color: "aurocx" }); return; }
    downloadCSV(e.name + ".csv", toCSV(e.headers, e.rows));
    toasts.push({ title: "CSV exported", message: e.name + ".csv downloaded.", color: "green" });
  };
  const exportPDF = () => {
    toasts.push({ title: "Preparing PDF", message: "Opening your print dialog…", color: "aurocx" });
    document.body.classList.add("rp-print");
    setTimeout(() => { window.print(); document.body.classList.remove("rp-print"); }, 350);
  };

  const filterProps = { period, setPeriod, channel, setChannel };

  return (
    <div className="screen rp fade">
      <toasts.Stack />

      {/* sub-nav */}
      <div className="rp-nav">
        <div className="rp-nav-head"><span className="panel-title">Reports</span></div>
        <div className="rp-nav-list">
          {RP_NAV.map((n) => {
            if (n.type === "item") return (
              <button key={n.id} className={"rp-nav-item" + (view === n.id ? " active" : "")} onClick={() => setView(n.id)}>
                <span className="rp-nav-ico">{n.icon}</span>{n.label}
              </button>
            );
            const isOpen = open[n.id];
            const hasActive = n.children.some((c) => c.id === view);
            return (
              <div key={n.id} className="rp-nav-group">
                <button className={"rp-nav-item group" + (hasActive && !isOpen ? " active" : "")} onClick={() => setOpen((o) => ({ ...o, [n.id]: !o[n.id] }))}>
                  <span className="rp-nav-ico">{n.icon}</span><span className="rp-nav-lbl">{n.label}</span>
                  <span className={"rp-nav-chev" + (isOpen ? " open" : "")}>{I.chevDown}</span>
                </button>
                {isOpen && (
                  <div className="rp-nav-sub">
                    {n.children.map((c) => (
                      <button key={c.id} className={"rp-nav-subitem" + (view === c.id ? " active" : "")} onClick={() => setView(c.id)}>{c.label}</button>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* main */}
      <div className="rp-body">
        <div className="rp-body-head">
          <button className="icon-btn" title="Back" onClick={() => setView("dashboard")}>{I.collapse}</button>
          <span className="rp-body-title">{RP_TITLES[view]}</span>
          <div className="rp-export">
            <DSMenu align="end" trigger={<DSButton size="sm" variant="outline" leftSection={I.download} rightSection={I.chevDown}>Export</DSButton>}
              items={[
                { label: "Export as CSV", icon: I.download, onClick: exportCSV },
                { label: "Export as PDF", icon: I.pdf, onClick: exportPDF },
              ]} />
          </div>
        </div>
        <div className="rp-body-scroll">
          {view === "dashboard" && <ViewDashboard refresh={refresh} />}
          {view === "all-chats" && <ViewAllChats {...filterProps} />}
          {view === "chat-channels" && <ViewChatChannels {...filterProps} />}
          {view === "chat-duration" && <ViewChatDuration {...filterProps} />}
          {view === "chat-sentiment" && <ViewChatSentiment {...filterProps} />}
          {view === "chat-satisfaction" && <ViewChatSatisfaction {...filterProps} />}
          {view === "agent-satisfaction" && <ViewAgentSatisfaction {...filterProps} />}
          {view === "agent-availability" && <ViewAgentAvailability />}
          {view === "ticket-dashboard" && <ViewTicketDashboard refresh={refresh} />}
        </div>
      </div>
    </div>
  );
}

window.Reports = Reports;
