// @ts-check

import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { defineConfig, envField, fontProviders } from 'astro/config';

// https://astro.build/config
export default defineConfig({
	site: 'https://malabya.dev',
	// The Drupal site's canonical URLs have no trailing slash. `build.format: 'file'`
	// writes /about as about.html so hosts serve it without a slash.
	trailingSlash: 'never',
	build: {
		format: 'file',
	},
	integrations: [
		mdx(),
		// The thank-you page is only reached after sending the contact form.
		sitemap({ filter: (page) => !page.replace(/\/$/, '').endsWith('/thank-you') }),
	],
	env: {
		schema: {
			// Web3Forms access key for the contact form. Web3Forms keys are designed to
			// appear in page HTML; keeping it in env lets it change without a code edit.
			WEB3FORMS_ACCESS_KEY: envField.string({ context: 'server', access: 'public', optional: true }),
		},
	},
	// Old Drupal URLs. On a static host these become meta-refresh pages;
	// mirror them as 301s in the host's redirect config once hosting is chosen.
	redirects: {
		'/homepage': '/',
		'/node/1': '/blog/set-storybook-tailwindcss-4-twig-vite',
		'/node/2': '/',
		'/node/3': '/about',
		'/node/4': '/work',
		'/node/6': '/thank-you',
		'/node/7': '/blog',
		'/node/8': '/blog/storybook-drupal-building-reusable-components-sdc',
		'/node/9': '/blog/drupals-shift-toward-object-oriented-hooks',
		'/resume': '/resume.pdf',
	},
	fonts: [
		{
			provider: fontProviders.local(),
			name: 'Bricolage Grotesque',
			cssVariable: '--font-bricolage',
			fallbacks: ['Arial Narrow', 'Arial', 'sans-serif'],
			options: {
				variants: [
					{
						src: ['./src/assets/fonts/bricolage-grotesque-latin.woff2'],
						weight: '700 800',
						style: 'normal',
						display: 'swap',
					},
				],
			},
		},
		{
			provider: fontProviders.local(),
			name: 'Instrument Sans',
			cssVariable: '--font-instrument',
			fallbacks: ['system-ui', 'sans-serif'],
			options: {
				variants: [
					{
						src: ['./src/assets/fonts/instrument-sans-latin.woff2'],
						weight: '400 600',
						style: 'normal',
						display: 'swap',
					},
				],
			},
		},
	],
});
