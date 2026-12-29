import s from "./ProjectScreens.module.css";

/*
  Interface sketches — original mini-UIs drawn for this portfolio.
  They illustrate each product's real scope (meetings, storefronts, role-based admin,
  hiring, event stall booking and study-abroad discovery). They are NOT screenshots.
  All screens share one 320 × 225 coordinate space so they can be dropped into the
  monitor, the workshop windows, or a browser mockup.
*/

export const SCREEN_W = 320;
export const SCREEN_H = 225;

const cls = (animate) => (animate ? s.live : undefined);

/* ───────────────────────── VMeetio ───────────────────────── */
function VMeetio({ animate }) {
  const tiles = [
    { x: 10, y: 34, bg: "#35566a", skin: "#e9c9a7", shirt: "var(--sky)", active: true, name: 30 },
    { x: 164, y: 34, bg: "#2e4a3a", skin: "#c99572", shirt: "var(--leaf-soft)", name: 24 },
    { x: 10, y: 110, bg: "#4b4338", skin: "#f0d3b5", shirt: "var(--orange-soft)", muted: true, name: 34 },
    { x: 164, y: 110, bg: "#333c46", skin: "#a8754f", shirt: "var(--paper-deep)", name: 28 },
  ];
  return (
    <g className={cls(animate)}>
      <rect width="320" height="225" fill="#1c231f" />
      <rect width="320" height="26" fill="#232c27" />
      <circle cx="16" cy="13" r="6" fill="var(--sky)" />
      <path d="M14 10.5l5 2.5-5 2.5z" fill="#1c231f" />
      <text x="28" y="17" fontSize="10.5" fill="#f4ecdb" className={s.t}>VMeetio</text>
      <text x="82" y="16.5" fontSize="8" fill="#8f9a92" className={s.m}>weekly sync · 4</text>
      <rect x="262" y="6" width="50" height="15" rx="7.5" fill="#2f3a34" />
      <circle cx="272" cy="13.5" r="2.6" fill="var(--orange-soft)" className={s.rec} />
      <text x="279" y="17" fontSize="8.5" fill="#f4ecdb" className={s.m}>24:18</text>

      {tiles.map((t, i) => (
        <g key={i}>
          <rect x={t.x} y={t.y} width="146" height="70" rx="6" fill={t.bg} />
          <path d={`M${t.x + 55},${t.y + 70} C${t.x + 55},${t.y + 46} ${t.x + 91},${t.y + 46} ${t.x + 91},${t.y + 70} Z`} fill={t.shirt} />
          <circle cx={t.x + 73} cy={t.y + 31} r="11" fill={t.skin} />
          <path d={`M${t.x + 62},${t.y + 29} a11,11 0 0 1 22,0 q-11,-6 -22,0z`} fill="#1c231f" />
          <rect x={t.x + 7} y={t.y + 54} width={t.name + 10} height="10" rx="3" fill="#000" fillOpacity="0.42" />
          <rect x={t.x + 12} y={t.y + 58} width={t.name} height="2.8" rx="1.4" fill="#f4ecdb" fillOpacity="0.85" />
          {t.muted && (
            <g>
              <circle cx={t.x + 134} cy={t.y + 11} r="7" fill="var(--orange)" />
              <rect x={t.x + 132} y={t.y + 7} width="4" height="7" rx="2" fill="#f4ecdb" />
              <path d={`M${t.x + 129},${t.y + 16} l10,-10`} stroke="#1c231f" strokeWidth="1.6" />
            </g>
          )}
          {t.active && (
            <rect x={t.x} y={t.y} width="146" height="70" rx="6" fill="none" stroke="var(--sky)" strokeWidth="2.4" className={s.ring} />
          )}
        </g>
      ))}

      <g>
        {[112, 146, 180].map((cx, i) => (
          <g key={cx}>
            <circle cx={cx} cy="201" r="12.5" fill="#2f3a34" />
            {i === 0 && (
              <g fill="#f4ecdb">
                <rect x={cx - 2.6} y="194.5" width="5.2" height="9" rx="2.6" />
                <path d={`M${cx - 5},201 a5,5 0 0 0 10,0`} fill="none" stroke="#f4ecdb" strokeWidth="1.3" />
              </g>
            )}
            {i === 1 && (
              <g fill="#f4ecdb">
                <rect x={cx - 6.5} y="197" width="9" height="8" rx="1.8" />
                <path d={`M${cx + 3},200 l4.5,-2.6 v7.2 l-4.5,-2.6z`} />
              </g>
            )}
            {i === 2 && (
              <g fill="none" stroke="#f4ecdb" strokeWidth="1.4" strokeLinejoin="round">
                <rect x={cx - 6.5} y="196" width="13" height="8.5" rx="1.5" />
                <path d={`M${cx},203 v-4.4 M${cx - 2.4},201 l2.4,-2.6 2.4,2.6`} />
              </g>
            )}
          </g>
        ))}
        <rect x="206" y="188.5" width="46" height="25" rx="12.5" fill="var(--orange)" />
        <path d="M222 203.5q8,-5 16,0" stroke="#f4ecdb" strokeWidth="2.4" fill="none" strokeLinecap="round" />
      </g>
    </g>
  );
}

