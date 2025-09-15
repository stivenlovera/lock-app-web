import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'no-auth',
  standalone: true,
  imports: [RouterOutlet],
  templateUrl: './no-auth.component.html',
  styleUrl: './no-auth.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NoAuthComponent { }
