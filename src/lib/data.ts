import {
  DemoUser,
  ListingRequest,
  ListingRequestStatus,
  ListingRequestPriority,
} from './types';
import { LucideIcon, LayoutDashboard, Wand2, ListTodo, FileText, BarChart, Settings } from 'lucide-react';

export const DEMO_USER: DemoUser = {
  id: 'usr_001',
  name: 'Marcus Webb',
  email: 'marcus.webb@etsyoperator.com',
  role: 'E-commerce Operator',
  plan: 'Spark Pro',
  avatar: 'MW',
  joinedAt: '2024-03-15T10:00:00Z',
};

export const MOCK_LISTING_REQUESTS: ListingRequest[] = [
  {
    id: 'lrq_001',
    createdAt: '2024-07-28T09:30:00Z',
    updatedAt: '2024-07-28T10:15:00Z',
    productName: 'Hand-carved Wooden Owl Figurine',
    productCategory: 'Home Decor',
    targetKeywords: ['wooden owl', 'owl figurine', 'hand carved', 'rustic decor', 'woodland art'],
    sourceMaterial:
      'A unique, 6-inch tall wooden owl, meticulously hand-carved from sustainable basswood. Features intricate feather details and lifelike eyes. Perfect for a cozy, rustic home aesthetic. Each piece is unique due to the carving process.',
    status: 'Pending Spark',
    priority: 'High',
  },
  {
    id: 'lrq_002',
    createdAt: '2024-07-27T14:00:00Z',
    updatedAt: '2024-07-28T08:00:00Z',
    productName: 'Boho Macrame Plant Hanger - Double Tier',
    productCategory: 'Garden & Outdoors',
    targetKeywords: ['macrame hanger', 'boho decor', 'plant holder', 'double tier', 'indoor plants'],
    sourceMaterial:
      'Stylish double-tier macrame plant hanger, hand-knotted from natural cotton rope. Holds two pots (up to 6-inch diameter each). Adds a bohemian touch to any room. Ideal for cascading plants. Length is 48 inches.',
    status: 'Review Needed',
    priority: 'High',
    outputScore: 88,
    notes: 'AI generated content, needs minor tone adjustments.',
  },
  {
    id: 'lrq_003',
    createdAt: '2024-07-26T11:45:00Z',
    updatedAt: '2024-07-27T16:20:00Z',
    productName: 'Personalized Engraved Leather Wallet',
    productCategory: 'Accessories',
    targetKeywords: ['leather wallet', 'personalized gift', 'engraved wallet', 'mens wallet', 'custom leather'],
    sourceMaterial:
      'Genuine full-grain leather wallet, can be personalized with initials or a name. Features 6 card slots, a bill compartment, and a coin pocket. Perfect gift for birthdays or anniversaries. Available in brown and black.',
    status: 'Approved',
    priority: 'High',
    outputScore: 92,
  },
  {
    id: 'lrq_004',
    createdAt: '2024-07-25T16:00:00Z',
    updatedAt: '2024-07-26T09:00:00Z',
    productName: 'Minimalist Gold Dainty Ring',
    productCategory: 'Jewelry',
    targetKeywords: ['gold ring', 'dainty jewelry', 'stackable ring', 'minimalist', 'everyday wear'],
    sourceMaterial:
      'Delicate 14k gold-plated ring, perfect for stacking or wearing alone. Hypoallergenic and tarnish-resistant. Available in sizes 5-9. A timeless addition to any jewelry collection.',
    status: 'Spark Generated',
    priority: 'Medium',
    outputScore: 85,
  },
  {
    id: 'lrq_005',
    createdAt: '2024-07-24T10:00:00Z',
    updatedAt: '2024-07-25T14:30:00Z',
    productName: 'Hand-knitted Baby Beanie - Organic Cotton',
    productCategory: 'Baby & Kids',
    targetKeywords: ['baby beanie', 'organic cotton', 'hand knitted', 'newborn gift', 'eco friendly baby'],
    sourceMaterial:
      'Soft and cozy hand-knitted beanie for babies, made from 100% organic cotton. Perfect for newborns up to 6 months. Available in various pastel colors. A gentle and sustainable choice for baby wear.',
    status: 'Approved',
    priority: 'Medium',
    outputScore: 90,
  },
  {
    id: 'lrq_006',
    createdAt: '2024-07-23T18:00:00Z',
    updatedAt: '2024-07-24T11:00:00Z',
    productName: 'Vintage Style Ceramic Coffee Mug - 12oz',
    productCategory: 'Kitchen & Dining',
    targetKeywords: ['ceramic mug', 'vintage coffee mug', 'handmade pottery', 'gift for coffee lover', '12oz mug'],
    sourceMaterial:
      'Rustic 12oz ceramic coffee mug with a comfortable handle, featuring a unique speckled glaze. Each mug is individually crafted, ensuring no two are exactly alike. Microwave and dishwasher safe.',
    status: 'Exported',
    priority: 'Low',
    outputScore: 95,
  },
  {
    id: 'lrq_007',
    createdAt: '2024-07-22T09:00:00Z',
    updatedAt: '2024-07-22T10:00:00Z',
    productName: 'Custom Pet Portrait - Digital File',
    productCategory: 'Art & Collectibles',
    targetKeywords: ['pet portrait', 'custom artwork', 'dog lover gift', 'digital art', 'personalized pet'],
    sourceMaterial:
      'Unique hand-drawn digital pet portrait from your photo. Delivered as a high-resolution JPG/PNG file. Perfect for framing or printing. A cherished gift for pet owners. Turnaround time: 3-5 days.',
    status: 'Draft',
    priority: 'High',
  },
  {
    id: 'lrq_008',
    createdAt: '2024-07-21T14:00:00Z',
    updatedAt: '2024-07-21T15:30:00Z',
    productName: 'Herbal Infused Bath Salts - Lavender & Chamomile',
    productCategory: 'Health & Beauty',
    targetKeywords: ['bath salts', 'lavender bath', 'chamomile soak', 'relaxation gift', 'handmade bath'],
    sourceMaterial:
      'Relaxing blend of Epsom salts, pink Himalayan salt, dried lavender, and chamomile. Infused with essential oils to promote calm and relieve stress. Comes in an 8oz reusable jar. All-natural ingredients.',
    status: 'Pending Spark',
    priority: 'Medium',
  },
  {
    id: 'lrq_009',
    createdAt: '2024-07-20T11:20:00Z',
    updatedAt: '2024-07-20T17:00:00Z',
    productName: 'Handmade Clay Earrings - Terracotta Half Moon',
    productCategory: 'Jewelry',
    targetKeywords: ['clay earrings', 'handmade jewelry', 'terracotta earrings', 'boho earrings', 'lightweight earrings'],
    sourceMaterial:
      'Lightweight polymer clay earrings, featuring a rustic terracotta half-moon design with gold-plated studs. Hypoallergenic and comfortable for all-day wear. Each pair is uniquely crafted.',
    status: 'Review Needed',
    priority: 'High',
    outputScore: 78,
    notes: 'AI generated content, check for keyword stuffing.',
  },
  {
    id: 'lrq_010',
    createdAt: '2024-07-19T10:00:00Z',
    updatedAt: '2024-07-19T11:45:00Z',
    productName: 'Organic Beeswax Lip Balm - Set of 3',
    productCategory: 'Health & Beauty',
    targetKeywords: ['beeswax lip balm', 'organic lip balm', 'natural skincare', 'gift set', 'eco friendly'],
    sourceMaterial:
      'Set of three organic beeswax lip balms in natural flavors: peppermint, lavender, and unflavored. Made with nourishing oils and butters for lasting hydration. Cruelty-free and ethically sourced ingredients.',
    status: 'Archived',
    priority: 'Low',
    outputScore: 89,
    notes: 'Product discontinued.',
  },
];

// Navigation items for the sidebar
export type NavItem = {
  href: string;
  label: string;
  icon: LucideIcon;
};

export const navItems: readonly NavItem[] = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/dashboard/prompt-intake', label: 'Prompt Intake', icon: Wand2 },
  { href: '/dashboard/listing-queue', label: 'Listing Queue', icon: ListTodo },
  { href: '/dashboard/listing-export', label: 'Listing Export', icon: FileText },
  { href: '/dashboard/evaluation-reports', label: 'Evaluation Reports', icon: BarChart },
  { href: '/dashboard/settings', label: 'Settings', icon: Settings },
];