/* ───────────────────────── Arbee Boutique ───────────────────────── */
function Arbee({ animate }) {
  const cards = [
    { x: 14, bg: "var(--sky-soft)" },
    { x: 114, bg: "var(--orange-pale)", hot: true },
    { x: 214, bg: "var(--leaf-pale)" },
  ];
  return (
    <g className={cls(animate)}>
      <rect width="320" height="225" fill="var(--paper-hi)" />
      <rect width="320" height="30" fill="var(--paper)" />
      <line x1="0" y1="30" x2="320" y2="30" stroke="var(--ink)" strokeOpacity="0.12" />
      <text x="14" y="21" fontSize="15" fill="var(--ink)" className={s.serif}>Arbee</text>
      {[104, 136, 168].map((x) => (
        <rect key={x} x={x} y="13" width="22" height="3.6" rx="1.8" fill="var(--ink)" fillOpacity="0.35" />
      ))}
      <g transform="translate(288 8)">
        <path d="M1,6 h14 l-1.2,10 h-11.6z" fill="none" stroke="var(--ink)" strokeWidth="1.5" strokeLinejoin="round" />
        <path d="M4.5,6 a3.5,3.5 0 0 1 7,0" fill="none" stroke="var(--ink)" strokeWidth="1.5" />
        <circle cx="15" cy="4" r="5" fill="var(--orange)" />
        <text x="15" y="6.4" fontSize="6.5" textAnchor="middle" fill="var(--paper-hi)" className={s.t}>2</text>
      </g>

      {["All", "Dresses", "Kurtas", "New in"].map((l, i) => {
        const w = [24, 42, 38, 38][i];
        const x = [14, 44, 92, 136][i];
        return (
          <g key={l}>
            <rect x={x} y="40" width={w} height="14" rx="7" fill={i === 0 ? "var(--ink)" : "none"} stroke="var(--ink)" strokeOpacity={i === 0 ? 1 : 0.28} />
            <text x={x + w / 2} y="49.6" fontSize="7.4" textAnchor="middle" fill={i === 0 ? "var(--paper-hi)" : "var(--ink)"} className={s.t}>{l}</text>
          </g>
        );
      })}

      {cards.map((c, i) => (
        <g key={i}>
          <rect x={c.x} y="64" width="92" height="142" rx="6" fill="var(--paper)" stroke="var(--ink)" strokeOpacity="0.1" />
          <rect x={c.x + 4} y="68" width="84" height="94" rx="4" fill={c.bg} />
          {i === 0 && (
            <path d={`M${c.x + 38},76 l3,14 -13,30 -9,34 q27,8 54,0 l-9,-34 -13,-30 3,-14 -4,0 -3,12 -3,-12z`} fill="var(--sky-deep)" stroke="var(--ink)" strokeWidth="1" strokeLinejoin="round" />
          )}
          {i === 1 && (
            <path d={`M${c.x + 28},80 l-14,12 6,14 8,-4 0,50 h36 v-50 l8,4 6,-14 -14,-12 q-10,8 -20,0 q-10,8 -20,0z`} fill="var(--orange)" stroke="var(--ink)" strokeWidth="1" strokeLinejoin="round" />
          )}
          {i === 2 && (
            <path d={`M${c.x + 30},76 q16,10 30,0 l8,22 q-12,30 -10,64 h-26 q2,-34 -10,-64z`} fill="var(--leaf)" stroke="var(--ink)" strokeWidth="1" strokeLinejoin="round" />
          )}
          <circle cx={c.x + 78} cy="78" r="6" fill="var(--paper-hi)" />
          <path d={`M${c.x + 78},82 l-3,-3 a1.8,1.8 0 0 1 3,-2.4 a1.8,1.8 0 0 1 3,2.4z`} fill="none" stroke="var(--ink)" strokeWidth="1" strokeLinejoin="round" />
          <rect x={c.x + 6} y="170" width="58" height="4.6" rx="2.3" fill="var(--ink)" fillOpacity="0.75" />
          <rect x={c.x + 6} y="180" width="30" height="4.2" rx="2.1" fill="var(--ink)" fillOpacity="0.28" />
          <rect x={c.x + 6} y="191" width="26" height="6" rx="3" fill="var(--orange)" fillOpacity="0.2" />
          {c.hot && (
            <g className={s.bag}>
              <rect x={c.x + 8} y="142" width="76" height="16" rx="8" fill="var(--ink)" />
              <text x={c.x + 46} y="152.6" fontSize="7.6" textAnchor="middle" fill="var(--paper-hi)" className={s.t}>Add to bag</text>
            </g>
          )}
        </g>
      ))}
    </g>
  );
}

