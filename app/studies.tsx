"use client";

/* Interface studies: the four systems Ahmed actually worked on, recreated as
   high-craft UI compositions in the page's own art direction. These are
   illustrations of the kind of interface he builds, not screenshots of client
   systems, and the page labels them that way wherever they appear. */

const spark = (pts: number[], w = 180, h = 46) => {
  const min = Math.min(...pts);
  const max = Math.max(...pts);
  const step = w / (pts.length - 1);
  return pts
    .map((v, i) => `${i === 0 ? "M" : "L"}${(i * step).toFixed(1)},${(h - ((v - min) / (max - min || 1)) * h).toFixed(1)}`)
    .join(" ");
};

const GOLD = [41, 44, 42, 47, 45, 49, 52, 50, 55, 53, 58, 56, 61, 59, 64, 62, 68, 66, 71, 69, 74];

function Trading() {
  return (
    <div className="study study-dark s-trade">
      <div className="s-top">
        <span className="s-logo">M</span>
        <b>Meridian</b>
        <span className="s-tabs"><i className="on">Market</i><i>Orders</i><i>Watchlist</i></span>
        <span className="s-live"><i />Live</span>
      </div>
      <div className="s-main">
        <div className="s-quote">
          <div className="s-sym"><b>XAU / USD</b><span>Gold spot</span></div>
          <div className="s-px">2,418.62 <em>+0.84%</em></div>
          <svg viewBox="0 0 180 46" preserveAspectRatio="none">
            <path d={`${spark(GOLD)}`} fill="none" stroke="#FF652F" strokeWidth="1.6" />
            <path d={`${spark(GOLD)} L180,46 L0,46 Z`} fill="url(#g1)" opacity=".22" />
            <defs>
              <linearGradient id="g1" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#FF652F" /><stop offset="1" stopColor="#FF652F" stopOpacity="0" />
              </linearGradient>
            </defs>
          </svg>
          <div className="s-range"><span>24h low 2,361.10</span><span>high 2,431.90</span></div>
        </div>
        <div className="s-book">
          <div className="s-book-h"><span>Bid</span><span>Size</span></div>
          {[
            ["2,418.40", "12.5", 62],
            ["2,418.10", "8.2", 44],
            ["2,417.85", "23.9", 80],
          ].map(([p, s, w]) => (
            <div className="s-row" key={p}>
              <span className="s-depth" style={{ width: `${w}%` }} />
              <b>{p}</b><span>{s}</span>
            </div>
          ))}
          <div className="s-book-h ask"><span>Ask</span><span>Size</span></div>
          {[
            ["2,418.85", "6.4", 34],
            ["2,419.05", "15.1", 58],
            ["2,419.30", "9.8", 40],
          ].map(([p, s, w]) => (
            <div className="s-row ask" key={p}>
              <span className="s-depth" style={{ width: `${w}%` }} />
              <b>{p}</b><span>{s}</span>
            </div>
          ))}
        </div>
        <div className="s-ticket">
          <div className="s-side"><b>Buy</b><i>Sell</i></div>
          <div className="s-field"><span>Quantity</span><b>10.00 oz</b></div>
          <div className="s-field"><span>Est. total</span><b>$24,186.20</b></div>
          <div className="s-cta">Place order</div>
        </div>
      </div>
    </div>
  );
}

