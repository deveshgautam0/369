// CMS Data Loader — Three Sixty Nine
// Imports JSON files managed by Decap CMS and re-exports them
// in the format expected by the existing TypeScript data files.
// CMS data takes priority over inline fallback data.

import siteCms from './cms/site.json';
import industriesCms from './cms/industries.json';
import blogCms from './cms/blog/future-of-pay-per-call-2025.json';
import blogCms2 from './cms/blog/scaling-insurance-campaigns.json';
import blogCms3 from './cms/blog/how-a-home-services-brand-tripled-revenue.json';

// Site settings from CMS
export const cmsSite = siteCms as {
  name: string;
  domain: string;
  url: string;
  address: string;
  phone: string;
  phoneHref: string;
  emails: Record<string, string>;
  socials: Record<string, string>;
  badges: Array<{ title: string; source: string; stars?: boolean }>;
  team: Array<{ name: string; role: string; text: string; initials: string }>;
  jobs: Array<{ title: string; location: string }>;
};

// Industries from CMS
export const cmsIndustries = industriesCms as Record<string, any>;

// Blog posts from CMS
export const cmsBlog = [
  blogCms,
  blogCms2,
  blogCms3
] as Array<{ category: string; title: string; excerpt: string; image?: string; href?: string }>;

// Team members from CMS
export const cmsTeam = siteCms.team || [];

// Jobs from CMS
export const cmsJobs = siteCms.jobs || [];
