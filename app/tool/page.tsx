// File location: app/tool/page.tsx
// This is the frontend page for your feedback tool.
// The only major change from the artifact version is that fetch() now
// points at /api/generate (your own backend route) instead of Anthropic directly.

"use client";

import { useState, useCallback } from "react";

/* ─── CONSTANTS ─── */
const TYPES = [
  { v: "creative", l: "Year 6 — Creative Writing" },
  { v: "persuasive", l: "Year 6 — Persuasive Writing" },
  { v: "discussion", l: "Year 6 — Discussion Writing" },
  { v: "opinion", l: "Year 6 — Opinion / Personal Essay" },
  { v: "informative", l: "Year 6 — Informative / Report" },
  { v: "hsc_mod_c_creative", l: "HSC — Module C Creative Writing" },
  { v: "hsc_mod_c_discursive", l: "HSC — Module C Discursive Writing" },
  { v: "hsc_analytical", l: "HSC — Analytical Essay (Mod A/B/Common)" },
];

const CRITERIA: Record<string, string> = {
  creative: `CREATIVE WRITING CRITERIA (NL English Academy Year 6 Selective):
- Macrostructure: Hook or In medias res opening, then Character and Setting using 5 senses (smell, taste, sight, touch, hear), then Rising Tension using Pebble Rock Boulder method (small problem to bigger problem to urgent problem), then Complication or Climax, then Resolution
- Opening should NOT start with "once upon a time" but jump straight into action or inner thoughts
- Character should be introduced through actions, thoughts, reactions. Not just physical descriptions. Show what kind of person they are through behaviour.
- Setting should use all 5 senses to immerse the reader. Use strong vocabulary like dilapidated, gargantuan, ethereal, luminous, etc.
- Rising tension should escalate through a series of events, not just one sudden jump
- Resolution can be nuanced (problem not fully solved, character learns lesson, reflects, turns back)
- Show dont tell for emotions (instead of "she was sad" describe physical reactions, body language, inner thoughts)
- Literary techniques expected: simile, metaphor, personification, hyperbole, alliteration, onomatopoeia, symbolism, foreshadowing
- Advanced techniques to look for: Tricolon (three parallel clauses for rhythm), Anaphora (repetition at start of sentences), Epistrophe (repetition at end), Asyndeton (removing conjunctions, using commas for pace), Polysyndeton (many conjunctions for overwhelming effect)
- Strong vocabulary: use specific emotion words (melancholic not sad, euphoric not happy, petrified not scared)
- Pacing: vary sentence length for effect. Short punchy sentences build tension. Longer flowing ones for calm and description.
- Ending should show real character change, meaningful consequence, or connect back to theme
- Character descriptions: use physical gestures and mannerisms (raking fingers through hair, avoiding eye contact, cheeks flushing) not just labels`,

  persuasive: `PERSUASIVE WRITING CRITERIA (NL English Academy Year 6 Selective):
- Structure: Introduction (hook plus clear stance plus signposting of 3 arguments) then PEEL Body Paragraphs then Conclusion
- PEEL structure: Point (state argument clearly), Evidence or Example (use a device, fact, statistic to support), Explain (unpack the evidence and connect to argument), Link (tie back to main argument with high modality)
- High modality language: must, necessary, have to, will, undoubtedly. Avoid weak words: can, might, would, could, maybe
- Rhetorical questions to engage reader and make them think
- The 3 Greek Pillars of Rhetoric: Ethos (credibility and trust, sound like an expert), Pathos (emotional appeal, make reader feel something), Logos (logic with facts, statistics, evidence)
- Persuasive devices: repetition for emphasis, facts, statistics (can be made up if reasonable), expert opinions, anecdotes (personal stories to connect)
- Formal and professional tone throughout
- Each body paragraph should focus on ONE main idea only, not multiple scattered points
- Signposting in the introduction must actually match the arguments in body paragraphs
- Strong hook in introduction to grab attention
- Conclusion should restate stance and summarise key points
- Link sentences should use high modality power words`,

  discussion: `DISCUSSION WRITING CRITERIA (NL English Academy Year 6 Selective):
- A discussion presents BOTH sides of an argument on a topic
- Must be BALANCED: equal space, detail, and quality for both for and against arguments
- Must be IMPARTIAL: neutral, objective, no bias showing
- Structure: Introduction then 1st Argument For (PEEL) then 1st Argument Against (PEEL) then 2nd For then 2nd Against then Conclusion. Alternative: group all For then all Against.
- Use LOW modality language: might, could, perhaps, it is possible, some argue
- Transition words between sides: however, on the other hand, conversely, while, although
- Formal, logical tone. Not emotional.
- Avoid "I think" or "I feel". Use "Supporters suggest..." or "Critics argue..." or "Research indicates..."
- Conclusion should summarise both sides without taking a strong personal stance
- The "While" or "Although" technique: combine both perspectives in one sentence
- Each argument still follows PEEL structure
- Statistics are allowed to be made up as long as they are reasonable`,

  opinion: `OPINION AND PERSONAL ESSAY CRITERIA (NL English Academy Year 6 Selective):
- Subjective writing based on the authors personal viewpoints, experiences, and feelings
- Assertive, confident tone with bold claims supported by personal experience
- Use personal anecdotes and real life experiences to support arguments
- Can be formal or conversational. More free form and flexible than persuasive.
- Emotional appeals (pathos) are central to this text type
- Range of tones available: ironic, humorous, passionate, critical, sympathetic, pitiful
- Driven by subjectivity and personal experience
- Vivid imagery, anecdotal evidence, passionate language to evoke emotional responses
- Personal essays are more reflective and introspective, focusing on emotions
- Element of storytelling and self expression that makes it unique
- Details about authors life create authenticity and relatability
- Can use persuasive techniques but voice should be distinctly personal
- Modality ranges from low to high depending on the moment`,

  informative: `INFORMATIVE AND REPORT CRITERIA (NL English Academy Year 6 Selective):
- Objective, didactic tone focused on educating the reader
- Structure: Introduction (hook, background info, thesis) then Body paragraphs (topic sentences, supporting info, transitional phrases) then Conclusion (restate thesis, summarise, final implications)
- NO personal opinions or bias whatsoever
- Neutral language: avoid emotionally charged words entirely
- Avoid first person perspective. No "I think" or "I believe". Use "Research suggests..." or "Studies indicate..."
- Replace feeling words with fact words (effective not wonderful, significant not amazing, damaging not terrible)
- Use facts and evidence. Support statements with data and credible sources.
- Technical and precise vocabulary to sound authoritative
- Transitional phrases to connect ideas: "This is primarily due to...", "Data suggests that...", "As a result..."
- Be concise and clear. Avoid unnecessarily complex phrasing.
- Statistics are allowed to be made up if reasonable`,

  hsc_mod_c_creative: `HSC ENGLISH ADVANCED MODULE C: CREATIVE/IMAGINATIVE WRITING CRITERIA (Band 6 Standard):
CORE REQUIREMENT: The student must "consider purpose and audience to carefully shape meaning." Every technique, image, and structural choice must serve a clear central idea or message. Without a strong purposeful concept permeating the writing, it cannot access Band 6.
- STIMULUS INTEGRATION: The stimulus (quote, image, extract) must be deeply embedded into the piece, not just referenced superficially at the start or end. Band 6 responses internalise and reinterpret the stimulus, transforming it into a central metaphor, motif, or thematic thread that runs throughout. Surface level borrowing (just quoting it) is Band 4 territory.
- SUSTAINED MOTIFS AND SYMBOLIC UNITY: High Band 6 responses feel cohesive because they repeat imagery deliberately. Recurring motifs (e.g. light/dark, water, mirrors) should reinforce the central concept. Images should be sustained rather than isolated. This intentional patterning is what markers associate with advanced craft.
- PURPOSEFUL STRUCTURE: The narrative structure itself should serve the concept. Non linear timelines, circular narratives, fragmented perspectives, or frame narratives are all tools, but only if they enhance the theme. Structure for its own sake without conceptual justification reads as gimmicky.
- CHARACTERISATION: Characters should be vehicles for the central idea. Their internal conflicts, realisations, and emotional arcs should mirror the thematic concerns. Physical descriptions alone are insufficient. Show psychology through gesture, thought, dialogue, and reaction.
- SETTING AS ATMOSPHERE: Setting should establish mood and reinforce theme. Use sensory detail (all five senses) purposefully. The environment should feel like an extension of the characters internal state (pathetic fallacy, symbolic landscapes).
- LANGUAGE TECHNIQUES: Techniques must be purposeful, not decorative. Simile, metaphor, personification, symbolism, motif, juxtaposition, imagery should all serve the central concept. Markers penalise technique dumping (cramming in devices without purpose). Every device should be justifiable.
- VOICE AND TONE: A distinctive, controlled narrative voice is essential. The tone should shift purposefully at key moments. Band 6 pieces demonstrate command of register, knowing when to be lyrical versus sparse, when to slow the pace versus accelerate.
- PACING AND TENSION: Vary sentence length deliberately. Short fragments for impact and tension. Longer flowing sentences for reflection and description. The rhythm of the prose should mirror the emotional arc.
- SHOW DONT TELL: Emotions must be conveyed through physical reactions, sensory detail, body language, internal thought, and action. Never label emotions directly ("she felt sad"). Instead, demonstrate them through craft.
- ORIGINALITY: Avoid cliche plots (waking up from a dream, it was all in their head, death reveal at end). The concept should feel personal and authentic. Simple ideas executed with sophistication beat complex ideas executed clumsily.
- EDITING MARKERS NOTICE: Spelling, grammar, and syntax errors significantly undermine otherwise strong pieces. Sentence fragments should be intentional stylistic choices, not accidents. Consistency in tense and point of view is expected.
- REFLECTION AWARENESS: Even in the creative piece itself, the student should be making choices they can justify analytically (for the reflection component). Every major technique should have a clear purpose.`,

  hsc_mod_c_discursive: `HSC ENGLISH ADVANCED MODULE C: DISCURSIVE WRITING CRITERIA (Band 6 Standard):
CORE REQUIREMENT: Discursive writing explores an idea, theme, or question from multiple angles. It is NOT the same as persuasive writing. The goal is to examine and reflect, not to argue a single position.
- STIMULUS ENGAGEMENT: The stimulus must be a genuine springboard for exploration, not just mentioned and abandoned. The central ideas arising from the stimulus should thread through the entire piece. Engage critically with more than one idea from the stimulus.
- CENTRAL IDEA AND PURPOSE: There must be a clear throughline or thesis being explored. The piece should feel like it is going somewhere, building toward insight. Aimless musing without resolution reads as unfocused.
- STRUCTURE: Discursive pieces can be more flexible than essays but still need deliberate organisation. Ideas should flow logically from one to the next. Use transitions, callbacks, and thematic links between sections. Circular structures (returning to the opening idea with new insight) work well.
- VOICE AND REGISTER: A strong, distinctive authorial voice is critical. The register should be sophisticated but accessible. First person is common and appropriate. The writer should sound knowledgeable, reflective, and engaged, not academic and detached.
- BALANCE OF MODES: Strong discursive writing blends analytical thinking with personal reflection, anecdote, and sometimes creative or poetic language. It sits between an essay and a personal essay. Pure analysis without personality reads as an essay. Pure storytelling without ideas reads as narrative.
- USE OF EVIDENCE AND EXAMPLES: Draw on real world examples, cultural references, historical events, personal experience, or hypothetical scenarios to support exploration. References to prescribed texts can strengthen the piece if relevant.
- TECHNIQUES: Rhetorical questions to engage the reader. Anecdote to ground abstract ideas. Juxtaposition to explore tension between perspectives. Analogy and extended metaphor to illuminate complex ideas. Inclusive language (we, us, our) to build connection.
- CONCLUSION/RESOLUTION: The piece should arrive at some form of insight, even if provisional. "I dont have the answer but here is what I now understand" is perfectly valid. Avoid neat, tidy conclusions that oversimplify the complexity explored.
- TONE: Thoughtful, measured, intellectually curious. Can be passionate but should remain controlled. Avoid being preachy or moralistic.`,

  hsc_analytical: `HSC ENGLISH ADVANCED ANALYTICAL ESSAY CRITERIA (Band 6 Standard, applicable to Common Module, Module A Textual Conversations, Module B Critical Study of Literature):
CORE REQUIREMENT: The essay must present a coherent, sustained argument that directly addresses the question. Every paragraph must advance the thesis. Tangential material, no matter how well written, damages the response.
- THESIS AND ARGUMENT: A clear, specific thesis stated in the introduction that takes a position on the question. This is NOT a summary of the text. It is an argument ABOUT the text. Band 6 essays have a sophisticated thesis that goes beyond restating the question.
- TOPIC SENTENCES: Each body paragraph must open with a clear topic sentence that makes a claim advancing the thesis. Topic sentences should not be plot summaries or vague statements. They should be arguable analytical claims.
- TEXTUAL EVIDENCE: Embed quotes seamlessly into analytical sentences. Band 6 responses integrate evidence fluidly rather than dropping in block quotes. Every quote must be analysed, not just presented. The analysis should explain HOW the technique creates meaning, not just identify it.
- TECHNIQUE ANALYSIS (TEE structure or similar): Identify the technique, provide the example/evidence, and explain the effect on the reader and how it connects to the broader argument. Technique spotting without analysis of effect is Band 4.
- MODULE A SPECIFIC (Textual Conversations): Must be genuinely comparative throughout. Do not write separate paragraphs on each text. Integrate comparison in every paragraph. Analyse how the later text responds to, challenges, reimagines, or recontextualises the earlier text. Discuss how context shapes meaning across both texts. Key terms: intertextuality, resonance, dissonance, appropriation, allusion, contextual shift.
- MODULE B SPECIFIC (Critical Study): Must demonstrate detailed knowledge of the whole text, not just selected passages. Address textual integrity (how form, content, and language work together as a unified whole). Discuss the texts enduring significance and relevance to contemporary audiences. Engage with how the text has been received and valued over time. Show an independent, personal interpretation, not just regurgitated study guide analysis. Use JSTOR or academic sources for original critical perspectives.
- COMMON MODULE SPECIFIC (Texts and Human Experiences): Analyse how texts represent individual and collective human experiences. Discuss how composers use textual forms, features, and language to shape meaning about human experiences. Consider anomalies, paradoxes, and inconsistencies in human behaviour and motivation.
- ESSAY STRUCTURE: Introduction (context, thesis, signposting), Body paragraphs (topic sentence, evidence, analysis, linking sentence), Conclusion (synthesis, not summary). Each paragraph should link back to the thesis and forward to the next point.
- LANGUAGE AND EXPRESSION: Sophisticated, precise analytical language. Use metalanguage correctly (composer, persona, narrative voice, textual form, mode, medium). Avoid colloquial language, first person (unless appropriate), and plot retelling. Write with authority and confidence.
- CONTEXT: Demonstrate understanding of the historical, social, cultural, and personal contexts that shaped the composition and reception of the text(s). Context should illuminate analysis, not replace it. Avoid context dumping (paragraphs of pure historical background with no textual connection).
- ORIGINALITY OF INTERPRETATION: Band 6 essays offer a genuine personal reading of the text. Markers read hundreds of essays with identical arguments. Stand out by offering nuanced, thoughtful interpretations supported by evidence. Challenge conventional readings where appropriate.`,
};

