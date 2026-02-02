import { Link } from "react-router-dom";
import i18n from "../data/i18n.json";

export function Home({ lang }: { lang: "zh" | "en" }) {
  const t = (i18n as any)[lang];
  return (
    <div className="container">
      <div className="card">
        <h1 className="title">{t.home_title}</h1>
        <p className="subtitle">{t.home_subtitle}</p>
        <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
          <Link className="btn" to="/quick">{t.cta_quick}</Link>
          <Link className="btn secondary" to="/analyze">{t.cta_analyze}</Link>
        </div>
        <div className="divider" />
        <div className="sectionTitle">你可能正在遇到这些情况：</div>
        <ul className="list">
          <li>“对方说先处理一点，后面再协调”</li>
          <li>“电话里说可以帮我内部备注”</li>
          <li>“方案说得很模糊，又一直催我决定”</li>
          <li>“不确定是不是第三方，有点不敢信”</li>
        </ul>
        <div className="divider" />
        <div className="muted">{t.disclaimer}</div>
      </div>
    </div>
  );
}
