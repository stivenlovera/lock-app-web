import { ChangeDetectionStrategy, Component, OnInit, signal } from '@angular/core';
import { ILocker, initializeStateResumelocker, initialStateSelected, inizializeStateLocker, ResumelockerProp, SelectedProp, sizeDoor } from '../../locker.types';
import { DiagramLockerComponent } from "../../components/diagram-locker/diagram-locker.component";
import { SeccionDataTableComponent } from "@app/shared/components/seccion-data-table/seccion-data-table.component";
import { DatatableLockerComponent } from "../../components/datatable-locker/datatable-locker.component";
import { SecctionComponent } from "@app/shared/components/secction/secction.component";
import { DetailDoorComponent } from "../../components/detail-door/detail-door.component";
import { LockerService } from '../../locker.service';
import { ActivatedRoute } from '@angular/router';
import { take } from 'rxjs';
import { DetailLockerComponent } from "../../components/detail-locker/detail-locker.component";
import { ResumenLockerComponent } from "../../components/resumen-locker/resumen-locker.component";

@Component({
  selector: 'locker-status',
  standalone: true,
  imports: [DiagramLockerComponent, SeccionDataTableComponent, DatatableLockerComponent, SecctionComponent, DetailDoorComponent, DetailLockerComponent, ResumenLockerComponent],
  templateUrl: './locker-status.component.html',
  styleUrl: './locker-status.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LockerStatusComponent implements OnInit {

  locker = signal<ILocker>(inizializeStateLocker)
  selected = signal<SelectedProp>(initialStateSelected)
  resume = signal<ResumelockerProp>(initializeStateResumelocker)
  lockerId: number | null = null;

  constructor(
    private _serviceLocker: LockerService,
    private _route: ActivatedRoute
  ) {

  }

  ngOnInit(): void {
    console.log('init')
    this.lockerId = parseInt(this._route.snapshot.paramMap.get('id')!);
    this._serviceLocker.getLockerStatus(this.lockerId).pipe(take(1)).subscribe(
      (res) => {
        console.log(res.data)
        this.locker.set(res.data)
        this.getResumenLocker()
      }
    )
  }

  handlerSeleted(event: SelectedProp) {
    this.selected.set(event)
  }

  getResumenLocker() {
    const available = this.locker().doors.filter(door => door.state === 1).length
    const noAvailable = this.locker().doors.filter(door => door.state === 0).length
    const total = this.locker().doors.length
    this.resume.set({
      available: available,
      NoAvailable: noAvailable,
      total: total
    })
  }

}
