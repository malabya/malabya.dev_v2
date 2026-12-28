/** Site-wide metadata. The only place the site name, URL and email are defined. */
export const site = {
	name: 'Malabya Tewari',
	shortName: 'Malabya',
	url: 'https://malabya.dev',
	locale: 'en',
	/** Used to format post dates the way the Drupal site showed them. */
	timeZone: 'Asia/Kolkata',
	role: 'Senior Technical Lead @ WPP Production',
	email: 'hello@malabya.dev',
	/** Page titles are "<page> | Malabya", matching the Drupal site. */
	titleTemplate: (page: string) => `${page} | Malabya`,
	homeTitle: 'Malabya Tewari | Acquia Certified Drupal Developer & Web Architect',
	homeDescription:
		'Acquia-certified Drupal developer with 12+ years of experience in backend, frontend, and DevOps. Available for consulting, upgrades, and custom web development.',
	jobTitle: 'Senior Technical Lead',
	worksFor: 'WPP Production',
	/** Replaces the Drupal site's "© 2026 | Powered by Drupal" line. */
	footerNote: 'Built with Astro',
	footerSocialIntro: 'Find me on',
	resumePath: '/resume.pdf',
	/** The "Have a Project in Your Mind?" band shown at the end of pages. */
	contactCta: {
		title: 'Have a Project in Your Mind?',
		body: "Whether you're building from scratch, upgrading your platform, or need reliable ongoing support, I'm here to help. Reach out to discuss your project needs.",
		buttonLabel: 'Send a Message',
		buttonHref: '/contact',
	},
} as const;

export type Site = typeof site;
