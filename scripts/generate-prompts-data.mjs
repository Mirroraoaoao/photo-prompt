import syncFs from 'node:fs'
import fs from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

import { filterEntriesWithImages, parsePromptDoc } from '../src/data/prompt-doc-parser.js'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const projectRoot = path.resolve(__dirname, '..')

const outputPath = path.join(projectRoot, 'src', 'data', 'prompts.generated.js')
const metadataOutputPath = path.join(projectRoot, 'src', 'data', 'prompts.metadata.generated.js')

const bananaTitleZhMap = {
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
  'Split View 3D Render - iPhone 17 Pro': '分屏 3D 渲染 - iPhone 17 Pro',
  'USA 3D Diorama with Landmarks': '美国地标 3D 微缩景观',
  'US Map Made of Famous Foods': '用著名美食拼成的美国地图',
  "City's Tallest Buildings 3D Cartoon View": '城市最高建筑 3D 卡通视图',
  '3D Isometric Home Office Illustration': '3D 等距家庭办公室插画',
  'Emoji Combination - Banana with Sunglasses': '表情组合 - 戴墨镜的香蕉',
  'Torn Paper Art Effect': '撕纸艺术效果',
  'Cinematic Keyframe Generator': '电影感关键帧生成器',
  'Photo Book Style Magazine Cover with Coordinates': '带坐标的写真书风杂志封面',
  'Floating Country Island Diorama': '悬浮国家岛屿微景观',
  'Novel Scene 3D Poster': '小说场景 3D 海报',
  'Miniature Swimming Pool Diorama': '微缩泳池景观',
  'Christmas Ornament 3D Character': '圣诞挂饰 3D 角色',
  'Ironing Out Wrinkles': '熨平褶皱',
  'Perfectly Isometric Photography': '完美等距摄影',
  'Extreme Wide Angle Phone Screen Replacement': '超广角手机屏幕替换',
  'Shop Window Cartoon Reflection': '橱窗卡通倒影',
  'Urban 3D LED Display': '城市裸眼 3D LED 大屏',
  'Trans-Dimensional Liquid Pour': '跨维液体倾倒',
  'Fisheye Matcha Girl': '鱼眼抹茶少女',
  'Canon IXUS Aesthetic Portrait': 'Canon IXUS 美学人像',
  'Hyperrealistic Anime Portrait Spotlight': '聚光灯超写实动漫人像',
  'Concept Visualization (Text to Infographic)': '概念可视化（文本转信息图）',
  "Kids' Crayon Travel Journal Illustrator": '儿童蜡笔旅行手帐插画师',
  'Financial Sankey Diagram Visualization': '金融桑基图可视化',
  'Virtual Model Try-On': '虚拟模特试穿',
  'Professional Product Photography': '专业产品摄影',
  '3D Chibi-Style Miniature Brand Store': '3D Q版微缩品牌门店',
  'Room Furnishing Visualization': '房间布置可视化',
  'Hand-drawn Flowchart to Corporate Charts': '手绘流程图转企业图表',
  'UI Hand-drawn Sketch to High-Fidelity Prototype': 'UI 手绘草图转高保真原型',
  'Magazine Layout Generator': '杂志版式生成器',
  'Composition Rescue (Smart Outpainting)': '构图救援（智能外延补图）',
  'Smart Crowd Removal': '智能路人移除',
  'Face Detection CCTV Simulation': '人脸检测监控模拟',
  'Hard Furnishing Preview (Floor Plan to Design)': '硬装预览（平面图转设计）',
  'Viral Cover Image (Youtube/Douyin/TikTok)': '爆款封面图（YouTube/抖音/TikTok）',
  'Commercial Promotional Poster': '商业宣传海报',
  'Physical Store/Travel Translation': '实体店/旅行翻译',
  'Digital Content Localization (Comics/Memes)': '数字内容本地化（漫画/梗图）',
  '3D Blind Box Style Avatar': '3D 盲盒风头像',
  'Pet Meme Creation': '宠物表情包生成',
  'Y2K Scrapbook Poster with Multiple Poses': 'Y2K 拼贴海报（多姿势）',
  'Japanese High School Student Snap Photo': '日本高中生抓拍照',
  'AI Skin Analysis and Skincare Routine': 'AI 皮肤分析与护肤方案',
}