/* ───────────────────────── RBAC Admin ───────────────────────── */
function Rbac({ animate }) {
  const cols = ["Users", "Orders", "Reports", "Billing"];
  const rows = [
    { name: "Super Admin", on: [1, 1, 1, 1], fill: "var(--ink)", color: "var(--paper-hi)", indent: 0 },
    { name: "Admin", on: [1, 1, 1, 0], fill: "var(--leaf)", color: "var(--paper-hi)", indent: 8 },
    { name: "Manager", on: [1, 1, 0, 0], fill: "var(--sky)", color: "var(--ink)", indent: 16 },
    { name: "Staff", on: [0, 1, 0, 0], fill: "var(--paper-deep)", color: "var(--ink)", indent: 24 },
  ];
  return (
    <g className={cls(animate)}>
      <rect width="320" height="225" fill="var(--paper-hi)" />
      <rect width="58" height="225" fill="var(--ink)" />
      <rect x="12" y="12" width="16" height="16" rx="4" fill="var(--leaf-soft)" />
      <path d="M16 22 l4 -6 4 6" stroke="var(--ink)" strokeWidth="1.6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          {i === 2 && <rect x="6" y={52 + i * 26 - 6} width="46" height="20" rx="5" fill="#ffffff" fillOpacity="0.14" />}
          <circle cx="16" cy={56 + i * 26} r="3.6" fill={i === 2 ? "var(--leaf-soft)" : "#8f9a92"} />
          <rect x="25" y={54.4 + i * 26} width={i === 2 ? 22 : 18} height="3.4" rx="1.7" fill={i === 2 ? "#f4ecdb" : "#8f9a92"} />
        </g>
      ))}

      <text x="72" y="26" fontSize="12.5" fill="var(--ink)" className={s.serif}>Roles &amp; permissions</text>
      <rect x="72" y="33" width="86" height="3.4" rx="1.7" fill="var(--ink)" fillOpacity="0.25" />
      <rect x="258" y="14" width="50" height="16" rx="8" fill="var(--orange)" />
      <text x="283" y="25" fontSize="7.4" textAnchor="middle" fill="var(--paper-hi)" className={s.t}>+ New role</text>

      <path d="M76 63 v90 M76 82 h4 M76 112 h12 M76 142 h20" stroke="var(--ink)" strokeOpacity="0.25" fill="none" />
      {rows.map((r, i) => {
        const y = 66 + i * 30;
        return (
          <g key={r.name}>
            <rect x={80 + r.indent} y={y} width={66 - r.indent * 0.4} height="20" rx="6" fill={r.fill} />
            <text x={86 + r.indent} y={y + 13} fontSize="7.6" fill={r.color} className={s.t}>{r.name}</text>
          </g>
        );
      })}

      <rect x="162" y="48" width="150" height="148" rx="8" fill="var(--paper)" stroke="var(--ink)" strokeOpacity="0.1" />
      {cols.map((c, i) => (
        <text key={c} x={192 + i * 32} y="63" fontSize="6" textAnchor="middle" fill="var(--ink-mute)" className={s.m}>{c}</text>
      ))}
      <line x1="170" y1="70" x2="304" y2="70" stroke="var(--ink)" strokeOpacity="0.12" />
      {rows.map((r, ri) =>
        r.on.map((on, ci) => {
          const cx = 192 + ci * 32;
          const cy = 76 + ri * 30 + 10;
          const anim = ri === 2 && ci === 2;
          return (
            <g key={`${ri}-${ci}`} transform={`translate(${cx - 10} ${cy - 5})`}>
              <rect width="20" height="10" rx="5" fill={on ? "var(--leaf)" : "var(--paper-deep)"} className={anim ? s.track : undefined} />
              <circle cx={on ? 15 : 5} cy="5" r="3.6" fill="var(--paper-hi)" className={anim ? s.knob : undefined} />
            </g>
          );
        })
      )}
      <g className={s.pointer}>
        <path d="M262 178 l0 14 3.6 -3.4 3 6.4 2.6 -1.2 -3 -6.2 5 -0.2z" fill="var(--ink)" stroke="var(--paper-hi)" strokeWidth="1" strokeLinejoin="round" />
      </g>
    </g>
  );
}

/* ───────────────────────── Recruitify ───────────────────────── */
function Recruitify({ animate }) {
  const cols = [
    { x: 10, title: "Applied", n: 3, dot: "var(--sky-deep)" },
    { x: 88, title: "Screening", n: 2, dot: "var(--leaf)" },
    { x: 166, title: "Interview", n: 2, dot: "var(--orange)" },
    { x: 244, title: "Offer", n: 1, dot: "var(--ink)" },
  ];
  const card = (x, y, k) => (
    <g key={`${x}-${y}`}>
      <rect x={x} y={y} width="66" height="40" rx="5" fill="var(--paper-hi)" stroke="var(--ink)" strokeOpacity="0.12" />
      <circle cx={x + 11} cy={y + 12} r="6" fill={["var(--sky)", "var(--leaf-soft)", "var(--orange-pale)", "var(--paper-deep)"][k % 4]} />
      <rect x={x + 21} y={y + 7} width="30" height="3.6" rx="1.8" fill="var(--ink)" fillOpacity="0.75" />
      <rect x={x + 21} y={y + 14} width="22" height="3" rx="1.5" fill="var(--ink)" fillOpacity="0.28" />
      <rect x={x + 7} y={y + 26} width="26" height="7" rx="3.5" fill="var(--leaf-pale)" />
      <rect x={x + 37} y={y + 26} width="20" height="7" rx="3.5" fill="var(--sky-soft)" />
    </g>
  );
  return (
    <g className={cls(animate)}>
      <rect width="320" height="225" fill="var(--sky-soft)" />
      <rect width="320" height="30" fill="var(--paper-hi)" />
      <circle cx="17" cy="15" r="6.5" fill="var(--ink)" />
      <path d="M14 15.4 l2.2 2.2 4 -4.6" stroke="var(--paper-hi)" strokeWidth="1.6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <text x="29" y="19" fontSize="10.5" fill="var(--ink)" className={s.t}>Recruitify</text>
      <rect x="92" y="9" width="108" height="14" rx="7" fill="var(--paper-lo)" />
      <text x="146" y="19" fontSize="7.4" textAnchor="middle" fill="var(--ink-soft)" className={s.m}>Frontend role · 8 candidates</text>
      <rect x="270" y="8" width="40" height="16" rx="8" fill="var(--orange)" />
      <text x="290" y="19" fontSize="7.4" textAnchor="middle" fill="var(--paper-hi)" className={s.t}>+ Add</text>

      {cols.map((c) => (
        <g key={c.title}>
          <circle cx={c.x + 5} cy="47" r="3.4" fill={c.dot} />
          <text x={c.x + 13} y="50" fontSize="8" fill="var(--ink)" className={s.t}>{c.title}</text>
          <text x={c.x + 62} y="50" fontSize="7.6" textAnchor="end" fill="var(--ink-mute)" className={s.m}>{c.n}</text>
          <rect x={c.x - 4} y="58" width="74" height="158" rx="7" fill="var(--paper-hi)" fillOpacity="0.5" />
        </g>
      ))}
      {[0, 1, 2].map((i) => card(10, 64 + i * 46, i))}
      {[0, 1].map((i) => card(88, 64 + i * 46, i + 1))}
      {card(166, 64, 2)}
      {card(244, 64, 3)}
      <g className={s.drag}>
        <rect x="170" y="112" width="66" height="40" rx="5" fill="rgb(28 35 31 / 0.14)" transform="translate(2 4)" />
        {card(166, 108, 0)}
      </g>
    </g>
  );
}

