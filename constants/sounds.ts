import type { ComponentProps } from 'react';
import type { Ionicons } from '@expo/vector-icons';
import type { TranslationKey } from '../utils/i18n';

export type SoundCategory = 'noise' | 'nature' | 'ambient';
export type SoundCategoryFilter = 'all' | SoundCategory;

export interface SoundDefinition {
  id: string;
  nameKey: TranslationKey;
  descriptionKey: TranslationKey;
  useCaseKeys: TranslationKey[];
  category: SoundCategory;
  icon: ComponentProps<typeof Ionicons>['name'];
  accent: string;
  soundFile: number;
}

export const SOUNDS: SoundDefinition[] = [
  {
    id: 'white',
    nameKey: 'white-noise',
    descriptionKey: 'white-noise-description',
    useCaseKeys: ['sleep', 'focus', 'tinnitus-relief'],
    category: 'noise',
    icon: 'radio-outline',
    accent: '#60A5FA',
    soundFile: require('../assets/audio/03-White-Noise-1min.mp3'),
  },
  {
    id: 'pink',
    nameKey: 'pink-noise',
    descriptionKey: 'pink-noise-description',
    useCaseKeys: ['sleep', 'meditation', 'stress-relief'],
    category: 'noise',
    icon: 'sparkles-outline',
    accent: '#F472B6',
    soundFile: require('../assets/audio/07-PinkNoise-1min.mp3'),
  },
  {
    id: 'rain',
    nameKey: 'rain',
    descriptionKey: 'rain-description',
    useCaseKeys: ['relaxation', 'study', 'peaceful-ambiance'],
    category: 'nature',
    icon: 'rainy-outline',
    accent: '#38BDF8',
    soundFile: require('../assets/audio/44-Rain-1min.mp3'),
  },
  {
    id: 'ocean',
    nameKey: 'ocean',
    descriptionKey: 'ocean-description',
    useCaseKeys: ['meditation', 'sleep', 'stress-relief'],
    category: 'nature',
    icon: 'water-outline',
    accent: '#2DD4BF',
    soundFile: require('../assets/audio/26-Ocean-1min.mp3'),
  },
  {
    id: 'waterfall',
    nameKey: 'waterfall',
    descriptionKey: 'waterfall-description',
    useCaseKeys: ['focus', 'meditation', 'background'],
    category: 'nature',
    icon: 'analytics-outline',
    accent: '#22D3EE',
    soundFile: require('../assets/audio/32-Waterfall-1min.mp3'),
  },
  {
    id: 'waves',
    nameKey: 'waves',
    descriptionKey: 'waves-description',
    useCaseKeys: ['sleep', 'relaxation', 'meditation'],
    category: 'nature',
    icon: 'boat-outline',
    accent: '#818CF8',
    soundFile: require('../assets/audio/47-Waves-1min.mp3'),
  },
  {
    id: 'fan',
    nameKey: 'fan',
    descriptionKey: 'fan-description',
    useCaseKeys: ['sleep', 'work', 'study'],
    category: 'ambient',
    icon: 'sync-circle-outline',
    accent: '#94A3B8',
    soundFile: require('../assets/audio/20-Fan-1min.mp3'),
  },
  {
    id: 'underwater',
    nameKey: 'underwater',
    descriptionKey: 'underwater-description',
    useCaseKeys: ['meditation', 'deep-focus', 'relaxation'],
    category: 'ambient',
    icon: 'fish-outline',
    accent: '#34D399',
    soundFile: require('../assets/audio/38-Underwater-1min.mp3'),
  },
  {
    id: 'train',
    nameKey: 'train',
    descriptionKey: 'train-description',
    useCaseKeys: ['sleep', 'travel-ambiance', 'background'],
    category: 'ambient',
    icon: 'train-outline',
    accent: '#F59E0B',
    soundFile: require('../assets/audio/51-Train-1min.mp3'),
  },
];

export const FEATURED_SOUND_IDS = ['rain', 'ocean', 'white', 'pink'];

export const CATEGORY_LABEL_KEYS: Record<SoundCategoryFilter, TranslationKey> = {
  all: 'category-all',
  noise: 'category-noise',
  nature: 'category-nature',
  ambient: 'category-ambient',
};

export function getSoundById(id: string): SoundDefinition {
  return SOUNDS.find((sound) => sound.id === id) ?? SOUNDS[0];
}
