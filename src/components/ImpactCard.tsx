import { useState } from "react";

export function ImpactCard({ impact }: { impact: any }) {
  const [open, setOpen] = useState(false);
  if (!impact) return null;

  const blocks = [
    impact.work ? { title: "🧑‍💼 对工作的可能影响", ...impact.work } : null,
    impact.daily_life ? { title: "🏠 对日常生活的可能影响", ...impact.daily_life } : null,
    impact.family ? { title: "👨‍👩‍👧 对家人的可能影响", ...impact.family } : null,
  ].filter(Boolean) as any[];

  return (
    <div className="card" style={{ marginTop: 12 }}>
      <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", gap: 12 }}>
        <div>
          <div className="sectionTitle">💡 可能产生的影响（取决于沟通方式）</div>
          <div className="muted">{impact.note}</div>
        </div>
        <button className="btn secondary" onClick={() => setOpen(v => !v)}>{open ? "收起" : "查看"}</button>
      </div>

      {open && (
        <div style={{ marginTop: 12 }}>
          {blocks.map((b, idx) => (
            <div key={idx} style={{ marginBottom: 12 }}>
              <div className="sectionTitle">{b.title}</div>
              <div className="muted">{b.possible}</div>
              <div style={{ marginTop: 6, fontWeight: 700 }}>降低影响的方式</div>
              <ul className="list">
                {(b.mitigation || []).slice(0,3).map((x:string, i:number) => <li key={i}>{x}</li>)}
              </ul>
            </div>
          ))}
          <div className="muted">提示：以上为常见情况说明，并非一定发生。</div>
        </div>
      )}
    </div>
  );
}