/* ───────────────────────── BookMyEvent ───────────────────────── */
function BookMyEvent({ animate }) {
  const allotted = new Set(["0-1", "0-3", "1-0", "1-4", "2-2", "2-3"]);
  const preferred = "1-2";
  return (
    <g className={cls(animate)}>
      <rect width="320" height="225" fill="var(--paper)" />
      <rect width="320" height="30" fill="var(--paper-hi)" />
      <path d="M14 8 a6 6 0 0 1 12 0 c0 5 -6 10 -6 10 s-6 -5 -6 -10z" fill="var(--orange)" transform="translate(-1 3)" />
      <circle cx="19" cy="14" r="2" fill="var(--paper-hi)" />
      <text x="32" y="19" fontSize="10.5" fill="var(--ink)" className={s.t}>BookMyEvent</text>
      <rect x="226" y="8" width="84" height="15" rx="7.5" fill="var(--paper-lo)" />
      <text x="268" y="18.4" fontSize="7.4" textAnchor="middle" fill="var(--ink-soft)" className={s.m}>3 live events</text>

      <text x="14" y="45" fontSize="10" fill="var(--ink)" className={s.serif}>Hooghly Beats Music Fest</text>
      <text x="14" y="55" fontSize="6.8" fill="var(--ink-mute)" className={s.m}>Kolkata · Salt Lake</text>

      <rect x="12" y="62" width="204" height="150" rx="8" fill="var(--paper-lo)" stroke="var(--ink)" strokeOpacity="0.18" strokeDasharray="3 3" />
      <text x="114" y="75" fontSize="6.8" textAnchor="middle" fill="var(--ink-mute)" className={s.m}>EVENT GROUND</text>
      <text x="114" y="87" fontSize="7" textAnchor="middle" fill="var(--ink-mute)" className={s.m}>STAGE</text>
      {[0, 1, 2].map((r) =>
        [0, 1, 2, 3, 4].map((c) => {
          const key = `${r}-${c}`;
          const x = 22 + c * 38;
          const y = 94 + r * 36;
          const isAllotted = allotted.has(key);
          const isPreferred = key === preferred;
          return (
            <g key={key}>
              <rect
                x={x}
                y={y}
                width="32"
                height="27"
                rx="4"
                fill={isPreferred ? "var(--orange)" : isAllotted ? "var(--ink-soft)" : "var(--leaf-pale)"}
                stroke={isPreferred ? "var(--orange-ink)" : isAllotted ? "var(--ink)" : "var(--leaf)"}
                strokeWidth="1.2"
                className={isPreferred ? s.pick : undefined}
              />
              {isAllotted && <path d={`M${x + 8},${y + 7} l16,13 M${x + 24},${y + 7} l-16,13`} stroke="var(--paper-deep)" strokeOpacity="0.55" />}
              {!isAllotted && (
                <text x={x + 16} y={y + 17} fontSize="8" textAnchor="middle" fill={isPreferred ? "var(--paper-hi)" : "var(--leaf-deep)"} className={s.m}>
                  {"ABC"[r]}{c + 1}
                </text>
              )}
            </g>
          );
        })
      )}
      <text x="114" y="207" fontSize="7" textAnchor="middle" fill="var(--ink-mute)" className={s.m}>ENTRANCE ▼</text>

      <rect x="226" y="62" width="86" height="150" rx="8" fill="var(--paper-hi)" stroke="var(--ink)" strokeOpacity="0.12" />
      <text x="236" y="78" fontSize="7" fill="var(--ink-mute)" className={s.m}>YOUR APPLICATION</text>
      <text x="236" y="96" fontSize="14" fill="var(--ink)" className={s.serif}>3 preferences</text>
      {["1st · B3", "2nd · A2", "3rd · C4"].map((choice, i) => (
        <g key={choice}>
          <rect x="236" y={105 + i * 13} width="66" height="10" rx="5" fill={i === 0 ? "var(--orange-pale)" : "var(--paper-lo)"} />
          <text x="269" y={113 + i * 13} fontSize="6.8" textAnchor="middle" fill="var(--ink)" className={s.t}>{choice}</text>
        </g>
      ))}
      <g transform="translate(236 151)">
        <rect width="8" height="8" rx="2" fill="var(--leaf-pale)" stroke="var(--leaf)" />
        <text x="12" y="7" fontSize="6.4" fill="var(--ink-mute)" className={s.m}>open</text>
        <rect x="32" width="8" height="8" rx="2" fill="var(--ink-soft)" />
        <text x="44" y="7" fontSize="6.4" fill="var(--ink-mute)" className={s.m}>allotted</text>
      </g>
      <rect x="236" y="184" width="66" height="20" rx="10" fill="var(--orange)" />
      <text x="269" y="197" fontSize="8" textAnchor="middle" fill="var(--paper-hi)" className={s.t}>Apply for stall</text>
      <g className={s.pointer}>
        <path d="M198 182 l0 14 3.6 -3.4 3 6.4 2.6 -1.2 -3 -6.2 5 -0.2z" fill="var(--ink)" stroke="var(--paper-hi)" strokeWidth="1" strokeLinejoin="round" />
      </g>
    </g>
  );
}

