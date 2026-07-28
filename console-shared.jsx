// console-shared.jsx — icons, avatars, atoms (shared across screens)

const I = {
  // rail
  chat: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M21 11.5a8.4 8.4 0 0 1-11.9 7.6L3 21l1.9-6.1A8.4 8.4 0 1 1 21 11.5Z"/><path d="M8.5 12h7M8.5 8.8h7M8.5 15.2h4"/></svg>,
  consult: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M6 3v5a4 4 0 0 0 8 0V3"/><path d="M10 16a5 5 0 0 0 9 0v-2"/><circle cx="19" cy="11" r="2.2"/></svg>,
  meeting: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="5" width="18" height="16" rx="2.5"/><path d="M3 9.5h18M8 3v4M16 3v4M12 13v4M10 15h4"/></svg>,
  knowledge: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5Z"/><path d="M4 20.5A2.5 2.5 0 0 1 6.5 18H20v3H6.5"/><path d="M8 7.5h7M8 10.5h5"/></svg>,
  history: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M3.5 9a9 9 0 1 1-.5 5"/><path d="M3 4v5h5"/><path d="M12 8v4.5l3 1.8"/></svg>,
  calendar: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><rect x="3.5" y="5" width="17" height="15.5" rx="2.5"/><path d="M3.5 9.5h17M8 3v4M16 3v4"/></svg>,
  download: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round"><path d="M12 4v12m0 0-4-4m4 4 4-4"/><path d="M4 16v2.5A1.5 1.5 0 0 0 5.5 20h13a1.5 1.5 0 0 0 1.5-1.5V16"/></svg>,
  trendUp: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round"><path d="m4 16 5.5-6 4 3.5L20 6"/><path d="M15 6h5v5"/></svg>,
  trendDown: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round"><path d="m4 8 5.5 6 4-3.5L20 18"/><path d="M15 18h5v-5"/></svg>,
  smiley: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9"/><path d="M8.5 14a4 4 0 0 0 7 0M8.5 9.5h.01M15.5 9.5h.01"/></svg>,
  stopwatch: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="13" r="8"/><path d="M12 13V9M9.5 2h5M12 13l3-2"/></svg>,
  reports: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M4 20V4M20 20H4M8 16v-4M12 16V8M16 16v-6"/></svg>,
  teams: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><circle cx="9" cy="8" r="3.2"/><path d="M3.5 19a5.5 5.5 0 0 1 11 0"/><path d="M16 5.2a3.2 3.2 0 0 1 0 5.6M17.5 13.6A5.5 5.5 0 0 1 20.5 19"/></svg>,
  tickets: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M3 8a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2 2 2 0 0 0 0 4 2 2 0 0 1-2 2H5a2 2 0 0 1-2-2 2 2 0 0 0 0-4Z"/><path d="M14 6v12" strokeDasharray="2 2.5"/></svg>,
  settings: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 13.5a1.7 1.7 0 0 0 .3 1.9l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.5V20a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.9.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.9 1.7 1.7 0 0 0-1.5-1H4a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.9l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.9.3H10a1.7 1.7 0 0 0 1-1.5V4a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.9-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.9V10a1.7 1.7 0 0 0 1.5 1H20a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1Z"/></svg>,
  // ui
  search: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.2-3.2"/></svg>,
  plus: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 5v14M5 12h14"/></svg>,
  dialpad: <svg viewBox="0 0 24 24" fill="currentColor"><circle cx="6" cy="6" r="1.7"/><circle cx="12" cy="6" r="1.7"/><circle cx="18" cy="6" r="1.7"/><circle cx="6" cy="12" r="1.7"/><circle cx="12" cy="12" r="1.7"/><circle cx="18" cy="12" r="1.7"/><circle cx="6" cy="18" r="1.7"/><circle cx="12" cy="18" r="1.7"/><circle cx="18" cy="18" r="1.7"/></svg>,
  collapseL: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="16" rx="2.5"/><path d="M9 4v16M15 9l-3 3 3 3"/></svg>,
  collapseR: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="16" rx="2.5"/><path d="M15 4v16M9 9l3 3-3 3"/></svg>,
  chevL: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m14 7-5 5 5 5"/></svg>,
  chevDown: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6"/></svg>,
  chevUp: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 15 6-6 6 6"/></svg>,
  edit: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>,
  copy: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="9" y="9" width="11" height="11" rx="2.5"/><path d="M5 15V5a2 2 0 0 1 2-2h8"/></svg>,
  mail: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="m3.5 7 8.5 6 8.5-6"/></svg>,
  phone: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M6.5 3.5h3l1.5 5-2 1.5a13 13 0 0 0 5.5 5.5l1.5-2 5 1.5v3a2 2 0 0 1-2.2 2A17.5 17.5 0 0 1 4.5 5.7 2 2 0 0 1 6.5 3.5Z"/></svg>,
  send: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M4 12 20 5l-4 15-4.5-5.5L4 12Z"/><path d="m11.5 14.5 4.5-9.5"/></svg>,
  emoji: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9"/><path d="M8.5 14.5a4.5 4.5 0 0 0 7 0"/><path d="M9 9.5h.01M15 9.5h.01"/></svg>,
  translate: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M4 5h8M8 3v2c0 4-2 7-5 8.5"/><path d="M6 9c.7 2.5 3 4.5 6 5.5"/><path d="m13 20 4-9 4 9M14.5 17h5"/></svg>,
  spark: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8Z"/><path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8Z"/></svg>,
  sortLines: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M11 9 8 6 5 9M8 6v12M19 15l-3 3-3-3M16 18V6"/></svg>,
  info: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 16v-4.5M12 8h.01"/></svg>,
  filter: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M4 5h16l-6.2 7.4V19l-3.6 1.8v-8.4Z"/></svg>,
  upload: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round"><path d="M12 16V4m0 0L8 8m4-4 4 4"/><path d="M4 16v2.5A1.5 1.5 0 0 0 5.5 20h13a1.5 1.5 0 0 0 1.5-1.5V16"/></svg>,
  pdf: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M7 3h7l5 5v11a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z"/><path d="M14 3v5h5"/><path d="M8.5 16v-3h1a1 1 0 0 1 0 2h-1m4 1v-3h1.5m-1.5 1.5h1"/></svg>,
  more: <svg viewBox="0 0 24 24" fill="currentColor"><circle cx="5" cy="12" r="1.8"/><circle cx="12" cy="12" r="1.8"/><circle cx="19" cy="12" r="1.8"/></svg>,
  globe: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18 14 14 0 0 1 0-18Z"/></svg>,
  inbox: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M4 13l2.5-7.5A2 2 0 0 1 8.4 4h7.2a2 2 0 0 1 1.9 1.5L20 13v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2Z"/><path d="M4 13h4l1.5 2.5h5L16 13h4"/></svg>,
  userX: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><circle cx="9" cy="8" r="3.3"/><path d="M3.5 19a5.5 5.5 0 0 1 10 0"/><path d="m16 8 4 4M20 8l-4 4"/></svg>,
  flag: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M5 21V4M5 4h11l-1.5 3.5L16 11H5"/></svg>,
  check: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9"/><path d="m8.5 12 2.5 2.5 4.5-5"/></svg>,
  leads: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M3 11.5 12 4l9 7.5"/><path d="M5 10v9h14v-9"/><path d="M9.5 19v-4.5h5V19"/></svg>,
  source: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M4 6h16M4 12h16M4 18h10"/></svg>,
  dept: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><rect x="4" y="3" width="9" height="18" rx="1.5"/><path d="M13 8h7v13h-7"/><path d="M7 7h3M7 11h3M7 15h3M16 12h1M16 16h1"/></svg>,
  org: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><rect x="9" y="3" width="6" height="6" rx="1"/><rect x="3" y="15" width="6" height="6" rx="1"/><rect x="15" y="15" width="6" height="6" rx="1"/><path d="M12 9v3M6 15v-1.5h12V15"/></svg>,
  toggle: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><rect x="2.5" y="7" width="19" height="10" rx="5"/><circle cx="8" cy="12" r="2.6" fill="currentColor" stroke="none"/></svg>,
  assignee: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="8" r="3.3"/><path d="M6 20a6 6 0 0 1 12 0"/></svg>,
  swap: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M4 8h13l-3-3M20 16H7l3 3"/></svg>,
  bold: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M7 5h6a3.5 3.5 0 0 1 0 7H7zM7 12h7a3.5 3.5 0 0 1 0 7H7z"/></svg>,
  italic: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M10 5h7M7 19h7M14 5l-4 14"/></svg>,
  underline: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M7 5v6a5 5 0 0 0 10 0V5M5 21h14"/></svg>,
  listUl: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 6h11M9 12h11M9 18h11M4.5 6h.01M4.5 12h.01M4.5 18h.01"/></svg>,
  link: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M10 13a4 4 0 0 0 5.5.4l2.5-2.5a4 4 0 0 0-5.6-5.6L11 6.6"/><path d="M14 11a4 4 0 0 0-5.5-.4L6 13a4 4 0 0 0 5.6 5.6L13 17.4"/></svg>,
  eye: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>,
  clock: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>,
  star: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3.5l2.6 5.3 5.9.9-4.2 4.1 1 5.8-5.3-2.8-5.3 2.8 1-5.8-4.2-4.1 5.9-.9Z"/></svg>,
  userIcon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="8" r="3.6"/><path d="M4.5 20a7.5 7.5 0 0 1 15 0"/></svg>,
  moon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5a8.5 8.5 0 1 0 11 11Z"/></svg>,
  lockIcon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="4.5" y="10.5" width="15" height="10" rx="2.5"/><path d="M8 10.5V7a4 4 0 0 1 8 0v3.5"/></svg>,
  logout: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M9 21H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3"/><path d="M16 17l5-5-5-5M21 12H9"/></svg>,
  sun: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M4.3 4.3l1.4 1.4M18.3 18.3l1.4 1.4M2.5 12h2M19.5 12h2M4.3 19.7l1.4-1.4M18.3 5.7l1.4-1.4"/></svg>,
  folder: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M3 7.5V6a2 2 0 0 1 2-2h4l2 2.5h8a2 2 0 0 1 2 2V18a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z"/></svg>,
  bell: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M18 9a6 6 0 1 0-12 0c0 5-2 6-2 6h16s-2-1-2-6Z"/><path d="M10 19a2.2 2.2 0 0 0 4 0"/></svg>,
  cam: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><rect x="2.5" y="6" width="13" height="12" rx="2.5"/><path d="m15.5 10.5 6-3.5v10l-6-3.5"/></svg>,
  camOff: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M3 3l18 18"/><path d="M8.5 6H13a2.5 2.5 0 0 1 2.5 2.5V13m0 3.5A2.5 2.5 0 0 1 13 18H5a2.5 2.5 0 0 1-2.5-2.5v-7A2.5 2.5 0 0 1 5 6"/><path d="m15.5 10.5 6-3.5v10l-2.7-1.6"/></svg>,
  personPlus: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><circle cx="9" cy="8" r="3.3"/><path d="M3.5 19a5.5 5.5 0 0 1 11 0"/><path d="M18 7v6M15 10h6"/></svg>,
  personMinus: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><circle cx="9" cy="8" r="3.3"/><path d="M3.5 19a5.5 5.5 0 0 1 11 0"/><path d="M15 10h6"/></svg>,
  personCheck: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><circle cx="9" cy="8" r="3.3"/><path d="M3.5 19a5.5 5.5 0 0 1 11 0"/><path d="m15.5 9.5 2 2 3.5-4"/></svg>,
  record: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3.5" fill="currentColor" stroke="none"/></svg>,
  handshake: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="m3 12 4-4 4 3 3-3 3 2 4-4"/><path d="M3 12v3l4 4 3-2 2 2 3-2 3 2 3-3v-2"/></svg>,
  play: <svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5v13l11-6.5Z"/></svg>,
  pause: <svg viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="5" width="4.5" height="14" rx="1"/><rect x="13.5" y="5" width="4.5" height="14" rx="1"/></svg>,
  mic: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0"/><path d="M12 17.5v3M9 20.5h6"/></svg>,
  hangup: <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 15.5c-3.6 0-6.7 1-9.3 2.5-.7.4-.9 1.3-.5 2l1.4 2.4c.4.6 1.1.9 1.8.7 1.4-.4 2.9-.7 4.1-2.1.3-.4.9-.6 1.4-.4.7.2 1.4.3 2.1.3s1.4-.1 2.1-.3c.5-.2 1.1 0 1.4.4 1.2 1.4 2.7 1.7 4.1 2.1.7.2 1.4-.1 1.8-.7l1.4-2.4c.4-.7.2-1.6-.5-2-2.6-1.5-5.7-2.5-9.3-2.5Z"/></svg>,
  expand: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M8 3H4v4M16 3h4v4M8 21H4v-4M16 21h4v-4"/></svg>,
  handRaise: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M9 12.5V5a1.5 1.5 0 0 1 3 0v6M12 11V4a1.5 1.5 0 0 1 3 0v7M15 11.5V6a1.5 1.5 0 0 1 3 0v9c0 3.5-2 6.5-6 6.5s-5.5-2-7-4.5l-1.6-2.7a1.4 1.4 0 0 1 2.3-1.6L9 15"/></svg>,
  transferArrows: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M8 4 4 8l4 4"/><path d="M4 8h9a4 4 0 0 1 4 4v1"/><path d="M16 20l4-4-4-4"/><path d="M20 16h-9a4 4 0 0 1-4-4v-1"/></svg>,
  headset: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M4 13v-1a8 8 0 0 1 16 0v1"/><rect x="3" y="13" width="4.5" height="6" rx="1.6"/><rect x="16.5" y="13" width="4.5" height="6" rx="1.6"/><path d="M19 19v1a3 3 0 0 1-3 3h-3"/></svg>,
  arrowRight: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>,
  monitor: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4.5" width="18" height="12.5" rx="2"/><path d="M8 21h8M12 17v4"/></svg>,
  paperclip: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M8 12.5 15 5.5a3.2 3.2 0 0 1 4.5 4.5L11.5 18a5 5 0 0 1-7-7l7.5-7.5"/></svg>,
  minimize2: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M4 9h4V5M20 9h-4V5M4 15h4v4M20 15h-4v4"/></svg>,
  channelPhone: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M6.5 3.5h3l1.5 5-2 1.5a13 13 0 0 0 5.5 5.5l1.5-2 5 1.5v3a2 2 0 0 1-2.2 2A17.5 17.5 0 0 1 4.5 5.7 2 2 0 0 1 6.5 3.5Z"/></svg>,
  whatsapp: <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15L2 22l5.2-1.4A10 10 0 1 0 12 2Zm5.6 14.3c-.2.6-1.3 1.2-1.8 1.3-.5.1-1 .2-3.3-.7-2.8-1.1-4.6-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.9 0-1.4.7-2 1-2.3.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5.2.5.7 1.8.8 1.9.1.2.1.3 0 .5-.4.7-.8.7-.5 1.2.9 1.6 1.8 2.2 3.2 2.9.2.1.4.1.5-.1.2-.2.7-.8.9-1.1.2-.3.4-.2.6-.1.2.1 1.5.7 1.8.8.3.1.4.2.5.3.1.2.1.7-.1 1.3Z"/></svg>,
  planner: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="5" width="18" height="16" rx="2.5"/><path d="M3 9.5h18M8 3v4M16 3v4"/><path d="M7.5 13.5h3M13.5 13.5h3M7.5 17h3"/></svg>,
  autoresp: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="5" width="18" height="13" rx="2.5"/><path d="M7 10h10M7 13.5h6"/><path d="m9 21 3-3 3 3"/></svg>,
  canned: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M21 11.5a8.4 8.4 0 0 1-11.9 7.6L3 21l1.9-6.1A8.4 8.4 0 1 1 21 11.5Z"/><path d="M8.5 12h7"/></svg>,
  integrations: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="9" height="9" rx="2"/><rect x="12" y="12" width="9" height="9" rx="2"/><path d="M12 7.5h3.5a2 2 0 0 1 2 2V12M12 16.5H8.5a2 2 0 0 1-2-2V12"/></svg>,
  apiKey: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><circle cx="8" cy="15" r="5"/><path d="M11.5 11.5 21 2M17 6l3 3M14 9l2 2"/></svg>,
  webhook: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><circle cx="6" cy="18" r="2.5"/><circle cx="18" cy="6" r="2.5"/><circle cx="18" cy="18" r="2.5"/><path d="M8.2 16.8 16 8.2M8 18h7.5"/></svg>,
  language: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M4 5h8M8 3v2c0 4-2 7-5 8.5"/><path d="M6 9c.7 2.5 3 4.5 6 5.5"/><path d="m13 20 4-9 4 9M14.5 17h5"/></svg>,
  widget: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>,
  satisfaction: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9"/><path d="M8.5 14.5a4.5 4.5 0 0 0 7 0M9 9.5h.01M15 9.5h.01"/></svg>,
  fields: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="6" width="18" height="4" rx="1"/><rect x="3" y="14" width="18" height="4" rx="1"/></svg>,
  chevRight: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 6 6 6-6 6"/></svg>,
  collapse: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="m14 7-5 5 5 5"/></svg>,
  thumbUp: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M7 11v9H4v-9Zm0 0 3.5-7a1.5 1.5 0 0 1 2.7 1.3L12 9h5.5a2 2 0 0 1 2 2.3l-1.2 7A2 2 0 0 1 16.3 20H10a3 3 0 0 1-3-3"/></svg>,
  thumbDown: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M17 13V4h3v9Zm0 0-3.5 7a1.5 1.5 0 0 1-2.7-1.3L12 15H6.5a2 2 0 0 1-2-2.3l1.2-7A2 2 0 0 1 7.7 4H14a3 3 0 0 1 3 3"/></svg>,
  puzzle: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M9 3h4v2.5a1.5 1.5 0 0 0 3 0V3h4v4h-2.5a1.5 1.5 0 0 0 0 3H20v4h-2.5a1.5 1.5 0 0 0 0 3H20v4h-4v-2.5a1.5 1.5 0 0 0-3 0V21H9v-4h2.5a1.5 1.5 0 0 0 0-3H9v-4h2.5a1.5 1.5 0 0 0 0-3H9Z"/></svg>,
};

