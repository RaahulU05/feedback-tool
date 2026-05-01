# NL Feedback Generator

An AI essay feedback tool built for English tutors. Generates paragraph-level feedback calibrated to NESA curriculum marking criteria for Year 6 Selective and HSC English Advanced students.

**Live:** [feedback-tool-rouge.vercel.app](https://feedback-tool-rouge.vercel.app)

## What It Does

Paste student writing, select the writing type, and receive targeted feedback for each paragraph mapped to specific curriculum criteria. Designed to replace the manual process of reading, diagnosing, and writing feedback on student essays via Google Docs comments.

## Writing Modes

**Year 6 Selective**
- Creative Writing (macrostructure, Pebble/Rock/Boulder tension, 5 senses, show don't tell)
- Persuasive Writing (PEEL structure, high modality, ethos/pathos/logos)
- Discussion Writing (balanced arguments, low modality, impartiality)
- Opinion / Personal Essay (subjective voice, anecdotal evidence, emotional appeal)
- Informative / Report (objective tone, factual evidence, formal register)

**HSC English Advanced**
- Module C Creative Writing (stimulus integration, sustained motifs, purposeful structure)
- Module C Discursive Writing (exploration over persuasion, voice and register, insight)
- Analytical Essay — Modules A, B, Common (thesis construction, embedded evidence, technique analysis with effect)

## Feedback Hierarchy

Feedback is prioritised top-down so students address high-impact issues first:

1. Structure & Argument
2. Paragraph & Sentence Cohesion
3. Style & Tone
4. Grammar, Spelling & Punctuation
5. Stylistic Techniques

## Tech Stack

- **Frontend:** Next.js (App Router), React, TypeScript
- **Backend:** Next.js API route (serverless function)
- **AI:** Anthropic Claude API
- **Deployment:** Vercel

## Project Structure

```
app/
├── page.tsx                 # Landing page
├── tool/
│   └── page.tsx             # Feedback generator UI + curriculum criteria
└── api/
    └── generate/
        └── route.ts         # Backend: securely proxies Anthropic API calls
```

## Running Locally

```bash
git clone https://github.com/RaahulU05/feedback-tool.git
cd feedback-tool
npm install
```

Create `.env.local` in the project root:

```
ANTHROPIC_API_KEY=your-key-here
```

```bash
npm run dev
```

Open `http://localhost:3000/tool`

## Author

Raahul Umaharan — [GitHub](https://github.com/RaahulU05)