/* ───────────────────────── Khaati Dairy ───────────────────────── */
function Khaati({ animate }) {
  const cards = [
    { x: 14, tile: "var(--sky-soft)", kind: "bottle", name: 46, price: "₹60" },
    { x: 114, tile: "var(--orange-pale)", kind: "jar", name: 40, price: "₹420" },
    { x: 214, tile: "var(--leaf-pale)", kind: "butter", name: 52, price: "₹250" },
  ];
  return (
    <g className={cls(animate)}>
      <rect width="320" height="225" fill="var(--paper-hi)" />
      <rect width="320" height="30" fill="var(--paper)" />
      <line x1="0" y1="30" x2="320" y2="30" stroke="var(--ink)" strokeOpacity="0.12" />
      <circle cx="16" cy="15" r="7" fill="var(--leaf)" />
      <path d="M13 15.5c2.5-4 5-4 6.5-3.5-.5 3.5-3 5-6.5 3.5z" fill="var(--leaf-pale)" />
      <text x="28" y="20" fontSize="14" fill="var(--ink)" className={s.serif}>Khaati</text>
      {[120, 158, 196].map((x) => (
        <rect key={x} x={x} y="13.5" width="24" height="3.6" rx="1.8" fill="var(--ink)" fillOpacity="0.35" />
      ))}
      <g transform="translate(288 8)">
        <path d="M1,6 h14 l-1.2,10 h-11.6z" fill="none" stroke="var(--ink)" strokeWidth="1.5" strokeLinejoin="round" />
        <path d="M4.5,6 a3.5,3.5 0 0 1 7,0" fill="none" stroke="var(--ink)" strokeWidth="1.5" />
        <circle cx="15" cy="4" r="5" fill="var(--orange)" />
        <text x="15" y="6.4" fontSize="6.5" textAnchor="middle" fill="var(--paper-hi)" className={s.t}>3</text>
      </g>

      {/* farm-to-doorstep hero band */}
      <rect x="14" y="40" width="292" height="74" rx="7" fill="var(--orange-pale)" stroke="var(--ink)" strokeOpacity="0.16" />
      <text x="26" y="66" fontSize="17" fill="var(--ink)" className={s.serif}>Fresh from the farm</text>
      <rect x="26" y="74" width="86" height="4" rx="2" fill="var(--ink)" fillOpacity="0.3" />
      <rect x="26" y="84" width="68" height="20" rx="10" fill="var(--orange)" />
      <text x="60" y="97.5" fontSize="8" textAnchor="middle" fill="var(--paper-hi)" className={s.t}>Shop now</text>
      {/* milk bottle */}
      <g stroke="var(--ink)" strokeWidth="1.4" strokeLinejoin="round">
        <path d="M244 52h14v6c6 3 8 8 8 14v22c0 3-2 5-5 5h-20c-3 0-5-2-5-5V72c0-6 2-11 8-14z" fill="var(--paper-hi)" />
        <rect x="245" y="44" width="12" height="8" rx="2" fill="var(--sky)" />
        <rect x="240" y="76" width="22" height="15" rx="2" fill="var(--sky-soft)" />
        <path d="M251 79c3 2 4 5 0 9-4-4-3-7 0-9z" fill="var(--leaf)" stroke="none" />
      </g>
      <path d="M276 60q6-6 12 0M276 72q6-6 12 0" stroke="var(--ink)" strokeOpacity="0.35" strokeWidth="1.4" fill="none" strokeLinecap="round" />

      {cards.map((c, i) => (
        <g key={i}>
          <rect x={c.x} y="126" width="92" height="86" rx="6" fill="var(--paper)" stroke="var(--ink)" strokeOpacity="0.12" />
          <rect x={c.x + 4} y="130" width="84" height="44" rx="4" fill={c.tile} />
          {c.kind === "bottle" && (
            <path d={`M${c.x + 40} 138h8v4c3 2 4 5 4 8v14c0 2-1 3-3 3h-10c-2 0-3-1-3-3v-14c0-3 1-6 4-8z`} fill="var(--paper-hi)" stroke="var(--ink)" strokeWidth="1.3" strokeLinejoin="round" />
          )}
          {c.kind === "jar" && (
            <g stroke="var(--ink)" strokeWidth="1.3" strokeLinejoin="round">
              <rect x={c.x + 34} y="142" width="24" height="24" rx="3" fill="var(--paper-hi)" />
              <rect x={c.x + 32} y="136" width="28" height="7" rx="2" fill="var(--orange)" />
              <rect x={c.x + 38} y="149" width="16" height="10" rx="1.5" fill="var(--orange-pale)" />
            </g>
          )}
          {c.kind === "butter" && (
            <g stroke="var(--ink)" strokeWidth="1.3" strokeLinejoin="round">
              <path d={`M${c.x + 30} 168v-14l16-8 20 8v14z`} fill="var(--paper-hi)" />
              <path d={`M${c.x + 30} 154l16 8 20-8`} fill="none" />
              <path d={`M${c.x + 46} 162v6`} fill="none" />
            </g>
          )}
          <rect x={c.x + 6} y="180" width={c.name} height="5" rx="2.5" fill="var(--ink)" fillOpacity="0.75" />
          <text x={c.x + 6} y="202" fontSize="9" fill="var(--orange-ink)" className={s.t}>{c.price}</text>
          <rect x={c.x + 54} y="191" width="32" height="14" rx="7" fill="var(--leaf)" />
          <text x={c.x + 70} y="201" fontSize="7" textAnchor="middle" fill="var(--paper-hi)" className={s.t}>Add</text>
        </g>
      ))}
    </g>
  );
}

