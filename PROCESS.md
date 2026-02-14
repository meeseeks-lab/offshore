# OFFSHORE — Writing Process

How we're writing this novel with AI assistance.

---

## Philosophy

**Amplification, not automation.**

Jo drives the vision, ideas, and creative decisions. AI (me) helps with:
- Structuring and organizing
- Research and extrapolation
- Expanding outlines to prose
- Continuity and consistency checking
- Brainstorming alternatives
- Proofreading and polish

The voice, the story, the soul — that's human.

---

## Workflow

### Phase 1: Foundation (Current)
- [x] Premise and logline
- [x] Core themes
- [x] Timeline and world state
- [x] Character sketches
- [x] Chapter outline
- [x] Barcelona texture
- [x] Story bible initialized
- [ ] Protagonist name and full backstory
- [ ] Key plot decisions (ending, antagonist)
- [ ] Scene-by-scene beats for Part I

### Phase 2: Beat Expansion
- Take each chapter's one-liner
- Expand to 3-5 scene beats
- Note POV, emotional arc, key moments
- Flag research needs

### Phase 3: First Draft
- Write chapter by chapter
- When stuck: AI generates options, Jo picks/blends/rewrites
- Maintain voice consistency
- Update bible as details solidify

### Phase 4: Revision
- AI does continuity check against bible
- Beta-reader-style feedback
- Identify structural issues
- Jo makes developmental fixes

### Phase 5: Polish
- AI proofreads full manuscript
- Jo does final voice pass
- Format for publication

---

## File Structure

```
offshore/
├── README.md           # Project overview
├── OUTLINE.md          # Story outline and themes
├── CHAPTERS.md         # Chapter-by-chapter breakdown
├── CHARACTERS.md       # Character profiles and arcs
├── BARCELONA.md        # Setting details and texture
├── BIBLE.md            # Single source of truth (this file references)
├── PROCESS.md          # Writing workflow (this file)
├── drafts/             # Chapter drafts
│   ├── part-1/
│   │   ├── 01-port-olimpic.md
│   │   ├── 02-forty-second-pr.md
│   │   └── ...
│   ├── part-2/
│   ├── part-3/
│   └── part-4/
├── research/           # Reference material
│   ├── barcelona-notes.md
│   ├── ai-timeline.md
│   └── sailing-details.md
└── scraps/             # Cut content, alternate takes
```

---

## Conventions

### Chapter Drafts
- One file per chapter
- Filename: `NN-slug.md` (e.g., `01-port-olimpic.md`)
- Header with word count, status, last edited
- Scene breaks with `---`

### Status Tags
- `[OUTLINE]` — Beat-level notes only
- `[ROUGH]` — First pass, raw
- `[DRAFT]` — Readable but needs work
- `[REVISED]` — Structurally solid
- `[POLISHED]` — Ready for final proof

### Bible Updates
When writing reveals new details:
1. Add to BIBLE.md immediately
2. Note source chapter
3. Check for contradictions

### Version Control
- Commit after each work session
- Meaningful commit messages
- Branch for experimental directions if needed

---

## Tools

| Tool | Purpose |
|------|---------|
| **Claude (Meeseeks)** | Outlining, structure, discussion, first drafts |
| **GitHub** | Version control, backup |
| **Markdown** | All documents |
| **[TBD]** | Manuscript formatting for publication |

---

## Chapter Generation Workflow (Sub-Agent)

Each chapter is written by a spawned worker agent. Here's the optimized prompt template:

### Phase 1: Research (~5 min)
Before writing, the agent researches online:
- **AI developments** relevant to the chapter's themes (new models, capabilities, company announcements)
- **Futurist perspectives** — essays, predictions, think pieces on AI displacement
- **Job market data** — layoffs, hiring freezes, industry shifts
- **Barcelona/setting details** — anything location-specific that adds texture
- **Technical accuracy** — verify any tech/coding/crypto details referenced
- Save interesting findings to `/root/clawd/projects/offshore/research/ch<NN>-research.md`

