// Puts the AI logos into one picture, art/logos.webp, and writes logos.js. Run again only to change the list:
//   npm pack @lobehub/icons-static-svg, unpack it, then: node sites/docs/mice/pick-logos.mjs <folder>/package/icons
// The drawings come from there (MIT, Copyright © 2023 LobeHub). The logos themselves belong to their companies.
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { chromium } from 'playwright';

const from = process.argv[2]; if (!from) throw new Error('Give the folder with the svg files.');
// The best known ones first: on the page they come more often.
const NAMES = `claude openai gemini deepseek grok copilot mistral metaai perplexity qwen kimi huggingface ollama cursor midjourney nvidia githubcopilot claudecode codex
  cohere stability elevenlabs suno runway windsurf v0 replit lovable langchain llamaindex openrouter groq cerebras together replicate fireworks poe notebooklm gemma deepmind dalle sora flux ideogram luma pika kling hailuo minimax
  zhipu doubao hunyuan wenxin baichuan yi stepfun internlm spark manus devin cline kiro trae junie roocode kilocode opencode goose openhands antigravity mcp n8n dify coze crewai langgraph langfuse mastra pydanticai copilotkit
  lmstudio vllm openwebui comfyui civitai gradio xai anthropic inflection pi reka ai21 aws bedrock azureai vertexai cloudflare workersai snowflake databricks nova ibm liquid nousresearch arcee ai2 sakana upstage essentialai poolside
  voyage jina exa tavily firecrawl assemblyai deepl krea recraft udio vidu pixverse viggle hedra tripo meshy fal modal baseten lambda nebius sambanova siliconcloud deepinfra novita hyperbolic anyscale wandb unsloth phind you brave kagi character characterai moonshot`.split(/\s+/)
  .filter((name, i, all) => all.indexOf(name) === i && existsSync(join(from, `${name}.svg`)));
const svgs = NAMES.map((name) => readFileSync(join(from, existsSync(join(from, `${name}-color.svg`)) ? `${name}-color.svg` : `${name}.svg`), 'utf8'));
const browser = await chromium.launch(); const page = await browser.newPage();
const { url, colours } = await page.evaluate(async ([svgs, size, across]) => {
  const sheet = document.createElement('canvas'); sheet.width = size * across; sheet.height = size * Math.ceil(svgs.length / across); const pen = sheet.getContext('2d', { willReadFrequently: true }); const colours = [];
  for (const [i, svg] of svgs.entries()) {
    const img = new Image(); img.src = `data:image/svg+xml,${encodeURIComponent(svg.replace(/currentColor/g, '#111827').replace(/(width|height)="1em"/g, `$1="${size - 8}"`))}`; await img.decode();
    const x = (i % across) * size; const y = Math.floor(i / across) * size; pen.drawImage(img, x + 4, y + 4, size - 8, size - 8);
    // Its strongest colour, for its glass drop and the water that it leaves in a letter. A black logo gets one of the colours of the page.
    const { data } = pen.getImageData(x, y, size, size); let r = 0; let g = 0; let b = 0; let all = 0;
    for (let p = 0; p < data.length; p += 4) { if (data[p + 3] < 200) continue; const w = (Math.max(data[p], data[p + 1], data[p + 2]) - Math.min(data[p], data[p + 1], data[p + 2])) ** 2; r += data[p] * w; g += data[p + 1] * w; b += data[p + 2] * w; all += w; }
    const hex = all ? [r, g, b].map((v) => Math.round(v / all)) : [0, 0, 0]; const grey = Math.max(...hex) - Math.min(...hex) < 40;
    colours.push(grey ? ['#0ea5e9', '#8b5cf6', '#ec4899', '#f97316', '#14b8a6', '#f59e0b', '#6366f1', '#22c55e'][i % 8] : `#${hex.map((v) => v.toString(16).padStart(2, '0')).join('')}`);
  }
  return { url: sheet.toDataURL('image/webp', 0.9), colours };
}, [svgs, 80, 12]);
await browser.close();
writeFileSync(new URL('art/logos.webp', import.meta.url), Buffer.from(url.split(',')[1], 'base64'));
writeFileSync(new URL('logos.js', import.meta.url), `// Made by pick-logos.mjs. Each logo: its name and its strongest colour, in the order of art/logos.webp (12 in a row, 80 pixels each).
export const LOGOS = [
${NAMES.map((id, i) => `  { id: '${id}', at: ${i}, color: '${colours[i]}' },`).join('\n')}
];
`);
console.log(NAMES.length, 'logos');
