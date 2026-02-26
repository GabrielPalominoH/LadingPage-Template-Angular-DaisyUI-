import { NgOptimizedImage } from '@angular/common';
import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { IntegrationContent } from '../../../../core/models/landing.models';
import { SectionTitle } from '../../../../shared/ui/section-title/section-title';

@Component({
  selector: 'app-integrations-section',
  imports: [NgOptimizedImage, SectionTitle],
  templateUrl: './integrations-section.html',
  styleUrl: './integrations-section.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class IntegrationsSection {
  content = input.required<IntegrationContent>();
}
