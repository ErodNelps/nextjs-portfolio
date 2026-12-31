import type { IconDefinition } from '@fortawesome/fontawesome-svg-core';
import {
  faFacebookF,
  faGithub,
  faLinkedinIn,
} from '@fortawesome/free-brands-svg-icons';

type PageLink = { label: string; href: string };
type SocialLink = { label: string; href: string; icon: IconDefinition };

export const navLinks: PageLink[] = [
  { label: 'Home', href: '/' },
  { label: 'Projects', href: '/projects' },
  { label: 'About', href: '/about' },
];

export const footerLinks: PageLink[] = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
];

export const socialLinks: SocialLink[] = [
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/th%C6%B0%C6%A1ng-minh-866714204/',
    icon: faLinkedinIn,
  },
  {
    label: 'Facebook',
    href: 'https://www.facebook.com/DoRaAquaRis/',
    icon: faFacebookF,
  },
  { label: 'GitHub', href: 'https://github.com/ErodNelps', icon: faGithub },
];
