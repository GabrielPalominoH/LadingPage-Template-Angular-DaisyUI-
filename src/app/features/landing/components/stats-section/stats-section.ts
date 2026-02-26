import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { StatItem } from '../../../../core/models/landing.models';
import { SectionTitle } from '../../../../shared/ui/section-title/section-title';

@Component({
  selector: 'app-stats-section',
  imports: [SectionTitle],
  templateUrl: './stats-section.html',
  styleUrl: './stats-section.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StatsSection {
  stats = input.required<readonly StatItem[]>();
}
