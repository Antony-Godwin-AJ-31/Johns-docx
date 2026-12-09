/**
 * Hybrid English-to-Tamil Transliteration Utility (Option C)
 *
 * 1. Primary: Google Input Tools Tamil transliteration API (fast, accurate for Indian names/addresses)
 *    with in-memory caching and AbortController support.
 * 2. Instant Fallback: Deterministic offline phonetic transliterator + common Tamil Nadu address
 *    vocabulary dictionary — ensures zero errors or blank outputs even offline.
 * 3. Pass-through: Preserves Tamil Unicode text, numbers, and punctuation untouched.
 */

const TAMIL_RANGE_REGEX = /[\u0B80-\u0BFF]/;
const LATIN_REGEX = /[A-Za-z]/;

/** Common Indian / Tamil Nadu address words & abbreviations */
const COMMON_WORD_MAP: Record<string, string> = {
  no: 'எண்',
  'no.': 'எண்.',
  door: 'கதவு',
  flat: 'பிளாட்',
  plot: 'பிளாட்',
  apt: 'அபார்ட்மென்ட்',
  apartment: 'அபார்ட்மென்ட்',
  apartments: 'அபார்ட்மென்ட்ஸ்',
  house: 'வீடு',
  floor: 'தளம்',
  ground: 'தரை',
  first: 'முதல்',
  second: 'இரண்டாவது',
  third: 'மூன்றாவது',
  fourth: 'நான்காவது',
  street: 'தெரு',
  st: 'தெரு',
  road: 'சாலை',
  rd: 'சாலை',
  main: 'மெயின்',
  cross: 'குறுக்கு',
  lane: 'சந்து',
  avenue: 'அவென்யூ',
  nagar: 'நகர்',
  colony: 'காலனி',
  extension: 'விரிவாக்கம்',
  extn: 'விரிவாக்கம்',
  layout: 'லேஅவுட்',
  garden: 'கார்டன்',
  gardens: 'கார்டன்ஸ்',
  park: 'பார்க்',
  puram: 'புரம்',
  salai: 'சாலை',
  theru: 'தெரு',
  east: 'கிழக்கு',
  west: 'மேற்கு',
  north: 'வடக்கு',
  south: 'தெற்கு',
  near: 'அருகில்',
  opp: 'எதிரில்',
  opposite: 'எதிரில்',
  post: 'அஞ்சல்',
  po: 'அஞ்சல்',
  taluk: 'வட்டம்',
  tk: 'வட்டம்',
  district: 'மாவட்டம்',
  dist: 'மாவட்டம்',
  dt: 'மாவட்டம்',
  chennai: 'சென்னை',
  madurai: 'மதுரை',
  coimbatore: 'கோயம்புத்தூர்',
  trichy: 'திருச்சி',
  tiruchirappalli: 'திருச்சிராப்பள்ளி',
  salem: 'சேலம்',
  tirunelveli: 'திருநெல்வேலி',
  erode: 'ஈரோடு',
  vellore: 'வேலூர்',
  thoothukudi: 'தூத்துக்குடி',
  tuticorin: 'தூத்துக்குடி',
  thanjavur: 'தஞ்சாவூர்',
  dindigul: 'திண்டுக்கல்',
  tiruppur: 'திருப்பூர்',
  kanchipuram: 'காஞ்சிபுரம்',
  cuddalore: 'கடலூர்',
  nagercoil: 'நாகர்கோவில்',
  hosur: 'ஓசூர்',
  karur: 'கரூர்',
  tambaram: 'தாம்பரம்',
  adyar: 'அடையாறு',
  velachery: 'வேளச்சேரி',
  mylapore: 'மயிலாப்பூர்',
  porur: 'போரூர்',
  ambattur: 'அம்பத்தூர்',
  avadi: 'ஆவடி',
  anna: 'அண்ணா',
  gandhi: 'காந்தி',
  nehru: 'நேரு',
  bharathi: 'பாரதி',
  kamarajar: 'காமராஜர்',
  periyar: 'பெரியார்',
  tamil: 'தமிழ்',
  nadu: 'நாடு',
  tamilnadu: 'தமிழ்நாடு',
  india: 'இந்தியா',
  mr: 'திரு',
  mrs: 'திருமதி',
  ms: 'செல்வி',
  kumar: 'குமார்',
  raj: 'ராஜ்',
  raja: 'ராஜா',
  ram: 'ராம்',
  sri: 'ஸ்ரீ',
  shri: 'ஸ்ரீ',
};

