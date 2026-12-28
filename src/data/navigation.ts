export interface NavItem {
	label: string;
	href: string;
}

/** Main navigation, in the order the Drupal site showed it. */
export const mainNav: NavItem[] = [
	{ label: 'About', href: '/about' },
	{ label: 'Work', href: '/work' },
	{ label: 'Blog', href: '/blog' },
	{ label: 'Contact', href: '/contact' },
];
