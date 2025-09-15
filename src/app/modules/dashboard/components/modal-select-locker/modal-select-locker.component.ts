import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatDialogModule } from '@angular/material/dialog';
import { MatMenu, MatMenuModule } from "@angular/material/menu";
import { DashboardService } from '../../dashboard.service';
import { ILocker } from '../../dashboard.types';
import { take } from 'rxjs';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-modal-select-locker',
  standalone: true,
  imports: [
    MatDialogModule,
    MatButtonModule,
    MatMenuModule,
    RouterLink
  ],
  templateUrl: './modal-select-locker.component.html',
  styleUrl: './modal-select-locker.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ModalSelectLockerComponent {

  lockers = signal<ILocker[]>([])

  constructor(
    private _dashboardService: DashboardService
  ) {
    _dashboardService.getDashboardInfo().pipe(take(1)).subscribe((res) => {
      this.lockers.set(res.data.lockers)
    })
  }

}
