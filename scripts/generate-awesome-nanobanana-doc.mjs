import fs from 'node:fs/promises';
import path from 'node:path';
import { execFile } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { promisify } from 'node:util';

const execFileAsync = promisify(execFile);

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, '..');

const SOURCE_REPO_URL = 'https://github.com/ZeroLu/awesome-nanobanana-pro';
const SOURCE_README_URL = 'https://raw.githubusercontent.com/ZeroLu/awesome-nanobanana-pro/main/README.md';
const LOCAL_README_FALLBACK = path.join(projectRoot, '.codex-temp', 'awesome-nanobanana-pro', 'README.md');

const DEFAULT_LIMIT = 500;
const args = process.argv.slice(2);
const limitArg = args.find((arg) => arg.startsWith('--limit='));
const parsedLimit = Number.parseInt(limitArg?.split('=')[1] ?? `${DEFAULT_LIMIT}`, 10);
const itemLimit = Number.isFinite(parsedLimit) && parsedLimit > 0 ? parsedLimit : DEFAULT_LIMIT;

const outputDir = path.join(projectRoot, 'docs');
const outputMarkdownPath = path.join(outputDir, 'awesome-nanobanana-pro.md');
const outputImageDir = path.join(outputDir, 'assets', 'awesome-nanobanana-pro');

function normalizeText(text) {
  return text.replace(/\r\n/g, '\n');
}

function stripWrappingItalics(line) {
  const trimmed = line.trim();
  if (trimmed.startsWith('*') && trimmed.endsWith('*') && trimmed.length > 1) {
    return trimmed.slice(1, -1).trim();
  }
  return trimmed;
}

