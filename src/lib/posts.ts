import type { ImageMetadata } from 'astro';
import { type CollectionEntry, getCollection } from 'astro:content';

/** What post lists need to render a post, independent of the collection shape. */
export interface PostSummary {
	href: string;
	title: string;
	description: string;
	category: string;
	date: Date;
	readingTime: string;
	image: ImageMetadata;
	imageAlt?: string;
}

/** Published posts, newest first. For use in pages and layouts only. */
export async function getPublishedPosts(): Promise<CollectionEntry<'blog'>[]> {
	const posts = await getCollection('blog', ({ data }) => import.meta.env.DEV || !data.draft);
	return posts.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

export function postHref(post: CollectionEntry<'blog'>): string {
	return `/blog/${post.id}`;
}

export function readingTimeLabel(minutes: number): string {
	return `${minutes} ${minutes === 1 ? 'minute' : 'minutes'}`;
}

export function toPostSummary(post: CollectionEntry<'blog'>): PostSummary {
	return {
		href: postHref(post),
		title: post.data.title,
		description: post.data.description,
		category: post.data.category,
		date: post.data.pubDate,
		readingTime: readingTimeLabel(post.data.readingMinutes),
		image: post.data.heroImage,
		imageAlt: undefined,
	};
}