/** Independent vowels */
const VOWELS: Array<[string, string]> = [
  ['aa', 'ஆ'],
  ['ee', 'ஈ'],
  ['ii', 'ஈ'],
  ['oo', 'ஊ'],
  ['uu', 'ஊ'],
  ['ai', 'ஐ'],
  ['au', 'ஔ'],
  ['ou', 'ஔ'],
  ['a', 'அ'],
  ['e', 'எ'],
  ['i', 'இ'],
  ['o', 'ஒ'],
  ['u', 'உ'],
];

/** Dependent vowel signs (uyirmei) */
const VOWEL_SIGNS: Array<[string, string]> = [
  ['aa', 'ா'],
  ['ee', 'ீ'],
  ['ii', 'ீ'],
  ['oo', 'ூ'],
  ['uu', 'ூ'],
  ['ai', 'ை'],
  ['au', 'ௌ'],
  ['ou', 'ௌ'],
  ['a', ''],
  ['e', 'ெ'],
  ['i', 'ி'],
  ['o', 'ொ'],
  ['u', 'ு'],
];

/** Consonants ordered longest-first */
const CONSONANTS: Array<[string, string]> = [
  ['shri', 'ஸ்ரீ'],
  ['ksh', 'க்ஷ'],
  ['ng', 'ங'],
  ['nj', 'ஞ'],
  ['nd', 'ண்ட'],
  ['th', 'த'],
  ['dh', 'த'],
  ['ch', 'ச'],
  ['sh', 'ஷ'],
  ['zh', 'ழ'],
  ['kh', 'க'],
  ['gh', 'க'],
  ['ph', 'ப'],
  ['bh', 'ப'],
  ['rr', 'ற'],
  ['ll', 'ள'],
  ['nn', 'ண'],
  ['k', 'க'],
  ['g', 'க'],
  ['c', 'க'],
  ['s', 'ச'],
  ['j', 'ஜ'],
  ['t', 'ட'],
  ['d', 'ட'],
  ['n', 'ந'],
  ['p', 'ப'],
  ['b', 'ப'],
  ['f', 'ப'],
  ['m', 'ம'],
  ['y', 'ய'],
  ['r', 'ர'],
  ['l', 'ல'],
  ['v', 'வ'],
  ['w', 'வ'],
  ['h', 'ஹ'],
  ['z', 'ஸ'],
  ['x', 'க்ஸ'],
  ['q', 'க'],
];

/** Single-letter initial transliteration (e.g., "S." -> "எஸ்.") */
const INITIAL_MAP: Record<string, string> = {
  a: 'ஏ',
  b: 'பி',
  c: 'சி',
  d: 'டி',
  e: 'இ',
  f: 'எஃப்',
  g: 'ஜி',
  h: 'எச்',
  i: 'ஐ',
  j: 'ஜே',
  k: 'கே',
  l: 'எல்',
  m: 'எம்',
  n: 'என்',
  o: 'ஓ',
  p: 'பி',
  q: 'க்யூ',
  r: 'ஆர்',
  s: 'எஸ்',
  t: 'டி',
  u: 'யூ',
  v: 'வி',
  w: 'டபிள்யூ',
  x: 'எக்ஸ்',
  y: 'ஒய்',
  z: 'இசட்',
};

/**
 * Deterministic offline English-to-Tamil phonetic transliteration for a single word.
 */
function transliterateWordOffline(word: string): string {
  if (!LATIN_REGEX.test(word)) return word;

  const lower = word.toLowerCase();

  // Check exact dictionary match first
  if (COMMON_WORD_MAP[lower]) {
    return COMMON_WORD_MAP[lower];
  }

  // Single-letter initial (like "S" or "M")
  if (lower.length === 1 && INITIAL_MAP[lower]) {
    return INITIAL_MAP[lower];
  }

  let i = 0;
  let result = '';

  while (i < lower.length) {
    // Try consonant match first
    let matchedConsonant: [string, string] | null = null;
    for (const entry of CONSONANTS) {
      if (lower.startsWith(entry[0], i)) {
        matchedConsonant = entry;
        break;
      }
    }

    if (matchedConsonant) {
      const [cKey, cTamil] = matchedConsonant;
      // Special cluster already containing vowel (e.g., shri, nd)
      if (cKey === 'shri') {
        result += cTamil;
        i += cKey.length;
        continue;
      }

      i += cKey.length;

      // Check for following vowel
      let matchedVowel: [string, string] | null = null;
      for (const vEntry of VOWEL_SIGNS) {
        if (lower.startsWith(vEntry[0], i)) {
          matchedVowel = vEntry;
          break;
        }
      }

      if (matchedVowel) {
        result += cTamil + matchedVowel[1];
        i += matchedVowel[0].length;
      } else {
        // Pure consonant with pulli
        result += cTamil + '்';
      }
      continue;
    }

    // Try independent vowel
    let matchedIndVowel: [string, string] | null = null;
    for (const vEntry of VOWELS) {
      if (lower.startsWith(vEntry[0], i)) {
        matchedIndVowel = vEntry;
        break;
      }
    }

    if (matchedIndVowel) {
      result += matchedIndVowel[1];
      i += matchedIndVowel[0].length;
      continue;
    }

    // Non-letter character pass-through
    result += word[i];
    i += 1;
  }

  return result;
}

