import syncFs from 'node:fs'
import fs from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const projectRoot = path.resolve(__dirname, '..')

const docsPath = path.join(projectRoot, 'docs', 'awesome-nanobanana-pro.md')
const outputPath = path.join(projectRoot, 'src', 'data', 'prompts.generated.js')
const metadataOutputPath = path.join(projectRoot, 'src', 'data', 'prompts.metadata.generated.js')

const ZH_ALL = '\u5168\u90e8'
const ZH_CATEGORY = '\u5206\u7c7b'
const ZH_SOURCE = '\u6765\u6e90'
const ZH_FORMAT = '\u683c\u5f0f'
const ZH_SAMPLE = '\u793a\u4f8b\u56fe'

const titleZhMap = {
  'Hyper-Realistic Crowd Composition': '高拟真群像构图',
  '2000s Mirror Selfie': '2000年代镜子自拍',
  "Victoria's Secret Style Photoshoot": '维多利亚的秘密风写真',
  '1990s Camera Style Portrait': '1990年代相机风人像',
  'One-Click Business Photo (Silicon Valley Style)': '一键商务形象照（硅谷风）',
  'Emotional Film Photography': '情绪胶片摄影',
  'Professional Headshot Creator': '专业头像生成器',
  'Hyperrealistic Anime Portrait in Spotlight': '聚光灯下的超写实动漫人像',
  'Bathroom Mirror Selfie': '浴室镜前自拍',
  'Chalkboard Anime Art Documentation': '黑板动漫插画纪实',
  'Portrait with Puppy in Snow': '雪地小狗人像',
  'Fisheye Movie Character Selfie': '鱼眼电影角色自拍',
  'Character Consistency Selfie with Movie Character': '与电影角色合影自拍的一致性控制',
  'Museum Art Exhibition Selfie': '美术馆展览自拍',
  'Compact Camera Screen Display': '卡片机屏幕取景画面',
  'Magazine Cover Portrait': '杂志封面人像',
  'Star Wars "Where\'s Waldo"': '星球大战版“威利在哪里”',
  'Aging Through the Years': '岁月流转人像',
  'Recursive Visuals': '递归视觉',
  'Coordinate Visualization': '坐标可视化',
  'Conceptual Visualization': '概念可视化',
  'Literal Interpretation': '字面意象演绎',
  'Multi-Subject Compositing': '多主体合成',
  'Whiteboard Marker Art': '白板马克笔手绘',
  'Split View 3D Render - iPhone 17 Pro': '分屏3D渲染 - iPhone 17 Pro',
  'USA 3D Diorama with Landmarks': '美国地标3D微缩景观',
  'US Map Made of Famous Foods': '用著名美食拼成的美国地图',
  "City's Tallest Buildings 3D Cartoon View": '城市最高建筑3D卡通视图',
  '3D Isometric Home Office Illustration': '3D等距家庭办公室插画',
  'Emoji Combination - Banana with Sunglasses': '表情组合 - 戴墨镜的香蕉',
  'Torn Paper Art Effect': '撕纸艺术效果',
  'Cinematic Keyframe Generator': '电影感关键帧生成器',
  'Photo Book Style Magazine Cover with Coordinates': '带坐标的写真书风杂志封面',
  'Floating Country Island Diorama': '悬浮国家岛屿微景观',
  'Novel Scene 3D Poster': '小说场景3D海报',
  'Miniature Swimming Pool Diorama': '微缩泳池景观',
  'Christmas Ornament 3D Character': '圣诞挂饰3D角色',
  'Ironing Out Wrinkles': '熨平褶皱',
  'Perfectly Isometric Photography': '完美等距摄影',
  'Extreme Wide Angle Phone Screen Replacement': '超广角手机屏幕替换',
  'Shop Window Cartoon Reflection': '橱窗卡通倒影',
  'Urban 3D LED Display': '城市裸眼3D LED大屏',
  'Trans-Dimensional Liquid Pour': '跨维液体倾倒',
  'Fisheye Matcha Girl': '鱼眼抹茶少女',
  'Canon IXUS Aesthetic Portrait': 'Canon IXUS 美学人像',
  'Hyperrealistic Anime Portrait Spotlight': '聚光灯超写实动漫人像',
  'Concept Visualization (Text to Infographic)': '概念可视化（文本转信息图）',
  "Kids' Crayon Travel Journal Illustrator": '儿童蜡笔旅行手账插画师',
  'Financial Sankey Diagram Visualization': '金融桑基图可视化',
  'Virtual Model Try-On': '虚拟模特试穿',
  'Professional Product Photography': '专业产品摄影',
  '3D Chibi-Style Miniature Brand Store': '3D Q版微缩品牌门店',
  'Room Furnishing Visualization': '房间布置可视化',
  'Hand-drawn Flowchart to Corporate Charts': '手绘流程图转企业图表',
  'UI Hand-drawn Sketch to High-Fidelity Prototype': 'UI手绘草图转高保真原型',
  'Magazine Layout Generator': '杂志版式生成器',
  'Composition Rescue (Smart Outpainting)': '构图救援（智能外延补图）',
  'Smart Crowd Removal': '智能路人移除',
  'Face Detection CCTV Simulation': '人脸检测监控模拟',
  'Hard Furnishing Preview (Floor Plan to Design)': '硬装预览（平面图转设计）',
  'Viral Cover Image (Youtube/Douyin/TikTok)': '爆款封面图（YouTube/抖音/TikTok）',
  'Commercial Promotional Poster': '商业宣传海报',
  'Physical Store/Travel Translation': '实体店/旅行翻译',
  'Digital Content Localization (Comics/Memes)': '数字内容本地化（漫画/梗图）',
  '3D Blind Box Style Avatar': '3D盲盒风头像',
  'Pet Meme Creation': '宠物表情包生成',
  'Y2K Scrapbook Poster with Multiple Poses': 'Y2K拼贴海报（多姿势）',
  'Japanese High School Student Snap Photo': '日本高中生抓拍照',
  'AI Skin Analysis and Skincare Routine': 'AI皮肤分析与护肤方案',
}