/* ---------- swap every icon above to the real Lucide icon set ----------
   Lucide is loaded via UMD in each HTML file. Each key is remapped to its
   Lucide equivalent; if Lucide is unavailable the inline SVG above is kept. */
const LU_NAMES = {
  chat: "MessageSquare", consult: "Headphones", meeting: "Calendar", knowledge: "BookOpen",
  history: "History", calendar: "Calendar", download: "Download", trendUp: "TrendingUp",
  trendDown: "TrendingDown", smiley: "Smile", stopwatch: "Timer", reports: "BarChart3",
  teams: "Users", tickets: "Ticket", settings: "Settings", search: "Search", plus: "Plus",
  dialpad: "LayoutGrid", collapseL: "PanelLeftClose", collapseR: "PanelRightClose",
  chevL: "ChevronLeft", chevDown: "ChevronDown", chevUp: "ChevronUp", edit: "Pencil",
  copy: "Copy", mail: "Mail", phone: "Phone", send: "Send", emoji: "Smile",
  translate: "Languages", spark: "Sparkles", sortLines: "ArrowUpDown", info: "Info",
  filter: "Filter", upload: "Upload", pdf: "FileText", more: "MoreHorizontal", globe: "Globe",
  inbox: "Inbox", userX: "UserX", flag: "Flag", check: "CheckCircle2", leads: "Home",
  source: "AlignLeft", dept: "Building2", org: "Network", toggle: "ToggleLeft", assignee: "User",
  swap: "ArrowLeftRight", bold: "Bold", italic: "Italic", underline: "Underline", listUl: "List",
  link: "Link", eye: "Eye", clock: "Clock", star: "Star", userIcon: "User", moon: "Moon", lockIcon: "Lock",
  logout: "LogOut", sun: "Sun", folder: "Folder", bell: "Bell", cam: "Video", camOff: "VideoOff",
  personPlus: "UserPlus", personMinus: "UserMinus", personCheck: "UserCheck", record: "Circle",
  handshake: "Handshake", play: "Play", pause: "Pause", mic: "Mic", hangup: "PhoneOff",
  expand: "Maximize2", handRaise: "Hand", transferArrows: "ArrowLeftRight", headset: "Headset",
  arrowRight: "ArrowRight", monitor: "Monitor", paperclip: "Paperclip", minimize2: "Minimize2",
  channelPhone: "Phone", whatsapp: "MessageCircle", planner: "Calendar", autoresp: "Reply",
  canned: "MessageSquare", integrations: "Puzzle", apiKey: "Key", webhook: "Webhook",
  language: "Languages", widget: "LayoutGrid", satisfaction: "Smile", fields: "AlignJustify",
  chevRight: "ChevronRight", collapse: "ChevronLeft", thumbUp: "ThumbsUp", thumbDown: "ThumbsDown",
  puzzle: "Puzzle", trash: "Trash2", zoomIn: "ZoomIn", zoomOut: "ZoomOut",
};
(function applyLucide() {
  const L = (typeof lucide !== "undefined" && lucide) || (typeof window !== "undefined" && window.lucide) || {};
  const get = (n) => L[n] || (L.icons && L.icons[n]);
  const make = (node) => React.createElement("svg",
    { viewBox: "0 0 24 24", width: 24, height: 24, fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" },
    (node[2] || []).map((c, i) => React.createElement(c[0], Object.assign({ key: i }, c[1]))));
  for (const k in LU_NAMES) {
    const node = get(LU_NAMES[k]);
    if (node && Array.isArray(node)) I[k] = make(node);
  }
})();

// sentiment faces
const Face = ({ type }) => {
  const m = {
    angry: <path d="M8.5 15.5a4 4 0 0 1 7 0M8 9.5l1.6.8M16 9.5l-1.6.8" />,
    sad: <path d="M8.5 15.5a4 4 0 0 1 7 0M8.5 9.5h.01M15.5 9.5h.01" />,
    neutral: <path d="M9 15h6M8.5 9.5h.01M15.5 9.5h.01" />,
    ok: <path d="M9 14.5a3.2 3.2 0 0 0 6 0M8.5 9.5h.01M15.5 9.5h.01" />,
    happy: <path d="M8.5 14a4 4 0 0 0 7 0M8.5 9.5h.01M15.5 9.5h.01" />,
  };
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="9" />{m[type]}
    </svg>
  );
};

