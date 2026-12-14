// Where the landing page sends people. Change these in one place.
export const APP_URL = "https://intervue.site";
export const BOT_URL = "https://inter-v-delta.vercel.app";
export const CONTACT_EMAIL = "your-email@example.com";
export const GITHUB_URL = "https://github.com/";

export const SIGN_IN_URL = `${APP_URL}/sign-in`;
export const SIGN_UP_URL = `${APP_URL}/sign-up`;

// Resolves files from /public correctly on GitHub Pages sub-paths.
export const asset = (file) => `${import.meta.env.BASE_URL}${file}`;