const categoryLabelMap = {
  'Photorealism & Aesthetics': '\u5199\u5b9e\u4e0e\u7f8e\u5b66',
  'Creative Experiments': '\u521b\u610f\u5b9e\u9a8c',
  'Education & Knowledge': '\u6559\u80b2\u4e0e\u77e5\u8bc6',
  'E-commerce & Virtual Studio': '\u7535\u5546\u4e0e\u865a\u62df\u68da\u62cd',
  'Workplace & Productivity': '\u529e\u516c\u4e0e\u6548\u7387',
  'Photo Editing & Restoration': '\u4fee\u56fe\u4e0e\u4fee\u590d',
  'Interior Design': '\u5ba4\u5185\u8bbe\u8ba1',
  'Social Media & Marketing': '\u793e\u5a92\u4e0e\u8425\u9500',
  'Daily Life & Translation': '\u65e5\u5e38\u4e0e\u7ffb\u8bd1',
  'Social Networking & Avatars': '\u793e\u4ea4\u4e0e\u5934\u50cf',
}

const docsMarkdown = await fs.readFile(docsPath, 'utf8')
const parsed = parseDocs(docsMarkdown)
const output = buildModule(parsed)
const metadataOutput = buildMetadataModule(parsed)

await fs.writeFile(outputPath, output, 'utf8')
await fs.writeFile(metadataOutputPath, metadataOutput, 'utf8')

