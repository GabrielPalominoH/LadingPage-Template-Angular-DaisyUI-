import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { HeroContent } from '../../../../core/models/landing.models';

@Component({
  selector: 'app-hero-section',
  imports: [],
  templateUrl: './hero-section.html',
  styleUrl: './hero-section.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HeroSection {
  content = input.required<HeroContent>();
}
