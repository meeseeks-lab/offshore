# OFFSHORE — Voice Casting

Voice assignments for multi-voice audiobook generation.

---

## OpenAI TTS Voices

| Voice | Quality | Best For |
|-------|---------|----------|
| **onyx** | Deep, authoritative | Male narrator, serious tone |
| **echo** | Warm male | Friendly male characters |
| **fable** | Expressive, British-ish | Character voices, older figures |
| **alloy** | Neutral, balanced | Everyman, background |
| **nova** | Warm female | Primary female characters |
| **shimmer** | Soft female | Gentle, supportive characters |

---

## Character Voice Assignments

### Primary
| Character | Voice | Notes |
|-----------|-------|-------|
| **NARRATOR** | onyx | Main narrative voice, Joris's internal monologue |
| **JORIS** | onyx | Same as narrator (first-person) |
| **ELENA** | nova | Warm, Spanish partner |
| **DAVID** | alloy | Belgian friend, everyman quality |
| **MARC** | echo | The accelerationist, confident |

### Coworking
| Character | Voice | Notes |
|-----------|-------|-------|
| **ANNA** | shimmer | Community manager, warm |
| **YUKI** | nova | Japanese nomad, youthful |
| **TOMAS** | Edge TTS: es-ES-AlvaroNeural | Spanish, older, struggling to adapt |

### Marina
| Character | Voice | Notes |
|-----------|-------|-------|
| **PACO** | fable | Catalan harbormaster, character |
| **INGRID** | shimmer | Swedish liveaboard |
| **LARS** | echo | Swedish liveaboard |
| **KARIM** | echo | Moroccan boat mechanic |

---

## Manuscript Tagging Format

Tag dialogue and narration with speaker identifiers:

```markdown
[NARRATOR] The morning light filtered through the porthole. Joris stretched, 
feeling the gentle rock of the boat beneath him.

[JORIS] "Another day," I muttered to no one.

[NARRATOR] The coffee maker gurgled. Elena appeared in the companionway, 
hair still wild from sleep.

[ELENA] "You're up early."

[JORIS] "Couldn't sleep. Thinking about the Berlin project."

[ELENA] "You're always thinking about projects."

[NARRATOR] She said it without accusation, just observation. That was 
Elena's way.
```

### Rules

1. **Untagged text** defaults to `[NARRATOR]`
2. **Empty lines** reset to narrator (new paragraph)
3. **Speaker tags** are case-insensitive but UPPERCASE preferred
4. **First-person narration** uses `[NARRATOR]` not `[JORIS]` (same voice anyway)
5. **Dialogue** gets the character's tag even within narration

---

## Generation Script

```bash
# Preview segments (no audio generated)
node scripts/multi-voice-tts.js chapter.md output.mp3 --dry-run

# Generate full audio
node scripts/multi-voice-tts.js chapter.md output.mp3
```

---

## Cost Estimates

OpenAI TTS pricing (as of 2024):
- `tts-1`: $15 per 1M characters
- `tts-1-hd`: $30 per 1M characters

Typical chapter (~4,000 words / ~20,000 chars):
- tts-1: ~$0.30
- tts-1-hd: ~$0.60

Full novel (~100,000 words / ~500,000 chars):
- tts-1: ~$7.50
- tts-1-hd: ~$15.00

---

## Future Considerations

- **ElevenLabs**: More expressive, voice cloning possible, higher cost
- **Edge TTS**: Free but less natural, good for drafts
- **Speed/pitch adjustments**: Could differentiate same-voice characters
- **Sound effects**: Ambient audio between scenes (waves, coworking buzz)
