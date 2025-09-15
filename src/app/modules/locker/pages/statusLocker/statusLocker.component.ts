import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-status-locker',
  standalone: true,
  imports: [],
  templateUrl: './statusLocker.component.html',
  styleUrl: './statusLocker.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StatusLockerComponent { }
