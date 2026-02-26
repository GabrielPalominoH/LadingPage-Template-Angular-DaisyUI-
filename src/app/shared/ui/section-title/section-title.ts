import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'app-section-title',
  imports: [],
  templateUrl: './section-title.html',
  styleUrl: './section-title.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SectionTitle {
  eyebrow = input<string>('');
  title = input.required<string>();
  description = input<string>('');
  centered = input(false);
}