const bananaCategoryLabelMap = {
  'Photorealism & Aesthetics': '写实与美学',
  'Creative Experiments': '创意实验',
  'Education & Knowledge': '教育与知识',
  'E-commerce & Virtual Studio': '电商与虚拟棚拍',
  'Workplace & Productivity': '办公与效率',
  'Photo Editing & Restoration': '修图与修复',
  'Interior Design': '室内设计',
  'Social Media & Marketing': '社媒与营销',
  'Daily Life & Translation': '日常与翻译',
  'Social Networking & Avatars': '社交与头像',
}

const gptImageCategoryLabelMap = {
  'Portrait & Photography': '人像与摄影',
  'Poster & Illustration': '海报与插画',
  'Character Design': '角色设计',
  'UI & Social Media': 'UI 与社交媒体截图',
  'Model Comparison & Community': '模型对比与社区',
}

const gptImageTitleEnFallbackMap = {
  '1.6': 'Low-Angle POV Fashion Editorial',
  '2.6': 'Creative Calligraphy Lettering Design',
  '3.6': 'Four-Model Realistic Character Sheet Comparison',
  '4.6': 'Four-Prompt Creative Screenshot Set',
  '5.6': 'Trump and Biden Handshake in the Oval Office',
}

const docsSources = [
  {
    docsPath: path.join(projectRoot, 'docs', 'awesome-nanobanana-pro.md'),
    modelFamily: 'banana',
    modelLabel: 'Banana',
    categoryPrefix: 'banana',
    categoryLabelMap: bananaCategoryLabelMap,
    titleZhMap: bananaTitleZhMap,
  },
  {
    docsPath: path.join(projectRoot, 'docs', 'awesome-gpt-image-2-prompts.md'),
    docsPathEn: path.join(projectRoot, 'docs', 'awesome-gpt-image-2-prompts.en.md'),
    modelFamily: 'gpt-image-2',
    modelLabel: 'GPT-image-2',
    categoryPrefix: 'gpt-image-2',
    categoryLabelMap: gptImageCategoryLabelMap,
    titleZhMap: {},
  },
]

const parsedDocs = await Promise.all(
  docsSources.map(async (source) => {
    const docsMarkdown = await fs.readFile(source.docsPath, 'utf8')
    const parsedZh = parsePromptDoc(docsMarkdown, {
      modelFamily: source.modelFamily,
      modelLabel: source.modelLabel,
      categoryPrefix: source.categoryPrefix,
      categoryLabelMap: source.categoryLabelMap,
      titleZhMap: source.titleZhMap,
    })

    if (!source.docsPathEn) {
      return {
        categories: parsedZh.categories,
        entries: parsedZh.entries.map((entry) => ({
          ...entry,
          excerptZh: entry.excerpt,
        })),
      }
    }

    const docsMarkdownEn = await fs.readFile(source.docsPathEn, 'utf8')
    const parsedEn = parsePromptDoc(docsMarkdownEn, {
      modelFamily: source.modelFamily,
      modelLabel: source.modelLabel,
      categoryPrefix: source.categoryPrefix,
      categoryLabelMap: source.categoryLabelMap,
      titleZhMap: {},
    })

    return {
      categories: parsedZh.categories,
      entries: mergeLocalizedEntries(parsedZh.entries, parsedEn.entries),
    }
  }),
)

const parsed = {
  categories: parsedDocs.flatMap((item) => item.categories),
  entries: filterEntriesWithImages(
    parsedDocs.flatMap((item) => item.entries),
    createImageGuard(),
  ),
}

await fs.writeFile(outputPath, buildModule(parsed), 'utf8')
await fs.writeFile(metadataOutputPath, buildMetadataModule(parsed), 'utf8')

