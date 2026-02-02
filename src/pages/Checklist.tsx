import { loadState } from "../state";
import { ActionChecklistCard } from "../components/ActionChecklistCard";
import { ImpactCard } from "../components/ImpactCard";

export function Checklist() {
  const st = loadState();
  const plan = st.lastPlan;
  const input = st.lastInput;

  const context = input
    ? `当前情况：国家 ${input.country}；对方类型 ${input.creditorType}；联系方式 ${input.method}；还款能力 ${input.ability}；金额 ${input.amount}。`
    : "";

  return (
    <div className="container">
      <ActionChecklistCard plan={plan} context={context} />
      {plan?.impact_guidance ? <ImpactCard impact={plan.impact_guidance} /> : null}
      <div style={{ marginTop: 12 }} className="muted">提示：可直接截图保存；勾选不会被保存（不留存个人数据）。</div>
    </div>
  );
}
