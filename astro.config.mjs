// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';
import mdx from '@astrojs/mdx';

import react from '@astrojs/react';

const base = '/my-portfolio';

// Prefix root-relative links written in Markdown/MDX with the site base path.
function rehypeBasePath() {
  /** @param {any} node */
  const visit = (node) => {
    const href = node.properties?.href;
    if (
      node.tagName === 'a' &&
      typeof href === 'string' &&
      href.startsWith('/') &&
      !href.startsWith('//') &&
      href !== base &&
      !href.startsWith(`${base}/`)
    ) {
      node.properties.href = `${base}${href}`;
    }
    node.children?.forEach(visit);
  };
  return visit;
}

// https://astro.build/config
export default defineConfig({
  integrations: [mdx(), react()],
  site: 'https://sreenand4.github.io',
  base,
  markdown: {
    rehypePlugins: [rehypeBasePath],
  },
  vite: {
    plugins: [tailwindcss()],
    ssr: {
      noExternal: ['gsap'],
    },
  }
});
