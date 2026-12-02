export type EmailMap = {
  info: string;
  sales: string;
  affiliates: string;
  support: string;
  accounting: string;
  billing: string;
  am: string;
  careers: string;
};

export type Badge = {
  title: string;
  source: string;
  stars?: boolean;
};

export type TeamMember = {
  name: string;
  role: string;
  text: string;
  initials: string;
};

export type Job = {
  title: string;
  location: string;
};

export type Socials = {
  facebook: string;
  instagram: string;
  twitter: string;
};

// CMS-managed data with inline fallback
import { cmsSite, cmsTeam, cmsJobs } from './cms-loader.ts';

const fallbackSite = {
  name: 'Three Sixty Nine',
  domain: 'threesixtynine.co.uk',
  url: 'https://threesixtynine.co.uk',
  address: 'Address line, City, United Kingdom',
  phone: '+44 0000 000000',
  phoneHref: 'tel:+440000000000',
  emails: {
    info: 'info@threesixtynine.co.uk',
    sales: 'sales@threesixtynine.co.uk',
    affiliates: 'affiliates@threesixtynine.co.uk',
    support: 'support@threesixtynine.co.uk',
    accounting: 'accounting@threesixtynine.co.uk',
    billing: 'billing@threesixtynine.co.uk',
    am: 'am@threesixtynine.co.uk',
    careers: 'careers@threesixtynine.co.uk'
  } as EmailMap,
  socials: {
    facebook: '#',
    instagram: '#',
    twitter: '#'
  } as Socials,
  badges: [
    { title: 'Award title', source: 'source name' },
    { title: '4.9 Average Rating', source: 'source name', stars: true },
    { title: 'Award title', source: 'source name' }
  ],
  team: cmsTeam.length > 0 ? cmsTeam : [
    { name: 'Team Member Name', role: 'CEO & Founder', text: '10+ years in digital marketing. Passionate about building technology that drives real business results.', initials: 'TM' },
    { name: 'Team Member Name', role: 'COO', text: 'Operations expert who scaled our network to 2,000+ partners.', initials: 'TM' },
    { name: 'Team Member Name', role: 'CTO', text: 'Full-stack architect behind our real-time call tracking and AI-powered fraud detection system.', initials: 'TM' },
    { name: 'Team Member Name', role: 'VP of Partnerships', text: 'Relationship builder who ensures every advertiser and affiliate gets white-glove service.', initials: 'TM' }
  ] as TeamMember[],
  jobs: cmsJobs.length > 0 ? cmsJobs : [
    { title: 'Senior Affiliate Manager', location: 'Hybrid' },
    { title: 'Account Executive - Advertisers', location: 'On-site' },
    { title: 'Full Stack Developer', location: 'Remote' }
  ] as Job[]
};

export const site = {
  name: cmsSite.name || fallbackSite.name,
  domain: cmsSite.domain || fallbackSite.domain,
  url: cmsSite.url || fallbackSite.url,
  address: cmsSite.address || fallbackSite.address,
  phone: cmsSite.phone || fallbackSite.phone,
  phoneHref: cmsSite.phoneHref || fallbackSite.phoneHref,
  emails: {
    info: cmsSite.emails?.info || fallbackSite.emails.info,
    sales: cmsSite.emails?.sales || fallbackSite.emails.sales,
    affiliates: cmsSite.emails?.affiliates || fallbackSite.emails.affiliates,
    support: cmsSite.emails?.support || fallbackSite.emails.support,
    accounting: cmsSite.emails?.accounting || fallbackSite.emails.accounting,
    billing: cmsSite.emails?.billing || fallbackSite.emails.billing,
    am: cmsSite.emails?.am || fallbackSite.emails.am,
    careers: cmsSite.emails?.careers || fallbackSite.emails.careers
  } as EmailMap,
  socials: {
    facebook: cmsSite.socials?.facebook || fallbackSite.socials.facebook,
    instagram: cmsSite.socials?.instagram || fallbackSite.socials.instagram,
    twitter: cmsSite.socials?.twitter || fallbackSite.socials.twitter
  } as Socials,
  badges: cmsSite.badges && cmsSite.badges.length > 0 ? cmsSite.badges : fallbackSite.badges,
  team: fallbackSite.team,
  jobs: fallbackSite.jobs
};
