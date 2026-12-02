import { Building2, Rocket, Sparkles, Wallet, type LucideIcon } from 'lucide-react';

export interface PricingFeature {
  name: string;
  included: boolean;
}

export interface PricingPlan {
  id: 'budget' | 'starter' | 'professional' | 'enterprise';
  icon: LucideIcon;
  name: string;
  price: { monthly: number; annual: number };
  period: string;
  subtitle: string;
  featured: boolean;
  gradient: string;
  features: PricingFeature[];
  cta: string;
  ctaLink: string;
  badge?: string;
  priceLabel?: string;
  maxUsers: number;
  storageGB: number;
  miraUnitsPerUser: number | null;
}

export interface PricingFaq {
  question: string;
  answer: string;
}

export const pricingPlans: PricingPlan[] = [
  {
    id: 'budget',
    icon: Wallet,
    name: 'Budget',
    price: { monthly: 99, annual: 79 },
    period: '/user/month',
    subtitle: 'The daily essentials, without juggling separate tools',
    maxUsers: 50,
    storageGB: 5,
    miraUnitsPerUser: 0,
    featured: false,
    gradient: 'from-emerald-500 to-teal-500',
    features: [
      { name: 'Up to 50 users', included: true },
      { name: '5 GB shared company storage', included: true },
      { name: 'GPS attendance tracking', included: true },
      { name: 'Leave management', included: true },
      { name: 'Mobile app access', included: true },
      { name: 'Basic operational reports', included: true },
      { name: 'Team chat', included: true },
      { name: 'Projects & task coordination', included: true },
      { name: 'Expense management', included: true },
      { name: 'Employee records & onboarding', included: true },
      { name: 'Documents, policies & announcements', included: true },
      { name: 'MIRA workflow support', included: false },
    ],
    cta: 'Start Free Trial',
    ctaLink: '/get-started',
  },
  {
    id: 'starter',
    icon: Sparkles,
    name: 'Starter',
    price: { monthly: 280, annual: 224 },
    period: '/user/month',
    subtitle: 'Core operations, connected teams and everyday Mira help',
    maxUsers: 100,
    storageGB: 10,
    miraUnitsPerUser: 100,
    featured: false,
    gradient: 'from-blue-500 to-cyan-500',
    features: [
      { name: 'Up to 100 users', included: true },
      { name: '10 GB shared company storage', included: true },
      { name: 'Everything in Budget', included: true },
      { name: 'Mail & meetings', included: true },
      { name: 'Shared whiteboard', included: true },
      { name: 'Asset management & ideas', included: true },
      { name: 'Advanced operational reports', included: true },
      { name: 'MIRA: 100 units/user/month', included: true },
      { name: 'Payroll & recruitment workflows', included: false },
      { name: 'Geofencing & productivity insights', included: false },
    ],
    cta: 'Start Free Trial',
    ctaLink: '/get-started',
  },
  {
    id: 'professional',
    icon: Rocket,
    name: 'Professional',
    badge: 'Most Popular',
    price: { monthly: 380, annual: 304 },
    period: '/user/month',
    subtitle: 'Full productivity utility with MIRA and deeper visibility',
    maxUsers: 200,
    storageGB: 50,
    miraUnitsPerUser: 100,
    featured: true,
    gradient: 'from-purple-500 to-pink-500',
    features: [
      { name: 'Up to 200 users', included: true },
      { name: '50 GB shared company storage', included: true },
      { name: 'Everything in Starter', included: true },
      { name: 'GPS & geofencing', included: true },
      { name: 'Payroll & recruitment workflows', included: true },
      { name: 'Productivity insights & live users', included: true },
      { name: 'Goals & performance', included: true },
      { name: 'Helpdesk & full HRMS workflow suite', included: true },
      { name: 'MIRA: 100 units/user/month', included: true },
      { name: 'Priority support', included: true },
    ],
    cta: 'Start Free Trial',
    ctaLink: '/get-started',
  },
  {
    id: 'enterprise',
    icon: Building2,
    name: 'Enterprise',
    price: { monthly: 0, annual: 0 },
    priceLabel: 'Custom',
    period: '',
    subtitle: 'Deployment flexibility, integrations, and strategic control',
    maxUsers: 500,
    storageGB: 100,
    miraUnitsPerUser: null,
    featured: false,
    gradient: 'from-orange-500 to-red-500',
    features: [
      { name: 'Up to 500 users', included: true },
      { name: '100 GB shared company storage', included: true },
      { name: 'Professional feature set', included: true },
      { name: 'Custom integrations & API access', included: true },
      { name: 'Custom domain & advanced controls', included: true },
      { name: 'Strategic AI tools', included: true },
      { name: 'MIRA allocation agreed in your quote', included: true },
      { name: 'Bespoke limits through a Custom plan', included: true },
      { name: 'Priority support', included: true },
    ],
    cta: 'Contact Sales',
    ctaLink: '/contact',
  },
];

export const pricingTerms = 'Prices are per user per month. Annual prices are monthly equivalents billed annually. Storage is shared across the company, not allocated per user. Mira allowances are per user, reset each UTC month and do not roll over. A Mira unit is a billable turn, not a raw model token. Enterprise Mira usage requires an agreed allocation. User roles and permissions still apply.';

export const pricingFaqs: PricingFaq[] = [
  {
    question: 'Is there a free trial?',
    answer: 'Yes. Request a guided trial before choosing a paid plan. The Trial plan supports up to 25 users, 1 GB of shared storage and 50 Mira units per user per month. Your trial dates and access are confirmed during setup.',
  },
  {
    question: 'Can I change plans anytime?',
    answer: 'Contact the Talio team to change your subscription. The new plan determines your features, active-user cap, storage cap and Mira allowance. Downgrading does not delete your records or files, but new users and uploads are blocked if you are above the new cap. Any billing adjustment is confirmed with you, not assumed.',
  },
  {
    question: 'What happens when I reach a limit?',
    answer: 'You cannot add more active users or upload files beyond your company cap. When a user uses their monthly Mira allowance, further billable turns are blocked until the next UTC month or an agreed allocation change. There are no automatic overage purchases. Existing Mira usage is retained when your plan changes.',
  },
  {
    question: 'Can we agree a different feature set or capacity?',
    answer: 'Yes. A Custom subscription lets the Talio team configure your agreed features, active-user limit, shared storage and monthly Mira allowance. Enterprise supports up to 500 users and 100 GB as standard, with its Mira allocation set explicitly. Confirm any bespoke capacity and pricing in your quote.',
  },
  {
    question: 'What payment methods do you accept?',
    answer: 'We accept all major credit cards, UPI, bank transfers, and invoice payments for enterprise plans.',
  },
  {
    question: 'Is my data secure?',
    answer: 'Yes. Talio uses encrypted infrastructure, role-based access, and controlled operational data flows to protect customer information.',
  },
];