/* ───────────────────────── Homeo Storage ───────────────────────── */
function Homeo({ animate }) {
  const files = [
    { x: 70, tile: "var(--sky-soft)", name: 44 },
    { x: 154, tile: "var(--leaf-pale)", name: 38 },
    { x: 238, tile: "var(--orange-pale)", name: 46 },
  ];
  const rows = [
    { name: "Patient records", size: "2.4 MB" },
    { name: "Invoice Jan", size: "840 KB" },
    { name: "Backup", size: "12.1 MB" },
  ];
  return (
    <g className={cls(animate)}>
      <rect width="320" height="225" fill="var(--paper-hi)" />
      <rect width="58" height="225" fill="var(--ink)" />
      <rect x="12" y="12" width="16" height="16" rx="4" fill="var(--leaf-soft)" />
      <path d="M16 22l4-6 4 6" stroke="var(--ink)" strokeWidth="1.6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          {i === 0 && <rect x="6" y={46 + i * 26} width="46" height="20" rx="5" fill="#ffffff" fillOpacity="0.14" />}
          <circle cx="16" cy={56 + i * 26} r="3.6" fill={i === 0 ? "var(--leaf-soft)" : "#8f9a92"} />
          <rect x="25" y={54.4 + i * 26} width={i === 0 ? 22 : 17} height="3.4" rx="1.7" fill={i === 0 ? "#f4ecdb" : "#8f9a92"} />
        </g>
      ))}

      <text x="70" y="24" fontSize="13" fill="var(--ink)" className={s.serif}>All files</text>
      <rect x="176" y="12" width="134" height="17" rx="8.5" fill="var(--paper)" stroke="var(--ink)" strokeOpacity="0.15" />
      <circle cx="188" cy="20.5" r="3.6" fill="none" stroke="var(--ink-mute)" strokeWidth="1.3" />
      <path d="M191 23.5l3 3" stroke="var(--ink-mute)" strokeWidth="1.3" strokeLinecap="round" />
      <text x="199" y="23.5" fontSize="7.4" fill="var(--ink-mute)" className={s.m}>Search storage</text>

      {/* usage */}
      <rect x="70" y="38" width="240" height="34" rx="6" fill="var(--leaf-pale)" />
      <text x="80" y="53" fontSize="7.6" fill="var(--ink)" className={s.t}>Storage used</text>
      <text x="300" y="53" fontSize="7.6" textAnchor="end" fill="var(--ink)" className={s.m}>68% of 100 GB</text>
      <rect x="80" y="58" width="220" height="7" rx="3.5" fill="var(--paper-hi)" />
      <rect x="80" y="58" width="150" height="7" rx="3.5" fill="var(--leaf)" className={animate ? s.bar : undefined} />

      {files.map((f, i) => (
        <g key={i}>
          <rect x={f.x} y="84" width="76" height="60" rx="6" fill="var(--paper)" stroke="var(--ink)" strokeOpacity="0.12" />
          <path d={`M${f.x + 12} 100h14l4 5h20a3 3 0 0 1 3 3v18a3 3 0 0 1-3 3H12a3 3 0 0 1-3-3v-23a3 3 0 0 1 3-3z`} transform={`translate(${f.x - 3} 0)`} fill={f.tile} stroke="var(--ink)" strokeWidth="1.3" strokeLinejoin="round" />
          <rect x={f.x + 9} y="126" width={f.name} height="4.6" rx="2.3" fill="var(--ink)" fillOpacity="0.75" />
          <rect x={f.x + 9} y="134" width="26" height="4" rx="2" fill="var(--ink)" fillOpacity="0.28" />
        </g>
      ))}

      {rows.map((r, i) => {
        const y = 154 + i * 22;
        return (
          <g key={r.name}>
            <rect x="70" y={y} width="240" height="18" rx="4" fill="var(--paper)" stroke="var(--ink)" strokeOpacity="0.1" />
            <rect x="78" y={y + 4.5} width="9" height="9" rx="2" fill={["var(--sky-soft)", "var(--orange-pale)", "var(--leaf-pale)"][i]} stroke="var(--ink)" strokeWidth="1" />
            <rect x="94" y={y + 7} width="74" height="4.4" rx="2.2" fill="var(--ink)" fillOpacity="0.7" />
            <text x="302" y={y + 12.4} fontSize="7" textAnchor="end" fill="var(--ink-mute)" className={s.m}>{r.size}</text>
          </g>
        );
      })}
    </g>
  );
}

/* ───────────────────────── PayFlow ───────────────────────── */
function PayFlow({ animate }) {
  const tx = [
    { name: "Salary credit", amt: "+ ₹1,200", up: true, tile: "var(--leaf-pale)" },
    { name: "Utility bill", amt: "− ₹86", up: false, tile: "var(--orange-pale)" },
    { name: "Transfer", amt: "+ ₹540", up: true, tile: "var(--sky-soft)" },
  ];
  return (
    <g className={cls(animate)}>
      <rect width="320" height="225" fill="var(--paper-hi)" />
      <rect width="320" height="34" fill="var(--ink)" />
      <circle cx="17" cy="17" r="7" fill="var(--sky)" />
      <path d="M14 17h6M17 14v6" stroke="var(--ink)" strokeWidth="1.6" strokeLinecap="round" />
      <text x="30" y="21" fontSize="11" fill="var(--paper-hi)" className={s.t}>PayFlow</text>
      <rect x="96" y="11" width="46" height="13" rx="6.5" fill="#ffffff" fillOpacity="0.16" />
      <text x="119" y="20.2" fontSize="7" textAnchor="middle" fill="var(--paper-hi)" className={s.t}>Send</text>
      <rect x="148" y="11" width="56" height="13" rx="6.5" fill="#ffffff" fillOpacity="0.16" />
      <text x="176" y="20.2" fontSize="7" textAnchor="middle" fill="var(--paper-hi)" className={s.t}>Request</text>
      <circle cx="296" cy="17" r="8" fill="var(--orange-pale)" />

      <text x="16" y="56" fontSize="7.6" fill="var(--ink-mute)" className={s.m}>TOTAL BALANCE</text>
      <text x="16" y="84" fontSize="26" fill="var(--ink)" className={s.serif}>₹12,480</text>
      <text x="16" y="100" fontSize="7.6" fill="var(--leaf)" className={s.t}>▲ 2.4% this month</text>

      {/* card */}
      <rect x="170" y="46" width="134" height="78" rx="9" fill="var(--sky)" stroke="var(--ink)" strokeWidth="1.4" />
      <rect x="180" y="58" width="17" height="13" rx="2.5" fill="var(--orange-pale)" stroke="var(--ink)" strokeWidth="1.1" />
      <path d="M180 64.5h17M188.5 58v13" stroke="var(--ink)" strokeWidth="1" />
      <text x="180" y="94" fontSize="9" fill="var(--paper-hi)" className={s.m}>•••• •••• •••• 4291</text>
      <text x="180" y="110" fontSize="6.4" fill="var(--paper-hi)" className={s.m}>VALID 09/28</text>
      <circle cx="272" cy="104" r="9" fill="var(--orange)" fillOpacity="0.9" />
      <circle cx="286" cy="104" r="9" fill="var(--leaf)" fillOpacity="0.85" />

      <text x="16" y="130" fontSize="7.6" fill="var(--ink-mute)" className={s.m}>RECENT ACTIVITY</text>
      {tx.map((t, i) => {
        const y = 140 + i * 27;
        return (
          <g key={t.name}>
            <rect x="16" y={y} width="288" height="22" rx="6" fill="var(--paper)" stroke="var(--ink)" strokeOpacity="0.1" />
            <circle cx="30" cy={y + 11} r="7" fill={t.tile} stroke="var(--ink)" strokeWidth="1" />
            <rect x="44" y={y + 8.5} width="76" height="4.6" rx="2.3" fill="var(--ink)" fillOpacity="0.7" />
            <rect x="44" y={y + 15} width="42" height="3.6" rx="1.8" fill="var(--ink)" fillOpacity="0.25" />
            <text x="294" y={y + 14.5} fontSize="8.4" textAnchor="end" fill={t.up ? "var(--leaf)" : "var(--ink)"} className={s.t}>{t.amt}</text>
          </g>
        );
      })}
    </g>
  );
}

