import type { ImageMetadata } from 'astro';
import acquiaCloud from '../assets/tech/acquia-cloud.svg';
import alpineJs from '../assets/tech/alpine-js.svg';
import apache from '../assets/tech/apache.svg';
import aws from '../assets/tech/aws.svg';
import bitbucket from '../assets/tech/bitbucket.svg';
import bootstrap from '../assets/tech/bootstrap.svg';
import cloudflare from '../assets/tech/cloudflare.svg';
import composer from '../assets/tech/composer.svg';
import contentful from '../assets/tech/contentful.svg';
import css3 from '../assets/tech/css3.svg';
import digitalOcean from '../assets/tech/digital-ocean.svg';
import drupalCms from '../assets/tech/drupal-cms.svg';
import github from '../assets/tech/github.svg';
import html5 from '../assets/tech/html5.svg';
import javascript from '../assets/tech/javascript.svg';
import jira from '../assets/tech/jira.svg';
import laravel from '../assets/tech/laravel.svg';
import nextJs from '../assets/tech/next-js.svg';
import nginx from '../assets/tech/nginx.svg';
import pantheon from '../assets/tech/pantheon.svg';
import react from '../assets/tech/react.svg';
import storybook from '../assets/tech/storybook.svg';
import tailwindCss from '../assets/tech/tailwind-css.svg';
import typescript from '../assets/tech/typescript.svg';

export interface TechItem {
	label: string;
	logo: ImageMetadata;
}

const tech = {
	drupalCms: { label: 'Drupal CMS', logo: drupalCms },
	contentful: { label: 'Contentful', logo: contentful },
	laravel: { label: 'Laravel', logo: laravel },
	html5: { label: 'HTML5', logo: html5 },
	css3: { label: 'CSS3', logo: css3 },
	javascript: { label: 'JavaScript', logo: javascript },
	tailwindCss: { label: 'Tailwind CSS', logo: tailwindCss },
	bootstrap: { label: 'Bootstrap', logo: bootstrap },
	alpineJs: { label: 'Alpine.js', logo: alpineJs },
	storybook: { label: 'Storybook', logo: storybook },
	typescript: { label: 'TypeScript', logo: typescript },
	react: { label: 'React', logo: react },
	nextJs: { label: 'Next JS', logo: nextJs },
	composer: { label: 'Composer', logo: composer },
	apache: { label: 'Apache', logo: apache },
	nginx: { label: 'NGINX', logo: nginx },
	github: { label: 'GitHub', logo: github },
	bitbucket: { label: 'BitBucket', logo: bitbucket },
	cloudflare: { label: 'Cloudflare', logo: cloudflare },
	aws: { label: 'AWS', logo: aws },
	digitalOcean: { label: 'Digital Ocean', logo: digitalOcean },
	acquiaCloud: { label: 'Acquia Cloud', logo: acquiaCloud },
	pantheon: { label: 'Pantheon', logo: pantheon },
	jira: { label: 'Jira', logo: jira },
} satisfies Record<string, TechItem>;

/** Home page: "Things I use to build." */
export const buildTools: TechItem[] = [
	tech.drupalCms,
	tech.nextJs,
	tech.tailwindCss,
	tech.composer,
	tech.storybook,
	tech.github,
	tech.digitalOcean,
	tech.nginx,
];

/** About page: "Technology Stack". */
export const techStack: TechItem[] = [
	tech.drupalCms,
	tech.contentful,
	tech.laravel,
	tech.html5,
	tech.css3,
	tech.javascript,
	tech.tailwindCss,
	tech.bootstrap,
	tech.alpineJs,
	tech.storybook,
	tech.typescript,
	tech.react,
	tech.nextJs,
	tech.composer,
	tech.apache,
	tech.nginx,
	tech.github,
	tech.bitbucket,
	tech.cloudflare,
	tech.aws,
	tech.digitalOcean,
	tech.acquiaCloud,
	tech.pantheon,
	tech.jira,
];

/**
 * Home page tile board: words that rotate through the rows. Letters only, at most
 * 9 characters (the board's width). The first three are shown before the script runs.
 * WordPress was added at Malabya's request; it isn't in the Drupal site's stack lists.
 */
export const boardWords: string[] = [
	'Drupal',
	'WordPress',
	'Tailwind',
	'NextJS',
	'React',
	'Storybook',
	'PHP',
	'Twig',
	'Laravel',
	'Docker',
	'MySQL',
	'AWS',
	'Vite',
	'Acquia',
	'Pantheon',
	'GitHub',
];

/** Home page technology lines (the Drupal site showed them as a marquee). */
export const techLines: string[][] = [
	['Drupal CMS', 'Acquia Cloud', 'Pantheon', 'AWS', 'CI/CD', 'PHP', 'MySQL', 'CI/CD', 'Docker'],
	['Twig', 'CSS', 'JavaScript', 'Bootstrap', 'TailwindCSS', 'React', 'NextJS', 'Storybook'],
];
