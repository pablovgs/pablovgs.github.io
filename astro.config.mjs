import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://pablovgs.github.io',
  i18n: { defaultLocale: 'fr', locales: ['fr', 'en'] },
  devToolbar: { enabled: false },
});