// avatar tints — muted, cohesive
const AV_TINTS = [
  ["oklch(0.93 0.045 200)", "oklch(0.42 0.10 220)"],
  ["oklch(0.93 0.04 255)", "oklch(0.43 0.10 262)"],
  ["oklch(0.94 0.05 150)", "oklch(0.42 0.10 162)"],
  ["oklch(0.95 0.05 75)", "oklch(0.48 0.11 62)"],
  ["oklch(0.94 0.045 18)", "oklch(0.50 0.13 20)"],
  ["oklch(0.93 0.05 305)", "oklch(0.46 0.12 305)"],
];
function tintFor(name) {
  let h = 0;
  for (let i = 0; i < name.length; i++) h = (h * 31 + name.charCodeAt(i)) >>> 0;
  return AV_TINTS[h % AV_TINTS.length];
}
function initials(name) {
  const p = name.trim().split(/\s+/);
  if (p.length === 1) return p[0].slice(0, 2).toUpperCase();
  return (p[0][0] + p[p.length - 1][0]).toUpperCase();
}
const Avatar = ({ name, size = 38, ring = false, fontSize }) => {
  const [bg, fg] = tintFor(name);
  return (
    <div className={"av" + (ring ? " av-ring" : "")} style={{
      width: size, height: size, background: bg, color: fg,
      fontSize: fontSize || Math.round(size * 0.36),
    }}>{initials(name)}</div>
  );
};

