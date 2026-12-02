export type NavItem = {
  label: string;
  href: string;
  icon?: string;
};

export const nav = {
  product: {
    label: 'Product',
    href: '/merchants',
    items: [
      { label: 'For Advertisers', href: '/merchants', icon: 'briefcase' },
      { label: 'For Affiliates', href: '/affiliates', icon: 'users' },
      { label: 'Marketing Tools', href: '/tools', icon: 'wrench' },
      { label: 'Fraud Prevention', href: '/fraud-prevention', icon: 'shield-check' },
      { label: 'Automatization', href: '/automatization', icon: 'zap' },
      { label: 'Payouts', href: '/payouts', icon: 'wallet' },
      { label: 'Lead Generation', href: '/lead-generation', icon: 'megaphone' }
    ]
  },
  howItWorks: { label: 'How it Works', href: '/#how-it-works' },
  industries: {
    label: 'Industries',
    href: '/#industries',
    items: [
      { label: 'Insurance', href: '/insurance', icon: 'umbrella' },
      { label: 'Finance', href: '/finance', icon: 'landmark' },
      { label: 'Home Services', href: '/home-services', icon: 'house' },
      { label: 'Real Estate', href: '/real-estate', icon: 'key' },
      { label: 'Travel', href: '/travel', icon: 'plane' },
      { label: 'Rehab', href: '/rehab', icon: 'heart-pulse' }
    ]
  },
  company: {
    label: 'Company',
    href: '/about',
    items: [
      { label: 'About Us', href: '/about', icon: 'info' },
      { label: 'Contact', href: '/contact', icon: 'mail' },
      { label: 'Blog', href: '/blog', icon: 'newspaper' },
      { label: 'Careers', href: '/careers', icon: 'briefcase' }
    ]
  }
};
