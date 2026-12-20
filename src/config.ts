// Main site settings. Everything personal lives here.

export const SITE = {
  name: 'Your Name',
  brand: 'Your Brand',
  url: 'https://shaha01.github.io',
  githubUser: 'Shaha01',

  // Used to compute age and "years in code" in the browser, so the site never goes stale.
  birthDate: '2000-01-01',
  codingSince: 2017,

  // Google Analytics 4 measurement ID, e.g. 'G-ABC123XYZ9'.
  // Empty string = analytics disabled. Can also be set with the PUBLIC_GA_ID env variable.
  gaId: '',

  // Where the "Send a signal" form posts JSON { name, contact, message, lang, page }.
  // E.g. the Cloudflare Worker from worker/telegram-signal.js, or the Telegram bot backend.
  // Empty = the form copies the text and opens the Telegram chat instead.
  // Can also be set with the PUBLIC_CONTACT_ENDPOINT env variable.
  contactEndpoint: '',

  links: {
    telegram: 'https://t.me/username',
    telegramHandle: '@username',
    email: 'you@example.com',
    github: 'https://github.com/Shaha01',
    githubHandle: 'Shaha01',
    linkedin: 'https://www.linkedin.com/in/your-name',
    linkedinHandle: 'your-name',
  },
} as const;