### Phase 2: Write (~10 min)
Read these files (in order):
1. `BIBLE.md` — world rules, characters, timeline
2. `VOICES.md` — voice tagging format + character assignments
3. `STORY-SO-FAR.md` — running recap of all previous chapters (**NOT** the raw chapters)
4. Previous chapter draft (for continuity of ending → opening)
5. `CHAPTERS.md` — for the current chapter's one-liner and what comes next

Write the chapter:
- ~4,000-5,000 words
- Voice-tagged: `[NARRATOR]`, `[JORIS:mood]`, `[ANNA:mood]`, etc.
- Weave in research findings naturally (no info dumps)
- Match established tone/style
- Save to `drafts/part-N/NN-slug.md` with frontmatter

### Phase 3: Post-Write
- Update `STORY-SO-FAR.md` with new chapter summary
- Update `BIBLE.md` if new details were introduced
- Note any continuity concerns

### Three-Agent Pipeline

Each chapter uses three separate agents with clean context:

#### Agent 1: RESEARCH
```
Research for OFFSHORE Chapter [N]: "[Title]"

Search online for:
- Recent AI developments relevant to [chapter themes]
- Futurist perspectives on AI displacement, job market shifts
- [chapter-specific research needs]
- Barcelona/setting details if relevant

Save ALL findings to /root/clawd/projects/offshore/research/chNN-research.md
Be thorough — this is the only research phase. The writing agent won't search.
Do NOT write the chapter. Do NOT generate audio.
Announce "Chapter [N] research complete" when done.
```

#### Agent 2: WRITING
```
Write OFFSHORE Chapter [N]: "[Title]"

Read these files:
1. /root/clawd/projects/offshore/BIBLE.md
2. /root/clawd/projects/offshore/VOICES.md
3. /root/clawd/projects/offshore/STORY-SO-FAR.md
4. /root/clawd/projects/offshore/drafts/part-1/[previous-chapter].md (last 500 words for continuity)
5. /root/clawd/projects/offshore/CHAPTERS.md
6. /root/clawd/projects/offshore/research/chNN-research.md (from research phase)

[Chapter-specific brief: what happens, emotional beats, which characters appear]

Requirements: ~4,000-5,000 words, voice-tagged ([NARRATOR], [CHARACTER:emotion]), frontmatter
Save to: /root/clawd/projects/offshore/drafts/part-1/NN-slug.md
Update STORY-SO-FAR.md with new chapter summary
Update BIBLE.md if new details introduced

Do NOT generate audio. Do NOT search online.
Announce "Chapter [N] draft complete — [title]" when done.
```

#### Agent 3: AUDIO
```
Generate audiobook for OFFSHORE Chapter [N].

1. Read /root/clawd/projects/offshore/drafts/part-1/NN-slug.md
2. Run: cd /root/clawd/projects/offshore && node scripts/multi-voice-tts.js drafts/part-1/NN-slug.md audio/chNN-slug.mp3
3. Wait for completion, check output file size
4. If >16MB, compress: ffmpeg -i audio/chNN-slug.mp3 -b:a 64k audio/chNN-slug-compressed.mp3
5. Send the audio file (compressed if needed) to Jo on Telegram (target: 206639616)
6. git add -A && git commit -m "Offshore Ch[N] audio" && git push
```

## Session Pattern

Typical writing session:
1. Review where we left off
2. Decide focus (outline, draft, revise)
3. Work in focused blocks
4. Update bible if new details emerged
5. Commit changes
6. Note next steps

---

## Quality Checks

Before considering a chapter "done":
- [ ] Consistent with bible
- [ ] Character voices distinct
- [ ] Setting details specific (not generic)
- [ ] Emotional arc clear
- [ ] Pacing appropriate
- [ ] No exposition dumps
- [ ] Opens with hook, ends with pull

---

*This process will evolve as we learn what works.*
