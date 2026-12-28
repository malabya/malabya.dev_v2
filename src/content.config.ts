import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/** Blog posts: one Markdown file per post; the file name is the URL slug. */
const blog = defineCollection({
	loader: glob({ base: './src/content/blog', pattern: '**/*.{md,mdx}' }),
	schema: ({ image }) =>
		z.object({
			title: z.string(),
			description: z.string(),
			pubDate: z.coerce.date(),
			updatedDate: z.coerce.date().optional(),
			category: z.string(),
			readingMinutes: z.number().int().positive(),
			heroImage: image(),
			/** Teaser images sit beside the linked title, so they are decorative unless this is set. */
			heroAlt: z.string().optional(),
			tags: z.array(z.string()).default([]),
			draft: z.boolean().default(false),
		}),
});

/** Work page projects. The Markdown body is the project description. */
const projects = defineCollection({
	loader: glob({ base: './src/content/projects', pattern: '**/*.md' }),
	schema: ({ image }) =>
		z.object({
			title: z.string(),
			url: z.url(),
			image: image(),
			imageAlt: z.string(),
			/** Agency or employer shown with the project, when the Drupal site listed one. */
			company: z.string().optional(),
			tags: z.array(z.string()),
			order: z.number(),
		}),
});

/** About page timeline: jobs and education. */
const experience = defineCollection({
	loader: glob({ base: './src/content/experience', pattern: '**/*.md' }),
	schema: z.object({
		title: z.string(),
		organisation: z.string(),
		period: z.string(),
		kind: z.enum(['work', 'education']),
		order: z.number(),
	}),
});

/** About page LinkedIn recommendations. The Markdown body is the recommendation. */
const testimonials = defineCollection({
	loader: glob({ base: './src/content/testimonials', pattern: '**/*.md' }),
	schema: ({ image }) =>
		z.object({
			name: z.string(),
			role: z.string(),
			avatar: image(),
			profileUrl: z.url(),
			order: z.number(),
		}),
});

/** Home page "What I do" services. */
const services = defineCollection({
	loader: glob({ base: './src/content/services', pattern: '**/*.md' }),
	schema: z.object({
		title: z.string(),
		description: z.string(),
		order: z.number(),
	}),
});

export const collections = { blog, projects, experience, testimonials, services };
