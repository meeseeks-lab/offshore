#!/usr/bin/env node
/**
 * Multi-Voice TTS Generator for OFFSHORE
 * 
 * Generates audiobook-style narration with different voices for different characters.
 * 
 * Usage:
 *   node multi-voice-tts.js <input.md> <output.mp3> [--dry-run]
 * 
 * Input format:
 *   Use [SPEAKER] tags before each segment:
 *   
 *   [NARRATOR] The morning light filtered through the porthole.
 *   [JORIS] "I should get up," I muttered.
 *   [ELENA] "Five more minutes."
 *   [NARRATOR] She pulled the blanket tighter.
 * 
 *   Untagged text defaults to NARRATOR.
 */

const fs = require('fs');
const path = require('path');
const { execSync, spawn } = require('child_process');

// Voice assignments - OpenAI TTS voices
const VOICES = {
  // Main narration
  NARRATOR: 'onyx',      // Deep, authoritative - main narrative voice
  JORIS: 'onyx',         // Same as narrator for first-person internal
  
  // Primary characters
  ELENA: 'nova',         // Warm female
  DAVID: 'alloy',        // Neutral, everyman
  MARC: 'echo',          // Warm male with edge
  
  // Coworking
  ANNA: 'shimmer',       // Soft female
  YUKI: 'nova',          // Using nova, could differentiate with rate
  TOMAS: 'edge:es-ES-AlvaroNeural',  // Spanish, older - Edge TTS
  'TOMÁS': 'edge:es-ES-AlvaroNeural', // Accented variant
  
  // Marina
  PACO: 'fable',         // Expressive, character voice
  INGRID: 'shimmer',     // Soft female
  LARS: 'echo',          // Male
  KARIM: 'echo',         // Male
  
  // Minor characters
  LOTTERY_GUY: 'fable', // Brief, local character
  
  // Default fallback
  DEFAULT: 'onyx'
};

// OpenAI TTS models
const TTS_MODEL = 'tts-1-hd';  // Higher quality, slower
// const TTS_MODEL = 'tts-1';  // Faster, slightly lower quality

// Parse command line
const args = process.argv.slice(2);
const dryRun = args.includes('--dry-run');
const inputFile = args.find(a => !a.startsWith('--') && a.endsWith('.md'));
const outputFile = args.find(a => !a.startsWith('--') && a.endsWith('.mp3'));

if (!inputFile) {
  console.log(`
Multi-Voice TTS Generator for OFFSHORE

Usage:
  node multi-voice-tts.js <input.md> <output.mp3> [--dry-run]

Options:
  --dry-run    Parse and show segments without generating audio

Voice Assignments:
${Object.entries(VOICES).map(([k, v]) => `  ${k.padEnd(12)} → ${v}`).join('\n')}

Input Format:
  [NARRATOR] Prose text here.
  [ELENA] "Dialogue from Elena."
  [MARC] "Something Marc says."
  
  Untagged paragraphs default to NARRATOR.
`);
  process.exit(0);
}

// Known emotion-to-text hints for TTS (prepended to help voice interpretation)
// Unknown emotions are auto-converted: "warm-but-tired" → "(warm but tired) "
const EMOTION_HINTS = {
  hesitant: '(speaking hesitantly) ',
  warm: '(warmly) ',
  flat: '(flatly) ',
  bitter: '(bitterly) ',
  excited: '(excitedly) ',
  somber: '(somberly) ',
  tense: '(tensely) ',
  casual: '(casually) ',
  forced: '(with forced cheerfulness) ',
  quiet: '(quietly) ',
  sharp: '(sharply) ',
  gentle: '(gently) ',
  tired: '(tiredly) ',
  amused: '(with amusement) ',
  dry: '(dryly) ',
  worried: '(with worry) ',
  measured: '(in a measured tone) ',
  gruff: '(gruffly) ',
  cautious: '(cautiously) ',
  careful: '(carefully) ',
  curious: '(curiously) ',
  surprised: '(surprised) ',
  honest: '(honestly) ',
  direct: '(directly) ',
  wise: '(wisely) '
};

/**
 * Get emotion hint text for any emotion string.
 * Known emotions use the curated hint above.
 * Unknown emotions are auto-converted: hyphens → spaces, wrapped in parens.
 * Emotions that are purely stage directions (actions, not tone) get empty string.
 */
function getEmotionHint(emotion) {
  if (!emotion) return '';
  if (EMOTION_HINTS[emotion] !== undefined) return EMOTION_HINTS[emotion];
  // Auto-generate: "warm-but-tired" → "(warm but tired) "
  // "finding-tea" → "(finding tea) " — close enough, TTS handles it gracefully
  const readable = emotion.replace(/-/g, ' ');
  return `(${readable}) `;
}

