import { TOOLS } from './tools.js';

const MAX_FIELD = 8000;

const TEMPLATES = {
  writer: (f) => `Write a ${f.tone} ${f.type} about: "${f.topic}".\nTarget length: ${f.length}.\n${f.audience && `Target audience: ${f.audience}.`}\nMake it engaging and well structured.`,
  social: (f) => `Create ${f.variations} different ${f.platform} posts for: "${f.topic}".\nGoal: ${f.goal}.\n${f.hashtags === 'Yes' ? 'Include relevant hashtags.' : 'No hashtags.'}\nNumber each post.`,
  seo: (f) => `Generate ${f.type} SEO content for: "${f.topic}".\n${f.keyword && `Primary keyword: "${f.keyword}".`}\nRegion: ${f.region}.`,
  email: (f) => `Write a ${f.tone} ${f.type} email for: "${f.topic}".\n${f.cta && `Call to action: ${f.cta}.`}\nInclude a subject line and body.`,
  blog: (f) => `Write a ${f.style} blog post about: "${f.topic}".\nReading level: ${f.level}. Target: ${f.length} words.\nInclude a title, introduction, headings and conclusion.`,
  improver: (f) => `${f.type} the following content:\n\n"${f.topic}"\n\n${f.tone && `Target style: ${f.tone}.`}\nReturn only the improved version.`,
};

/** Validates the form values and turns them into a prompt. Throws on bad input. */
export function buildPrompt(tool, values = {}) {
  if (!Object.hasOwn(TOOLS, tool)) throw new Error('Unknown tool');
  const clean = {};
  for (const field of TOOLS[tool].fields) {
    const raw = typeof values?.[field.name] === 'string' ? values[field.name].trim() : '';
    if (raw.length > MAX_FIELD) throw new Error(`${field.label} is too long`);
    if (field.required && !raw) throw new Error(`${field.label} is required`);
    if (field.options) clean[field.name] = field.options.includes(raw) ? raw : field.options[0];
    else clean[field.name] = raw;
  }
  return TEMPLATES[tool](clean);
}
