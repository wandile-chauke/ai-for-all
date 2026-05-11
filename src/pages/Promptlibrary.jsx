import { useState } from "react";
import "./PromptLibrary.css";

const LIBRARY = [
  {
    category: "Blog Posts",
    icon: "✍️",
    color: "accent",
    prompts: [
      {
        title: "Thought Leadership Blog",
        tags: ["Blog", "Professional", "Executives"],
        description: "Position yourself as an industry expert with a data-backed opinion piece.",
        before: "Write a blog about AI in business.",
        after: `Write a compelling, SEO-friendly blog post about how AI is transforming operations in mid-sized manufacturing companies. 
Tone: Authoritative yet accessible.
Audience: Operations managers and C-suite executives.
Include: A bold opening claim, 3 real-world use cases, potential risks, and an actionable CTA.
Length: 700 words.`,
        improvement: "Added specificity (mid-sized manufacturing), audience targeting, structured format, and length guidance.",
      },
      {
        title: "How-To Tutorial Post",
        tags: ["Blog", "Informative", "Students"],
        description: "Step-by-step educational content that ranks well on search engines.",
        before: "Write a blog about using Python for data analysis.",
        after: `Write a beginner-friendly tutorial blog post: "How to Analyze Sales Data with Python in Under 30 Minutes".
Audience: Marketing professionals with no coding background.
Tone: Friendly, encouraging, and clear.
Format: Intro → Prerequisites → 5 numbered steps with code snippets → Common mistakes → Conclusion with next steps.
Length: 800 words.`,
        improvement: "Added a concrete title with time hook, defined a non-technical audience, specified code inclusion and step-by-step format.",
      },
    ],
  },
  {
    category: "Emails",
    icon: "📧",
    color: "purple",
    prompts: [
      {
        title: "Cold Outreach Email",
        tags: ["Email", "Persuasive", "Entrepreneurs"],
        description: "High-converting cold emails that get responses, not the trash folder.",
        before: "Write an email asking for a meeting.",
        after: `Write a cold outreach email to a startup founder asking for a 20-minute coffee chat.
Context: I'm a UX designer who helped 3 fintech startups increase their user retention by 40%.
Goal: Get a reply agreeing to a call.
Tone: Direct, respectful, and value-first — no fluff.
Format: Subject line + 4 short paragraphs: hook, credibility, specific ask, easy CTA.
Max length: 150 words.`,
        improvement: "Added sender context with proof points, defined goal clearly, specified tone and strict length limit.",
      },
      {
        title: "Client Update Email",
        tags: ["Email", "Professional", "Business Executives"],
        description: "Keep stakeholders informed without overwhelming them.",
        before: "Write an email updating the client on the project.",
        after: `Write a professional client update email for a software development project.
Situation: Week 3 of 8. We're on track, but one feature (user dashboard) is delayed by 2 days due to a third-party API issue.
Tone: Transparent, calm, and solution-focused.
Include: Progress summary, honest status of delay + reason, revised timeline, next steps.
Avoid: Jargon, excuses, and vague language.
Length: Under 180 words.`,
        improvement: "Provided real situation details, required honesty about the delay, specified what to include and what to avoid.",
      },
    ],
  },
  {
    category: "Social Media",
    icon: "📱",
    color: "teal",
    prompts: [
      {
        title: "Viral Twitter/X Thread Hook",
        tags: ["Social", "Casual", "General Public"],
        description: "First-tweet hooks that make people click 'show more'.",
        before: "Write a tweet about productivity.",
        after: `Write the opening tweet of a Twitter thread about a counterintuitive productivity insight.
Topic: Working fewer hours actually increases output quality.
Tone: Confident, slightly provocative, conversational.
Hook formula: Bold contrarian claim → evidence tease → "here's why 🧵"
Max: 280 characters.
No hashtags in the hook tweet.`,
        improvement: "Specified thread format, gave a hook formula, added the contrarian angle and character limit.",
      },
      {
        title: "LinkedIn Engagement Post",
        tags: ["LinkedIn", "Inspirational", "Entrepreneurs"],
        description: "Storytelling posts that drive comments and shares.",
        before: "Write a LinkedIn post about failure.",
        after: `Write a personal LinkedIn post about a professional failure that led to a breakthrough.
Story arc: Set the scene → Describe the failure honestly → Unexpected pivot → Lesson learned.
Tone: Vulnerable but hopeful, not self-pitying.
Format: Short punchy first line (hook), short paragraphs, end with a reflective question for comments.
Length: 200 words. No corporate buzzwords.`,
        improvement: "Defined narrative arc, specified emotional tone, banned buzzwords, and added comment-driving question requirement.",
      },
    ],
  },
  {
    category: "Ad Copy",
    icon: "📣",
    color: "accent",
    prompts: [
      {
        title: "Facebook Ad Copy",
        tags: ["Ad", "Persuasive", "General Public"],
        description: "Scroll-stopping ad copy built on proven direct-response frameworks.",
        before: "Write an ad for my fitness app.",
        after: `Write Facebook ad copy for a fitness app targeting busy professionals aged 28–45.
Product: "FitQuick" — 15-minute AI-personalized daily workouts.
Pain point: No time for the gym.
Offer: 7-day free trial.
Framework: PAS (Problem → Agitate → Solution).
Format: Headline (max 8 words) + Primary text (under 90 words) + CTA button text.
Tone: Energetic, direct, relatable — no clichés like "transform your life".`,
        improvement: "Defined demographics, named the product with USP, specified PAS framework, capped lengths, banned clichés.",
      },
    ],
  },
];

