export const LOCALE_STORAGE_KEY = 'photo-prompt-locale'

export const messages = {
  zh: {
    primaryNavAriaLabel: '主导航',
    galleryNavLabel: '画廊',
    lexiconNavLabel: '图鉴',
    languageToggleLabel: '切换语言',
    languageSwitchText: '中文 / EN',
    heroTitlePrefix: '影像',
    heroTitleEmphasis: '灵感',
    heroTitleSuffix: '档案馆',
    heroLead:
      '收录 Banana 与 GPT-image-2 的代表性案例、视觉线索与生成语言，像翻阅一座持续更新的创意样本库。',
    heroLeadSecondary:
      '从人像、海报到界面截图，把值得反复观看的图像表达整理成可浏览的策展目录。',
    searchPlaceholder: '搜索提示词、标题、来源或模型...',
    modelFilterLabel: '模型来源',
    modelFilterAriaLabel: '模型来源筛选',
    categoryFilterLabel: '内容分类',
    filterAriaLabel: '提示词分类',
    galleryAriaLabel: '提示词示例卡片',
    emptyTitle: '没有匹配结果',
    emptyDescription: '试试更短的关键词，或切换回“全部模型 / 全部分类”。',
    footerCopyright: '© 2026 The Radiant Curator. All rights reserved.',
    footerPrivacy: '隐私政策',
    footerTerms: '服务条款',
    metaTitle: 'banana gpt-iamge-2提示词图鉴 | The Radiant Curator',
    metaDescription:
      '收录 Banana 与 GPT-image-2 提示词和案例图，支持中英文切换、搜索、模型筛选、内容分类和一键复制。',
    metaKeywords:
      'banana gpt-iamge-2提示词图鉴,Banana,GPT-image-2,AI提示词,图像提示词,Prompt Lexicon,中英切换',
  },
  en: {
    primaryNavAriaLabel: 'Primary navigation',
    galleryNavLabel: 'Gallery',
    lexiconNavLabel: 'Lexicon',
    languageToggleLabel: 'Switch language',
    languageSwitchText: 'EN / 中文',
    heroTitlePrefix: 'Visual',
    heroTitleEmphasis: 'Inspiration',
    heroTitleSuffix: 'Archive.',
    heroLead:
      'A curated archive of standout Banana and GPT-image-2 cases, visual cues, and generative language, designed like a living reference library.',
    heroLeadSecondary:
      'From portraits and posters to interface screenshots, the homepage reads as a browsable exhibition of image-making ideas.',
    searchPlaceholder: 'Search prompts, titles, sources, or models...',
    modelFilterLabel: 'Model Family',
    modelFilterAriaLabel: 'Model family filters',
    categoryFilterLabel: 'Categories',
    filterAriaLabel: 'Prompt categories',
    galleryAriaLabel: 'Prompt example cards',
    emptyTitle: 'No matches found',
    emptyDescription: 'Try a shorter keyword or switch back to “All Models / All”.',
    footerCopyright: '© 2026 The Radiant Curator. All rights reserved.',
    footerPrivacy: 'Privacy Policy',
    footerTerms: 'Terms of Service',
    metaTitle: 'Multi-Model Prompt Atlas | The Radiant Curator',
    metaDescription:
      'Browse Banana and GPT-image-2 prompts with bilingual switching, search, model filters, content categories, and one-click copy.',
    metaKeywords:
      'Multi-Model Prompt Atlas,Banana,GPT-image-2,AI prompts,image prompts,bilingual prompt gallery',
  },
}

export function resolveLocale(input) {
  const normalized = String(input ?? '').trim().toLowerCase()
  return normalized.startsWith('en') ? 'en' : 'zh'
}
