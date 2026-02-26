export interface ActionLink {
  label: string;
  href: string;
}

export interface NavItem extends ActionLink {}

export interface HeroContent {
  badge: string;
  headline: string;
  subtext: string;
  primaryAction: ActionLink;
  secondaryAction: ActionLink;
  socialProofValue: string;
  socialProofLabel: string;
}

export interface StatItem {
  label: string;
  value: string;
  description: string;
}

export interface ServiceItem {
  icon: string;
  title: string;
  description: string;
}

export interface BenefitContent {
  eyebrow: string;
  title: string;
  description: string;
  image: {
    src: string;
    alt: string;
  };
  items: readonly string[];
}

export interface PricingPlan {
  name: string;
  price: string;
  period: string;
  description: string;
  features: readonly string[];
  ctaLabel: string;
  highlighted: boolean;
  badge?: string;
}

export interface IntegrationContent {
  eyebrow: string;
  title: string;
  description: string;
  points: readonly string[];
  image: {
    src: string;
    alt: string;
  };
}

export interface CtaContent {
  title: string;
  supportingText: string;
  action: ActionLink;
}

export interface FooterLink extends ActionLink {}
