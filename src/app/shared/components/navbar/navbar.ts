import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { LandingDataService } from '../../../core/services/landing-data.service';

@Component({
  selector: 'app-navbar',
  imports: [],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Navbar {
  private readonly landingDataService = inject(LandingDataService);

  protected readonly brandName = this.landingDataService.brandName;
  protected readonly navItems = this.landingDataService.navigation;
}
