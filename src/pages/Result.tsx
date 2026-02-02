import { loadState } from "../state";
import { DecisionExplanationCard } from "../components/DecisionExplanationCard";
import { ImpactCard } from "../components/ImpactCard";

function riskBadge(risk: string){
  if (risk === "high") return { cls: "danger", text: "高" };
  if (risk === "low") return { cls: "ok", text: "低" };
  return { cls: "warning", text: "中" };
}

export function Result() {
  const st = loadState();
  const plan = st.lastPlan;
  const input = st.lastInput;

  if (!plan || !input) {
    return (
      <div className="container">
        <div className="card">
          <div className="muted">还没有分析结果。请先去 Analysis 生成方案。</div>
          <div style={{ marginTop: 12 }}><a className="btn" href="/analyze">去生成方案</a></div>
        </div>
      </div>
    );
  }

  const rb = riskBadge(plan.risk_level);
  const context = `基于你的选择：国家 ${input.country}，对方类型 ${input.creditorType}，联系方式 ${input.method}，还款能力 ${input.ability}，金额 ${input.amount}。`;

  return (
    <div className="container">
      <div className="card">
        <div className="kpi">
          <div className="box">
            <div className="muted">风险等级</div>
            <div style={{ fontSize: 26, fontWeight: 900 }} className={rb.cls}>{rb.text}</div>
          </div>
          <div className="box">
            <div className="muted">当前方案</div>
            <div style={{ fontWeight: 900 }}>{plan.solution?.title}</div>
          </div>
          <div className="box">
            <div className="muted">阶段</div>
            <div style={{ fontWeight: 900 }}>{plan.stage}</div>
          </div>
        </div>

        <div className="divider" />
        <div className="sectionTitle">你的当前应对方案</div>
        <div className="muted">{plan.solution?.why}</div>

        <DecisionExplanationCard context={context} explain={plan.explain} />

        <div className="divider" />
        <div className="row row-2">
          <div className="card" style={{ background: "#f9fafb" }}>
            <div className="sectionTitle">你现在要做的事</div>
            <ul className="list">
              {(plan.solution?.do_now || plan.recommended || []).slice(0, 6).map((x:string, i:number)=> <li key={i}>{x}</li>)}
            </ul>
          </div>
          <div className="card" style={{ background: "#f9fafb" }}>
            <div className="sectionTitle">你现在不要做的事</div>
            <ul className="list">
              {(plan.solution?.avoid || plan.do_not || []).slice(0, 6).map((x:string, i:number)=> <li key={i}>{x}</li>)}
            </ul>
          </div>
        </div>

        <ImpactCard impact={plan.impact_guidance} />

        <div className="divider" />
        <div className="sectionTitle">可复制话术</div>
        <div className="card" style={{ background: "#f9fafb" }}>
          <div style={{ whiteSpace: "pre-wrap" }}>{(plan.scripts || [])[0] || "（暂无）"}</div>
        </div>

        <div className="divider" />
        <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
          <a className="btn" href="/checklist">生成行动清单（可截图）</a>
          <a className="btn secondary" href="/share">分享版文案</a>
        </div>

        <div className="divider" />
        <div className="muted">本工具为信息性判断与沟通辅助工具，不构成法律意见。</div>
      </div>
    </div>
  );
}
