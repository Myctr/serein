import {
  CATEGORY_LABEL_KEYS,
  FEATURED_SOUND_IDS,
  SOUNDS,
  getSoundById,
} from '../sounds';

describe('sound catalog', () => {
  it('has unique ids and complete metadata for every sound', () => {
    const ids = SOUNDS.map((sound) => sound.id);
    expect(new Set(ids).size).toBe(ids.length);
    expect(ids).toHaveLength(9);
    for (const sound of SOUNDS) {
      expect(sound.nameKey).toBeTruthy();
      expect(sound.descriptionKey).toBeTruthy();
      expect(sound.useCaseKeys.length).toBeGreaterThan(0);
      expect(sound.accent).toMatch(/^#[0-9A-Fa-f]{6}$/);
      expect(sound.soundFile).toBeTruthy();
      expect(['noise', 'nature', 'ambient']).toContain(sound.category);
    }
  });

  it('covers every category and featured sound', () => {
    expect(Object.keys(CATEGORY_LABEL_KEYS).sort()).toEqual([
      'all',
      'ambient',
      'nature',
      'noise',
    ]);
    for (const id of FEATURED_SOUND_IDS) {
      expect(SOUNDS.some((sound) => sound.id === id)).toBe(true);
    }
    for (const category of ['noise', 'nature', 'ambient'] as const) {
      expect(SOUNDS.some((sound) => sound.category === category)).toBe(true);
    }
  });

  it('falls back to the first sound for unknown ids', () => {
    expect(getSoundById('does-not-exist').id).toBe(SOUNDS[0].id);
    expect(getSoundById('rain').id).toBe('rain');
  });
});
