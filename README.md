# Gemini Education — AI-Powered Course Selling & Lead Generation Agent

**Built by:** Pakki Venkata Kesari Nandan · AI/ML Engineer, Medoc Health
**Assignment:** GEMINI Education — AI Agent Development Internship

An AI course advisor + lead-generation system for Gemini Education's training
domains: **CAD, CAM, CAE, CNC Programming, Product Design, Robotics and
Industrial Automation**, with career guidance and placement support.

## What it does
1. **Understands requirements** — conversational AI advisor (chat) with intent
   detection for fees, duration, mode, placement, enrolment and each domain;
   quick-reply chips; works with zero API keys (rule-based NLU) and has an
   optional LLM hook (`window.LLM_ENDPOINT`) to plug in LangChain/OpenAI/Gemini.
2. **Recommends courses** — scoring engine: goal match (50) + budget fit (30)
   + experience/level fit (20) → top-3 ranked courses with % fit, fees, jobs.
3. **Answers course queries** — 12-course catalogue across 7 domains with
   duration, level, mode, fees and target jobs; domain filters.
4. **Collects & qualifies leads** — enrolment/counselling form with automatic
   lead scoring (0–100): start urgency, budget, status, contact completeness.
   Hot ≥70 (call in 1 hr) · Warm 40–69 (WhatsApp in 24 hrs) · Cold <40 (nurture).
5. **Assists enrolment** — one-click Enquire from any course/recommendation
   pre-fills the form; instant confirmation with follow-up SLA.
6. **Personalised career guidance** — 4 career paths (Design, CNC/Manufacturing,
   CAE, Automation) with skill sequence and entry salary bands.
7. **Admin leads dashboard** — search, priority filter, hot/warm/cold stats,
   CSV export for CRM import, sample-lead loader for demo.

## Architecture
```
Browser (single-page app, no build step)
 ├─ index.html   UI: hero, AI advisor, catalogue, career paths, enrol, admin
 ├─ styles.css   responsive dark theme
 └─ app.js       course data · recommendation engine · chat NLU ·
                 lead scoring · localStorage persistence · CSV export
Optional production upgrades: LangChain/CrewAI agent + RAG over course PDFs,
WhatsApp Business API follow-up automation, CRM (HubSpot/Zoho) sync,
payment link generation, analytics dashboard.
```

## Setup / run
No dependencies, no API keys.
```bash
# option 1: just open index.html in a browser
# option 2: local server
python3 -m http.server 8000   # then http://localhost:8000
```
Live demo: deploy this folder free on GitHub Pages / Netlify Drop / Vercel.

## Demo script (3–5 min video)
1. Hero + catalogue filters (30s) → 2. Chat: "I'm a fresher, want a design
job" (45s) → 3. Recommendation panel: goal/budget → best match (45s) →
4. Enrol form submit → Hot lead confirmation (45s) → 5. Admin dashboard:
search, filter, CSV export (45s) → 6. Career paths + closing (30s).

## Files
`index.html` · `styles.css` · `app.js` · `README.md` · `screenshots/`