/* ───────────────────────── Finova ───────────────────────── */
function Finova({ animate }) {
  const kpis = [
    { x: 14, label: "PORTFOLIO", value: "₹48.2k", delta: "+4.1%", up: true },
    { x: 114, label: "ORDERS", value: "1,204", delta: "+126", up: true },
    { x: 214, label: "YIELD", value: "3.8%", delta: "−0.2%", up: false },
  ];
  const pts = "24,158 62,150 100,155 138,138 176,142 214,124 252,128 292,106";
  return (
    <g className={cls(animate)}>
      <rect width="320" height="225" fill="var(--paper-hi)" />
      <rect width="320" height="28" fill="var(--paper)" />
      <line x1="0" y1="28" x2="320" y2="28" stroke="var(--ink)" strokeOpacity="0.12" />
      <text x="14" y="19" fontSize="14" fill="var(--ink)" className={s.serif}>Finova</text>
      {[110, 146, 182].map((x) => (
        <rect key={x} x={x} y="12" width="24" height="3.6" rx="1.8" fill="var(--ink)" fillOpacity="0.35" />
      ))}
      <rect x="252" y="7" width="56" height="15" rx="7.5" fill="var(--ink)" />
      <text x="280" y="17.6" fontSize="7.4" textAnchor="middle" fill="var(--paper-hi)" className={s.t}>Export</text>

      {kpis.map((k) => (
        <g key={k.label}>
          <rect x={k.x} y="38" width="92" height="46" rx="6" fill="var(--paper)" stroke="var(--ink)" strokeOpacity="0.12" />
          <text x={k.x + 8} y="54" fontSize="6.4" fill="var(--ink-mute)" className={s.m}>{k.label}</text>
          <text x={k.x + 8} y="72" fontSize="15" fill="var(--ink)" className={s.serif}>{k.value}</text>
          <text x={k.x + 84} y="72" fontSize="7" textAnchor="end" fill={k.up ? "var(--leaf)" : "var(--orange-ink)"} className={s.t}>{k.delta}</text>
        </g>
      ))}

      <rect x="14" y="94" width="292" height="96" rx="6" fill="var(--paper)" stroke="var(--ink)" strokeOpacity="0.12" />
      <text x="24" y="110" fontSize="7.6" fill="var(--ink-mute)" className={s.m}>REVENUE · LAST 8 WEEKS</text>
      <text x="296" y="110" fontSize="8.4" textAnchor="end" fill="var(--ink)" className={s.t}>₹18,940</text>
      {[126, 146, 166].map((y) => (
        <line key={y} x1="24" y1={y} x2="296" y2={y} stroke="var(--ink)" strokeOpacity="0.09" />
      ))}
      <polygon points={`24,176 ${pts} 292,176`} fill="var(--leaf-pale)" fillOpacity="0.75" />
      <polyline points={pts} fill="none" stroke="var(--leaf)" strokeWidth="2.2" strokeLinejoin="round" strokeLinecap="round" className={animate ? s.line : undefined} />
      <circle cx="292" cy="106" r="3.4" fill="var(--orange)" stroke="var(--paper)" strokeWidth="1.4" />
      {["Jan", "Apr", "Jul", "Oct"].map((m, i) => (
        <text key={m} x={24 + i * 88} y="186" fontSize="6.4" fill="var(--ink-mute)" className={s.m}>{m}</text>
      ))}

      <text x="14" y="206" fontSize="7" fill="var(--ink-mute)" className={s.m}>ALLOCATION</text>
      {[
        { w: 120, fill: "var(--leaf)" },
        { w: 74, fill: "var(--sky)" },
        { w: 44, fill: "var(--orange)" },
      ].map((b, i) => (
        <rect key={i} x={14 + [0, 126, 206][i]} y="210" width={b.w} height="8" rx="4" fill={b.fill} />
      ))}
    </g>
  );
}