function extractCategories(content) {
  const lines = normalizeText(content).split('\n');
  const categories = [];
  let currentCategory = null;
  let currentSection = null;

  function finishSection() {
    if (currentCategory && currentSection) {
      currentCategory.sections.push(currentSection);
    }
    currentSection = null;
  }

  function finishCategory() {
    finishSection();
    if (currentCategory && currentCategory.sections.length > 0) {
      categories.push(currentCategory);
    }
    currentCategory = null;
  }

  for (const line of lines) {
    const categoryMatch = line.match(/^## (\d+)\.\s+(.+)$/);
    if (categoryMatch) {
      finishCategory();
      currentCategory = {
        id: categoryMatch[1],
        title: categoryMatch[2].trim(),
        sections: [],
      };
      continue;
    }

    const sectionMatch = line.match(/^### (\d+\.\d+)\.\s+(.+)$/);
    if (sectionMatch) {
      finishSection();
      if (!currentCategory) {
        continue;
      }
      currentSection = {
        id: sectionMatch[1],
        title: sectionMatch[2].trim(),
        lines: [],
      };
      continue;
    }

    if (currentSection) {
      currentSection.lines.push(line);
    }
  }

  finishCategory();
  return categories;
}

function parseSection(section) {
  const block = section.lines.join('\n').trim();
  const promptMatch = block.match(/\*\*Prompt:\*\*\s*```([^\n`]*)\n([\s\S]*?)```/);
  const promptLanguage = promptMatch?.[1]?.trim() || 'text';
  const prompt = promptMatch?.[2]?.trim() || '';
  const sourceMatch = block.match(/^\*Source:\s+(.+?)\*$/m);
  const source = sourceMatch?.[1]?.trim() || '';
  const beforePrompt = promptMatch ? block.slice(0, promptMatch.index).trim() : block;

  const imageUrls = [
    ...beforePrompt.matchAll(/<img\b[^>]*?\bsrc="([^"]+)"/g),
    ...beforePrompt.matchAll(/!\[[^\]]*]\((https?:\/\/[^)\s]+)\)/g),
  ].map((match) => match[1]);

  const description = beforePrompt
    .split('\n')
    .map((line) => line.trim())
    .filter((line) => line.length > 0)
    .filter((line) => !line.startsWith('<img'))
    .filter((line) => !line.startsWith('<p'))
    .filter((line) => !line.startsWith('</p'))
    .filter((line) => !line.includes('<img'))
    .filter((line) => !line.startsWith('|'))
    .filter((line) => !line.startsWith('*Source:'))
    .map(stripWrappingItalics)
    .join('\n');

  return {
    id: section.id,
    title: section.title,
    description,
    promptLanguage,
    prompt,
    source,
    imageUrls,
  };
}

function sanitizeId(id) {
  return id.replace(/\./g, '-');
}

function guessExtensionFromType(contentType) {
  if (!contentType) {
    return '';
  }
  if (contentType.includes('jpeg')) {
    return '.jpg';
  }
  if (contentType.includes('png')) {
    return '.png';
  }
  if (contentType.includes('webp')) {
    return '.webp';
  }
  if (contentType.includes('gif')) {
    return '.gif';
  }
  if (contentType.includes('svg')) {
    return '.svg';
  }
  return '';
}

function guessExtensionFromUrl(url) {
  try {
    const parsed = new URL(url);
    const directExt = path.extname(parsed.pathname.toLowerCase());
    if (directExt) {
      return directExt;
    }
    const format = parsed.searchParams.get('format');
    if (format) {
      return `.${format.toLowerCase()}`;
    }
  } catch {
    return '';
  }
  return '';
}

async function pathExists(filePath) {
  try {
    await fs.access(filePath);
    return true;
  } catch {
    return false;
  }
}

async function ensureDir(dirPath) {
  await fs.mkdir(dirPath, { recursive: true });
}

function escapePowerShellString(value) {
  return value.replace(/'/g, "''");
}

async function readSourceReadme() {
  try {
    const response = await fetch(SOURCE_README_URL, {
      headers: {
        'user-agent': 'photo-prompt-doc-generator',
      },
    });

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    return normalizeText(await response.text());
  } catch (error) {
    if (await pathExists(LOCAL_README_FALLBACK)) {
      return normalizeText(await fs.readFile(LOCAL_README_FALLBACK, 'utf8'));
    }
    throw error;
  }
}

function detectExtensionFromBuffer(buffer) {
  if (buffer.length >= 4 && buffer[0] === 0x89 && buffer[1] === 0x50 && buffer[2] === 0x4e && buffer[3] === 0x47) {
    return '.png';
  }
  if (buffer.length >= 3 && buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff) {
    return '.jpg';
  }
  if (buffer.length >= 4 && buffer[0] === 0x47 && buffer[1] === 0x49 && buffer[2] === 0x46 && buffer[3] === 0x38) {
    return '.gif';
  }
  if (
    buffer.length >= 12 &&
    buffer[0] === 0x52 &&
    buffer[1] === 0x49 &&
    buffer[2] === 0x46 &&
    buffer[3] === 0x46 &&
    buffer[8] === 0x57 &&
    buffer[9] === 0x45 &&
    buffer[10] === 0x42 &&
    buffer[11] === 0x50
  ) {
    return '.webp';
  }

  const asText = buffer.toString('utf8', 0, Math.min(buffer.length, 256)).trimStart().toLowerCase();
  if (asText.startsWith('<svg') || asText.startsWith('<?xml')) {
    return '.svg';
  }

  return '';
}

async function downloadImage(url, baseName) {
  const tempFilePath = path.join(outputImageDir, `${baseName}.download`);
  const command = [
    "$ProgressPreference='SilentlyContinue'",
    '[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12',
    `Invoke-WebRequest -Uri '${escapePowerShellString(url)}' -Headers @{ 'User-Agent'='Mozilla/5.0'; 'Referer'='${escapePowerShellString(SOURCE_REPO_URL)}' } -OutFile '${escapePowerShellString(tempFilePath)}'`,
  ].join('; ');

  await execFileAsync('powershell', ['-NoProfile', '-Command', command], {
    cwd: projectRoot,
    maxBuffer: 1024 * 1024,
    windowsHide: true,
  });

  const fileBuffer = await fs.readFile(tempFilePath);
  const ext =
    detectExtensionFromBuffer(fileBuffer) ||
    guessExtensionFromUrl(url) ||
    '.jpg';
  const finalFileName = `${baseName}${ext}`;
  const finalFilePath = path.join(outputImageDir, finalFileName);
  await fs.rename(tempFilePath, finalFilePath);
  return `./assets/awesome-nanobanana-pro/${finalFileName}`;
}

function buildMarkdown({ items, totalImages, extractedAt }) {
  const lines = [
    '# Awesome Nano Banana Pro Prompt Collection',
    '',
    `- Source repo: ${SOURCE_REPO_URL}`,
    `- Extracted at: ${extractedAt}`,
    `- Prompt items: ${items.length}`,
    `- Downloaded images: ${totalImages}`,
    '- License note: CC BY 4.0 (same as the original repository statement)',
    '',
    '> Note: this document is generated from the original `README.md`, preserving the original titles, prompts, images, and source links.',
    '',
  ];

  let currentCategoryId = '';

  for (const item of items) {
    if (item.categoryId !== currentCategoryId) {
      currentCategoryId = item.categoryId;
      lines.push(`## ${item.categoryId}. ${item.categoryTitle}`);
      lines.push('');
    }

    lines.push(`### ${item.id}. ${item.title}`);
    lines.push('');

    if (item.description) {
      lines.push(item.description);
      lines.push('');
    }

    if (item.source) {
      lines.push(`Source: ${item.source}`);
      lines.push('');
    }

    if (item.localImages.length > 0) {
      for (const imagePath of item.localImages) {
        lines.push(`![${item.id} sample image](${imagePath})`);
        lines.push('');
      }
    } else if (item.imageUrls.length > 0) {
      lines.push('Image download failed, keeping the original URLs:');
      lines.push('');
      for (const imageUrl of item.imageUrls) {
        lines.push(`- ${imageUrl}`);
      }
      lines.push('');
    }

    lines.push('```' + item.promptLanguage);
    lines.push(item.prompt);
    lines.push('```');
    lines.push('');
  }

  return `${lines.join('\n').trim()}\n`;
}

