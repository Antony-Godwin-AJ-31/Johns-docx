import { describe, it, expect } from 'vitest';
import {
  hasTamilText,
  isPureTamilOrNonLatin,
  transliterateOffline,
} from '../lib/tamilTransliterate';

describe('tamilTransliterate (offline phonetic + address dictionary)', () => {
  it('converts common Indian address words and ordinals accurately', () => {
    expect(transliterateOffline('No. 12, 2nd Cross Street, Anna Nagar, Chennai - 600040')).toBe(
      'எண். 12, 2-வது குறுக்கு தெரு, அண்ணா நகர், சென்னை - 600040'
    );
    expect(transliterateOffline('Gandhi Street, Madurai')).toBe(
      'காந்தி தெரு, மதுரை'
    );
  });

  it('converts single-letter initials properly', () => {
    expect(transliterateOffline('S. Kumar')).toBe('எஸ். குமார்');
  });

  it('passes through existing Tamil text and numbers untouched', () => {
    const tamil = 'எண் 12, காந்தி தெரு, சென்னை - 600040';
    expect(isPureTamilOrNonLatin(tamil)).toBe(true);
    expect(hasTamilText(tamil)).toBe(true);
    expect(transliterateOffline(tamil)).toBe(tamil);
  });

  it('preserves multiline breaks and punctuation', () => {
    const result = transliterateOffline('Flat 2B,\nAnna Nagar,\nChennai');
    expect(result).toContain('\n');
    expect(result).toContain('2');
    expect(result).toContain('அண்ணா நகர்');
    expect(result).toContain('சென்னை');
  });
});
