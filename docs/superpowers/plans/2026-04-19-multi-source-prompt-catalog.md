# Multi-Source Prompt Catalog Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 为现有提示词站点增加 `Banana / GPT-image-2` 双来源聚合，并在页面中新增来源筛选与来源标识，同时保持现有卡片风格不变。

**Architecture:** 保留现有 `Markdown -> 生成脚本 -> prompts.generated.js -> Vue 卡片渲染` 的主链路，将单一 Banana 文档解析扩展为“多来源输入、统一输出格式”。前端新增独立的来源筛选维度，但继续复用现有搜索、分类、卡片与复制逻辑。

**Tech Stack:** Vue 3、Vite、Node.js ESM、`node:test`、现有静态预渲染脚本

---

### Task 1: 建立最小测试骨架并锁定聚合行为

**Files:**
- Create: `e:\work\AIGC\photo-prompt\tests\prompt-catalog.test.js`
- Create: `e:\work\AIGC\photo-prompt\src\data\prompt-catalog.js`
- Modify: `e:\work\AIGC\photo-prompt\package.json`

- [ ] **Step 1: 写失败测试，描述统一分类、来源筛选、关键词筛选行为**

```js
import test from 'node:test'
import assert from 'node:assert/strict'

import {
  buildCatalogCategories,
  filterPromptEntries,
} from '../src/data/prompt-catalog.js'

const sampleEntries = [
  {
    id: 'banana-1',
    title: 'Banana Portrait',
    titleZh: '香蕉人像',
    filterGroup: 'portrait',
    categoryLabel: '1.1',
    categoryTitle: 'Portrait',
    categoryTitleZh: '人像',
    filterLabel: '人像 / Portrait',
    excerpt: 'banana sample',
    prompt: 'cinematic portrait',
    sourceLabel: '@banana',
    modelFamily: 'banana',
    modelLabel: 'Banana',
    tags: ['banana', 'portrait'],
  },
  {
    id: 'gpt-1',
    title: 'Poster Builder',
    titleZh: '海报生成',
    filterGroup: 'poster',
    categoryLabel: '2.1',
    categoryTitle: 'Poster',
    categoryTitleZh: '海报',
    filterLabel: '海报 / Poster',
    excerpt: 'gpt sample',
    prompt: 'poster layout',
    sourceLabel: '@gpt',
    modelFamily: 'gpt-image-2',
    modelLabel: 'GPT-image-2',
    tags: ['gpt-image-2', 'poster'],
  },
]

test('buildCatalogCategories 会合并来源分类并补全全部项', () => {
  const categories = buildCatalogCategories([
    {
      id: 'portrait',
      label: '人像',
      en: 'Portrait',
    },
  ])

  assert.equal(categories[0].id, 'all')
  assert.deepEqual(categories[1], {
    id: 'portrait',
    label: '人像',
    en: 'Portrait',
  })
})

test('filterPromptEntries 可按来源筛选', () => {
  const filtered = filterPromptEntries(sampleEntries, {
    activeCategory: 'all',
    activeModelFamily: 'gpt-image-2',
    searchKeyword: '',
  })

  assert.deepEqual(filtered.map((entry) => entry.id), ['gpt-1'])
})

test('filterPromptEntries 会同时匹配标题与来源标签', () => {
  const filtered = filterPromptEntries(sampleEntries, {
    activeCategory: 'all',
    activeModelFamily: 'all',
    searchKeyword: 'banana',
  })

  assert.deepEqual(filtered.map((entry) => entry.id), ['banana-1'])
})
```

- [ ] **Step 2: 运行测试并确认失败**

Run: `node --test tests/prompt-catalog.test.js`
Expected: FAIL，提示 `prompt-catalog.js` 或导出函数不存在

- [ ] **Step 3: 实现最小纯函数模块**

```js
export function buildCatalogCategories(categories) {
  return [{ id: 'all', label: '全部', en: 'All' }, ...categories]
}

export function filterPromptEntries(entries, state) {
  const keyword = normalize(state.searchKeyword)

  return entries.filter((entry) => {
    const matchesCategory =
      state.activeCategory === 'all' || entry.filterGroup === state.activeCategory
    const matchesModel =
      state.activeModelFamily === 'all' ||
      entry.modelFamily === state.activeModelFamily

    if (!keyword) {
      return matchesCategory && matchesModel
    }

    const haystack = normalize(
      [
        entry.title,
        entry.titleZh,
        entry.categoryLabel,
        entry.categoryTitle,
        entry.categoryTitleZh,
        entry.filterLabel,
        entry.excerpt,
        entry.prompt,
        entry.sourceLabel,
        entry.modelLabel,
        entry.tags.join(' '),
      ].join(' '),
    )

    return matchesCategory && matchesModel && haystack.includes(keyword)
  })
}

function normalize(value) {
  return String(value ?? '').trim().toLowerCase()
}
```