async function main() {
  await fs.rm(outputImageDir, { recursive: true, force: true });
  await ensureDir(outputImageDir);

  const readme = await readSourceReadme();
  const categories = extractCategories(readme);
  const items = [];

  for (const category of categories) {
    for (const section of category.sections) {
      const item = parseSection(section);
      if (!item.prompt) {
        continue;
      }

      items.push({
        categoryId: category.id,
        categoryTitle: category.title,
        localImages: [],
        ...item,
      });

      if (items.length >= itemLimit) {
        break;
      }
    }

    if (items.length >= itemLimit) {
      break;
    }
  }

  const imageCache = new Map();
  let downloadedImages = 0;

  for (const item of items) {
    for (const [index, imageUrl] of item.imageUrls.entries()) {
      if (imageCache.has(imageUrl)) {
        item.localImages.push(imageCache.get(imageUrl));
        continue;
      }

      try {
        const localPath = await downloadImage(
          imageUrl,
          `${sanitizeId(item.id)}-${String(index + 1).padStart(2, '0')}`,
        );
        imageCache.set(imageUrl, localPath);
        item.localImages.push(localPath);
        downloadedImages += 1;
      } catch (error) {
        console.warn(`Image download failed: ${imageUrl} -> ${error.message}`);
      }
    }
  }

  const markdown = buildMarkdown({
    items,
    totalImages: downloadedImages,
    extractedAt: new Date().toISOString().slice(0, 10),
  });

  await ensureDir(outputDir);
  await fs.writeFile(outputMarkdownPath, markdown, 'utf8');

  console.log(`Generated ${items.length} prompt items at ${path.relative(projectRoot, outputMarkdownPath)}`);
  console.log(`Downloaded ${downloadedImages} images to ${path.relative(projectRoot, outputImageDir)}`);
}

await main();
