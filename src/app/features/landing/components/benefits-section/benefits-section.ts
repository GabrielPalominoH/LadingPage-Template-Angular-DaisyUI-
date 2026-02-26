import { NgOptimizedImage } from '@angular/common';
import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { BenefitContent } from '../../../../core/models/landing.models';
import { SectionTitle } from '../../../../shared/ui/section-title/section-title';

@Component({
  selector: 'app-benefits-section',
  imports: [NgOptimizedImage, SectionTitle],
  templateUrl: './benefits-section.html',
  styleUrl: './benefits-section.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BenefitsSection {
  content = input.required<BenefitContent>();
}