function buildModule(parsedCatalog) {
  const imageImportMap = new Map()
  const importLines = []
  let importIndex = 0

  for (const entry of parsedCatalog.entries) {
    const localImageImport = toLocalImageImport(entry.image)

    if (!localImageImport || imageImportMap.has(localImageImport)) {
      continue
    }

    const importName = `promptImage${importIndex}`
    imageImportMap.set(localImageImport, importName)
    importLines.push(`import ${importName} from '${localImageImport}'`)
    importIndex += 1
  }

  const categories = parsedCatalog.categories.map((category) => ({
    id: category.id,
    label: category.labelZh,
    en: category.title,
  }))

  const entryBlocks = parsedCatalog.entries
    .map((entry) => serializeEntry(entry, imageImportMap))
    .join(',\n')

  return `${importLines.join('\n')}

export const categories = ${serializeValue(categories)}

export const promptEntries = [
${entryBlocks}
]
`
}

function buildMetadataModule(parsedCatalog) {
  const metadataEntries = parsedCatalog.entries.map((entry) => ({
    title: entry.title,
    titleZh: entry.titleZh,
    excerpt: entry.excerpt,
    excerptZh: entry.excerptZh,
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
    `    excerptZh: ${serializeValue(entry.excerptZh || '')},`,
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
    `    modelFamily: ${serializeValue(entry.modelFamily)},`,
    `    modelLabel: ${serializeValue(entry.modelLabel)},`,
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
  if (!imagePath?.startsWith('./assets/')) {
    return ''
  }

  return `../../docs/${imagePath.replace(/^\.\//, '')}`
}

function createImageGuard() {
  return (imagePath) => {
    if (!imagePath) {
      return false
    }

    if (imagePath.startsWith('./assets/')) {
      const assetFile = path.join(projectRoot, 'docs', imagePath.replace(/^\.\//, ''))
      return syncFs.existsSync(assetFile)
    }

    return true
  }
}

function mergeLocalizedEntries(entriesZh, entriesEn) {
  const enEntryMap = new Map(
    entriesEn.map((entry) => [buildLocalizationKey(entry), entry]),
  )

  return entriesZh.map((entryZh) => {
    const entryEn = enEntryMap.get(buildLocalizationKey(entryZh))
    const englishTitle = buildEnglishTitle(entryZh, entryEn)
    const englishExcerpt = buildEnglishExcerpt(englishTitle, entryEn?.excerpt || '')

    return {
      ...entryZh,
      title: englishTitle,
      excerpt: englishExcerpt,
      excerptZh: entryZh.excerpt,
    }
  })
}

function buildLocalizationKey(entry) {
  return `${entry.filterGroup}:${entry.seed}`
}

function buildEnglishTitle(entryZh, entryEn) {
  const englishTitleCandidate = String(entryEn?.title ?? '').trim()

  if (englishTitleCandidate && !containsEastAsianText(englishTitleCandidate)) {
    return englishTitleCandidate
  }

  if (gptImageTitleEnFallbackMap[entryZh.seed]) {
    return gptImageTitleEnFallbackMap[entryZh.seed]
  }

  const zhTitleCandidate = String(entryZh.title ?? '').trim()

  if (zhTitleCandidate && !containsEastAsianText(zhTitleCandidate)) {
    return zhTitleCandidate
  }

  return `Case ${entryZh.seed}`
}

function buildEnglishExcerpt(title, excerpt) {
  const normalizedExcerpt = String(excerpt ?? '')
    .replace(/\s+/g, ' ')
    .trim()

  if (isLikelyEnglishExcerpt(normalizedExcerpt)) {
    return normalizedExcerpt
  }

  return `Case study: ${title}.`
}

function isLikelyEnglishExcerpt(value) {
  if (!value) {
    return false
  }

  const latinMatches = value.match(/[A-Za-z]/g) ?? []
  const englishWordMatches = value.match(/\b[A-Za-z]{3,}\b/g) ?? []
  const eastAsianMatches = value.match(/[\u3040-\u30ff\u3400-\u4dbf\u4e00-\u9fff\uac00-\ud7af]/g) ?? []

  if (latinMatches.length < 12 || englishWordMatches.length < 3) {
    return false
  }

  return eastAsianMatches.length === 0
}

function containsEastAsianText(value) {
  return /[\u3040-\u30ff\u3400-\u4dbf\u4e00-\u9fff\uac00-\ud7af]/.test(value)
}
