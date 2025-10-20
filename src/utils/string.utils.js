import crypto from 'crypto';
export const analyzeString = (value) => {
  if (typeof value !== 'string') throw new TypeError('value must be a string');

  const cleaned = value.trim();
  const lowered = cleaned.toLowerCase();

  const length = cleaned.length;
  const word_count = cleaned.length === 0 ? 0 : cleaned.split(/\s+/).filter(Boolean).length;
  const onlyChars = lowered.replace(/\s+/g, ''); // remove whitespace for character-based calculations
  const unique_characters = new Set(onlyChars).size;
  const is_palindrome = onlyChars === onlyChars.split('').reverse().join('');

  // sha256 hash of original trimmed value — keeps uniqueness exact to submitted string
  const sha256_hash = crypto.createHash('sha256').update(cleaned).digest('hex');

  // Frequency map 
  const character_frequency_map = {};
  for (const ch of lowered) {
    if (/\s/.test(ch)) continue;
    character_frequency_map[ch] = (character_frequency_map[ch] || 0) + 1;
  }

  return {
    length,
    is_palindrome,
    unique_characters,
    word_count,
    sha256_hash,
    character_frequency_map,
  };
};
