import { ChangeDetectionStrategy, Component, OnInit, signal } from '@angular/core';
import { SecctionComponent } from "@app/shared/components/secction/secction.component";
import { DashboardService } from '../../dashboard.service';
import { lastValueFrom, take } from 'rxjs';
import { CardInfoProp, CardProp, initialStateCardInfo, initialStateListCardInfo, ListCardInfoProp } from '../../dashboard.types';
import { CardResumeComponent } from "../../components/card-resume/card-resume.component";
import { MatDialog } from '@angular/material/dialog';
import { ModalSelectLockerComponent } from '../../components/modal-select-locker/modal-select-locker.component';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [SecctionComponent, CardResumeComponent],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DashboardComponent implements OnInit {

  cardResume = signal<ListCardInfoProp>(initialStateListCardInfo)

  constructor(
    private _dashboardService: DashboardService,
    private _matDialog: MatDialog
  ) {
  }

  ngOnInit(): void {
    this._dashboardService.getDashboardInfo().pipe(take(1)).subscribe((res) => {
      initialStateListCardInfo.locker.quantity = res.data.lockers.length
      initialStateListCardInfo.user.quantity = res.data.users.length
      initialStateListCardInfo.movement.quantity = res.data.movements.length
      //console.log(initialStateListCardInfo)
      this.cardResume.set({ ...initialStateListCardInfo })
      console.log(this.cardResume())
    })
  }

  handlerNavigate(card: CardProp) {
    console.log(card)
    if (card.name === 'Departamentos') {

    }
    if (card.name === 'Lockers') {
      this.openDialogLocker()
    }
    if (card.name === 'Movimientos') {

    }
  }

  openDialogLocker() {
    const dialogRef = this._matDialog.open(ModalSelectLockerComponent, { width: '40%'});
    dialogRef.afterClosed().subscribe(result => {
      console.log(`Dialog result: ${result}`);
    });
  }
}
