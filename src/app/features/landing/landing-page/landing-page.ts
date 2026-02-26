import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { LandingDataService } from '../../../core/services/landing-data.service';
import { BenefitsSection } from '../components/benefits-section/benefits-section';
import { CtaSection } from '../components/cta-section/cta-section';
import { HeroSection } from '../components/hero-section/hero-section';
import { IntegrationsSection } from '../components/integrations-section/integrations-section';
import { PricingSection } from '../components/pricing-section/pricing-section';
import { ServicesSection } from '../components/services-section/services-section';
import { StatsSection } from '../components/stats-section/stats-section';

@Component({
  selector: 'app-landing-page',
  imports: [
    HeroSection,
    StatsSection,
    ServicesSection,
    BenefitsSection,
    PricingSection,
    IntegrationsSection,
    CtaSection,
  ],
  templateUrl: './landing-page.html',
  styleUrl: './landing-page.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LandingPage {
  private readonly landingDataService = inject(LandingDataService);

  protected readonly hero = this.landingDataService.hero;
  protected readonly stats = this.landingDataService.stats;
  protected readonly services = this.landingDataService.services;
  protected readonly benefits = this.landingDataService.benefits;
  protected readonly pricing = this.landingDataService.pricing;
  protected readonly integrations = this.landingDataService.integrations;
  protected readonly cta = this.landingDataService.cta;
}