/* ───────────────────────── Skoolin ───────────────────────── */
function Skoolin({ animate }) {
  const countries = [
    { x: 14, name: "UK", code: "GB", color: "#dce9f8" },
    { x: 112, name: "Canada", code: "CA", color: "#f7e2d9" },
    { x: 210, name: "Australia", code: "AU", color: "#e4ebd9" },
  ];

  const courses = [
    { name: "Computer Science", tag: "UG", color: "var(--sky-soft)" },
    { name: "Business & MBA", tag: "PG", color: "var(--orange-pale)" },
    { name: "Data Analytics", tag: "PG", color: "var(--leaf-pale)" },
  ];

  return (
    <g className={cls(animate)}>
      <rect width="320" height="225" fill="var(--paper-hi)" />

      {/* Header */}
      <rect width="320" height="31" fill="var(--paper-hi)" />
      <circle cx="20" cy="15.5" r="8" fill="var(--sky)" />
      <path
        d="M16 16l4-5 4 5-4 4z"
        fill="var(--paper-hi)"
      />
      <text
        x="33" y="20" fontSize="13"
        fill="var(--ink)" className={s.serif}
      >
        skoolin
      </text>

      {["Explore", "Universities", "Courses"].map((v, i) => (
        <text
          key={v}
          x={[112, 166, 245][i]}
          y="19"
          fontSize="7"
          fill="var(--ink-soft)"
          className={s.t}
        >
          {v}
        </text>
      ))}

      <circle cx="300" cy="15" r="8" fill="var(--sky-soft)" />

      {/* Hero */}
      <rect
        x="10" y="37" width="300" height="83"
        rx="8" fill="var(--sky-soft)"
      />

      <rect
        x="20" y="46" width="92" height="12"
        rx="6" fill="var(--paper-hi)"
      />
      <text
        x="66" y="54.5" fontSize="6.5"
        textAnchor="middle" fill="var(--sky-deep)"
        className={s.t}
      >
        YOUR GLOBAL JOURNEY
      </text>

      <text
        x="20" y="77" fontSize="16"
        fill="var(--ink)" className={s.serif}
      >
        Dream bigger.
      </text>
      <text
        x="20" y="94" fontSize="16"
        fill="var(--sky-deep)" className={s.serif}
      >
        Study abroad.
      </text>

      <rect
        x="20" y="101" width="83" height="13"
        rx="6.5" fill="var(--ink)"
      />
      <text
        x="61.5" y="110" fontSize="6.8"
        textAnchor="middle" fill="var(--paper-hi)"
        className={s.t}
      >
        Explore opportunities
      </text>

      {/* Globe illustration */}
      <circle cx="258" cy="80" r="29" fill="var(--paper-hi)" />
      <circle
        cx="258" cy="80" r="24"
        fill="var(--sky-soft)"
        stroke="var(--sky-deep)" strokeWidth="1"
      />
      <ellipse
        cx="258" cy="80" rx="11" ry="24"
        fill="none" stroke="var(--sky-deep)"
        strokeOpacity=".45"
      />
      <path
        d="M235 80h46 M239 68q19 9 38 0 M239 92q19-9 38 0"
        fill="none" stroke="var(--sky-deep)"
        strokeOpacity=".45" strokeWidth="1"
      />
      <path
        d="M248 68l5-5 7 3 3 7-5 3-2 8-7-2-4-7z"
        fill="var(--leaf)"
      />
      <circle cx="283" cy="52" r="5" fill="var(--orange)" />
      <path
        d="M281 52h4M283 50v4"
        stroke="var(--paper-hi)" strokeWidth="1"
      />

      {/* Countries */}
      <text
        x="14" y="137" fontSize="8.5"
        fill="var(--ink)" className={s.t}
      >
        Popular destinations
      </text>
      <text
        x="306" y="137" fontSize="6.5"
        textAnchor="end" fill="var(--sky-deep)" className={s.m}
      >
        View all 30+
      </text>

      {countries.map((c) => (
        <g key={c.name}>
          <rect
            x={c.x} y="144" width="92" height="35"
            rx="5" fill={c.color}
          />
          <circle
            cx={c.x + 16} cy="161.5" r="10"
            fill="var(--paper-hi)"
          />
          <text
            x={c.x + 16} y="164"
            fontSize="6.5" textAnchor="middle"
            fill="var(--ink)" className={s.t}
          >
            {c.code}
          </text>
          <text
            x={c.x + 31} y="164"
            fontSize="7.5" fill="var(--ink)"
            className={s.t}
          >
            {c.name}
          </text>
        </g>
      ))}

      {/* Courses */}
      <text
        x="14" y="194" fontSize="8.5"
        fill="var(--ink)" className={s.t}
      >
        Find your perfect course
      </text>

      {courses.map((c, i) => (
        <g key={c.name}>
          <rect
            x={14 + i * 100} y="200"
            width="92" height="19" rx="4"
            fill={c.color}
          />
          <text
            x={20 + i * 100} y="212"
            fontSize="6.6" fill="var(--ink)"
            className={s.t}
          >
            {c.name}
          </text>
          <text
            x={99 + i * 100} y="212"
            fontSize="5.8" textAnchor="end"
            fill="var(--ink-mute)" className={s.m}
          >
            {c.tag}
          </text>
        </g>
      ))}
    </g>
  );
}

const screens = {
  vmeetio: VMeetio,
  arbee: Arbee,
  rbac: Rbac,
  recruitify: Recruitify,
  bookmyevent: BookMyEvent,
  khaati: Khaati,
  homeo: Homeo,
  payflow: PayFlow,
  finova: Finova,
  skoolin: Skoolin,
};

/** Renders a project's interface sketch as an SVG <g> in a 320×225 space. */
export function ProjectScreen({ id, animate = false }) {
  const Screen = screens[id];
  return Screen ? <Screen animate={animate} /> : null;
}

/** Standalone responsive SVG of a sketch. Use inside browser-window mockups. */
export function ScreenSvg({ id, animate = false, title }) {
  return (
    <svg viewBox={`0 0 ${SCREEN_W} ${SCREEN_H}`} role="img" aria-label={title} width="100%" height="100%" preserveAspectRatio="xMidYMid slice" style={{ display: "block" }}>
      <ProjectScreen id={id} animate={animate} />
    </svg>
  );
}
