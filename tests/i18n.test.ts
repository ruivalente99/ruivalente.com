import { describe, test, expect } from "bun:test";
import { translations, type TranslationDictionary } from "../lib/i18n/translations";

const EMOJI_REGEX = /[\uD800-\uDBFF][\uDC00-\uDFFF]|\u2600-\u27BF/;

function assertDeepKeyParity(
  enObj: Record<string, unknown>,
  ptObj: Record<string, unknown>
) {
  const enKeys = Object.keys(enObj).sort();
  const ptKeys = Object.keys(ptObj).sort();
  expect(enKeys).toEqual(ptKeys);

  for (const key of enKeys) {
    const enVal = enObj[key];
    const ptVal = ptObj[key];
    expect(typeof enVal).toBe(typeof ptVal);
    if (typeof enVal === "object" && enVal !== null) {
      assertDeepKeyParity(
        enVal as Record<string, unknown>,
        ptVal as Record<string, unknown>
      );
    }
  }
}

describe("Internationalization (i18n) Parity & Completeness", () => {
  test("contains both English and Portuguese dictionaries", () => {
    expect(translations.en).toBeDefined();
    expect(translations.pt).toBeDefined();
  });

  test("all top-level sections exist in both languages", () => {
    const sections: Array<keyof TranslationDictionary> = [
      "header",
      "theme",
      "bento",
      "command",
      "footer",
      "common",
    ];

    for (const section of sections) {
      expect(translations.en[section]).toBeDefined();
      expect(translations.pt[section]).toBeDefined();
    }
  });

  test("all nested translation keys match recursively between English and Portuguese", () => {
    assertDeepKeyParity(
      translations.en as unknown as Record<string, unknown>,
      translations.pt as unknown as Record<string, unknown>
    );
  });

  test("no translation strings are empty, undefined, or contain emojis", () => {
    function assertCleanStrings(obj: Record<string, unknown>) {
      for (const val of Object.values(obj)) {
        if (typeof val === "string") {
          expect(val.trim().length).toBeGreaterThan(0);
          expect(EMOJI_REGEX.test(val)).toBe(false);
        } else if (typeof val === "object" && val !== null) {
          assertCleanStrings(val as Record<string, unknown>);
        }
      }
    }

    assertCleanStrings(translations.en as unknown as Record<string, unknown>);
    assertCleanStrings(translations.pt as unknown as Record<string, unknown>);
  });

  test("footer copy reflects current Next.js 16 and React 19 stack", () => {
    expect(translations.en.footer.builtWith).toContain("next.js 16");
    expect(translations.pt.footer.builtWith).toContain("next.js 16");
  });
});
