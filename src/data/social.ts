import type { IconName } from '../components/ui/icons';

export interface SocialLink {
	label: string;
	href: string;
	icon: IconName;
}

/**
 * Social profiles. The Drupal footer linked LinkedIn as
 * https://in.linkedin.com/malabyatewari, which doesn't resolve to a profile;
 * the About page's URL is used instead.
 */
export const socialLinks: SocialLink[] = [
	{ label: 'Drupal.org', href: 'https://www.drupal.org/u/imalabya', icon: 'drupal' },
	{ label: 'GitHub', href: 'https://github.com/malabya', icon: 'github' },
	{ label: 'LinkedIn', href: 'https://www.linkedin.com/in/malabyatewari/', icon: 'linkedin' },
];
