# ✦ Inkforge — AI Content Generator

A React-based AI content generator built with Vite and the Anthropic Claude API. Generate high-quality blog posts, emails, social media captions, ad copy, and more — powered by engineered prompts.

![Inkforge Screenshot](./screenshot.png)

## 🚀 Features

- **6 Content Types** — Blog posts, professional emails, social captions, summaries, ad copy, LinkedIn posts
- **Prompt Engineering** — Structured, optimized prompts with tone, audience, and format controls
- **Prompt Library** — Curated before/after prompt comparisons showing real improvements
- **Generation History** — Session-based history with copy and download support
- **Clean Dark UI** — Editorial dark theme with smooth animations

## 🛠 Tech Stack

- **React 18** + **Vite**
- **Anthropic Claude API** (`claude-sonnet-4-20250514`)
- CSS Variables + Google Fonts (Playfair Display, DM Mono, DM Sans)

## ⚡ Getting Started

### 1. Clone the repo
```bash
git clone https://github.com/yourusername/inkforge.git
cd inkforge
```

### 2. Install dependencies
```bash
npm install
```

### 3. Add your API key

Create a `.env` file in the root:
```bash
cp .env.example .env
```
Then edit `.env`:
```
VITE_ANTHROPIC_API_KEY=your_anthropic_api_key_here
```
Get your key at [console.anthropic.com](https://console.anthropic.com).

> ⚠️ **Important**: For production, never expose your API key client-side. Use a backend proxy (e.g. Vercel Edge Functions, Netlify Functions, or Express).

### 4. Start the dev server
```bash
npm run dev
```

Visit `http://localhost:5173`

## 📁 Project Structure

```
src/
├── App.jsx              # Root layout + navigation
├── App.css              # Global styles + design system
├── main.jsx             # Entry point
└── pages/
    ├── Generator.jsx    # Main AI content generation page
    ├── Generator.css
    ├── PromptLibrary.jsx # Curated prompt examples with before/after
    ├── PromptLibrary.css
    ├── History.jsx      # Session generation history
    └── History.css
```

## 🧠 How the AI Workflow Works

### Prompt Engineering

Each content type uses a structured prompt template:

```
TASK: [specific instruction]
TOPIC: [user input]
TONE: [selected tone]
AUDIENCE: [target audience]
FORMAT: [type-specific format requirements]
LENGTH: [word/character guidance]
QUALITY: [style guidelines]
```

This structured approach ensures:
- **Consistency** — Same input → same quality output
- **Control** — Format and length are predictable
- **Optimization** — Each content type has tailored instructions

### Prompt Optimization Example

**Weak prompt:**
> "Write a blog about AI in business."

**Optimized prompt:**
> "Write a 700-word SEO-friendly blog post about how AI is transforming operations in mid-sized manufacturing companies. Tone: Authoritative. Audience: C-suite executives. Include: bold opening claim, 3 use cases, risks, and a CTA."

The difference: specificity, audience clarity, format structure, and length guidance.

## 🌐 Deployment

### Deploy to Vercel
```bash
npm run build
vercel --prod
```

Add `VITE_ANTHROPIC_API_KEY` in Vercel's Environment Variables settings.

> For production, move the API call to a Vercel Edge Function or serverless function to keep your API key secure.

### Deploy to Netlify
```bash
npm run build
netlify deploy --prod --dir=dist
```

## 📸 Portfolio Notes

This project demonstrates:
- **Prompt Engineering** — Structured, multi-variable prompts with explicit format and quality requirements
- **Prompt Optimization** — Side-by-side before/after comparisons in the Prompt Library
- **AI Integration** — Direct Anthropic API calls with error handling and loading states
- **Automation Workflow** — Topic → tone → audience → formatted output pipeline
- **React Architecture** — Component-based design with state management and CSS variables

## 📄 License

MIT