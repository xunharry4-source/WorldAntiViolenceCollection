import { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./styles.css";
import { loadState, saveState } from "./state";
import { TopBar } from "./components/TopBar";
import { Home } from "./pages/Home";
import { QuickCheck } from "./pages/QuickCheck";
import { Analyze } from "./pages/Analyze";
import { Result } from "./pages/Result";
import { Checklist } from "./pages/Checklist";
import { Share } from "./pages/Share";

export default function App() {
  const [lang, setLang] = useState<"zh"|"en">("zh");

  useEffect(() => {
    const s = loadState();
    setLang(s.lang || "zh");
  }, []);

  function toggleLang(){
    const s = loadState();
    const next = (s.lang === "zh") ? "en" : "zh";
    saveState({ ...s, lang: next });
    setLang(next);
  }

  return (
    <BrowserRouter>
      <div className="container">
        <TopBar lang={lang} onToggleLang={toggleLang} />
      </div>
      <Routes>
        <Route path="/" element={<Home lang={lang} />} />
        <Route path="/quick" element={<QuickCheck />} />
        <Route path="/analyze" element={<Analyze />} />
        <Route path="/result" element={<Result />} />
        <Route path="/checklist" element={<Checklist />} />
        <Route path="/share" element={<Share />} />
      </Routes>
    </BrowserRouter>
  );
}
