import { useState } from "react";
import Generator from "./pages/Generator";
import PromptLibrary from "./pages/PromptLibrary";
import History from "./pages/History";
import "./App.css";

export default function App() {
  const [activePage, setActivePage] = useState("generator");
  const [history, setHistory] = useState([]);

  const addToHistory = (entry) => {
    setHistory((prev) => [entry, ...prev].slice(0, 50));
  };

  return (
    <div className="app">
      <nav className="sidebar">
        <div className="sidebar-brand">
          <span className="brand-icon">✦</span>
          <span className="brand-name">Best Generator</span>
        </div>
        <ul className="nav-links">
          {[
            { id: "generator", label: "Generator", icon: "⚡" },
            { id: "library", label: "Prompt Library", icon: "📚" },
            { id: "history", label: "History", icon: "🕒" },
          ].map((item) => (
            <li key={item.id}>
              <button
                className={`nav-btn ${activePage === item.id ? "active" : ""}`}
                onClick={() => setActivePage(item.id)}
              >
                <span className="nav-icon">{item.icon}</span>
                <span>{item.label}</span>
              </button>
            </li>
          ))}
        </ul>
        <div className="sidebar-footer">
          <span>AI Content Generator</span>
          <span className="version">v1.0</span>
        </div>
      </nav>

      <main className="main-content">
        {activePage === "generator" && (
          <Generator addToHistory={addToHistory} />
        )}
        {activePage === "library" && (
          <PromptLibrary setActivePage={setActivePage} />
        )}
        {activePage === "history" && <History history={history} />}
      </main>
    </div>
  );
}