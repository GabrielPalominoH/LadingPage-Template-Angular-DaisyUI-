import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { CtaContent } from '../../../../core/models/landing.models';

@Component({
  selector: 'app-cta-section',
  imports: [],
  templateUrl: './cta-section.html',
  styleUrl: './cta-section.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CtaSection {
  content = input.required<CtaContent>();
}
