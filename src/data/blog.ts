export type BlogCard = {
  category: string;
  title: string;
  excerpt: string;
  image?: string;
  href?: string;
};

// CMS-managed blog data with inline fallback
import { cmsBlog } from './cms-loader.ts';

const fallbackBlog: BlogCard[] = [
  {
    category: 'INDUSTRY TRENDS',
    title: 'The Future of Pay-Per-Call in 2025',
    excerpt: 'Explore the emerging verticals and compliance regulations shaping the industry this year.'
  },
  {
    category: 'AFFILIATE TIPS',
    title: 'Scaling Your Insurance Campaigns',
    excerpt: 'How top media buyers use granular geo-targeting to boost their conversion rates by 40%.'
  },
  {
    category: 'CASE STUDY',
    title: 'How a Home Services Brand Tripled Revenue',
    excerpt: 'Discover the exact IVR and routing strategies that led to record-breaking quarterly growth.'
  }
];

export const blog: BlogCard[] = (cmsBlog && cmsBlog.length > 0 ? cmsBlog : fallbackBlog) as BlogCard[];

// CMS: replace with real posts; no post pages exist yet
