import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { PricingPlan } from '../../../../core/models/landing.models';
import { SectionTitle } from '../../../../shared/ui/section-title/section-title';

@Component({
  selector: 'app-pricing-section',
  imports: [SectionTitle],
  templateUrl: './pricing-section.html',
  styleUrl: './pricing-section.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PricingSection {
  plans = input.required<readonly PricingPlan[]>();
}
