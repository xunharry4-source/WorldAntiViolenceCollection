import { useMemo, useState } from "react";
import { quickCheckScore } from "../engine";
import { loadState, saveState } from "../state";

export function QuickCheck() {
  const s = loadState();
  const [q1, setQ1] = useState(false);
  const [q2, setQ2] = useState(false);
  const [q3, setQ3] = useState(false);
  const [q4, setQ4] = useState(false);
  const [q5, setQ5] = useState(false);

  const result = useMemo(() => quickCheckScore({ q1, q2, q3, q4, q5 }), [q1,q2,q3,q4,q5]);

  const summary = result.level === "good"
    ? { cls: "ok", title: "🟢 可信度较高", text: "方案在形式和来源上相对明确，风险较低。仍建议保留书面记录，避免额外承诺。" }
    : result.level === "bad"
      ? { cls: "danger", title: "🔴 可信度较低", text: "方案缺乏明确性，可能无法有效改变当前状态。不建议据此付款或作出承诺。" }
      : { cls: "warning", title: "🟡 可信度有限", text: "方案存在不确定因素。建议在付款或承诺前，要求进一步明确。" };

  function persist(){
    saveState({ ...s, quickAnswers: { q1,q2,q3,q4,q5, result } });
    alert("已保存（用于后续分析参考）");
  }

  return (
    <div className="container">
      <div className="card">
        <div className="pill">1 分钟判断</div>
        <h2 style={{ margin: "10px 0 6px" }}>方案可信度快速判断</h2>
        <div className="muted">回答 5 个问题，获得一个风险提示（非结论性判断）。</div>

        <div className="divider" />

        <div className="grid">
          <label className="checkboxRow"><input type="checkbox" checked={q1} onChange={e=>setQ1(e.target.checked)} /><span><b>Q1</b> 是否有书面确认（短信/邮件/官方系统记录）？</span></label>
          <label className="checkboxRow"><input type="checkbox" checked={q2} onChange={e=>setQ2(e.target.checked)} /><span><b>Q2</b> 是否明确金额与条件（还多少、做什么、后续如何）？</span></label>
          <label className="checkboxRow"><input type="checkbox" checked={q3} onChange={e=>setQ3(e.target.checked)} /><span><b>Q3</b> 是否来自有处置权的一方（官方渠道而非个人承诺）？</span></label>
          <label className="checkboxRow"><input type="checkbox" checked={q4} onChange={e=>setQ4(e.target.checked)} /><span><b>Q4</b> 是否明确后续处理方式（是否暂停联系/进入协商流程等）？</span></label>
          <label className="checkboxRow"><input type="checkbox" checked={q5} onChange={e=>setQ5(e.target.checked)} /><span><b>Q5</b> 是否要求你先付款或先承诺（“先处理一点”）？</span></label>
        </div>

        <div className="divider" />
        <div className={`card ${summary.cls}`} style={{ background: "#fff" }}>
          <div style={{ fontWeight: 800 }}>{summary.title}（得分 {result.score}）</div>
          <div className="muted" style={{ marginTop: 6 }}>{summary.text}</div>
          <div className="divider" />
          <div className="sectionTitle">下一步建议</div>
          <ul className="list">
            <li>在方案未明确前，避免付款或承诺</li>
            <li>要求对方提供书面方案（金额、条件、后续处理方式）</li>
            <li>需要时可去 Analysis 生成针对性方案</li>
          </ul>
        </div>

        <div style={{ display: "flex", gap: 10, marginTop: 12, flexWrap: "wrap" }}>
          <button className="btn secondary" onClick={persist}>保存本次判断</button>
          <a className="btn" href="/analyze">去生成针对性方案</a>
        </div>

        <div className="divider" />
        <div className="muted">本工具为信息性判断与沟通辅助工具，不构成法律意见。</div>
      </div>
    </div>
  );
}