export default function PromptLibrary({ setActivePage }) {
  const [activeCategory, setActiveCategory] = useState(null);
  const [expandedPrompt, setExpandedPrompt] = useState(null);
  const [copiedId, setCopiedId] = useState(null);

  const categories = LIBRARY.map((c) => c.category);
  const filtered = activeCategory
    ? LIBRARY.filter((c) => c.category === activeCategory)
    : LIBRARY;

  const copyPrompt = (promptText, id) => {
    navigator.clipboard.writeText(promptText);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="library-page">
      <div className="page-header">
        <h1 className="page-title">
          Prompt <span>Library</span>
        </h1>
        <p className="page-subtitle">
          Curated, engineered prompts with before/after improvements. Copy and adapt them.
        </p>
      </div>

      {/* Category Filters */}
      <div className="category-filters">
        <button
          className={`filter-btn ${activeCategory === null ? "active" : ""}`}
          onClick={() => setActiveCategory(null)}
        >
          All
        </button>
        {categories.map((cat) => (
          <button
            key={cat}
            className={`filter-btn ${activeCategory === cat ? "active" : ""}`}
            onClick={() => setActiveCategory(cat === activeCategory ? null : cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Prompt Cards */}
      <div className="library-sections">
        {filtered.map((section) => (
          <div key={section.category} className="library-section">
            <div className="section-header">
              <span className="section-icon">{section.icon}</span>
              <h2 className="section-title">{section.category}</h2>
              <span className="section-count">{section.prompts.length} prompts</span>
            </div>

            <div className="prompts-grid">
              {section.prompts.map((prompt, idx) => {
                const id = `${section.category}-${idx}`;
                const isExpanded = expandedPrompt === id;

                return (
                  <div key={id} className={`prompt-card ${isExpanded ? "expanded" : ""}`}>
                    <div className="prompt-card-header">
                      <div>
                        <h3 className="prompt-title">{prompt.title}</h3>
                        <p className="prompt-desc">{prompt.description}</p>
                      </div>
                      <div className="prompt-tags">
                        {prompt.tags.map((tag) => (
                          <span key={tag} className={`badge badge-${section.color}`}>
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    <button
                      className="expand-btn"
                      onClick={() => setExpandedPrompt(isExpanded ? null : id)}
                    >
                      {isExpanded ? "↑ Collapse" : "↓ View Prompt & Improvement"}
                    </button>

                    {isExpanded && (
                      <div className="prompt-details">
                        <div className="divider" />

                        <div className="comparison">
                          <div className="comparison-side before">
                            <div className="comparison-label">
                              <span className="label-dot bad" /> Before (weak prompt)
                            </div>
                            <pre className="comparison-code">{prompt.before}</pre>
                          </div>

                          <div className="comparison-arrow">→</div>

                          <div className="comparison-side after">
                            <div className="comparison-label">
                              <span className="label-dot good" /> After (optimized prompt)
                            </div>
                            <pre className="comparison-code">{prompt.after}</pre>
                          </div>
                        </div>

                        <div className="improvement-note">
                          <span className="improvement-label">✦ What Changed</span>
                          <p>{prompt.improvement}</p>
                        </div>

                        <div className="prompt-actions">
                          <button
                            className="btn btn-primary btn-sm"
                            onClick={() => copyPrompt(prompt.after, id)}
                          >
                            {copiedId === id ? "✓ Copied!" : "Copy Optimized Prompt"}
                          </button>
                          <button
                            className="btn btn-secondary btn-sm"
                            onClick={() => setActivePage("generator")}
                          >
                            Use in Generator →
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}