import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { MatIcon } from "@angular/material/icon";

@Component({
  selector: 'secction',
  standalone: true,
  imports: [MatIcon],
  templateUrl: './secction.component.html',
  styleUrl: './secction.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SecctionComponent {

  descripcion = input.required<string>()
}
