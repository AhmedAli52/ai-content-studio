// Tool definitions used by both the React forms and the server's prompt builder.
const chips = (name, label, options) => ({ name, label, type: 'chips', options });
const text = (name, label, placeholder, rows) => ({ name, label, placeholder, rows, type: rows ? 'textarea' : 'text' });

export const TOOLS = {
  writer: {
    label: 'AI Writer', icon: '✍️',
    fields: [
      { ...text('topic', 'Topic / Prompt', 'Write about AI in modern development', 4), required: true },
      chips('type', 'Content Type', ['Article', 'Essay', 'Story', 'Report', 'Script', 'Speech']),
      chips('tone', 'Tone', ['Professional', 'Casual', 'Creative', 'Academic', 'Persuasive', 'Humorous']),
      chips('length', 'Length', ['~500 words', '~150 words', '~300 words', '~800 words', '~1200 words']),
      text('audience', 'Target Audience', 'Startup founders'),
    ],
  },
  social: {
    label: 'Social Media', icon: '📱',
    fields: [
      { ...text('topic', 'Topic / Brand Message', 'Launching our writing tool', 3), required: true },
      chips('platform', 'Platform', ['LinkedIn', 'Twitter/X', 'Instagram', 'Facebook', 'TikTok', 'Threads']),
      chips('goal', 'Post Goal', ['Engagement', 'Awareness', 'Lead Gen', 'Educate', 'Entertain']),
      chips('hashtags', 'Include Hashtags', ['Yes', 'No']),
      chips('variations', 'Variations', ['3', '1', '2', '4', '5']),
    ],
  },
  seo: {
    label: 'SEO Optimizer', icon: '🔍',
    fields: [
      { ...text('topic', 'Page Topic / Business', 'Project management tool for remote teams', 3), required: true },
      text('keyword', 'Primary Keyword', 'project management software'),
      chips('type', 'Output Type', ['Full Package', 'Meta Title & Desc', 'Keywords List', 'Blog Outline', 'FAQ Schema', 'Alt Text']),
      chips('region', 'Target Region', ['Global', 'United States', 'United Kingdom', 'Pakistan', 'UAE', 'Australia', 'Canada']),
    ],
  },
  email: {
    label: 'Email Copywriter', icon: '📧',
    fields: [
      { ...text('topic', 'Email Goal / Context', 'Cold outreach to startup founders', 3), required: true },
      chips('type', 'Email Type', ['Cold Outreach', 'Follow-up', 'Newsletter', 'Welcome', 'Sales', 'Re-engagement']),
      chips('tone', 'Tone', ['Professional', 'Friendly', 'Urgent', 'Conversational']),
      text('cta', 'Call to Action', 'Book a 15-minute call'),
    ],
  },
  blog: {
    label: 'Blog Writer', icon: '📝',
    fields: [
      { ...text('topic', 'Blog Topic', 'How AI changes the way developers work', 3), required: true },
      chips('style', 'Blog Style', ['How-To Guide', 'Listicle', 'Opinion', 'Case Study', 'News', 'Tutorial']),
      chips('level', 'Reading Level', ['Beginner', 'Intermediate', 'Expert']),
      chips('length', 'Word Count Target', ['800', '500', '1200', '1800', '2500+']),
    ],
  },
  improver: {
    label: 'Content Enhancer', icon: '✨',
    fields: [
      { ...text('topic', 'Original Content', 'Paste your text here', 8), required: true },
      chips('type', 'Enhancement Type', ['Improve Clarity', 'Fix Grammar', 'Make Engaging', 'Shorten', 'Expand', 'Change Tone', 'Simplify', 'Formalize']),
      text('tone', 'Target Style (optional)', 'More confident'),
    ],
  },
};
