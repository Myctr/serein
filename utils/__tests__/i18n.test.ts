import {
  getTranslation,
  languages,
  translations,
} from '../i18n';

describe('i18n', () => {
  it('ships every supported language with the same translation keys', () => {
    const baseKeys = Object.keys(translations.en).sort();
    for (const language of languages) {
      expect(translations[language.id]).toBeDefined();
      expect(Object.keys(translations[language.id]).sort()).toEqual(baseKeys);
      for (const value of Object.values(translations[language.id])) {
        expect(typeof value).toBe('string');
        expect(value.trim().length).toBeGreaterThan(0);
      }
    }
  });

  it('falls back to English when a key or language is missing', () => {
    expect(getTranslation('tr', 'white-noise')).toBe('Beyaz Gürültü');
    expect(getTranslation('xx', 'rain')).toBe(translations.en.rain);
    expect(getTranslation('tr', 'missing-key' as never)).toBe(
      translations.en['missing-key' as never],
    );
  });

  it('keeps language metadata unique', () => {
    const ids = languages.map((language) => language.id);
    expect(new Set(ids).size).toBe(ids.length);
    expect(languages.filter((language) => language.direction === 'rtl')).toHaveLength(1);
  });
});
