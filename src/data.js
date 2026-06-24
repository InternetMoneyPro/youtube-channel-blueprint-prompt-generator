// Wizard configuration — mirrors the DigitalMaker.ai "Prompt Maker" flow,
// re-scoped to the single NotebookLM -> Faceless YouTube Channel path.

export const TOTAL_STEPS = 8

export const SCRATCH_VALUE = '🚀 Build from scratch'
export const CLONE_VALUE = '📺 Clone an existing channel'

export const APPROACH_OPTIONS = [
  {
    value: SCRATCH_VALUE,
    emoji: '🚀',
    label: 'Build from scratch',
    detail: 'Start a brand-new channel with a fresh identity',
  },
  {
    value: CLONE_VALUE,
    emoji: '📺',
    label: 'Clone an existing channel',
    detail: 'Model your channel on one that already works',
  },
]

export const EXPERIENCE_OPTIONS = [
  {
    value: '🟢 Beginner — I have never started a YouTube channel before',
    label: 'Beginner',
    detail: 'I have never started a YouTube channel before',
    dot: '🟢',
  },
  {
    value: '🟡 Intermediate — I have uploaded some videos but have not gained traction',
    label: 'Intermediate',
    detail: 'I have uploaded some videos but have not gained traction',
    dot: '🟡',
  },
  {
    value: '🔴 Advanced — I have an existing channel and want to scale',
    label: 'Advanced',
    detail: 'I have an existing channel and want to scale',
    dot: '🔴',
  },
]

export const NICHE_OPTIONS = [
  { value: '💰 Finance & Investing', emoji: '💰', label: 'Finance & Investing' },
  { value: '🧠 Self Improvement & Motivation', emoji: '🧠', label: 'Self Improvement & Motivation' },
  { value: '💻 Technology & AI', emoji: '💻', label: 'Technology & AI' },
  { value: '🏋️ Health & Fitness', emoji: '🏋️', label: 'Health & Fitness' },
  { value: '🍳 Cooking & Recipes', emoji: '🍳', label: 'Cooking & Recipes' },
  { value: '📚 Education & How-To', emoji: '📚', label: 'Education & How-To' },
  { value: '🎮 Gaming', emoji: '🎮', label: 'Gaming' },
  { value: '✈️ Travel', emoji: '✈️', label: 'Travel' },
  { value: '📱 Social Media & Marketing', emoji: '📱', label: 'Social Media & Marketing' },
  { value: '✍️ Something else', emoji: '✍️', label: 'Something else', isOther: true },
]

export const MONETISATION_OPTIONS = [
  { value: '💵 YouTube AdSense', emoji: '💵', label: 'YouTube AdSense' },
  { value: '🤝 Affiliate Marketing', emoji: '🤝', label: 'Affiliate Marketing' },
  { value: '🎯 Brand Sponsorships', emoji: '🎯', label: 'Brand Sponsorships' },
  { value: '📦 Selling Digital Products', emoji: '📦', label: 'Selling Digital Products' },
  { value: '📚 Online Courses', emoji: '📚', label: 'Online Courses' },
  { value: '👕 Merchandise', emoji: '👕', label: 'Merchandise' },
  { value: '💳 Channel Memberships', emoji: '💳', label: 'Channel Memberships' },
]

export const FREQUENCY_OPTIONS = [
  { value: '📅 Daily', emoji: '📅', label: 'Daily' },
  { value: '📅 3-5 times per week', emoji: '📅', label: '3-5 times per week' },
  { value: '📅 1-2 times per week', emoji: '📅', label: '1-2 times per week' },
  { value: '📅 Bi-weekly', emoji: '📅', label: 'Bi-weekly' },
  { value: '📅 Monthly', emoji: '📅', label: 'Monthly' },
]
