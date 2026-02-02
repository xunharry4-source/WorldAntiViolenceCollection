import { useMemo, useState } from "react";
import regions from "../data/regions.json";
import { analyze, Ability, Amount, CreditorType, Method } from "../engine";
import { loadState, saveState } from "../state";

const creditorOptions: { value: CreditorType; label: string }[] = [
  { value: "BANK", label: "银行 / 信用卡（BANK）" },
  { value: "LICENSED_LENDER", label: "持牌机构（LICENSED）" },
  { value: "THIRD_PARTY", label: "第三方/外包催收（THIRD_PARTY）" }
];

const methodOptions: { value: Method; label: string }[] = [
  { value: "PHONE", label: "电话（PHONE）" },
  { value: "SMS", label: "短信（SMS）" },
  { value: "IM", label: "即时通讯（IM）" },
  { value: "EMAIL", label: "邮件（EMAIL）" },
  { value: "LETTER", label: "信函（LETTER）" }
];

const abilityOptions: { value: Ability; label: string }[] = [
  { value: "NONE", label: "完全无还款能力（NONE）" },
  { value: "LIMITED", label: "暂时困难，后续可能恢复（LIMITED）" },
  { value: "PARTIAL", label: "可少量分期（PARTIAL）" },
  { value: "FULL", label: "有能力但存在争议（FULL）" }
];

const amountOptions: { value: Amount; label: string }[] = [
  { value: "SMALL", label: "小额（SMALL）" },
  { value: "MEDIUM", label: "中等（MEDIUM）" },
  { value: "LARGE", label: "大额（LARGE）" }
];

export function Analyze() {
  const st = loadState();
  const [country, setCountry] = useState<"CN"|"US"|"UK">((st.lastInput?.country) || "CN");
  const [creditorType, setCreditorType] = useState<CreditorType>((st.lastInput?.creditorType) || "THIRD_PARTY");
  const [method, setMethod] = useState<Method>((st.lastInput?.method) || "PHONE");
  const [ability, setAbility] = useState<Ability>((st.lastInput?.ability) || "LIMITED");
  const [amount, setAmount] = useState<Amount>((st.lastInput?.amount) || "MEDIUM");

  const [vagueProposal, setVagueProposal] = useState<boolean>(!!st.lastInput?.flags?.vagueProposal);
  const [partialPaymentRequested, setPartialPaymentRequested] = useState<boolean>(!!st.lastInput?.flags?.partialPaymentRequested);
  const [harassment, setHarassment] = useState<boolean>(!!st.lastInput?.flags?.harassment);
  const [sensitiveInfoRequested, setSensitiveInfoRequested] = useState<boolean>(!!st.lastInput?.flags?.sensitiveInfoRequested);

  const input = useMemo(() => ({
    country,
    creditorType,
    method,
    ability,
    amount,
    flags: { vagueProposal, partialPaymentRequested, harassment, sensitiveInfoRequested }
  }), [country, creditorType, method, ability, amount, vagueProposal, partialPaymentRequested, harassment, sensitiveInfoRequested]);

  function run() {
    const plan = analyze(input);
    saveState({ ...st, lastPlan: plan, lastInput: input });
    window.location.href = "/result";
  }

  return (
    <div className="container">
      <div className="card">
        <div className="pill">Analysis</div>
        <h2 style={{ margin: "10px 0 6px" }}>生成针对性方案</h2>
        <div className="muted">根据你的选择输出“当前最优行动方案”（信息性参考）。</div>

        <div className="divider" />
        <div className="row row-2">
          <div className="field">
            <label>国家/地区</label>
            <select value={country} onChange={e=>setCountry(e.target.value as any)}>
              {(regions as any[]).map(r => <option key={r.code} value={r.code}>{r.label}</option>)}
            </select>
          </div>

          <div className="field">
            <label>对方类型</label>
            <select value={creditorType} onChange={e=>setCreditorType(e.target.value as any)}>
              {creditorOptions.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
            </select>
          </div>

          <div className="field">
            <label>主要联系方式</label>
            <select value={method} onChange={e=>setMethod(e.target.value as any)}>
              {methodOptions.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
            </select>
          </div>

          <div className="field">
            <label>还款能力</label>
            <select value={ability} onChange={e=>setAbility(e.target.value as any)}>
              {abilityOptions.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
            </select>
          </div>

          <div className="field">
            <label>欠款金额区间</label>
            <select value={amount} onChange={e=>setAmount(e.target.value as any)}>
              {amountOptions.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
            </select>
          </div>
        </div>

        <div className="divider" />
        <div className="sectionTitle">高频情形（可多选）</div>
        <div className="grid">
          <label className="checkboxRow"><input type="checkbox" checked={vagueProposal} onChange={e=>setVagueProposal(e.target.checked)} /><span>对方提供的“方案”很模糊（先还一点/后面再说/内部备注）</span></label>
          <label className="checkboxRow"><input type="checkbox" checked={partialPaymentRequested} onChange={e=>setPartialPaymentRequested(e.target.checked)} /><span>对方催促你“先还一部分/先处理一点”</span></label>
          <label className="checkboxRow"><input type="checkbox" checked={harassment} onChange={e=>setHarassment(e.target.checked)} /><span>频繁联系/骚扰（短时间多次电话或信息）</span></label>
          <label className="checkboxRow"><input type="checkbox" checked={sensitiveInfoRequested} onChange={e=>setSensitiveInfoRequested(e.target.checked)} /><span>索要敏感信息（验证码/身份证照片/银行卡等）</span></label>
        </div>

        <div style={{ display: "flex", gap: 10, marginTop: 14, flexWrap: "wrap" }}>
          <button className="btn" onClick={run}>生成方案</button>
          <a className="btn secondary" href="/quick">先做 1 分钟判断</a>
        </div>

        <div className="divider" />
        <div className="muted">提示：本工具提供信息性参考与沟通辅助，不构成法律意见。</div>
      </div>
    </div>
  );
}
