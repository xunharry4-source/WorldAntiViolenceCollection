import { loadState } from "../state";

export function Share() {
  const st = loadState();
  const plan = st.lastPlan;

  const family = `最近在处理一些需要沟通的事情，\n我已经用工具梳理了当前最稳妥的应对方式。\n\n现在主要是：\n- 先核验和确认方案\n- 不做仓促决定\n- 按步骤来处理\n\n情况是可控的，你不用担心。`;

  const friend = `最近在处理一些沟通上的事情，\n用了一个工具把当前应对步骤整理成了行动清单。\n\n思路就是：\n不急、不乱答应，\n按步骤处理。`;

  const social = `有些事情，\n与其被催着决定，\n不如先把「现在该做什么、不该做什么」理清楚。\n\n用行动清单的方式，会冷静很多。`;

  const brief = plan ? `当前应对方式：\n✔ 先确认方案是否明确\n✔ 只通过合适渠道沟通\n✖ 不在不清楚前做决定` : "";

  function copy(text: string){
    navigator.clipboard.writeText(text);
    alert("已复制到剪贴板");
  }

  return (
    <div className="container">
      <div className="card">
        <div className="pill">分享版文案</div>
        <h2 style={{ margin: "10px 0 6px" }}>行动清单 · 分享模板</h2>
        <div className="muted">分享的是“应对思路”，不包含细节与隐私。</div>

        {brief ? (
          <>
            <div className="divider" />
            <div className="sectionTitle">截图卡片精简版（3 行）</div>
            <div className="card" style={{ background: "#f9fafb" }}>
              <div style={{ whiteSpace: "pre-wrap" }}>{brief}</div>
            </div>
            <button className="btn secondary" style={{ marginTop: 10 }} onClick={() => copy(brief)}>复制精简版</button>
          </>
        ) : null}

        <div className="divider" />
        <div className="sectionTitle">发给家人 / 伴侣</div>
        <div className="card" style={{ background: "#f9fafb" }}>
          <div style={{ whiteSpace: "pre-wrap" }}>{family}</div>
        </div>
        <button className="btn secondary" style={{ marginTop: 10 }} onClick={() => copy(family)}>复制</button>

        <div className="divider" />
        <div className="sectionTitle">发给朋友 / 同事</div>
        <div className="card" style={{ background: "#f9fafb" }}>
          <div style={{ whiteSpace: "pre-wrap" }}>{friend}</div>
        </div>
        <button className="btn secondary" style={{ marginTop: 10 }} onClick={() => copy(friend)}>复制</button>

        <div className="divider" />
        <div className="sectionTitle">朋友圈 / 社交平台（克制版）</div>
        <div className="card" style={{ background: "#f9fafb" }}>
          <div style={{ whiteSpace: "pre-wrap" }}>{social}</div>
        </div>
        <button className="btn secondary" style={{ marginTop: 10 }} onClick={() => copy(social)}>复制</button>

        <div className="divider" />
        <div className="muted">提醒：每个人情况不同，合适的应对方式也会不同。本工具不构成法律意见。</div>
      </div>
    </div>
  );
}
