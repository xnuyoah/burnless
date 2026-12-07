import en from './en.json';

import { TextDirection } from '@/core/text.ts';
import type { LanguageInfo, LanguageMessages } from '@/core/language.ts';

export const DEFAULT_LANGUAGE: string = 'en';
export const DEFAULT_LANGUAGE_CONTENT: LanguageMessages = en;

export const ALL_LANGUAGES: Record<string, LanguageInfo> = {
    'en': {
        name: 'English',
        displayName: 'English',
        alternativeLanguageTag: 'en-US',
        textDirection: TextDirection.LTR,
        loadContent: () => Promise.resolve(DEFAULT_LANGUAGE_CONTENT)
    },
    'zh-Hans': {
        name: 'Chinese (Simplified)',
        displayName: '中文 (简体)',
        alternativeLanguageTag: 'zh-CN',
        aliases: ['zh-CHS', 'zh-CN', 'zh-SG'],
        textDirection: TextDirection.LTR,
        loadContent: () => import('./zh_Hans.json').then(module => module.default)
    },
};
