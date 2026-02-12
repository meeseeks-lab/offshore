# OFFSHORE — Project Status

> Quick-start file for resuming work on this novel.

---

## Current State

**Last updated:** 2026-02-12  
**Timeline:** 2026-2029 (shifted from original 2027-2030)  
**Protagonist:** Joris Verbeke, Belgian (Ghent), 35, software developer  
**Boat:** *Zephyr*, Bavaria 40, Port Olímpic marina, Barcelona

---

## Completed

### Foundation
- [x] Premise, logline, themes
- [x] Timeline and world state (AI transformation 2026-2029)
- [x] Full character cast with arcs
- [x] Barcelona texture (locations, daily rhythms, food, weather)
- [x] 30-chapter outline across 4 parts
- [x] Story bible (BIBLE.md)
- [x] Writing process documented (PROCESS.md)
- [x] Chapter generation prompts (PROMPTS.md)

### Audio System
- [x] Multi-voice TTS script (`scripts/multi-voice-tts.js`)
- [x] Voice casting for all characters (VOICES.md)
- [x] Emotion tag system (`:hesitant`, `:somber`, etc.)
- [x] OpenAI TTS integration (tts-1-hd model)

### Chapters
- [x] **Chapter 1: Port Olímpic** — drafted with audio tags, audio generated (18 min)
- [x] **Chapter 2: The Forty-Second PR Review** — drafted with audio tags, audio generated (18 min)

---

## Next Steps

- [ ] Chapter 3: "Coworking" — deeper into the space and characters
- [ ] Chapter 4: "The Ones Who Leave Early" — first departures noticed
- [ ] Chapter 5: "An Email From David" — the inciting incident call

---

## Key Decisions Made

| Decision | Choice | Notes |
|----------|--------|-------|
| Protagonist name | Joris Verbeke | Flemish, from Ghent |
| Timeline | 2026-2029 | Shifted 1 year earlier |
| Boat name | *Zephyr* | Bavaria 40, 1998 |
| POV | First person, present tense | Immediacy |
| Narrator voice | onyx (OpenAI) | Deep, authoritative |
| Anna voice | shimmer | Warm, community manager |
| Coworking name | The Dock | Nautical metaphor |
| Marina | Port Olímpic | Barcelona |

---

## TTS Workflow

```bash
# Generate chapter audio
cd /root/clawd/projects/offshore
node scripts/multi-voice-tts.js drafts/part-1/01-port-olimpic.md output.mp3

# Dry run (preview segments, estimate cost)
node scripts/multi-voice-tts.js chapter.md output.mp3 --dry-run
```

**Cost:** ~$0.50-0.70 per chapter (tts-1-hd, ~4000 words)

---

## File Structure

```
offshore/
├── README.md           # Overview
├── STATUS.md           # THIS FILE - project state
├── OUTLINE.md          # Story outline, themes
├── CHAPTERS.md         # Chapter breakdown
├── CHARACTERS.md       # Character profiles
├── BARCELONA.md        # Setting details
├── BIBLE.md            # Single source of truth
├── PROCESS.md          # Writing workflow
├── PROMPTS.md          # AI generation prompts
├── VOICES.md           # TTS voice casting
├── scripts/
│   └── multi-voice-tts.js
└── drafts/
    └── part-1/
        ├── 01-port-olimpic.md  ✅ DONE
        └── 02-the-forty-second-pr-review.md  ✅ DONE
```

---

## To Generate Chapter 3

1. Read BIBLE.md for world state and characters
2. Read CHAPTERS.md for chapter beat: "Coworking"
3. Use the chapter generation prompt from PROMPTS.md
4. Include audio tags: `[NARRATOR]`, `[JORIS]`, `[CHARACTER:emotion]`
5. Key elements for Ch3:
   - Deeper dive into The Dock coworking space
   - More character interactions (Anna, Yuki, Tomás, others)
   - The community that exists there, tensions and camaraderie
   - The slow emptying that's beginning
   - End with something that pulls toward Chapter 4

---

## Repo

**GitHub:** `github.com/jestersimpps/offshore` (private)

---

*This file exists so any future session can pick up immediately without re-reading everything.*