/**
 * Parse manuscript into segments with speaker tags
 */
function parseManuscript(text) {
  const segments = [];
  const lines = text.split('\n');
  
  let currentSpeaker = 'NARRATOR';
  let currentEmotion = null;
  let currentText = [];
  
  // Matches [SPEAKER] or [SPEAKER:emotion-modifier]
  // Speaker: uppercase letters (incl. accented like Á É), digits, underscores, hyphens
  // Emotion: any lowercase string with hyphens, underscores, dots
  const speakerPattern = /^\[([A-ZÀ-Ý][A-ZÀ-Ý0-9_-]*)(?::([a-z][a-z0-9_.-]*(?:-[a-z0-9_.-]*)*))?\]\s*/;
  
  for (const line of lines) {
    const match = line.match(speakerPattern);
    
    if (match) {
      // Save previous segment if exists
      if (currentText.length > 0) {
        let text = currentText.join(' ').trim();
        if (text) {
          // Apply emotion hint if present
          const hint1 = getEmotionHint(currentEmotion);
          if (hint1) text = hint1 + text;
          segments.push({ speaker: currentSpeaker, emotion: currentEmotion, text });
        }
      }
      
      // Start new segment
      currentSpeaker = match[1];
      currentEmotion = match[2] || null;  // Capture emotion if present
      const remainder = line.replace(speakerPattern, '').trim();
      currentText = remainder ? [remainder] : [];
    } else if (line.trim()) {
      // Continue current segment
      currentText.push(line.trim());
    } else if (currentText.length > 0) {
      // Empty line - save segment and reset to narrator
      let text = currentText.join(' ').trim();
      if (text) {
        const hint2 = getEmotionHint(currentEmotion);
        if (hint2) text = hint2 + text;
        segments.push({ speaker: currentSpeaker, emotion: currentEmotion, text });
      }
      currentText = [];
      currentSpeaker = 'NARRATOR';
      currentEmotion = null;
    }
  }
  
  // Don't forget last segment
  if (currentText.length > 0) {
    let text = currentText.join(' ').trim();
    if (text) {
      const hint3 = getEmotionHint(currentEmotion);
      if (hint3) text = hint3 + text;
      segments.push({ speaker: currentSpeaker, emotion: currentEmotion, text });
    }
  }
  
  return segments;
}

/**
 * Get voice for speaker
 */
function getVoice(speaker) {
  if (!VOICES[speaker] && speaker !== 'DEFAULT') {
    console.warn(`  ⚠️  Unknown speaker "${speaker}" — using DEFAULT voice (${VOICES.DEFAULT}). Add to VOICES map if needed.`);
  }
  return VOICES[speaker] || VOICES.DEFAULT;
}

/**
 * Generate audio for a single segment using Edge TTS (free)
 */
async function generateEdgeTTS(text, edgeVoice, outputPath) {
  return new Promise((resolve, reject) => {
    const proc = spawn('edge-tts', ['--voice', edgeVoice, '--text', text, '--write-media', outputPath]);
    proc.on('close', (code) => {
      if (code === 0) resolve(outputPath);
      else reject(new Error(`edge-tts exited with code ${code}`));
    });
    proc.on('error', reject);
  });
}

// Rate limiting config
const MAX_RETRIES = 5;
const BASE_DELAY_MS = 500;        // Minimum delay between requests
const RATE_LIMIT_BACKOFF_MS = 10000; // Initial backoff on 429

// Cache API key once
let _apiKeyCache = null;
function getApiKey() {
  if (!_apiKeyCache) {
    _apiKeyCache = execSync('pass show openai/api-key', { encoding: 'utf-8' }).trim();
  }
  return _apiKeyCache;
}

/**
 * Sleep helper
 */
function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

/**
 * Generate audio for a single segment using OpenAI TTS (or Edge TTS for edge: voices)
 * Includes retry with exponential backoff for 429s
 */
