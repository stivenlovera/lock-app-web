import { ChangeDetectionStrategy, Component, effect, Input, input, output, signal } from '@angular/core';
import { CardProp, initialStateCardProp } from '../../dashboard.types';
import { Router } from '@angular/router';

@Component({
  selector: 'card-resume',
  standalone: true,
  imports: [],
  templateUrl: './card-resume.component.html',
  styleUrl: './card-resume.component.css',
})
export class CardResumeComponent {
  @Input() card: CardProp = initialStateCardProp
  onchange = output<CardProp>()

  constructor() {
  }

  handlerNavigate(card: CardProp) {
    this.onchange.emit(card)
  }
}
