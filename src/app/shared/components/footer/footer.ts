import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { LandingDataService } from '../../../core/services/landing-data.service';

@Component({
  selector: 'app-footer',
  imports: [],
  templateUrl: './footer.html',
  styleUrl: './footer.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Footer {
  private readonly landingDataService = inject(LandingDataService);

  protected readonly brandName = this.landingDataService.brandName;
  protected readonly links = this.landingDataService.footerLinks;
  protected readonly currentYear = new Date().getFullYear();
}