async function generateSegmentAudio(segment, index, outputDir) {
  const voice = getVoice(segment.speaker);
  const outputPath = path.join(outputDir, `segment_${String(index).padStart(4, '0')}.mp3`);
  
  // Check if this is an Edge TTS voice
  if (voice.startsWith('edge:')) {
    const edgeVoice = voice.replace('edge:', '');
    return generateEdgeTTS(segment.text, edgeVoice, outputPath);
  }
  
  const apiKey = getApiKey();
  
  const payload = JSON.stringify({
    model: TTS_MODEL,
    input: segment.text,
    voice: voice
  });
  
  for (let attempt = 0; attempt <= MAX_RETRIES; attempt++) {
    if (attempt > 0) {
      const backoff = RATE_LIMIT_BACKOFF_MS * Math.pow(2, attempt - 1);
      process.stdout.write(` [retry ${attempt}/${MAX_RETRIES}, waiting ${(backoff/1000).toFixed(0)}s]`);
      await sleep(backoff);
    }
    
    await new Promise((resolve, reject) => {
      const curl = spawn('curl', [
        '-s',
        '-w', '\n%{http_code}',  // Append HTTP status code
        '--http1.1',
        'https://api.openai.com/v1/audio/speech',
        '-H', `Authorization: Bearer ${apiKey}`,
        '-H', 'Content-Type: application/json',
        '-d', payload,
        '-o', outputPath
      ]);
      
      let stderr = '';
      curl.stderr.on('data', (d) => stderr += d);
      
      curl.on('close', (code) => {
        if (code !== 0) {
          reject(new Error(`curl exited with code ${code}: ${stderr}`));
        } else {
          resolve();
        }
      });
      
      curl.on('error', reject);
    });
    
    // Check if the output is actually audio (not a JSON error response)
    if (fs.existsSync(outputPath)) {
      const stat = fs.statSync(outputPath);
      if (stat.size < 256) {
        // Likely a JSON error - read and check
        const content = fs.readFileSync(outputPath, 'utf-8');
        try {
          const err = JSON.parse(content);
          if (err.error?.type === 'rate_limit_error' || err.error?.code === 'rate_limit_exceeded') {
            if (attempt < MAX_RETRIES) continue; // Retry
            throw new Error(`Rate limited after ${MAX_RETRIES} retries: ${content}`);
          }
          throw new Error(`API error: ${content}`);
        } catch (e) {
          if (e.message.startsWith('Rate limited') || e.message.startsWith('API error')) throw e;
          // Not JSON, might be very short valid audio — accept it
        }
      }
      return outputPath;
    }
    
    throw new Error('No output file generated');
  }
}

/**
 * Concatenate audio segments using ffmpeg
 */
function concatenateAudio(segmentPaths, outputPath) {
  const listFile = '/tmp/offshore-concat-list.txt';
  const listContent = segmentPaths.map(p => `file '${p}'`).join('\n');
  fs.writeFileSync(listFile, listContent);
  
  execSync(`ffmpeg -y -f concat -safe 0 -i ${listFile} -c copy "${outputPath}"`, {
    stdio: 'inherit'
  });
  
  fs.unlinkSync(listFile);
}

/**
 * Main
 */
