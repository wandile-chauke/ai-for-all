import { useState } from "react";
import "./Generator.css";

const CONTENT_TYPES = [
  { value: "blog", label: "Blog Post", icon: "✍️" },
  { value: "email", label: "Professional Email", icon: "📧" },
  { value: "social", label: "Social Media Caption", icon: "📱" },
  { value: "summary", label: "Summary", icon: "📄" },
  { value: "ad", label: "Ad Copy", icon: "📣" },
  { value: "linkedin", label: "LinkedIn Post", icon: "💼" },
];

const TONES = [
  "Professional",
  "Casual",
  "Humorous",
  "Inspirational",
  "Authoritative",
  "Empathetic",
  "Persuasive",
  "Informative",
];

const AUDIENCES = [
  "General Public",
  "Business Executives",
  "Students",
  "Tech Professionals",
  "Marketers",
  "Entrepreneurs",
  "Creatives",
  "Healthcare Workers",
];

const buildPrompt = ({
  topic,
  tone,
  audience,
  contentType,
  extraContext,
}) => {
  const typeConfig = {
    blog: {
      instruction: "Write a compelling, SEO-friendly blog post",
      format:
        "Include an engaging headline, introduction, 3-4 body sections with subheadings, and a conclusion with a call-to-action.",
      lengthHint: "Aim for ~600-800 words.",
    },
    email: {
      instruction: "Write a professional business email",
      format:
        "Include: Subject line, greeting, clear purpose paragraph, supporting details, action items, and a professional sign-off.",
      lengthHint: "Keep it concise — under 200 words.",
    },
    social: {
      instruction: "Write an engaging social media caption",
      format:
        "Include a hook opening, value-packed body, a CTA, and 5–8 relevant hashtags.",
      lengthHint:
        "Keep it under 280 characters (excluding hashtags).",
    },
    summary: {
      instruction: "Write a clear, insightful summary",
      format:
        "Use: A 1-sentence TL;DR, 3 key takeaways as bullet points, and a brief conclusion.",
      lengthHint: "Keep it under 200 words total.",
    },
    ad: {
      instruction: "Write high-converting ad copy",
      format:
        "Include: A punchy headline, a pain-point hook, benefit-driven body (3 bullet points), and a strong CTA with urgency.",
      lengthHint:
        "Keep the headline under 10 words, body under 100 words.",
    },
    linkedin: {
      instruction: "Write a high-engagement LinkedIn post",
      format:
        "Start with a bold first line (hook), share a story or insight, use short paragraphs, end with a question to drive comments.",
      lengthHint: "Aim for 150-300 words.",
    },
  };

  const cfg = typeConfig[contentType] || typeConfig.blog;

  return `You are an expert content strategist and copywriter.

TASK: ${cfg.instruction} about the following topic.

TOPIC: ${topic}
TONE: ${tone}
TARGET AUDIENCE: ${audience}
${extraContext ? `ADDITIONAL CONTEXT: ${extraContext}` : ""}

FORMAT REQUIREMENTS:
${cfg.format}
${cfg.lengthHint}

QUALITY STANDARDS:
- Match the ${tone.toLowerCase()} tone consistently throughout
- Tailor every sentence to resonate with ${audience}
- Avoid filler words and clichés
- Make it original, specific, and actionable
- Use active voice wherever possible

Generate the content now. Do not include any meta-commentary — just the content itself.`;
};

