export function ActionChecklistCard({ plan, context }: { plan: any; context: string }) {
  if (!plan) return (
    <div className="card"><div className="muted">还没有分析结果。请先去 Analysis 生成方案。</div></div>
  );

  const doNow = (plan.solution?.do_now || plan.recommended || []).slice(0, 3);
  const avoid = (plan.solution?.avoid || plan.do_not || []).slice(0, 3);
  const script = (plan.scripts || [])[0] || "";

  return (
    <div className="card">
      <div className="pill">行动清单（可截图）</div>
      <h2 style={{ margin: "10px 0 6px" }}>{plan.solution?.title || "你的当前应对方案"}</h2>
      <div className="muted">{plan.solution?.why || ""}</div>

      <div className="divider" />
      <div className="sectionTitle">① 当前情况摘要</div>
      <div className="muted">{context}</div>

      <div className="divider" />
      <div className="sectionTitle">② 今天要做的 3 件事</div>
      <div className="grid">
        {doNow.map((x:string, i:number) => (
          <label key={i} className="checkboxRow">
            <input type="checkbox" />
            <span>{x}</span>
          </label>
        ))}
      </div>

      <div className="divider" />
      <div className="sectionTitle">③ 今天不要做的 3 件事</div>
      <ul className="list">
        {avoid.map((x:string, i:number) => <li key={i}>{x}</li>)}
      </ul>

      {script ? (
        <>
          <div className="divider" />
          <div className="sectionTitle">④ 可直接使用的话术</div>
          <div className="card" style={{ background: "#f9fafb" }}>
            <div style={{ whiteSpace: "pre-wrap" }}>{script}</div>
          </div>
        </>
      ) : null}

      <div className="divider" />
      <div className="sectionTitle">⑤ 下一步什么时候再评估</div>
      <div className="muted">{plan.solution?.review_after || "当获得更多书面信息后再评估"}</div>
    </div>
  );
}