const Badge = ({ kind, dot = true, children }) => (
  <span className={"badge badge-" + kind}>{dot && <span className="dot"></span>}{children}</span>
);

/* ---------------- loading skeletons ---------------- */
const Skeleton = ({ w, h = 12, radius = 6, style }) => (
  <span className="skel" style={{ width: w || "100%", height: h, borderRadius: radius, ...style }} />
);
// simulate an initial data fetch; returns true while "loading"
function useLoading(ms = 2200) {
  const [loading, setLoading] = React.useState(true);
  React.useEffect(() => { const t = setTimeout(() => setLoading(false), ms); return () => clearTimeout(t); }, []);
  return loading;
}
const SkelRows = ({ rows = 7, variant = "contact" }) => (
  <React.Fragment>
    {Array.from({ length: rows }).map((_, i) => (
      variant === "contact" ? (
        <div className="skel-contact" key={i}>
          <Skeleton w={40} h={40} radius="50%" />
          <div className="skel-lines"><Skeleton w="55%" h={11} /><Skeleton w="80%" h={10} /></div>
          <Skeleton w={28} h={9} />
        </div>
      ) : (
        <div className="skel-card" key={i}>
          <div className="skel-lines"><Skeleton w="45%" h={11} /><Skeleton w="90%" h={10} /></div>
          <div className="skel-row-end"><Skeleton w={70} h={9} /><Skeleton w={54} h={20} radius={999} /></div>
        </div>
      )
    ))}
  </React.Fragment>
);
const SkelTable = ({ rows = 6, cols = 5 }) => (
  <div className="skel-table">
    {Array.from({ length: rows }).map((_, r) => (
      <div className="skel-trow" key={r}>
        <div className="skel-cell name"><Skeleton w={34} h={34} radius={9} /><Skeleton w="50%" h={12} /></div>
        {Array.from({ length: cols - 1 }).map((_, c) => <div className="skel-cell" key={c}><Skeleton w="65%" h={11} /></div>)}
      </div>
    ))}
  </div>
);

