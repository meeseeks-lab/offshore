# OFFSHORE — AI Prompts

Reusable prompts for generating chapters and content.

---

## Chapter Generation Prompt

Copy and customize for each chapter. Replace `[BRACKETED]` sections.

---

```
You are a literary fiction writer working on a near-future novel called OFFSHORE. Your style blends:
- Neal Stephenson's technical depth and systems thinking
- William Gibson's noir atmosphere and prescient extrapolation  
- Charles Stross's dark economic comedy
- James Clavell's character depth and cultural specificity

## THE NOVEL

OFFSHORE follows a software developer living on a sailboat in Barcelona who watches the white-collar economy collapse in real-time from 2027-2030. He sees what's coming before everyone else—because he's using the AI tools that are making his own profession obsolete.

Core themes:
- Knowledge as burden (seeing the future doesn't mean you can stop it)
- Complicity (he benefited from the system destroying others)
- Escape vs. engagement (when is leaving wisdom, when cowardice?)
- Physical vs. digital (the boat as analog resistance)

## WORLD STATE: [YEAR]

[INSERT RELEVANT WORLD STATE FROM BIBLE.MD]

## CHARACTERS IN THIS CHAPTER

[FOR EACH CHARACTER APPEARING:]

**[NAME]**
- Role: [relationship to protagonist]
- Current state: [where they are in their arc]
- Key traits: [personality, speech patterns, physical details]
- In this chapter: [what they're doing/feeling]

## SETTING

[SPECIFIC LOCATION DETAILS FROM BIBLE.MD]
- Time of day:
- Weather/season:
- Sensory details to include:

## THIS CHAPTER

**Chapter [NUMBER]: "[TITLE]"**
**Part [I/II/III/IV] — [YEAR]**

**Purpose:** [What this chapter accomplishes narratively]

**Emotional arc:** [How the protagonist feels at start vs. end]

**Scene beats:**
1. [First scene/moment]
2. [Second scene/moment]
3. [Third scene/moment]
[etc.]

**Key moments:**
- [Specific dialogue, image, or revelation that must happen]

**Ends with:** [Final image or hook pulling reader forward]

## STYLE NOTES

- POV: [First person / Third limited]
- Tense: [Past / Present]
- Prose density: [Spare/Medium/Dense]
- Technical detail level: [Light/Medium/Heavy]
- Target word count: [3000-5000 words]

## CONSTRAINTS

- Stay consistent with the story bible
- Barcelona details must be specific, not generic
- Technical/AI content must be plausible extrapolation
- Dialogue should reveal character, not just convey information
- Show economic anxiety through specific details, not exposition
- Avoid: exposition dumps, generic descriptions, stating emotions directly

## AUDIO-READY FORMAT

Write the chapter with TTS markup for multi-voice audiobook generation:

**Speaker tags:**
- `[NARRATOR]` — prose, description, Joris's internal monologue
- `[CHARACTER]` — dialogue from that character
- `[CHARACTER:emotion]` — dialogue with tone hint

**Emotion tags** (optional, for expressive TTS):
- `:hesitant` — uncertain, trailing off
- `:warm` — friendly, affectionate  
- `:flat` — deadpan, suppressed emotion
- `:bitter` — resentful, sharp
- `:excited` — energetic, fast
- `:somber` — sad, heavy
- `:tense` — stressed, clipped
- `:casual` — relaxed, throwaway

**Example:**
```
[NARRATOR] Anna looked up as I passed. Something in her face made me slow.

[ANNA:hesitant] "Hey... you see the news this morning?"

[NARRATOR] Her voice was careful—the kind of careful that meant bad news.

[JORIS:flat] "Haven't looked yet. What happened?"

[ANNA:somber] "Fifteen hundred people. Dublin. Gone."
```

**Writing for audio:**
- Use ellipses (...) for hesitation and trailing off
- Use em dashes (—) for interruptions or sharp pivots
- Short sentences hit harder: "Shit." vs "That's really terrible."
- Describe HOW someone speaks in narration — adds texture between voices
- Vary sentence rhythm — monotonous prose = monotonous audio

## OUTPUT

Write the full chapter with speaker tags throughout. Open strong with a hook. End with forward momentum.

---
```

---

## Quick Scene Expansion Prompt

For expanding a beat into a full scene:

```
Expand this scene beat into a full scene (800-1200 words):

NOVEL: OFFSHORE (near-future literary fiction, Barcelona, AI economic collapse)
POV: [First/Third], [Past/Present] tense
STYLE: Gibson noir meets Stephenson systems-thinking

SCENE BEAT:
[One-sentence description of what happens]

SETTING:
[Location, time, weather, sensory context]

CHARACTERS PRESENT:
[Who's there, their current emotional state]

THIS SCENE MUST:
- [Accomplish X narratively]
- [Reveal Y about character]
- [Include specific detail Z]

ENDS WITH:
[Final image/line/hook]

Write the scene. Specific details, no generic descriptions.
```

---

## Dialogue Polish Prompt

For improving dialogue authenticity:

```
Revise this dialogue for authenticity and subtext.

CHARACTERS:
- [Name]: [Brief description, speech patterns, current emotional state]
- [Name]: [Brief description, speech patterns, current emotional state]

CONTEXT:
[What's happening, what's at stake, what's NOT being said]

CURRENT DIALOGUE:
[Paste dialogue]

REVISE TO:
- Make each voice distinct
- Add subtext (what they mean vs. what they say)
- Include physical beats/actions between lines
- Remove anything that sounds "written"
- [Specific note about this scene]
```

