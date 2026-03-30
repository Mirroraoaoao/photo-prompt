export const LOCALE_STORAGE_KEY = 'photo-prompt-locale'

export const messages = {
  zh: {
    primaryNavAriaLabel: '主导航',
    galleryNavLabel: '画廊',
    lexiconNavLabel: '图鉴',
    languageToggleLabel: '切换语言',
    languageSwitchText: '中文 / EN',
    heroTitlePrefix: 'Banana',
    heroTitleEmphasis: '提示词',
    heroTitleSuffix: '图鉴',
    heroLead:
      '收录 整理的 Nano Banana 提示词与示例图，支持搜索、分类筛选与一键复制。',
    heroLeadSecondary:
      '示例卡片会自动过滤失效或重复图片，并在中文环境下优先展示中文标题。',
    searchPlaceholder: '搜索提示词、风格、标题或来源...',
    filterAriaLabel: '提示词分类',
    galleryAriaLabel: '提示词示例卡片',
    emptyTitle: '没有匹配结果',
    emptyDescription: '试试更短的关键词，或切换回“全部”分类。',
    footerCopyright: '© 2026 The Radiant Curator. All rights reserved.',
    footerPrivacy: '隐私政策',
    footerTerms: '服务条款',
    metaTitle: '香蕉提示词图鉴 | The Radiant Curator',
    metaDescription:
      '收录 Nano Banana 提示词与示例图，支持中英文切换、搜索、分类筛选和一键复制。',
    metaKeywords:
      '香蕉提示词图鉴,Nano Banana,AI提示词,图像提示词,Prompt Lexicon,中英文切换',
  },
  en: {
    primaryNavAriaLabel: 'Primary navigation',
    galleryNavLabel: 'Gallery',
    lexiconNavLabel: 'Lexicon',
    languageToggleLabel: 'Switch language',
    languageSwitchText: 'EN / 中文',
    heroTitlePrefix: 'Banana',
    heroTitleEmphasis: 'Prompt',
    heroTitleSuffix: 'Lexicon.',
    heroLead:
      'A curated Nano Banana prompt gallery from the docs with search, category filters, and one-click copy.',
    heroLeadSecondary:
      'Broken or duplicate sample images are removed automatically, and each example keeps a localized title.',
    searchPlaceholder: 'Search prompts, styles, titles, or sources...',
    filterAriaLabel: 'Prompt categories',
    galleryAriaLabel: 'Prompt example cards',
    emptyTitle: 'No matches found',
    emptyDescription: 'Try a shorter keyword or switch back to the “All” category.',
    footerCopyright: '© 2026 The Radiant Curator. All rights reserved.',
    footerPrivacy: 'Privacy Policy',
    footerTerms: 'Terms of Service',
    metaTitle: 'Banana Prompt Lexicon | The Radiant Curator',
    metaDescription:
      'Browse Nano Banana prompts and sample images with bilingual switching, search, category filters, and one-click copy.',
    metaKeywords:
      'Banana Prompt Lexicon,Nano Banana,AI prompts,image prompts,bilingual prompt gallery',
  },
}

export function resolveLocale(input) {
  const normalized = String(input ?? '').trim().toLowerCase()
  return normalized.startsWith('en') ? 'en' : 'zh'
}
