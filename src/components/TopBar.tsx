import { Link } from "react-router-dom";

export function TopBar({ lang, onToggleLang }: { lang: "zh"|"en"; onToggleLang: ()=>void }) {
  return (
    <div className="topbar">
      <div className="nav">
        <Link to="/">Home</Link>
        <Link to="/quick">Quick Check</Link>
        <Link to="/analyze">Analysis</Link>
        <Link to="/checklist">Checklist</Link>
        <Link to="/share">Share</Link>
      </div>
      <button className="btn secondary" onClick={onToggleLang}>
        {lang === "zh" ? "EN" : "中文"}
      </button>
    </div>
  );
}
