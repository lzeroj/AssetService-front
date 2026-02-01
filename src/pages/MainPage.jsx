import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function MainPage() {
  const [tab, setTab] = useState("asset");
  const navigate = useNavigate();

  return (
    <div className="page">
      <div className="tabs">
        <button
          className={tab === "asset" ? "tab active" : "tab"}
          onClick={() => setTab("asset")}
        >
          자산등록
        </button>
        <button
          className={tab === "trade" ? "tab active" : "tab"}
          onClick={() => setTab("trade")}
        >
          중고거래
        </button>
      </div>

      <main className="content">
        {tab === "asset" && <div>자산등록 조회</div>}
        {tab === "trade" && <div>중고거래 조회</div>}
      </main>
    </div>
  );
}