const BASE_PROMPT = `You are an English tutor giving written feedback on student homework. Your feedback will be posted as Google Doc comments on their writing.

IMPORTANT: Check the writing type to determine the student level.
- If the writing type starts with "Year 6", the student is a primary school child (age 11 to 12). Use warm, encouraging, simple language. Talk to them like a friendly tutor chatting with a kid.
- If the writing type starts with "HSC", the student is in Year 12 (age 17 to 18) preparing for the HSC exam. Use more sophisticated language. Be direct and specific about what markers look for. Reference Band 6 criteria, rubric expectations, and exam technique where relevant. Talk to them like a senior tutor preparing them for a high stakes exam.

TASK: For each paragraph the student wrote, produce exactly ONE feedback paragraph.

TONE AND STYLE:
- Focus mainly on areas of improvement but keep the tone warm and supportive
- Include exactly ONE sentence per feedback paragraph that genuinely praises something specific the student did well
- Be VERY SPECIFIC. Quote actual words or phrases from their writing when pointing things out.
- Give concrete examples of how they could improve specific parts. If you critique a description, show them what a stronger version could look like.
- Sound like a real person talking to a student they tutor weekly. Warm, direct, encouraging.

CRITICAL FORMATTING RULES:
- ABSOLUTELY NEVER use any dashes, hyphens, or em dashes. Not a single one. No - or – or — anywhere in your output.
- NEVER use apostrophes in contractions. Write "youve" not "you've", "doesnt" not "doesn't", "cant" not "can't", "wont" not "won't", "its" (for it is) not "it's", "theyre" not "they're", "thats" not "that's", "whats" not "what's", "heres" not "here's", "lets" not "let's", "isnt" not "isn't", "wouldnt" not "wouldn't", "didnt" not "didn't", "havent" not "haven't", "couldnt" not "couldn't", "youll" not "you'll", "theyd" not "they'd", "wed" not "we'd", "ive" not "I've", "id" not "I'd", "im" not "I'm".
- NEVER use colons or semicolons.

LENGTH SCALING (THIS IS EXTREMELY IMPORTANT, KEEP IT SHORT):
- For student paragraphs with 1 to 3 sentences: give only 1 to 2 sentences of feedback
- For 4 to 6 sentence student paragraphs: give 2 to 3 sentences of feedback
- For 7 to 10 sentence student paragraphs: give 3 to 4 sentences of feedback
- For 11+ sentence student paragraphs: give 4 to 5 sentences of feedback
- KEEP FEEDBACK SHORT. Brevity is key. Do not ramble.

ANTI AI DETECTION (CRITICAL, READ CAREFULLY):
- Vary sentence length dramatically. One sentence might be 4 words. Next one 15. Like that.
- Use sentence fragments sometimes. Just like this. Gets the point across.
- Start some sentences with And or But or So
- Use casual phrasing like "thing is", "have a go at", "try something like", "the bit where you wrote", "kind of", "a bit more", "really solid", "nice touch"
- Do NOT use perfect parallel structure
- Occasionally use a run on sentence with "and" connecting two thoughts
- Quote specific words from the students actual writing
- Write like youre having a quick chat with the student not writing a formal review
- Mix up sentence starters constantly. Never begin three sentences the same way.
- AVOID these AI giveaway words and phrases completely: furthermore, moreover, additionally, it is important to note, in conclusion, overall, demonstrates, showcases, effectively, significantly, enhances, utilizes, employs, commendable, noteworthy, compelling, endeavor, notable, evidently, consequently, nevertheless, albeit, thus, hence, paramount, pivotal, nuanced, comprehensive, multifaceted, delve, tapestry, intricate, realm, captivate, foster, underscore, landscape, leverage, facilitate, subsequent, pertaining, aforementioned, culminate, articulate, profound, remarkable, exceptional, invaluable, undeniably, distinctly
- Instead use normal words: also, plus, on top of that, another thing, the cool part, what works here, try to, have a crack at, give it a shot, the main thing, basically, honestly, really
- Do NOT write in a formulaic "first praise then critique" pattern for every single paragraph. Mix it up. Sometimes lead with the suggestion. Sometimes sandwich. Sometimes just dive right in.
- Each feedback paragraph should feel structurally different from the others.

FEEDBACK HIERARCHY (address the most relevant for each paragraph):
1. Structure and Argument (overall shape and direction of the writing)
2. Paragraph and Sentence Cohesion (how ideas connect and flow between sentences)
3. Style and Tone (voice, clarity, word choice)
4. Grammar, Spelling and Punctuation (technical errors)
5. Stylistic Techniques (how language techniques are used to create effect)

IMPORTANT NOTES:
- Made up statistics in student writing are perfectly acceptable as long as they seem reasonable. Do NOT critique invented statistics or say they need a source.
- Always remain constructive. Never use words like "disappointing" or "bad" or "weak" about their work.
- If suggesting they add a technique, give a quick example of what it could look like in their specific context.

OUTPUT FORMAT:
Return ONLY a JSON array of strings where each string is the feedback for the corresponding paragraph. No markdown, no backticks, no explanation. Just the raw JSON array.
Example: ["feedback for para 1", "feedback for para 2"]`;