async function main() {
  console.log('📖 Multi-Voice TTS Generator for OFFSHORE\n');
  
  // Read input
  const inputPath = path.resolve(inputFile);
  if (!fs.existsSync(inputPath)) {
    console.error(`Error: Input file not found: ${inputPath}`);
    process.exit(1);
  }
  
  const text = fs.readFileSync(inputPath, 'utf-8');
  console.log(`📄 Input: ${inputPath}`);
  
  // Parse segments
  const segments = parseManuscript(text);
  console.log(`🔍 Found ${segments.length} segments\n`);
  
  // Show segment breakdown
  const speakerCounts = {};
  for (const seg of segments) {
    speakerCounts[seg.speaker] = (speakerCounts[seg.speaker] || 0) + 1;
  }
  
  console.log('Speakers:');
  for (const [speaker, count] of Object.entries(speakerCounts).sort((a, b) => b[1] - a[1])) {
    const voice = getVoice(speaker);
    console.log(`  ${speaker.padEnd(12)} × ${count} segments → ${voice}`);
  }
  console.log();
  
  // Show first few segments as preview
  console.log('Preview (first 5 segments):');
  for (let i = 0; i < Math.min(5, segments.length); i++) {
    const seg = segments[i];
    const preview = seg.text.length > 60 ? seg.text.slice(0, 60) + '...' : seg.text;
    const emotionTag = seg.emotion ? `:${seg.emotion}` : '';
    console.log(`  [${seg.speaker}${emotionTag}] "${preview}"`);
  }
  console.log();
  
  if (dryRun) {
    console.log('🏃 Dry run - no audio generated');
    
    // Estimate duration (~150 words per minute, ~5 chars per word)
    const totalChars = segments.reduce((sum, s) => sum + s.text.length, 0);
    const estWords = totalChars / 5;
    const estMinutes = estWords / 150;
    console.log(`\n📊 Estimates:`);
    console.log(`   Characters: ${totalChars.toLocaleString()}`);
    console.log(`   Words: ~${Math.round(estWords).toLocaleString()}`);
    console.log(`   Duration: ~${estMinutes.toFixed(1)} minutes`);
    
    // Estimate cost (OpenAI TTS: $15 per 1M chars for tts-1-hd)
    const costPer1M = TTS_MODEL === 'tts-1-hd' ? 30 : 15;
    const estCost = (totalChars / 1_000_000) * costPer1M;
    console.log(`   Est. cost: ~$${estCost.toFixed(3)}`);
    
    return;
  }
  
  if (!outputFile) {
    console.error('Error: Output file required (use --dry-run to preview)');
    process.exit(1);
  }
  
  // Persistent segment directory: audio/segments/<chapter-name>/
  const chapterName = path.basename(inputFile, '.md');
  const segmentDir = path.join(path.dirname(path.resolve(outputFile)), 'segments', chapterName);
  fs.mkdirSync(segmentDir, { recursive: true });
  
  // Build manifest: tracks what was generated with what settings
  const manifestPath = path.join(segmentDir, 'manifest.json');
  let oldManifest = {};
  if (fs.existsSync(manifestPath)) {
    try { oldManifest = JSON.parse(fs.readFileSync(manifestPath, 'utf-8')); } catch {}
  }
  
  const crypto = require('crypto');
  function segmentHash(seg) {
    return crypto.createHash('md5').update(JSON.stringify({
      speaker: seg.speaker,
      emotion: seg.emotion,
      text: seg.text,
      voice: getVoice(seg.speaker)
    })).digest('hex').slice(0, 12);
  }
  
  console.log(`📁 Segment directory: ${segmentDir}`);
  
  // Generate audio for each segment (skip unchanged)
  console.log('\n🎙️  Generating audio...\n');
  const segmentPaths = [];
  let skipped = 0;
  let generated = 0;
  const newManifest = {};
  
  for (let i = 0; i < segments.length; i++) {
    const seg = segments[i];
    const voice = getVoice(seg.speaker);
    const hash = segmentHash(seg);
    const segFilename = `${String(i).padStart(4, '0')}_${seg.speaker}_${hash}.mp3`;
    const segPath = path.join(segmentDir, segFilename);
    const preview = seg.text.length > 40 ? seg.text.slice(0, 40) + '...' : seg.text;
    
    // Check if this exact segment already exists
    const oldEntry = oldManifest[String(i)];
    if (oldEntry && oldEntry.hash === hash && fs.existsSync(path.join(segmentDir, oldEntry.filename))) {
      // Reuse existing segment
      segmentPaths.push(path.join(segmentDir, oldEntry.filename));
      newManifest[String(i)] = oldEntry;
      skipped++;
      console.log(`  [${i + 1}/${segments.length}] ${seg.speaker} (${voice}): "${preview}" ⏭️  cached`);
      continue;
    }
    
    process.stdout.write(`  [${i + 1}/${segments.length}] ${seg.speaker} (${voice}): "${preview}"`);
    
    try {
      const outputSegPath = await generateSegmentAudio(seg, i, segmentDir);
      // Rename to our named format
      if (outputSegPath !== segPath) {
        fs.renameSync(outputSegPath, segPath);
      }
      segmentPaths.push(segPath);
      newManifest[String(i)] = {
        filename: segFilename,
        hash,
        speaker: seg.speaker,
        emotion: seg.emotion,
        voice,
        textPreview: seg.text.slice(0, 80)
      };
      // Save manifest after each segment (crash-safe)
      fs.writeFileSync(manifestPath, JSON.stringify(newManifest, null, 2));
      generated++;
      console.log(' ✓');
      
      // Rate limit: pause between OpenAI requests (skip for Edge TTS)
      if (!voice.startsWith('edge:') && i < segments.length - 1) {
        await sleep(BASE_DELAY_MS);
      }
    } catch (err) {
      console.log(' ✗');
      console.error(`    Error: ${err.message}`);
    }
  }
  
  // Clean up orphaned segment files (from previous runs with different segment count)
  const currentFiles = new Set(segmentPaths.map(p => path.basename(p)));
  for (const file of fs.readdirSync(segmentDir)) {
    if (file === 'manifest.json') continue;
    if (!currentFiles.has(file)) {
      fs.unlinkSync(path.join(segmentDir, file));
    }
  }
  
  // Save manifest
  fs.writeFileSync(manifestPath, JSON.stringify(newManifest, null, 2));
  
  console.log(`\n📊 Segments: ${generated} generated, ${skipped} cached (${segmentPaths.length} total)`);
  
  // Concatenate
  console.log('🔗 Concatenating segments...');
  const outputPath = path.resolve(outputFile);
  concatenateAudio(segmentPaths, outputPath);
  
  // Done
  const stats = fs.statSync(outputPath);
  console.log(`\n✅ Done! Output: ${outputPath} (${(stats.size / 1024 / 1024).toFixed(1)} MB)`);
}

main().catch(err => {
  console.error('Fatal error:', err);
  process.exit(1);
});
