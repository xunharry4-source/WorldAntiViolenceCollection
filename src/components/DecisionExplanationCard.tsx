import { useState } from "react";

export function DecisionExplanationCard({ context, explain }: { context: string; explain?: any }) {
  const [open, setOpen] = useState(false);
  if (!context) return null;

  return (
    <div className="card" style={{ marginTop: 12 }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 }}>
        <div>
          <div className="sectionTitle">为什么这样建议？</div>
          <div className="muted">{context}</div>
        </div>
        <button className="btn secondary" onClick={() => setOpen(v => !v)}>
          {open ? "收起" : "展开"}
        </button>
      </div>

      {open && (
        <div style={{ marginTop: 12 }}>
          <div className="divider" />
          <div className="sectionTitle">📌 当前需要注意的情况</div>
          <ul className="list">
            {(explain?.risk_focus || [
              "电话沟通容易产生误解，也不利于留存证据",
              "在方案不清楚前行动，容易被催促做出不利决定"
            ]).slice(0,3).map((x:string, i:number) => <li key={i}>{x}</li>)}
          </ul>

          {explain?.avoid_reason?.length ? (
            <>
              <div className="divider" />
              <div className="sectionTitle">⚠️ 为什么不建议你现在这样做</div>
              <ul className="list">
                {explain.avoid_reason.slice(0,3).map((x:any, i:number) => (
                  <li key={i}><b>{x.action}</b> — {x.reason}</li>
                ))}
              </ul>
            </>
          ) : null}

          {explain?.strategy_reason?.length ? (
            <>
              <div className="divider" />
              <div className="sectionTitle">✅ 更稳妥的做法</div>
              <ul className="list">
                {explain.strategy_reason.slice(0,3).map((x:any, i:number) => (
                  <li key={i}><b>{x.action}</b> — {x.reason}</li>
                ))}
              </ul>
            </>
          ) : null}

          <div className="divider" />
          <div className="muted">本说明为信息性解释，不构成法律意见。</div>
        </div>
      )}
    </div>
  );
}