- [ ] **Step 4: 运行测试并确认通过**

Run: `node --test tests/prompt-catalog.test.js`
Expected: PASS，3 个测试通过

### Task 2: 扩展生成脚本为双来源统一输出

**Files:**
- Create: `e:\work\AIGC\photo-prompt\scripts\generate-awesome-gpt-image-2-doc.mjs`
- Modify: `e:\work\AIGC\photo-prompt\scripts\generate-prompts-data.mjs`

- [ ] **Step 1: 为 GPT-image-2 写失败测试或夹具解析用例**

```js
test('GPT-image-2 解析后会产出来源字段', async () => {
  // 读取最小 Markdown 夹具，断言条目含 modelFamily/modelLabel
})
```

- [ ] **Step 2: 运行测试并确认失败**

Run: `node --test tests/prompt-catalog.test.js`
Expected: FAIL，缺少 GPT-image-2 解析能力

- [ ] **Step 3: 新增 GPT-image-2 文档抓取脚本，并在生成脚本中聚合两类 Markdown**

```js
const docsSources = [
  {
    modelFamily: 'banana',
    modelLabel: 'Banana',
    docsPath: path.join(projectRoot, 'docs', 'awesome-nanobanana-pro.md'),
    imagePrefix: './assets/awesome-nanobanana-pro/',
  },
  {
    modelFamily: 'gpt-image-2',
    modelLabel: 'GPT-image-2',
    docsPath: path.join(projectRoot, 'docs', 'awesome-gpt-image-2-prompts.md'),
    imagePrefix: './assets/awesome-gpt-image-2-prompts/',
  },
]
```

- [ ] **Step 4: 运行测试并确认通过**

Run: `node --test tests/prompt-catalog.test.js`
Expected: PASS，来源字段进入统一条目结构

### Task 3: 页面接入来源筛选与来源标识

**Files:**
- Modify: `e:\work\AIGC\photo-prompt\src\App.vue`
- Modify: `e:\work\AIGC\photo-prompt\src\components\PromptCard.vue`
- Modify: `e:\work\AIGC\photo-prompt\src\i18n.js`
- Modify: `e:\work\AIGC\photo-prompt\src\styles.css`

- [ ] **Step 1: 写失败测试，锁定来源筛选状态默认值和筛选结果**

```js
test('默认来源为 all，切换后只返回对应来源卡片', () => {
  const filtered = filterPromptEntries(sampleEntries, {
    activeCategory: 'all',
    activeModelFamily: 'banana',
    searchKeyword: '',
  })

  assert.deepEqual(filtered.map((entry) => entry.id), ['banana-1'])
})
```

- [ ] **Step 2: 运行测试并确认失败**

Run: `node --test tests/prompt-catalog.test.js`
Expected: FAIL，直到前端开始使用统一筛选逻辑

- [ ] **Step 3: 让 `App.vue` 使用统一筛选函数并新增来源筛选 UI，卡片展示来源标签**

```vue
<div class="filter-group">
  <span class="filter-group__label">{{ text.modelFilterLabel }}</span>
  <div class="filter-row" role="tablist" :aria-label="text.modelFilterAriaLabel">
    <button
      v-for="model in modelFamilies"
      :key="model.id"
      class="filter-chip"
      :class="{ 'filter-chip--active': activeModelFamily === model.id }"
      type="button"
      @click="activeModelFamily = model.id"
    >
      {{ locale === 'zh' ? model.label : model.en }}
    </button>
  </div>
</div>
```

- [ ] **Step 4: 运行测试并确认通过**

Run: `node --test tests/prompt-catalog.test.js`
Expected: PASS，筛选函数与 UI 状态一致

### Task 4: 执行数据同步与最终验证

**Files:**
- Modify: `e:\work\AIGC\photo-prompt\package.json`
- Generate: `e:\work\AIGC\photo-prompt\docs\awesome-gpt-image-2-prompts.md`
- Generate: `e:\work\AIGC\photo-prompt\src\data\prompts.generated.js`
- Generate: `e:\work\AIGC\photo-prompt\src\data\prompts.metadata.generated.js`

- [ ] **Step 1: 运行文档抓取与数据生成命令**

Run: `node scripts/generate-awesome-gpt-image-2-doc.mjs && node scripts/generate-prompts-data.mjs`
Expected: 生成 GPT-image-2 文档与统一数据文件

- [ ] **Step 2: 运行自动化验证**

Run: `node --test tests/prompt-catalog.test.js`
Expected: PASS

- [ ] **Step 3: 运行生产构建验证**

Run: `npm run build`
Expected: exit 0，完成客户端、SSR 与预渲染
