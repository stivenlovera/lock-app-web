import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MatSidenavModule } from '@angular/material/sidenav';
import { inizializeConfigApp } from '@app/layouts/layout.types';
import { MatMenuModule } from '@angular/material/menu';
import { AuthService } from '@app/modules/auth/auth.service';

@Component({
  selector: 'nav',
  standalone: true,
  imports: [
    RouterOutlet,
    MatToolbarModule,
    MatIconModule,
    MatButtonModule,
    MatInputModule,
    MatSidenavModule,
    MatMenuModule
  ],
  templateUrl: './nav.component.html',
  styleUrl: './nav.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,

})
export class NavComponent {
  hasBackdrop = signal<boolean>(false)
  app = inizializeConfigApp
  constructor(
    private _authService: AuthService,
    private _router: Router
  ) {

  }

  handlerClose() {
    if (!this.hasBackdrop()) {
      this.hasBackdrop.set(true)
    }
  }

  handlerCloseSession() {
    this._authService.deleteToken()
    this._router.navigate(['/login'])
  }
}