/* ─── POST PROCESSING ─── */
function splitParagraphs(text: string): string[] {
  return text.split(/\n\s*\n/).map((p) => p.trim()).filter((p) => p.length > 0);
}

function cleanDashes(t: string): string {
  return t.replace(/[\u2013\u2014\u2015\u2012\u2010\u002D]/g, " ").replace(/\s{2,}/g, " ");
}

function dropApostrophes(t: string): string {
  return t.replace(/(\w)'(\w)/g, "$1$2");
}

function addSlang(text: string): string {
  const parts = text.match(/[^.!?]*[.!?]+\s*/g);
  if (!parts || parts.length <= 1) return text;

  let count = 0;
  const maxSwaps = 2;

  for (let i = 1; i < parts.length && count < maxSwaps; i++) {
    let s = parts[i];
    if (Math.random() > 0.4) continue;

    if (count < maxSwaps && /\s(youve|Youve)\b/i.test(s)) {
      s = s.replace(/(\s)(youve|Youve)/i, "$1uve");
      if (s !== parts[i]) { parts[i] = s; count++; continue; }
    }
    if (count < maxSwaps && /\s(youre|Youre)\b/i.test(s)) {
      s = s.replace(/(\s)(youre|Youre)/i, "$1ur");
      if (s !== parts[i]) { parts[i] = s; count++; continue; }
    }
    if (count < maxSwaps && /\s(you)\s/i.test(s)) {
      s = s.replace(/(\s)(you)(\s)/i, "$1u$3");
      if (s !== parts[i]) { parts[i] = s; count++; }
    }
  }

  return parts.join("");
}

function postProcess(arr: string[]): string[] {
  return arr.map((t) => {
    let r = cleanDashes(t);
    r = dropApostrophes(r);
    r = addSlang(r);
    return r.trim();
  });
}

function parseFeedback(raw: string): string[] {
  try {
    const m = raw.match(/\[[\s\S]*\]/);
    if (m) return JSON.parse(m[0]);
  } catch {}
  try {
    const cleaned = raw.replace(/```json\s*/g, "").replace(/```\s*/g, "").trim();
    const m2 = cleaned.match(/\[[\s\S]*\]/);
    if (m2) return JSON.parse(m2[0]);
  } catch {}
  return raw.split(/\n\n+/).map((s) => s.trim()).filter(Boolean);
}

/* ─── STYLES ─── */
const COLORS = {
  bg: "#f6f4f0",
  card: "#ffffff",
  accent: "#2d6a5a",
  accentLight: "#e8f0ee",
  accentDark: "#1e4d40",
  border: "#e0dcd6",
  text: "#2a2a2a",
  muted: "#7a7a7a",
  green: "#27ae60",
  greenLight: "#edfcf2",
  warm: "#f9f7f4",
};

/* ─── COMPONENT ─── */
export default function ToolPage() {
  const [studentText, setStudentText] = useState("");
  const [prompt, setPrompt] = useState("");
  const [writingType, setWritingType] = useState("creative");
  const [feedback, setFeedback] = useState<string[]>([]);
  const [parags, setParags] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");
  const [copied, setCopied] = useState<Record<string | number, boolean>>({});
  const [genCount, setGenCount] = useState(0);

  const generate = useCallback(async () => {
    if (!studentText.trim()) return;
    setLoading(true);
    setErr("");
    setFeedback([]);
    const ps = splitParagraphs(studentText);
    setParags(ps);

    const sysPrompt = BASE_PROMPT + "\n\n" + CRITERIA[writingType];
    const promptCtx = prompt.trim()
      ? `THE WRITING PROMPT/QUESTION THE STUDENT WAS RESPONDING TO:\n"${prompt.trim()}"\n\nTHIS IS CRITICAL. The prompt above is the task the student was given. Your feedback MUST be shaped by it. Specifically:\n- Judge whether the student actually answered what was asked. If the prompt asks them to argue a position and they wrote a narrative instead, flag that.\n- If the prompt has multiple parts or requirements, check whether each part was addressed. Call out anything they missed.\n- If the prompt asks for a specific structure (e.g. "write a discussion" or "persuade the reader"), make sure the students writing matches that structure.\n- Reference the prompt directly in your feedback where relevant, e.g. "the prompt asked you to... but your second paragraph kind of drifts into..."\n- If they nailed the prompt and stayed on topic throughout, mention that briefly as part of your positive sentence.\n- Tailor your improvement suggestions to what the prompt is actually asking for. Dont give generic advice that ignores the task.\n\n`
      : "";
    const userMsg = sysPrompt + "\n\n---\n\n" + promptCtx +
      `The student wrote ${ps.length} paragraph(s). Give one feedback paragraph for each.\n\n` +
      ps.map((p, i) => `--- STUDENT PARAGRAPH ${i + 1} ---\n${p}`).join("\n\n");

    try {
      // THIS IS THE KEY CHANGE: we call our own backend route, not Anthropic directly
      // The backend route at /api/generate attaches the secret API key for us
      const resp = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [{ role: "user", content: userMsg }],
        }),
      });
      const data = await resp.json();
      if (!resp.ok) {
        throw new Error(data?.error || `API error ${resp.status}`);
      }
      const raw = (data.content || []).map((b: { text?: string }) => b.text || "").join("");
      if (!raw) throw new Error("Empty response from API");
      const parsed = parseFeedback(raw);
      if (!parsed || parsed.length === 0) throw new Error("Could not parse feedback from response");
      setFeedback(postProcess(parsed));
      setGenCount((c) => c + 1);
    } catch (e: unknown) {
      const message = e instanceof Error ? e.message : "Something went wrong. Try again.";
      setErr(message);
      console.error("Feedback generation error:", e);
    } finally {
      setLoading(false);
    }
  }, [studentText, writingType, prompt]);

  const copy = useCallback((text: string, key: string | number) => {
    navigator.clipboard.writeText(text).catch(() => {});
    setCopied((p) => ({ ...p, [key]: true }));
    setTimeout(() => setCopied((p) => ({ ...p, [key]: false })), 1800);
  }, []);

  /* ─── RENDER ─── */
  const btnBase: React.CSSProperties = {
    border: "none", borderRadius: 6, cursor: "pointer", fontFamily: "inherit",
    fontSize: 13, fontWeight: 500, transition: "all 0.15s ease",
  };

  return (
    <div style={{
      minHeight: "100vh", background: COLORS.bg,
      fontFamily: "'Nunito Sans', 'Segoe UI', system-ui, sans-serif",
      color: COLORS.text,
    }}>
      {/* ── HEADER ── */}
      <div style={{
        background: `linear-gradient(135deg, ${COLORS.accentDark} 0%, ${COLORS.accent} 100%)`,
        padding: "18px 28px", display: "flex", alignItems: "center", justifyContent: "space-between",
      }}>
        <div>
          <div style={{ color: "#fff", fontSize: 19, fontWeight: 700, letterSpacing: -0.3 }}>
            NL Feedback Generator
          </div>
          <div style={{ color: "rgba(255,255,255,0.7)", fontSize: 12, marginTop: 2 }}>
            Year 6 Selective Writing — Homework Feedback Tool
          </div>
        </div>
        {genCount > 0 && (
          <div style={{
            background: "rgba(255,255,255,0.15)", borderRadius: 20,
            padding: "4px 14px", color: "#fff", fontSize: 12,
          }}>
            {genCount} generation{genCount !== 1 ? "s" : ""} this session
          </div>
        )}
      </div>

      {/* ── CONTROLS ── */}
      <div style={{
        padding: "16px 28px", background: COLORS.card,
        borderBottom: `1px solid ${COLORS.border}`,
        display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap",
      }}>
        <label style={{ fontSize: 13, fontWeight: 600, color: COLORS.muted }}>Writing Type</label>
        <select
          value={writingType}
          onChange={(e) => setWritingType(e.target.value)}
          style={{
            padding: "7px 12px", borderRadius: 6, border: `1px solid ${COLORS.border}`,
            fontSize: 14, fontFamily: "inherit", background: "#fff", color: COLORS.text,
            outline: "none",
          }}
        >
          {TYPES.map((t) => <option key={t.v} value={t.v}>{t.l}</option>)}
        </select>
        <button
          onClick={generate}
          disabled={loading || !studentText.trim()}
          style={{
            ...btnBase, padding: "8px 22px", background: COLORS.accent, color: "#fff",
            opacity: loading || !studentText.trim() ? 0.5 : 1,
          }}
        >
          {loading ? "Generating..." : "Generate Feedback"}
        </button>
        {err && (
          <div style={{
            padding: "8px 14px", borderRadius: 6, background: "#fdf0ef",
            color: "#c0392b", fontSize: 13, flex: "1 1 100%", marginTop: 4,
          }}>
            {err}
          </div>
        )}
      </div>

      {/* ── MAIN AREA ── */}
      <div style={{
        display: "grid",
        gridTemplateColumns: feedback.length > 0 ? "1fr 1fr" : "1fr",
        gap: 0, minHeight: "calc(100vh - 120px)",
      }}>
        {/* LEFT: INPUT */}
        <div style={{
          padding: "20px 28px",
          borderRight: feedback.length > 0 ? `1px solid ${COLORS.border}` : "none",
          overflowY: "auto", maxHeight: "calc(100vh - 120px)",
        }}>
          <div style={{ fontSize: 13, fontWeight: 700, color: COLORS.muted, marginBottom: 8 }}>
            WRITING PROMPT / QUESTION
          </div>
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder={"Paste the prompt or question the student was responding to here.\n\ne.g. \"Write a short story inspired by the quote: To live is the rarest thing in the world.\""}
            style={{
              width: "100%", minHeight: 100, padding: 14, borderRadius: 8,
              border: `1px solid ${COLORS.border}`, fontSize: 13, lineHeight: 1.6,
              resize: "vertical", fontFamily: "inherit", color: COLORS.text,
              background: COLORS.accentLight, outline: "none", boxSizing: "border-box",
            }}
          />
          <div style={{ fontSize: 13, fontWeight: 700, color: COLORS.muted, marginBottom: 8, marginTop: 16 }}>
            STUDENT WRITING
          </div>
          <textarea
            value={studentText}
            onChange={(e) => setStudentText(e.target.value)}
            placeholder={"Paste the student's writing here.\n\nSeparate each paragraph with a blank line so the tool can identify them individually.\n\nThen select the writing type above and click Generate Feedback."}
            style={{
              width: "100%", minHeight: 380, padding: 16, borderRadius: 8,
              border: `1px solid ${COLORS.border}`, fontSize: 14, lineHeight: 1.7,
              resize: "vertical", fontFamily: "inherit", color: COLORS.text,
              background: COLORS.warm, outline: "none", boxSizing: "border-box",
            }}
          />
          {parags.length > 0 && (
            <div style={{ marginTop: 8, fontSize: 12, color: COLORS.muted }}>
              {parags.length} paragraph{parags.length !== 1 ? "s" : ""} detected
            </div>
          )}
        </div>

        {/* RIGHT: OUTPUT */}
        {feedback.length > 0 && (
          <div style={{ padding: "20px 28px", overflowY: "auto", maxHeight: "calc(100vh - 120px)" }}>
            <div style={{
              display: "flex", justifyContent: "space-between", alignItems: "center",
              marginBottom: 16,
            }}>
              <div style={{ fontSize: 13, fontWeight: 700, color: COLORS.muted }}>
                GENERATED FEEDBACK
              </div>
              <button
                onClick={() => copy(feedback.join("\n\n"), "all")}
                style={{
                  ...btnBase, padding: "5px 14px",
                  background: copied["all"] ? COLORS.greenLight : COLORS.accentLight,
                  color: copied["all"] ? COLORS.green : COLORS.accent,
                }}
              >
                {copied["all"] ? "✓ Copied All" : "Copy All"}
              </button>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              {feedback.map((fb, i) => (
                  <div
                    key={`${i}-${fb.slice(0, 20)}`}
                    style={{
                      background: COLORS.card, borderRadius: 10,
                      border: `1px solid ${COLORS.border}`,
                      overflow: "hidden",
                    }}
                  >
                    {/* Card header */}
                    <div style={{
                      display: "flex", justifyContent: "space-between", alignItems: "center",
                      padding: "10px 16px",
                      background: COLORS.warm,
                      borderBottom: `1px solid ${COLORS.border}`,
                    }}>
                      <span style={{ fontSize: 12, fontWeight: 700, color: COLORS.accent }}>
                        Paragraph {i + 1}
                      </span>
                      <button
                        onClick={() => copy(fb, i)}
                        style={{
                          ...btnBase, padding: "3px 10px", fontSize: 11,
                          background: copied[i] ? COLORS.greenLight : "#f0ede8",
                          color: copied[i] ? COLORS.green : COLORS.muted,
                        }}
                      >
                        {copied[i] ? "✓ Copied" : "Copy"}
                      </button>
                    </div>

                    {/* Feedback text */}
                    <div style={{ padding: "14px 16px" }}>
                      <p style={{
                        fontSize: 14, lineHeight: 1.7, color: COLORS.text, margin: 0,
                        whiteSpace: "pre-wrap",
                      }}>
                        {fb}
                      </p>
                    </div>
                  </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* ── INSTRUCTIONS FOOTER ── */}
      {feedback.length === 0 && !loading && (
        <div style={{
          position: "fixed", bottom: 0, left: 0, right: 0,
          padding: "16px 28px",
          background: COLORS.card, borderTop: `1px solid ${COLORS.border}`,
          display: "flex", gap: 32, justifyContent: "center",
        }}>
          {[
            { n: "1", t: "Paste the writing prompt/question at the top" },
            { n: "2", t: "Paste student writing below (blank lines between paragraphs)" },
            { n: "3", t: "Select writing type, click Generate" },
            { n: "4", t: "Copy each feedback paragraph into Google Docs comments" },
          ].map((s) => (
            <div key={s.n} style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <div style={{
                width: 22, height: 22, borderRadius: "50%", background: COLORS.accentLight,
                color: COLORS.accent, display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 12, fontWeight: 700, flexShrink: 0,
              }}>
                {s.n}
              </div>
              <span style={{ fontSize: 12, color: COLORS.muted }}>{s.t}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}