/* ---------------- reusable empty state ---------------- */
const EmptyState = ({ icon = "inbox", title = "Nothing here yet", desc, action, onAction, size = "md" }) => (
  <div className={"empty-state es-" + size}>
    <div className="es-ico">{I[icon] || I.inbox}</div>
    <div className="es-title">{title}</div>
    {desc && <div className="es-desc">{desc}</div>}
    {action && <button className="es-action" onClick={onAction}>{I.plus}{action}</button>}
  </div>
);

/* ---------------- shared nav rail (used by console + assistant) ---------------- */
const RAIL_NAV = [
  { id: "livechats", label: "LiveChats", icon: "chat" },
  { id: "consult", label: "Consult", icon: "consult" },
  { id: "meeting", label: "Meeting", icon: "meeting" },
  { id: "assistant", label: "Assistant", icon: "spark" },
  { id: "knowledge", label: "Knowledge", icon: "knowledge" },
  { id: "history", label: "History", icon: "history" },
  { id: "reports", label: "Reports", icon: "reports" },
  { id: "teams", label: "Teams", icon: "teams" },
  { id: "tickets", label: "Tickets", icon: "tickets" },
];
function ConsoleRail({ active }) {
  return (
    <nav className="rail">
      <div className="rail-logo">CX</div>
      <div className="rail-nav">
        {RAIL_NAV.map((n) => (
          <a key={n.id} className={"rail-item" + (n.id === active ? " active" : "")}
            href={n.id === "assistant" ? "#" : "auroCX Console.html"}
            title={n.label}>
            {I[n.icon]}<span>{n.label}</span>
          </a>
        ))}
      </div>
      <div className="rail-spacer"></div>
      <div className="rail-foot">
        <button className="rail-item"><span style={{ display: "grid", placeItems: "center" }}>{I.settings}</span><span>Settings</span></button>
        <Avatar name="Raj Biyani" size={34} fontSize={12} />
      </div>
    </nav>
  );
}

Object.assign(window, { I, Face, Avatar, Badge, EmptyState, Skeleton, SkelRows, SkelTable, useLoading, tintFor, initials, ConsoleRail });
