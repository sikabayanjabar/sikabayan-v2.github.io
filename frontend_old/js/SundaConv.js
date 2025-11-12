/**
 * SundaConv.js - Latin to Sundanese Script Converter
 * Version 1.21 (revised)
 *
 * Copyright (c) 2008-2013 Dian Tresna Nugraha
 * Released under GNU General Public License (GPL)
 *
 * Modified for Sundanese Unicode v.2.01 compatibility
 * Unicode Block: U+1B80–U+1BBF (Sundanese)
 * Font Support: Sundanese Unicode v.2.01, Noto Sans Sundanese
 *
 * This program is free software: you can redistribute it and/or modify
 * it under the terms of the GNU General Public License as published by
 * the Free Software Foundation, either version 3 of the License, or
 * (at your option) any later version.
 */

var SundaConv = (function () {
  "use strict";

  // Sundanese Unicode v.2.01 Character Mappings
  // Based on Unicode Standard Block U+1B80-U+1BBF

  // Aksara Ngalagena (Consonants) - Based on JSON reference
  var aksara = {
    k: "\u1B8A", // ᮊ ka
    g: "\u1B8C", // ᮌ ga
    ng: "\u1B8D", // ᮍ nga
    c: "\u1B8E", // ᮎ ca
    j: "\u1B8F", // ᮏ ja
    ny: "\u1B91", // ᮑ nya
    t: "\u1B92", // ᮒ ta
    d: "\u1B93", // ᮓ da
    n: "\u1B94", // ᮔ na
    p: "\u1B95", // ᮕ pa
    b: "\u1B98", // ᮘ ba
    m: "\u1B99", // ᮙ ma
    y: "\u1B9A", // ᮚ ya
    r: "\u1B9B", // ᮛ ra
    l: "\u1B9C", // ᮜ la
    w: "\u1B9D", // ᮝ wa
    s: "\u1B9E", // ᮞ sa
    h: "\u1BA0", // ᮠ ha
    f: "\u1B95", // ᮕ fa (use pa)
    v: "\u1B98", // ᮘ va (use ba)
    q: "\u1B8A", // ᮊ qa (use ka)
    x: "\u1B9E", // ᮞ xa (use sa)
    z: "\u1B8F", // ᮏ za (use ja)
  };

  // Rarangkén Swara (Vowel Signs - Dependent) - Sandhangan from JSON
  // These appear AFTER consonants to modify the inherent 'a' vowel
  var rarangken = {
    i: "\u1BA4", // ᮤ panghulu (vowel sign i)
    u: "\u1BA5", // ᮥ panyuku (vowel sign u)
    e: "\u1BA8", // ᮨ pepet (vowel sign e)
    é: "\u1BA6", // ᮦ panolong é (vowel sign é)
    eu: "\u1BA9", // ᮩ paneuleung (vowel sign eu)
    o: "\u1BA7", // ᮧ panolong (vowel sign o)
    a: "", // inherent vowel (no sign needed)
  };

  // Aksara Swara (Independent Vowels) - From JSON reference
  // Used when vowel appears at the START of a word (no preceding consonant)
  var swara = {
    a: "\u1B83", // ᮃ independent a
    i: "\u1B84", // ᮄ independent i
    u: "\u1B85", // ᮅ independent u
    e: "\u1B88", // ᮈ independent e
    é: "\u1B86", // ᮆ independent é
    o: "\u1B87", // ᮇ independent o
    eu: "\u1B89", // ᮉ independent eu
  }; // Rarangkén Konsonan (Consonant Signs) - Panghenti from JSON
  var rarangkenKons = {
    ng: "\u1B80", // ᮀ panyecek (ng final)
    r: "\u1B41", // ᭁ panyakra (r final)
    h: "\u1B42", // ᭂ pangwisad (h final)
    l: "\u1B43", // ᭃ panyiku (l final) - if exists
  };

  // Pamaaeh (Virama/Killer) - Pamaéh
  var pamaaeh = "\u0292"; // ʒ - menghilangkan vokal inheren 'a' (ukuran 1/3)

  // Angka Sunda (Sundanese Digits)
  var angka = {
    0: "\u1BB0",
    1: "\u1BB1",
    2: "\u1BB2",
    3: "\u1BB3",
    4: "\u1BB4",
    5: "\u1BB5",
    6: "\u1BB6",
    7: "\u1BB7",
    8: "\u1BB8",
    9: "\u1BB9",
  };

  /**
   * Check if character is a vowel
   */
  function isVowel(c) {
    return /[aiueoéAIUEOÉ]/.test(c);
  }

  /**
   * Normalize input text
   */
  function normalize(text) {
    return text.toLowerCase().trim();
  }

  /**
   * Parse syllables from word
   */
  function parseSyllables(word) {
    var syllables = [];
    var i = 0;

    while (i < word.length) {
      var syl = "";

      // Handle initial vowel (no onset consonant)
      if (isVowel(word[i])) {
        if (word.substr(i, 2) === "eu") {
          syl = "eu";
          i += 2;
        } else {
          syl = word[i];
          i++;
        }
        // Don't continue here - check for coda below
      }
      // Handle initial consonant (onset)
      else {
        // Check for consonant clusters (ng, ny first, then single consonants)
        if (word.substr(i, 2) === "ng") {
          syl = "ng";
          i += 2;
        } else if (word.substr(i, 2) === "ny") {
          syl = "ny";
          i += 2;
        } else if (!isVowel(word[i])) {
          // Single consonant
          syl = word[i];
          i++;
        }

        // Add vowel to consonant (nucleus)
        if (i < word.length) {
          if (word.substr(i, 2) === "eu") {
            syl += "eu";
            i += 2;
          } else if (isVowel(word[i])) {
            syl += word[i];
            i++;
          }
          // If no vowel after consonant, consonant has inherent 'a'
        }
      }

      // Check for final consonant (coda) - applies to both vowel-initial and consonant-initial syllables
      if (i < word.length && !isVowel(word[i])) {
        var peek = word.substr(i, 2);
        var peekNext = i < word.length - 2 ? word.substr(i + 2, 1) : "";

        // Special handling for 'ng' and 'ny'
        if (peek === "ng") {
          // Check if 'ng' is at the end of word OR followed by consonant
          if (i + 2 >= word.length || !isVowel(peekNext)) {
            // 'ng' is coda of current syllable
            syl += "ng";
            i += 2;
          }
          // Otherwise 'ng' starts next syllable - don't add to current
        } else if (peek === "ny") {
          // Check if 'ny' is at the end of word OR followed by consonant
          if (i + 2 >= word.length || !isVowel(peekNext)) {
            // 'ny' is coda of current syllable
            syl += "ny";
            i += 2;
          }
          // Otherwise 'ny' starts next syllable - don't add to current
        } else if (i === word.length - 1) {
          // Last single character is consonant - it's a coda
          syl += word[i];
          i++;
        } else if (
          i < word.length - 1 &&
          !isVowel(word[i]) &&
          !isVowel(word[i + 1])
        ) {
          // Two consonants in a row (CC)
          // First consonant is coda of current syllable
          syl += word[i];
          i++;
        }
      }

      if (syl) syllables.push(syl);
    }

    return syllables;
  }

  /**
   * Convert a syllable to Sundanese script
   */
  function convertSyllable(syl, isFirst) {
    if (!syl) return "";

    var result = "";
    var pos = 0;

    // Parse consonant
    var cons = null;
    if (syl.substr(0, 2) === "ng") {
      cons = aksara["ng"];
      pos = 2;
    } else if (syl.substr(0, 2) === "ny") {
      cons = aksara["ny"];
      pos = 2;
    } else if (aksara[syl[0]]) {
      cons = aksara[syl[0]];
      pos = 1;
    }

    // Parse vowel
    var vow = null;
    var vLen = 0;
    if (pos < syl.length) {
      if (syl.substr(pos, 2) === "eu") {
        vow = "eu";
        vLen = 2;
      } else if (isVowel(syl[pos])) {
        vow = syl[pos];
        vLen = 1;
      }
    }

    // Parse final consonant
    var finalC = null;
    if (pos + vLen < syl.length) {
      finalC = syl.substr(pos + vLen);
    }

    // Build Sundanese characters
    if (!cons && vow) {
      // Vowel standing alone (not after consonant)
      // Use independent vowel (swara) ONLY if it's the first syllable of the word
      // Otherwise use vowel sign (rarangken) for vowels in middle of word
      if (isFirst) {
        result = swara[vow] || swara["a"];
      } else {
        // Middle syllable with standalone vowel - should not happen in proper Sundanese
        // But if it does, use vowel sign
        result = rarangken[vow] || "";
      }
    } else if (cons && (!vow || vow === "a")) {
      // Consonant with inherent 'a'
      result = cons;
    } else if (cons && vow) {
      // Consonant + vowel sign
      result = cons + (rarangken[vow] || "");
    }

    // Add final consonant (coda)
    if (finalC) {
      // Check if it's a special final consonant with its own sign (panghenti)
      if (rarangkenKons[finalC]) {
        // Use special panghenti sign (ng, r, h)
        result += rarangkenKons[finalC];
      } else if (aksara[finalC]) {
        // For other final consonants (t, k, p, d, b, etc.)
        // Check if final consonant is the same as the onset consonant
        var onsetCons = null;
        if (syl.substr(0, 2) === "ng") {
          onsetCons = "ng";
        } else if (syl.substr(0, 2) === "ny") {
          onsetCons = "ny";
        } else if (aksara[syl[0]]) {
          onsetCons = syl[0];
        }

        if (finalC === onsetCons) {
          // Same consonant - only add pamaéh, don't repeat the aksara
          result += pamaaeh;
        } else {
          // Different consonant - write full aksara + pamaéh
          result += aksara[finalC] + pamaaeh;
        }
      }
    }

    return result;
  }

  /**
   * Convert a word to Sundanese script
   */
  function convertWord(word) {
    if (!word) return "";

    // Convert numbers
    if (/^\d+$/.test(word)) {
      return word
        .split("")
        .map(function (d) {
          return angka[d] || d;
        })
        .join("");
    }

    var syllables = parseSyllables(word);
    console.log("Word:", word, "→ Syllables:", syllables);
    var result = "";

    for (var i = 0; i < syllables.length; i++) {
      var sylResult = convertSyllable(syllables[i], i === 0);
      console.log(
        "  Syllable:",
        syllables[i],
        "→",
        sylResult,
        "(Unicode:",
        Array.from(sylResult)
          .map(function (c) {
            return "U+" + c.codePointAt(0).toString(16).toUpperCase();
          })
          .join(" ") + ")"
      );
      result += sylResult;
    }

    return result;
  }

  /**
   * Main conversion function: Latin to Sundanese
   * @param {string} text - Latin text to convert
   * @return {string} Sundanese script
   */
  function latinToSunda(text) {
    if (!text) return "";

    var normalized = normalize(text);
    var words = normalized.split(/\s+/);

    var result = words.map(function (word) {
      // Preserve punctuation
      if (/^[.,!?;:\-()"\[\]]+$/.test(word)) {
        return word;
      }

      // Handle word with punctuation
      var match = word.match(/^([.,!?;:\-()"\[\]]*)(.*?)([.,!?;:\-()"\[\]]*)$/);
      if (match) {
        return match[1] + convertWord(match[2]) + match[3];
      }

      return convertWord(word);
    });

    return result.join(" ");
  }

  /**
   * Convert Sundanese to Latin (reverse conversion)
   * Note: This is lossy and approximate
   */
  function sundaToLatin(text) {
    // Reverse conversion not fully implemented
    console.warn("Sunda to Latin conversion not fully implemented");
    return text;
  }

  // Public API
  return {
    latinToSunda: latinToSunda,
    sundaToLatin: sundaToLatin,
    version: "1.21",
  };
})();

// Export for Node.js/CommonJS
if (typeof module !== "undefined" && module.exports) {
  module.exports = SundaConv;
}