export default function Generator({ addToHistory }) {
  const [form, setForm] = useState({
    topic: "",
    tone: "Professional",
    audience: "General Public",
    contentType: "blog",
    extraContext: "",
  });

  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [showPrompt, setShowPrompt] = useState(false);
  const [copied, setCopied] = useState(false);
  const [wordCount, setWordCount] = useState(0);

  const set = (key) => (e) =>
    setForm((prev) => ({
      ...prev,
      [key]: e.target.value,
    }));

  const generate = async () => {
    if (!form.topic.trim()) {
      setError("Please enter a topic first.");
      return;
    }

    setError("");
    setLoading(true);
    setOutput("");

    const prompt = buildPrompt(form);

    // GROQ API KEY
    const apiKey = import.meta.env.VITE_GROQ_API_KEY;

    if (!apiKey) {
      setError(
        "No API key found. Add VITE_GROQ_API_KEY to your .env file."
      );
      setLoading(false);
      return;
    }

    try {
      // GROQ API REQUEST
      const res = await fetch(
        "https://api.groq.com/openai/v1/chat/completions",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${apiKey}`,
          },
          body: JSON.stringify({
            model: "llama-3.3-70b-versatile",
            messages: [
              {
                role: "user",
                content: prompt,
              },
            ],
            temperature: 0.7,
            max_tokens: 1000,
          }),
        }
      );

      if (!res.ok) {
        const err = await res.json();
        throw new Error(
          err.error?.message || "API request failed"
        );
      }

      const data = await res.json();

      // GROQ RESPONSE FORMAT
      const text =
        data.choices?.[0]?.message?.content ||
        "No content generated.";

      setOutput(text);

      setWordCount(
        text.split(/\s+/).filter(Boolean).length
      );

      addToHistory({
        id: Date.now(),
        topic: form.topic,
        contentType: form.contentType,
        tone: form.tone,
        audience: form.audience,
        output: text,
        timestamp: new Date().toLocaleString(),
      });
    } catch (err) {
      setError(
        err.message ||
          "Something went wrong. Check your API key."
      );
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(output);

    setCopied(true);

    setTimeout(() => {
      setCopied(false);
    }, 2000);
  };

  const selectedType = CONTENT_TYPES.find(
    (t) => t.value === form.contentType
  );

  return (
    <div className="generator-page">
      <div className="page-header">
        <h1 className="page-title">
          Content <span>Generator</span>
        </h1>

        <p className="page-subtitle">
          Craft AI-powered content in seconds —
          engineered prompts, exceptional results.
        </p>
      </div>

      <div className="generator-layout">
        {/* LEFT SIDE */}
        <div className="form-column">

          {/* Content Type */}
          <div className="card">
            <p className="card-title">Content Type</p>

            <div className="type-grid">
              {CONTENT_TYPES.map((t) => (
                <button
                  key={t.value}
                  className={`type-btn ${
                    form.contentType === t.value
                      ? "active"
                      : ""
                  }`}
                  onClick={() =>
                    setForm((prev) => ({
                      ...prev,
                      contentType: t.value,
                    }))
                  }
                >
                  <span className="type-icon">
                    {t.icon}
                  </span>

                  <span>{t.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Topic */}
          <div className="card">
            <p className="card-title">Topic</p>

            <div className="field">
              <label htmlFor="topic">
                What should the content be about?
              </label>

              <input
                id="topic"
                type="text"
                placeholder='e.g. "The benefits of remote work for small businesses"'
                value={form.topic}
                onChange={set("topic")}
              />
            </div>
          </div>

          {/* Tone + Audience */}
          <div className="card two-col">

            <div className="field">
              <label htmlFor="tone">Tone</label>

              <select
                id="tone"
                value={form.tone}
                onChange={set("tone")}
              >
                {TONES.map((t) => (
                  <option key={t}>{t}</option>
                ))}
              </select>
            </div>

            <div className="field">
              <label htmlFor="audience">
                Target Audience
              </label>

              <select
                id="audience"
                value={form.audience}
                onChange={set("audience")}
              >
                {AUDIENCES.map((a) => (
                  <option key={a}>{a}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Extra Context */}
          <div className="card">
            <p className="card-title">
              Extra Context{" "}
              <span className="optional-tag">
                (optional)
              </span>
            </p>

            <textarea
              placeholder="Any specific points, keywords, or constraints to include…"
              rows={3}
              value={form.extraContext}
              onChange={set("extraContext")}
            />
          </div>

          {/* Error */}
          {error && (
            <div className="error-box">
              {error}
            </div>
          )}

          {/* Buttons */}
          <div className="action-row">

            <button
              className="btn btn-primary generate-btn"
              onClick={generate}
              disabled={loading}
            >
              {loading ? (
                <>
                  <span className="spinner" />
                  Generating…
                </>
              ) : (
                <>⚡ Generate Content</>
              )}
            </button>

            <button
              className="btn btn-secondary"
              onClick={() =>
                setShowPrompt((p) => !p)
              }
            >
              {showPrompt
                ? "Hide Prompt"
                : "View Prompt"}
            </button>
          </div>

          {/* Prompt Preview */}
          {showPrompt && (
            <div className="card prompt-preview">
              <p className="card-title">
                ⚙ Optimized Prompt

                <span
                  className="badge badge-accent"
                  style={{ marginLeft: 8 }}
                >
                  Engineered
                </span>
              </p>

              <pre className="prompt-code">
                {buildPrompt(form)}
              </pre>
            </div>
          )}
        </div>

        {/* RIGHT SIDE */}
        <div className="output-column">
          <div className="card output-card">

            <div className="output-header">
              <p className="card-title">
                {selectedType?.icon}{" "}
                {selectedType?.label} Output
              </p>

              {output && (
                <div className="output-meta">

                  <span className="badge badge-teal">
                    {wordCount} words
                  </span>

                  <button
                    className="btn btn-ghost btn-sm"
                    onClick={copyToClipboard}
                  >
                    {copied
                      ? "✓ Copied!"
                      : "Copy"}
                  </button>
                </div>
              )}
            </div>

            {/* Loading */}
            {loading && (
              <div className="loading-state">
                <div className="loading-dots">
                  <span />
                  <span />
                  <span />
                </div>

                <p>Crafting your content…</p>
              </div>
            )}

            {/* Empty */}
            {!loading && !output && (
              <div className="empty-state">
                <div className="empty-state-icon">
                  ✦
                </div>

                <p className="empty-state-title">
                  Ready to generate
                </p>

                <p className="empty-state-desc">
                  Fill in the form and click Generate
                  to create your content.
                </p>
              </div>
            )}

            {/* Output */}
            {!loading && output && (
              <div className="output-text">
                {output
                  .split("\n")
                  .map((line, i) =>
                    line.trim() === "" ? (
                      <br key={i} />
                    ) : (
                      <p key={i}>{line}</p>
                    )
                  )}
              </div>
            )}
          </div>

          {/* Tips */}
          <div className="card tips-card">
            <p className="card-title">
              💡 Prompt Engineering Tips
            </p>

            <div className="tips-list">
              {[
                {
                  tip: "Be Specific",
                  desc:
                    "Narrow topics outperform vague ones — 'remote work for startups' beats 'remote work'.",
                },
                {
                  tip: "Match Your Audience",
                  desc:
                    "Select the right audience — it tailors vocabulary, examples, and complexity.",
                },
                {
                  tip: "Use Extra Context",
                  desc:
                    "Add keywords, key points, or constraints to guide the AI more precisely.",
                },
                {
                  tip: "Iterate",
                  desc:
                    "Generate multiple times and mix the best parts — AI outputs improve with iteration.",
                },
              ].map((item, i) => (
                <div
                  className="tip-item"
                  key={i}
                >
                  <span className="tip-dot" />

                  <div>
                    <strong>{item.tip}</strong>

                    <span>
                      {" "}
                      — {item.desc}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}