function parseDocs(markdown) {
  const lines = normalizeText(markdown).split('\n')
  const categories = []
  const entries = []

  let currentCategory = null
  let currentEntry = null
  let inCodeBlock = false

  const finishEntry = () => {
    if (!currentCategory || !currentEntry) {
      currentEntry = null
      inCodeBlock = false
      return
    }

    const prompt = currentEntry.promptLines.join('\n').trim()

    if (!prompt) {
      currentEntry = null
      inCodeBlock = false
      return
    }

    const description = compactText(currentEntry.descriptionLines.join(' '))
    const source = parseSource(currentEntry.sourceLine)
    const primaryImage = currentEntry.images[0] ?? ''

    entries.push({
      id: `doc-${currentEntry.sectionId.replace(/\./g, '-')}`,
      slug: `prompt-${currentEntry.sectionId.replace(/\./g, '-')}`,
      title: currentEntry.title,
      titleZh: titleZhMap[currentEntry.title] ?? currentEntry.title,
      filterGroup: currentCategory.id,
      filterLabel: `${currentCategory.labelZh} / ${currentCategory.title}`,
      categoryLabel: currentEntry.sectionId,
      categoryTitle: currentCategory.title,
      categoryTitleZh: currentCategory.labelZh,
      image: primaryImage,
      imageAlt: `${currentEntry.title} ${ZH_SAMPLE}`,
      excerpt: buildExcerpt(description, prompt),
      prompt,
      seed: currentEntry.sectionId,
      guidance: currentEntry.promptLanguage.toUpperCase(),
      tags: buildTags(currentCategory, currentEntry, source),
      metaPrimaryLabel: ZH_CATEGORY,
      metaPrimaryValue: currentCategory.labelZh,
      metaSecondaryLabel: source.label ? ZH_SOURCE : ZH_FORMAT,
      metaSecondaryValue: source.label || currentEntry.promptLanguage.toUpperCase(),
      sourceLabel: source.label,
      sourceUrl: source.url,
      promptLanguage: currentEntry.promptLanguage,
    })

    currentEntry = null
    inCodeBlock = false
  }

  for (const line of lines) {
    if (!inCodeBlock) {
      const categoryMatch = line.match(/^## (\d+)\.\s+(.+)$/)
      if (categoryMatch) {
        finishEntry()
        currentCategory = {
          index: categoryMatch[1],
          title: categoryMatch[2].trim(),
          id: `category-${categoryMatch[1]}`,
          labelZh: categoryLabelMap[categoryMatch[2].trim()] ?? categoryMatch[2].trim(),
        }
        categories.push(currentCategory)
        continue
      }

      const sectionMatch = line.match(/^### (\d+\.\d+)\.\s+(.+)$/)
      if (sectionMatch) {
        finishEntry()
        currentEntry = {
          sectionId: sectionMatch[1],
          title: sectionMatch[2].trim(),
          descriptionLines: [],
          sourceLine: '',
          images: [],
          promptLanguage: 'text',
          promptLines: [],
        }
        continue
      }
    }

    if (!currentEntry) {
      continue
    }

    if (inCodeBlock) {
      if (line.startsWith('```')) {
        inCodeBlock = false
        continue
      }

      currentEntry.promptLines.push(line)
      continue
    }

    const codeBlockStart = line.match(/^```([^\n`]*)$/)
    if (codeBlockStart) {
      currentEntry.promptLanguage = codeBlockStart[1].trim() || 'text'
      inCodeBlock = true
      continue
    }

    const sourceMatch = line.match(/^Source:\s+(.+)$/)
    if (sourceMatch) {
      currentEntry.sourceLine = sourceMatch[1].trim()
      continue
    }

    const imageMatch = line.match(/^!\[[^\]]*]\(([^)]+)\)$/)
    if (imageMatch) {
      currentEntry.images.push(imageMatch[1].trim())
      continue
    }

    const fallbackImageMatch = line.match(/^- (https?:\/\/\S+)$/)
    if (fallbackImageMatch) {
      currentEntry.images.push(fallbackImageMatch[1].trim())
      continue
    }

    if (line.trim() === '' || line.startsWith('> ') || line.startsWith('Image download failed')) {
      continue
    }

    currentEntry.descriptionLines.push(line.trim())
  }

  finishEntry()

  return {
    categories: dedupeCategories(categories),
    entries: filterEntries(entries),
  }
}

function buildModule(parsed) {
  const imageImportMap = new Map()
  const importLines = []
  let importIndex = 0

  for (const entry of parsed.entries) {
    const localImageImport = toLocalImageImport(entry.image)

    if (!localImageImport || imageImportMap.has(localImageImport)) {
      continue
    }

    const importName = `promptImage${importIndex}`
    imageImportMap.set(localImageImport, importName)
    importLines.push(`import ${importName} from '${localImageImport}'`)
    importIndex += 1
  }

  const categories = [
    { id: 'all', label: ZH_ALL, en: 'All' },
    ...parsed.categories.map((category) => ({
      id: category.id,
      label: category.labelZh,
      en: category.title,
    })),
  ]

  const entryBlocks = parsed.entries.map((entry) => serializeEntry(entry, imageImportMap)).join(',\n')

  return `${importLines.join('\n')}

export const categories = ${serializeValue(categories)}

export const promptEntries = [
${entryBlocks}
]
`
}

function buildMetadataModule(parsed) {
  const metadataEntries = parsed.entries.map((entry) => ({
    title: entry.title,
    titleZh: entry.titleZh,
    excerpt: entry.excerpt,
  }))

  return `export const promptMetadataEntries = ${serializeValue(metadataEntries)}\n`
}