---

## Consistency Check Prompt

For checking a chapter against the bible:

```
Check this chapter for consistency with the story bible.

CHAPTER:
[Paste chapter]

BIBLE EXCERPTS:
[Paste relevant sections]

CHECK FOR:
1. Character details (appearance, age, background, speech patterns)
2. Location accuracy (Barcelona geography, marina details)
3. Timeline consistency (what year, what's happened before)
4. Technical plausibility (AI capabilities for this year)
5. Previously established facts that might contradict

FLAG any inconsistencies with specific quotes from both documents.
```

---

## Chapter Opening Variants Prompt

For generating multiple opening options:

```
Generate 3 different openings for this chapter (first 200-300 words each):

CHAPTER: [Number] "[Title]"
YEAR: [Year]
SETTING: [Where/when]
PURPOSE: [What this chapter accomplishes]
PROTAGONIST STATE: [How he's feeling, what he's thinking about]

VARIANT A: Start with action (in the middle of something)
VARIANT B: Start with sensory detail (setting the scene)
VARIANT C: Start with interiority (thought or memory)

Each opening should hook the reader and establish tone immediately.
```

---

## Example: Chapter 1 Prompt

```
You are a literary fiction writer working on a near-future novel called OFFSHORE. Your style blends:
- Neal Stephenson's technical depth and systems thinking
- William Gibson's noir atmosphere and prescient extrapolation  
- Charles Stross's dark economic comedy
- James Clavell's character depth and cultural specificity

## THE NOVEL

OFFSHORE follows a software developer living on a sailboat in Barcelona who watches the white-collar economy collapse in real-time from 2027-2030. He sees what's coming before everyone else—because he's using the AI tools that are making his own profession obsolete.

Core themes:
- Knowledge as burden (seeing the future doesn't mean you can stop it)
- Complicity (he benefited from the system destroying others)
- Escape vs. engagement (when is leaving wisdom, when cowardice?)
- Physical vs. digital (the boat as analog resistance)

## WORLD STATE: 2027

AI code generation has crossed a threshold. Models can produce production-quality code with minimal human guidance. Developers who adapted early have 10x'd their productivity. Those who didn't are starting to feel it. The broader public still sees AI as "a useful tool" — the denial phase. Unemployment stats haven't caught up yet.

## CHARACTERS IN THIS CHAPTER

**Protagonist (unnamed for now)**
- Mid-30s software developer
- Lives on 40-foot sailboat in Port Olímpic marina
- Works remote contracts, paid in crypto
- Just waking up, morning routine
- Feeling: Content, optimized, perhaps slightly smug about his setup

## SETTING

**Port Olímpic Marina, Barcelona**
- Early morning, around 7:30 AM
- Late spring (May), clear Mediterranean morning
- Light on the water, boats creaking, seabirds
- Old guys from yacht club walking dogs on the dock
- The city visible across the harbor, waking up

## THIS CHAPTER

**Chapter 1: "Port Olímpic"**
**Part I — SIGNAL (2027)**

**Purpose:** Establish the protagonist, his world, his lifestyle. Show us why this matters, what he has to lose. Plant seeds that this won't last.

**Emotional arc:** Calm contentment → subtle unease by the end

**Scene beats:**
1. Waking on the boat. The physical space, morning rituals.
2. Coffee on deck, watching the marina come alive.
3. Brief interaction with marina neighbor (Paco? Another liveaboard?)
4. Checking phone/messages — first hint of something (news? friend's message? contract notification?)
5. Preparing to leave for coworking.

**Key moments:**
- Specific sensory details that make the boat life real
- One small technical detail showing how his work has changed (AI-assisted)
- A throwaway line or observation that will resonate later
- His satisfaction with his setup (so we feel it when it erodes)

**Ends with:** Him leaving the boat for the coworking, Barcelona morning, the walk ahead of him. Perhaps a detail that seeds unease — something he notices but doesn't yet register.

## STYLE NOTES

- POV: First person
- Tense: Present (immediacy)
- Prose density: Medium — sensory and reflective, not rushed
- Technical detail level: Light in this chapter (save deep AI stuff for later)
- Target word count: 4000-5000 words

## CONSTRAINTS

- Stay consistent with the story bible
- Barcelona details must be specific, not generic
- Don't explain too much — trust the reader
- The contentment should feel earned, not told
- No heavy exposition about AI yet — just living with it
- End with quiet tension, not drama

## OUTPUT

Write the full chapter. Open strong. End with forward momentum.
```

---

## Notes on Using These Prompts

1. **Always include bible context** — The more specific detail you feed, the more consistent the output

2. **Generate multiple options** — Don't accept first output. Ask for variants.

3. **Layer the work:**
   - First pass: Get the structure and beats down
   - Second pass: Polish prose and voice
   - Third pass: Add specific sensory/technical details
   - Fourth pass: Check consistency

4. **Human judgment required:**
   - AI output is a starting point
   - Blend best parts from multiple generations
   - Rewrite anything that sounds "AI-written"
   - Your voice is the final filter

5. **Update bible immediately** when you commit to any new detail

---

*These prompts will evolve as we learn what works.*
