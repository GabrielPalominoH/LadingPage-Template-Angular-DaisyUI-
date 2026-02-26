import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { ServiceItem } from '../../../../core/models/landing.models';
import { SectionTitle } from '../../../../shared/ui/section-title/section-title';

@Component({
  selector: 'app-services-section',
  imports: [SectionTitle],
  templateUrl: './services-section.html',
  styleUrl: './services-section.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ServicesSection {
  services = input.required<readonly ServiceItem[]>();
}
