import { useState } from "react";
import "./History.css";

const TYPE_LABELS = {
  blog: { label: "Blog Post", icon: "✍️" },
  email: { label: "Email", icon: "📧" },
  social: { label: "Social", icon: "📱" },
  summary: { label: "Summary", icon: "📄" },
  ad: { label: "Ad Copy", icon: "📣" },
  linkedin: { label: "LinkedIn", icon: "💼" },
};

export default function History({ history }) {
  const [expanded, setExpanded] = useState(null);
  const [copied, setCopied] = useState(null);

  const copyText = (text, id) => {
    navigator.clipboard.writeText(text);
    setCopied(id);
    setTimeout(() => setCopied(null), 2000);
  };

  const downloadText = (item) => {
    const blob = new Blob([item.output], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${item.contentType}-${item.topic.slice(0, 20).replace(/\s/g, "_")}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  if (history.length === 0) {
    return (
      <div className="history-page">
        <div className="page-header">
          <h1 className="page-title">
            Generation <span>History</span>
          </h1>
          <p className="page-subtitle">
            Every piece of content you generate is saved here for easy reference.
          </p>
        </div>
        <div className="empty-state">
          <div className="empty-state-icon">🕒</div>
          <p className="empty-state-title">No history yet</p>
          <p className="empty-state-desc">
            Generated content will appear here. Head to the Generator to create something!
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="history-page">
      <div className="page-header">
        <h1 className="page-title">
          Generation <span>History</span>
        </h1>
        <p className="page-subtitle">
          {history.length} piece{history.length !== 1 ? "s" : ""} generated this session.
        </p>
      </div>

      {/* Stats Bar */}
      <div className="stats-bar">
        {Object.entries(
          history.reduce((acc, item) => {
            acc[item.contentType] = (acc[item.contentType] || 0) + 1;
            return acc;
          }, {})
        ).map(([type, count]) => (
          <div key={type} className="stat-chip">
            <span>{TYPE_LABELS[type]?.icon}</span>
            <span>{TYPE_LABELS[type]?.label}</span>
            <span className="stat-count">{count}</span>
          </div>
        ))}
      </div>

      <div className="history-list">
        {history.map((item) => {
          const typeInfo = TYPE_LABELS[item.contentType] || { label: item.contentType, icon: "📝" };
          const isExpanded = expanded === item.id;
          const wordCount = item.output.split(/\s+/).filter(Boolean).length;

          return (
            <div key={item.id} className={`history-card ${isExpanded ? "expanded" : ""}`}>
              <div
                className="history-card-header"
                onClick={() => setExpanded(isExpanded ? null : item.id)}
              >
                <div className="history-meta">
                  <span className="history-type-icon">{typeInfo.icon}</span>
                  <div>
                    <p className="history-topic">{item.topic}</p>
                    <p className="history-details">
                      {typeInfo.label} · {item.tone} · {item.audience}
                    </p>
                  </div>
                </div>
                <div className="history-right">
                  <div className="history-badges">
                    <span className="badge badge-accent">{wordCount}w</span>
                    <span className="history-time">{item.timestamp}</span>
                  </div>
                  <span className="expand-chevron">{isExpanded ? "▲" : "▼"}</span>
                </div>
              </div>

              {isExpanded && (
                <div className="history-expanded">
                  <div className="divider" />
                  <div className="history-output">
                    {item.output.split("\n").map((line, i) =>
                      line.trim() === "" ? (
                        <br key={i} />
                      ) : (
                        <p key={i}>{line}</p>
                      )
                    )}
                  </div>
                  <div className="history-actions">
                    <button
                      className="btn btn-primary btn-sm"
                      onClick={() => copyText(item.output, item.id)}
                    >
                      {copied === item.id ? "✓ Copied!" : "Copy"}
                    </button>
                    <button
                      className="btn btn-secondary btn-sm"
                      onClick={() => downloadText(item)}
                    >
                      ↓ Download .txt
                    </button>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}