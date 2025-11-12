/**
 * SundaConv.js - Latin to Sundanese Script Converter
 * Version 2.0 (Corrected Unicode)
 *
 * Converts Latin text to Sundanese Unicode script
 * Unicode Block: U+1B80–U+1BBF (Sundanese)
 * Font: Noto Sans Sundanese / Sundanese Unicode
 *
 * Usage:
 *   const sundaText = SundaConv.latinToSunda("aksara sunda");
 */

const SundaConv = (function () {
  "use strict";

  // Sundanese Unicode Code Points (U+1B80–U+1BBF)
  const UNICODE = {
    // Consonants (Aksara Ngalagena)
    KA: "\u1B80", // ᮀ ka
    QA: "\u1B81", // ᮁ qa
    GA: "\u1B82", // ᮂ ga
    NGA: "\u1B83", // ᮃ nga
    CA: "\u1B84", // ᮄ ca
    JA: "\u1B85", // ᮅ ja
    ZA: "\u1B86", // ᮆ za
    NYA: "\u1B87", // ᮇ nya
    TA: "\u1B88", // ᮈ ta
    DA: "\u1B89", // ᮉ da
    NA: "\u1B8A", // ᮊ na
    PA: "\u1B8B", // ᮋ pa
    FA: "\u1B8C", // ᮌ fa
    VA: "\u1B8D", // ᮍ va
    BA: "\u1B8E", // ᮎ ba
    MA: "\u1B8F", // ᮏ ma
    YA: "\u1B90", // ᮐ ya
    RA: "\u1B91", // ᮑ ra
    LA: "\u1B92", // ᮒ la
    WA: "\u1B93", // ᮓ wa
    SA: "\u1B94", // ᮔ sa
    XA: "\u1B95", // ᮕ xa
    HA: "\u1B96", // ᮖ ha

    // Dependent Vowel Signs (Rarangkén)
    VOWEL_I: "\u1B97", // ᮗ -i
    VOWEL_U: "\u1B98", // ᮘ -u
    VOWEL_E: "\u1B99", // ᮙ -é (pamepet)
    VOWEL_O: "\u1B9A", // ᮚ -o
    VOWEL_EU: "\u1B9B", // ᮛ -eu
    VOWEL_AE: "\u1B9C", // ᮜ -ae
    VOWEL_AI: "\u1B9D", // ᮝ -ai

    // Other Signs
    PAMAAEH: "\u1B9E", // ᮞ virama/killer (removes inherent 'a')
    CONSONANT_SIGN_PANYAKRA: "\u1B9F", // ᮟ -r (panyakra)
    CONSONANT_SIGN_PANYIKU: "\u1BA0", // ᮠ -l (panyiku)
    CONSONANT_SIGN_PANYECEK: "\u1BA1", // ᮡ -ng (panyecek)
    CONSONANT_SIGN_PANYUKU: "\u1BA2", // ᮢ consonant sign panyuku
    CONSONANT_SIGN_PAMINGKAL: "\u1BA3", // ᮣ consonant sign pamingkal

    // Independent Vowels (Aksara Swara)
    A: "\u1BA4", // ᮤ a
    I: "\u1BA5", // ᮥ i
    U: "\u1BA6", // ᮦ u
    E: "\u1BA7", // ᮧ é
    O: "\u1BA8", // ᮨ o
    EU: "\u1BA9", // ᮩ eu
    AE: "\u1BAA", // ᮪ ae
    AI: "\u1BAB", // ᮫ ai

    // Numerals (Angka Sunda)
    DIGIT_0: "\u1BB0", // ᮰ 0
    DIGIT_1: "\u1BB1", // ᮱ 1
    DIGIT_2: "\u1BB2", // ᮲ 2
    DIGIT_3: "\u1BB3", // ᮳ 3
    DIGIT_4: "\u1BB4", // ᮴ 4
    DIGIT_5: "\u1BB5", // ᮵ 5
    DIGIT_6: "\u1BB6", // ᮶ 6
    DIGIT_7: "\u1BB7", // ᮷ 7
    DIGIT_8: "\u1BB8", // ᮸ 8
    DIGIT_9: "\u1BB9", // ᮹ 9
  };

  // Consonant mapping
  const CONSONANTS = {
    nga: UNICODE.NGA,
    ny: UNICODE.NYA,
    ng: UNICODE.NGA,
    kh: UNICODE.KA, // no special kha in sundanese
    k: UNICODE.KA,
    q: UNICODE.QA,
    g: UNICODE.GA,
    c: UNICODE.CA,
    j: UNICODE.JA,
    z: UNICODE.ZA,
    t: UNICODE.TA,
    d: UNICODE.DA,
    n: UNICODE.NA,
    p: UNICODE.PA,
    f: UNICODE.FA,
    v: UNICODE.VA,
    b: UNICODE.BA,
    m: UNICODE.MA,
    y: UNICODE.YA,
    r: UNICODE.RA,
    l: UNICODE.LA,
    w: UNICODE.WA,
    s: UNICODE.SA,
    x: UNICODE.XA,
    h: UNICODE.HA,
  };

  // Vowel mapping (dependent - rarangkén)
  const VOWELS = {
    a: "", // inherent vowel in Sundanese (no need to add)
    i: UNICODE.VOWEL_I,
    u: UNICODE.VOWEL_U,
    e: UNICODE.VOWEL_E,
    é: UNICODE.VOWEL_E,
    o: UNICODE.VOWEL_O,
    eu: UNICODE.VOWEL_EU,
  };

  // Independent vowels (word-initial)
  const INDEPENDENT_VOWELS = {
    a: UNICODE.A,
    i: UNICODE.I,
    u: UNICODE.U,
    e: UNICODE.E,
    é: UNICODE.E,
    o: UNICODE.O,
    eu: UNICODE.EU,
  };

  /**
   * Normalize text for conversion
   */
  function normalizeText(text) {
    return text.toLowerCase().trim().replace(/\s+/g, " "); // normalize spaces
  }

  /**
   * Check if character is a vowel
   */
  function isVowel(char) {
    return ["a", "i", "u", "e", "é", "o"].includes(char);
  }

  /**
   * Improved syllabification for Sundanese
   * Splits word into CV (Consonant-Vowel) syllables
   */
  function syllabify(word) {
    const syllables = [];
    let i = 0;

    while (i < word.length) {
      let syllable = "";

      // Check for consonant cluster (ng, ny, nga)
      if (word.substr(i, 3) === "nga") {
        syllable = "nga";
        i += 3;
      } else if (word.substr(i, 2) === "ng") {
        syllable = "ng";
        i += 2;
      } else if (word.substr(i, 2) === "ny") {
        syllable = "ny";
        i += 2;
      } else if (!isVowel(word[i])) {
        // Single consonant
        syllable = word[i];
        i++;
      }

      // Add vowel (eu is digraph)
      if (i < word.length) {
        if (word.substr(i, 2) === "eu") {
          syllable += "eu";
          i += 2;
        } else if (isVowel(word[i])) {
          syllable += word[i];
          i++;
        }
      }

      // Check for final consonant in syllable
      if (i < word.length && !isVowel(word[i])) {
        // Peek ahead to see if next is consonant cluster or last char
        const remaining = word.substr(i);
        if (
          remaining.startsWith("ng") ||
          remaining.startsWith("ny") ||
          i === word.length - 1
        ) {
          // This is final consonant of syllable
          if (remaining.startsWith("ng")) {
            syllable += "ng";
            i += 2;
          } else {
            syllable += word[i];
            i++;
          }
        }
        // Otherwise, consonant belongs to next syllable
      }

      if (syllable) {
        syllables.push(syllable);
      }
    }

    return syllables;
  }

  /**
   * Convert a syllable to Sundanese
   * @param {string} syllable - The syllable to convert
   * @param {boolean} isWordInitial - Is this the first syllable of the word?
   */
  function convertSyllable(syllable, isWordInitial) {
    if (!syllable) return "";

    let result = "";
    let pos = 0;

    // 1. Parse initial consonant
    let consonant = null;
    if (syllable.startsWith("nga")) {
      consonant = CONSONANTS["nga"];
      pos = 3;
    } else if (syllable.startsWith("ng")) {
      consonant = CONSONANTS["ng"];
      pos = 2;
    } else if (syllable.startsWith("ny")) {
      consonant = CONSONANTS["ny"];
      pos = 2;
    } else if (CONSONANTS[syllable[0]]) {
      consonant = CONSONANTS[syllable[0]];
      pos = 1;
    }

    // 2. Parse vowel
    let vowel = null;
    let vowelLength = 0;
    if (pos < syllable.length) {
      if (syllable.substr(pos, 2) === "eu") {
        vowel = "eu";
        vowelLength = 2;
      } else if (isVowel(syllable[pos])) {
        vowel = syllable[pos];
        vowelLength = 1;
      }
    }

    // 3. Parse final consonant
    let finalConsonant = null;
    if (pos + vowelLength < syllable.length) {
      finalConsonant = syllable.substr(pos + vowelLength);
    }

    // 4. Build the Sundanese characters
    if (!consonant && vowel) {
      // Pure vowel at word start
      if (isWordInitial) {
        result = INDEPENDENT_VOWELS[vowel] || UNICODE.A;
      } else {
        // Vowel in middle - use vowel sign (shouldn't happen in proper syllabification)
        result = VOWELS[vowel] || "";
      }
    } else if (consonant && !vowel) {
      // Consonant only (inherent 'a')
      result = consonant;
    } else if (consonant && vowel === "a") {
      // Consonant + 'a' (inherent vowel)
      result = consonant;
    } else if (consonant && vowel) {
      // Consonant + vowel (not 'a')
      result = consonant + (VOWELS[vowel] || "");
    }

    // 5. Add final consonant
    if (finalConsonant) {
      if (finalConsonant === "ng") {
        result += UNICODE.CONSONANT_SIGN_PANYECEK;
      } else if (finalConsonant === "r") {
        result += UNICODE.CONSONANT_SIGN_PANYAKRA;
      } else if (finalConsonant === "l") {
        result += UNICODE.CONSONANT_SIGN_PANYIKU;
      } else if (CONSONANTS[finalConsonant]) {
        // Use virama + consonant for other finals
        result += UNICODE.PAMAAEH + CONSONANTS[finalConsonant];
      }
    }

    return result;
  }

  /**
   * Convert word to Sundanese
   */
  function convertWord(word) {
    if (!word) return "";

    // Handle numbers
    if (/^\d+$/.test(word)) {
      return word
        .split("")
        .map((digit) => {
          return UNICODE["DIGIT_" + digit] || digit;
        })
        .join("");
    }

    const syllables = syllabify(word);
    let result = "";

    // Debug logging
    console.log(`Converting "${word}" -> syllables:`, syllables);

    for (let i = 0; i < syllables.length; i++) {
      const isWordInitial = i === 0;
      const converted = convertSyllable(syllables[i], isWordInitial);
      result += converted;
      console.log(`  Syllable "${syllables[i]}" -> "${converted}"`);
    }

    console.log(`  Final result: "${result}"`);
    return result;
  }

  /**
   * Main conversion function: Latin to Sundanese
   */
  function latinToSunda(text) {
    if (!text) return "";

    const normalized = normalizeText(text);
    const words = normalized.split(/\s+/);

    const converted = words.map((word) => {
      // Preserve punctuation
      if (/^[.,!?;:\-()"\[\]]+$/.test(word)) {
        return word;
      }

      // Handle word with punctuation
      const match = word.match(
        /^([.,!?;:\-()"\[\]]*)(.*?)([.,!?;:\-()"\[\]]*)$/
      );
      if (match) {
        const [, prefix, core, suffix] = match;
        return prefix + convertWord(core) + suffix;
      }

      return convertWord(word);
    });

    return converted.join(" ");
  }

  /**
   * Convert Sundanese back to Latin (reverse conversion)
   * Note: This is lossy and approximate
   */
  function sundaToLatin(text) {
    // This would require a reverse mapping
    // For now, return a placeholder
    console.warn("Sunda to Latin conversion not fully implemented yet");
    return text;
  }

  // Public API
  return {
    latinToSunda: latinToSunda,
    sundaToLatin: sundaToLatin,
    version: "2.0",

    // Expose for testing/debugging
    UNICODE: UNICODE,
    CONSONANTS: CONSONANTS,
    VOWELS: VOWELS,
  };
})();

// Export for Node.js if available
if (typeof module !== "undefined" && module.exports) {
  module.exports = SundaConv;
}