/** Replace English ordinals like 1st, 2nd, 3rd, 4th with Tamil 1-வது, 2-வது */
function replaceOrdinals(text: string): string {
  return text.replace(/\b(\d+)(?:st|nd|rd|th)\b/gi, '$1-வது');
}

/**
 * Deterministic offline transliteration of an entire English string (names, addresses, multiline).
 * Preserves whitespace, line breaks, numbers, punctuation, and existing Tamil script.
 */
export function transliterateOffline(text: string): string {
  if (!text || !LATIN_REGEX.test(text)) return text;

  const withOrdinals = replaceOrdinals(text);
  // Tokenize into English letter sequences vs everything else (spaces, digits, punctuation, Tamil)
  return withOrdinals.replace(/[A-Za-z]+/g, (token) => transliterateWordOffline(token));
}

/** In-memory cache for fast repeated lookups (zero lag) */
const transliterationCache = new Map<string, string>();

/**
 * Check if a string already contains Tamil Unicode characters and no English letters.
 */
export function isPureTamilOrNonLatin(text: string): boolean {
  return !LATIN_REGEX.test(text);
}

/**
 * Check if a string has any Tamil characters.
 */
export function hasTamilText(text: string): boolean {
  return TAMIL_RANGE_REGEX.test(text);
}

/**
 * Online transliteration via Google Input Tools for a single English token, with offline fallback.
 */
async function fetchGoogleTamilWord(
  word: string,
  signal?: AbortSignal
): Promise<string> {
  const lower = word.toLowerCase();

  // Common address words & single-letter initials are cleaner via local dictionary
  if (COMMON_WORD_MAP[lower]) {
    return COMMON_WORD_MAP[lower];
  }
  if (lower.length === 1 && INITIAL_MAP[lower]) {
    return INITIAL_MAP[lower];
  }

  const cached = transliterationCache.get(lower);
  if (cached) return cached;

  try {
    const url = `https://inputtools.google.com/request?text=${encodeURIComponent(
      word
    )}&itc=ta-t-i0-und&num=1&cp=0&cs=1&ie=utf-8&oe=utf-8`;

    const response = await fetch(url, { signal });
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    const json = await response.json();
    // Expected shape: ["SUCCESS", [["word", ["தமிழ்"]]]]
    if (
      Array.isArray(json) &&
      json[0] === 'SUCCESS' &&
      Array.isArray(json[1]) &&
      Array.isArray(json[1][0]) &&
      Array.isArray(json[1][0][1]) &&
      typeof json[1][0][1][0] === 'string' &&
      json[1][0][1][0].trim().length > 0
    ) {
      const tamilWord = json[1][0][1][0];
      transliterationCache.set(lower, tamilWord);
      return tamilWord;
    }
  } catch (err) {
    // Re-throw abort so callers know it was superseded
    if (err instanceof DOMException && err.name === 'AbortError') {
      throw err;
    }
    // Otherwise fall through to deterministic offline fallback
  }

  const fallback = transliterateWordOffline(word);
  transliterationCache.set(lower, fallback);
  return fallback;
}

/**
 * Hybrid English-to-Tamil transliteration (Option C).
 * Uses Google Input Tools online for each English word (cached in memory)
 * and automatically falls back to the offline phonetic + address dictionary.
 * Preserves punctuation, numbers, line breaks, and already-Tamil text.
 */
export async function transliterateToTamil(
  text: string,
  signal?: AbortSignal
): Promise<string> {
  if (!text || !LATIN_REGEX.test(text)) {
    return text;
  }

  const withOrdinals = replaceOrdinals(text);

  // Extract unique English tokens
  const matches = withOrdinals.match(/[A-Za-z]+/g);
  if (!matches || matches.length === 0) return withOrdinals;

  const uniqueWords = Array.from(new Set(matches));
  const wordResults = new Map<string, string>();

  await Promise.all(
    uniqueWords.map(async (w) => {
      const translated = await fetchGoogleTamilWord(w, signal);
      wordResults.set(w, translated);
    })
  );

  return withOrdinals.replace(/[A-Za-z]+/g, (token) => wordResults.get(token) ?? token);
}
