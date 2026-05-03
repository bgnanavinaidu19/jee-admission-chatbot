import { useState, useEffect } from "react";

// Calibrated Student Counts based on user data
const STUDENT_COUNTS = {
  "OPEN": 1609062,      // 99.32576 -> 10849 CRL
  "OBC-NCL": 391997,   // 99.32576 -> 2643 OBC Rank
  "SC": 180000,
  "ST": 80000,
  "EWS": 150000,
};

function App() {
  const [exam, setExam] = useState("JEE-Main");
  const [rank, setRank] = useState("");
  const [percentile, setPercentile] = useState("");
  const [category, setCategory] = useState("OPEN");
  const [quota, setQuota] = useState("AI");
  const [gender, setGender] = useState("Gender-Neutral");
  const [round, setRound] = useState("6");
  const [counselling, setCounselling] = useState("JoSAA");
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [chatMsg, setChatMsg] = useState("");
  const [chatHistory, setChatHistory] = useState([
    { role: "bot", text: "Hello! I'm your 2026 Admission Assistant. Ask me anything about colleges, fees, or placements!" }
  ]);
  const [selectedCollege, setSelectedCollege] = useState(null);

  // Sync Rank and Percentile based on Category (Only for JEE Main)
  useEffect(() => {
    if (exam === "JEE-Main" && percentile) {
      const total = STUDENT_COUNTS[category] || STUDENT_COUNTS["OPEN"];
      const r = (100 - percentile) * total / 100;
      setRank(Math.round(r));
    }
  }, [category, exam]);

  const handleRankChange = (val) => {
    setRank(val);
    if (exam === "JEE-Main" && val) {
      const total = STUDENT_COUNTS[category] || STUDENT_COUNTS["OPEN"];
      const p = 100 - (val * 100 / total);
      setPercentile(p.toFixed(5));
    } else if (exam === "JEE-Advanced") {
      setPercentile(""); // Percentile not usually used for Advanced in this context
    }
  };

  const handlePercentileChange = (val) => {
    setPercentile(val);
    if (exam === "JEE-Main" && val) {
      const total = STUDENT_COUNTS[category] || STUDENT_COUNTS["OPEN"];
      const r = (100 - val) * total / 100;
      setRank(Math.round(r));
    }
  };

  const predict = async () => {
    if (!rank) {
      alert("Please enter Rank or Percentile");
      return;
    }
    setLoading(true);
    setData([]);
    try {
      const url = new URL("http://127.0.0.1:8000/predict");
      url.searchParams.append("rank", rank);
      url.searchParams.append("category", category);
      url.searchParams.append("quota", quota);
      url.searchParams.append("gender", gender);
      url.searchParams.append("counselling", counselling);
      url.searchParams.append("exam", exam); // New exam parameter
      if (round) url.searchParams.append("round_no", round);

      const res = await fetch(url);
      const result = await res.json();
      setData(result.results || []);
    } catch (err) {
      alert("Error connecting to backend.");
    }
    setLoading(false);
  };

  const sendChat = async () => {
    if (!chatMsg.trim()) return;
    const newHistory = [...chatHistory, { role: "user", text: chatMsg }];
    setChatHistory(newHistory);
    setChatMsg("");
    
    try {
      const res = await fetch("http://127.0.0.1:8000/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: chatMsg, rank, category, exam })
      });
      const data = await res.json();
      setChatHistory([...newHistory, { role: "bot", text: data.reply }]);
    } catch (err) {
      setChatHistory([...newHistory, { role: "bot", text: "Chat server is offline." }]);
    }
  };

  return (
    <div className="app-container">
      <header className="premium-header">
        <h1>🎯 College Predictor <span>2026</span></h1>
        <p>Expert Predictions for IITs, NITs, IIITs & GFTIs</p>
        <div className="trend-tag">⚖️ Calibrated: 99.32% ➔ 10.8k CRL</div>
      </header>

      <main className="content">
        <section className="input-section glass">
          <div className="exam-toggle">
            <button className={exam === "JEE-Main" ? "active" : ""} onClick={() => { setExam("JEE-Main"); setRank(""); setPercentile(""); }}>JEE Main</button>
            <button className={exam === "JEE-Advanced" ? "active" : ""} onClick={() => { setExam("JEE-Advanced"); setRank(""); setPercentile(""); }}>JEE Advanced</button>
          </div>
          
          <div className="input-grid">
            <div className="input-group">
              <label>{exam === "JEE-Main" ? (category === "OPEN" ? "Main CRL Rank" : "Main Category Rank") : "Advanced Rank"}</label>
              <input type="number" placeholder="Rank" value={rank} onChange={(e) => handleRankChange(e.target.value)} />
            </div>
            {exam === "JEE-Main" && (
              <div className="input-group">
                <label>Main Percentile</label>
                <input type="number" step="0.00001" placeholder="99.x" value={percentile} onChange={(e) => handlePercentileChange(e.target.value)} />
              </div>
            )}
            <div className="input-group">
              <label>Category</label>
              <select value={category} onChange={(e) => setCategory(e.target.value)}>
                <option value="OPEN">OPEN (CRL)</option>
                <option value="OBC-NCL">OBC-NCL</option>
                <option value="SC">SC</option>
                <option value="ST">ST</option>
                <option value="EWS">EWS</option>
              </select>
            </div>
            <div className="input-group">
              <label>Quota</label>
              <select value={quota} onChange={(e) => setQuota(e.target.value)}>
                <option value="AI">All India</option>
                <option value="HS">Home State</option>
                <option value="OS">Other State</option>
              </select>
            </div>
            <div className="input-group">
              <label>Counselling</label>
              <select value={counselling} onChange={(e) => {
                setCounselling(e.target.value);
                setRound(e.target.value === "JoSAA" ? "6" : "2");
              }}>
                <option value="JoSAA">JoSAA</option>
                {exam === "JEE-Main" && <option value="CSAB">CSAB</option>}
              </select>
            </div>
            <div className="input-group">
              <label>Round</label>
              <select value={round} onChange={(e) => setRound(e.target.value)}>
                {counselling === "JoSAA" ? (
                  [1, 2, 3, 4, 5, 6].map(r => <option key={r} value={r}>Round {r}</option>)
                ) : (
                  [1, 2].map(r => <option key={r} value={r}>Special Round {r}</option>)
                )}
              </select>
            </div>
          </div>
          <button className="predict-btn" onClick={predict} disabled={loading}>
            {loading ? "Analyzing 2026 Trends..." : `Predict ${exam === "JEE-Main" ? "NIT/IIIT" : "IIT"} Seats`}
          </button>
        </section>

        <section className="results-section">
          <div className="results-info">
             {exam === "JEE-Main" ? "💡 Main Ranks apply to NITs, IIITs, and GFTIs." : "💡 Advanced Ranks apply exclusively to IITs."}
          </div>
          {data.length > 0 ? (
            <div className="results-grid">
              {data.map((item, index) => (
                <div key={index} className={`result-card glass ${item.chance.toLowerCase()}`} onClick={() => setSelectedCollege(item)}>
                  <div className="chance-badge">{item.chance}</div>
                  <div className="placement-brief">{item.avg_pkg} | {item.fee}</div>
                  <h3>{item.institute}</h3>
                  <p className="branch">{item.branch}</p>
                  <div className="card-footer">
                    <span>Round {item.round}</span>
                    <span className="rank-tag">CR: {item.closing_rank}</span>
                  </div>
                </div>
              ))}
            </div>
          ) : !loading && (
            <div className="empty-state glass">
              <p>Enter your {exam} rank to discover your eligible colleges.</p>
            </div>
          )}
        </section>
      </main>

      {/* College Details Modal */}
      {selectedCollege && (
        <div className="modal-overlay" onClick={() => setSelectedCollege(null)}>
          <div className="modal-content glass" onClick={e => e.stopPropagation()}>
            <button className="close-modal" onClick={() => setSelectedCollege(null)}>×</button>
            <div className="modal-header">
              <h2>{selectedCollege.institute}</h2>
              <span className={`modal-chance ${selectedCollege.chance.toLowerCase()}`}>{selectedCollege.chance} Chance</span>
            </div>
            <p className="modal-branch">{selectedCollege.branch}</p>
            <div className="stats-grid">
              <div className="stat-item"><label>Placements</label><div className="stat-val">{selectedCollege.placement}</div></div>
              <div className="stat-item"><label>Avg Package</label><div className="stat-val">{selectedCollege.avg_pkg}</div></div>
              <div className="stat-item"><label>Semester Fee</label><div className="stat-val">{selectedCollege.fee}</div></div>
            </div>
            <div className="prediction-info">
              <h4>2026 Admission Verdict</h4>
              <p>Predicted as <strong>{selectedCollege.chance}</strong> based on historical trends and competition growth. Top recruiters include {selectedCollege.top}.</p>
              <button className="share-btn" onClick={() => alert("Report Copied!")}>Share Report</button>
            </div>
          </div>
        </div>
      )}

      {/* Chatbot */}
      <div className={`chatbot-window glass ${isChatOpen ? "open" : ""}`}>
        <div className="chat-header" onClick={() => setIsChatOpen(!isChatOpen)}>
          <span>🤖 2026 Admission AI</span>
          <div className="chat-controls">
             <button onClick={(e) => { e.stopPropagation(); setChatHistory([{ role: "bot", text: "History Cleared!" }]); }}>🗑️</button>
             <button>{isChatOpen ? "−" : "+"}</button>
          </div>
        </div>
        {isChatOpen && (
          <div className="chat-body">
            <div className="chat-history">
              {chatHistory.map((m, i) => (<div key={i} className={`chat-bubble ${m.role}`}>{m.text}</div>))}
            </div>
            <div className="chat-input">
              <input type="text" placeholder="Ask about IITs or NITs..." value={chatMsg} onChange={(e) => setChatMsg(e.target.value)} onKeyPress={(e) => e.key === "Enter" && sendChat()} />
              <button onClick={sendChat}>Send</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;