function serializeEntry(entry, imageImportMap) {
  const localImageImport = toLocalImageImport(entry.image)
  const imageValue = localImageImport
    ? imageImportMap.get(localImageImport)
    : serializeValue(entry.image || '')

  const lines = [
    '  {',
    `    id: ${serializeValue(entry.id)},`,
    `    slug: ${serializeValue(entry.slug)},`,
    `    title: ${serializeValue(entry.title)},`,
    `    titleZh: ${serializeValue(entry.titleZh)},`,
    `    filterGroup: ${serializeValue(entry.filterGroup)},`,
    `    filterLabel: ${serializeValue(entry.filterLabel)},`,
    `    categoryLabel: ${serializeValue(entry.categoryLabel)},`,
    `    categoryTitle: ${serializeValue(entry.categoryTitle)},`,
    `    categoryTitleZh: ${serializeValue(entry.categoryTitleZh)},`,
    `    image: ${imageValue},`,
    `    imageAlt: ${serializeValue(entry.imageAlt)},`,
    `    excerpt: ${serializeValue(entry.excerpt)},`,
    `    prompt: ${serializeValue(entry.prompt)},`,
    `    seed: ${serializeValue(entry.seed)},`,
    `    guidance: ${serializeValue(entry.guidance)},`,
    `    tags: ${serializeValue(entry.tags)},`,
    `    metaPrimaryLabel: ${serializeValue(entry.metaPrimaryLabel)},`,
    `    metaPrimaryValue: ${serializeValue(entry.metaPrimaryValue)},`,
    `    metaSecondaryLabel: ${serializeValue(entry.metaSecondaryLabel)},`,
    `    metaSecondaryValue: ${serializeValue(entry.metaSecondaryValue)},`,
    `    sourceLabel: ${serializeValue(entry.sourceLabel)},`,
    `    sourceUrl: ${serializeValue(entry.sourceUrl)},`,
    `    promptLanguage: ${serializeValue(entry.promptLanguage)},`,
    '  }',
  ]

  return lines.join('\n')
}

function serializeValue(value) {
  return JSON.stringify(value, null, 2).replace(/[\u007f-\uffff]/g, (char) =>
    `\\u${char.charCodeAt(0).toString(16).padStart(4, '0')}`,
  )
}

function toLocalImageImport(imagePath) {
  if (!imagePath?.startsWith('./assets/awesome-nanobanana-pro/')) {
    return ''
  }

  return `../../docs/assets/awesome-nanobanana-pro/${imagePath.split('/').pop()}`
}

function normalizeText(value) {
  return String(value ?? '').replace(/\r\n/g, '\n')
}

function compactText(value) {
  return String(value ?? '').replace(/\s+/g, ' ').trim()
}

function buildExcerpt(description, prompt) {
  const baseText = compactText(description || prompt)

  if (baseText.length <= 180) {
    return baseText
  }

  return `${baseText.slice(0, 177).trim()}...`
}

function buildTags(category, entry, source) {
  const tagText = [
    category.title,
    category.labelZh,
    category.index,
    entry.sectionId,
    entry.title,
    entry.titleZh,
    source.label,
    entry.promptLanguage,
  ]
    .filter(Boolean)
    .join(' ')
    .toLowerCase()

  return Array.from(new Set(tagText.match(/[a-z0-9\u4e00-\u9fa5]+/g) ?? []))
}

function parseSource(sourceLine) {
  if (!sourceLine) {
    return { label: '', url: '' }
  }

  const urlMatch = sourceLine.match(/\((https?:\/\/[^)\s]+)\)/)

  return {
    label: compactText(sourceLine.replace(/\[([^\]]+)\]\((https?:\/\/[^)]+)\)/g, '$1')),
    url: urlMatch?.[1] ?? '',
  }
}

function dedupeCategories(categoryList) {
  const seen = new Set()

  return categoryList.filter((category) => {
    if (seen.has(category.id)) {
      return false
    }

    seen.add(category.id)
    return true
  })
}

function filterEntries(entryList) {
  const seenImages = new Set()

  return entryList.filter((entry) => {
    if (!entry.image) {
      return false
    }

    if (entry.image.startsWith('./assets/')) {
      const assetFile = path.join(projectRoot, 'docs', entry.image.replace(/^\.\//, ''))

      if (!syncFs.existsSync(assetFile)) {
        return false
      }
    }

    if (seenImages.has(entry.image)) {
      return false
    }

    seenImages.add(entry.image)
    return true
  })
}