function Billing() {
  const bars = [38, 52, 44, 61, 57, 72, 66, 80, 74, 88, 82, 95];
  return (
    <div className="study study-paper s-bill">
      <aside className="s-side-nav">
        <span className="s-logo">B</span>
        {["Overview", "Invoices", "Plans", "Reports", "Settings"].map((n, i) => (
          <i key={n} className={i === 1 ? "on" : ""}>{n}</i>
        ))}
      </aside>
      <div className="s-bill-main">
        <div className="s-head"><b>Billing overview</b><span>Oct 2026</span></div>
        <div className="s-kpis">
          {[
            ["MRR", "$482,900", "+4.2%"],
            ["Invoices", "1,284", "+128"],
            ["Churn", "1.8%", "-0.3%"],
          ].map(([k, v, d]) => (
            <div className="s-kpi" key={k}>
              <span>{k}</span><b>{v}</b><i>{d}</i>
            </div>
          ))}
        </div>
        <div className="s-chart">
          {bars.map((b, i) => (
            <span key={i} style={{ height: `${b}%` }} className={i === 11 ? "on" : ""} />
          ))}
        </div>
        <div className="s-table">
          {[
            ["INV-1042", "Northwind Ltd", "$12,400", "Paid"],
            ["INV-1041", "Halden Group", "$8,150", "Overdue"],
            ["INV-1040", "Ostrom AB", "$24,900", "Draft"],
          ].map(([id, co, amt, st]) => (
            <div className="s-tr" key={id}>
              <span>{id}</span><b>{co}</b><span>{amt}</span>
              <i className={`pill ${st.toLowerCase()}`}>{st}</i>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function Kyc() {
  return (
    <div className="study study-paper s-kyc">
      <div className="s-head"><b>Verify your business</b><span>Step 2 of 4</span></div>
      <div className="s-steps">
        {["Identity", "Documents", "Screening", "Decision"].map((s, i) => (
          <div className={`s-step ${i < 1 ? "done" : ""} ${i === 1 ? "now" : ""}`} key={s}>
            <span>{i < 1 ? "✓" : i + 1}</span><i>{s}</i>
          </div>
        ))}
      </div>
      <div className="s-kyc-body">
        <div className="s-drop">
          <div className="s-doc">
            <span /><span /><span />
          </div>
          <b>Commercial register</b>
          <span className="s-drop-hint">PDF or JPG, up to 10 MB</span>
          <i className="s-drop-cta">Uploaded · verified</i>
        </div>
        <div className="s-checks">
          {[
            ["Company registration", true],
            ["Beneficial owner match", true],
            ["Sanctions screening", true],
            ["Address proof", false],
          ].map(([label, ok]) => (
            <div className={`s-check ${ok ? "ok" : ""}`} key={String(label)}>
              <span>{ok ? "✓" : "·"}</span>{label}
            </div>
          ))}
          <div className="s-risk">
            <svg viewBox="0 0 60 60">
              <circle cx="30" cy="30" r="25" fill="none" stroke="rgba(20,20,18,.12)" strokeWidth="5" />
              <circle
                cx="30" cy="30" r="25" fill="none" stroke="#FF652F" strokeWidth="5"
                strokeDasharray="157" strokeDashoffset="34" strokeLinecap="round"
                transform="rotate(-90 30 30)"
              />
            </svg>
            <div><b>Low risk</b><span>score 78 / 100</span></div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Clinic() {
  return (
    <div className="study study-phone">
      <div className="s-clinic-site">
        <div className="s-cs-nav"><b>Lumen Clinic</b><span>Treatments</span><span>Doctors</span><span>Prices</span><i>Book</i></div>
        <div className="s-cs-hero">
          <small>Dermatology · Aesthetics</small>
          <h4>Book your skin consultation in under a minute.</h4>
          <div className="s-cs-chips"><span className="on">Facial</span><span>Laser</span><span>Peels</span><span>Injectables</span></div>
        </div>
        <div className="s-cs-docs">
          {[["Dr. Nour Adel", "Dermatology"], ["Dr. Salma Reda", "Aesthetics"], ["Dr. Omar Fathy", "Laser"]].map(([n, r], i) => (
            <div key={n} className={i === 0 ? "on" : ""}><span className="s-avatar" /><b>{n}</b><em>{r}</em></div>
          ))}
        </div>
      </div>
      <div className="s-phone">
        <div className="s-status"><span>9:41</span><span>●●●</span></div>
        <div className="s-ph-head"><b>Clinic</b><i>‹</i></div>
        <div className="s-doctor">
          <span className="s-avatar" />
          <div><b>Dr. Nour Adel</b><span>Dermatology · 4.9 ★</span></div>
        </div>
        <div className="s-days">
          {["Mon 12", "Tue 13", "Wed 14", "Thu 15"].map((d, i) => (
            <span key={d} className={i === 2 ? "on" : ""}>{d}</span>
          ))}
        </div>
        <div className="s-slots">
          {["09:30", "10:15", "11:00", "12:45", "14:30", "15:15"].map((t, i) => (
            <span key={t} className={i === 3 ? "on" : ""}>{t}</span>
          ))}
        </div>
        <div className="s-sum"><span>Wed 14 · 12:45</span><b>$45</b></div>
        <div className="s-cta">Confirm booking</div>
      </div>
    </div>
  );
}

const MAP: Record<string, () => React.ReactElement> = {
  "art-a": Trading,
  "art-b": Billing,
  "art-c": Kyc,
  "art-d": Clinic,
};

export default function Study({ kind }: { kind: string }) {
  const C = MAP[kind] || Trading;
  return (
    <div className="study-frame" aria-hidden="true">
      <C />
    </div>
  );
}
