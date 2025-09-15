import { ChangeDetectionStrategy, Component, signal, ViewEncapsulation } from '@angular/core';
import { MatPaginatorIntl, MatPaginatorModule, PageEvent } from "@angular/material/paginator";
import { MatSort, MatSortModule } from '@angular/material/sort';
import { MatTooltipModule } from '@angular/material/tooltip';
import { IDataTableMovement, inizializeDataTable } from '../../movement.types';
import { initialPagination, IPagination, PaginateTraslate } from '@app/shared/paginator.traslate';
import { MatIcon } from "@angular/material/icon";
import { MatButtonModule } from '@angular/material/button';
import { MatCard, MatCardContent } from "@angular/material/card";
import { MatFormField, MatLabel } from "@angular/material/form-field";
import { MatInputModule } from '@angular/material/input';
import { SecctionComponent } from "@app/shared/components/secction/secction.component";

@Component({
  selector: 'list-movement',
  standalone: true,
  imports: [
    MatSortModule,
    MatPaginatorModule,
    MatButtonModule,
    MatInputModule,
    SecctionComponent
],
  templateUrl: './list-movement.component.html',
  styleUrl: './list-movement.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  providers: [{ provide: MatPaginatorIntl, useClass: PaginateTraslate }]
})
export class ListMovementComponent {
handlerNavigate() {
throw new Error('Method not implemented.');
}
  handlePageEvent($event: PageEvent) {
    throw new Error('Method not implemented.');
  }

  dataTableMovement = signal<IDataTableMovement[]>(inizializeDataTable)
  pagination = signal<IPagination>(initialPagination)
  constructor() {
    console.log('ListMovementComponent')
  }

  handleSorts() {
    throw new Error('Method not implemented.');
  }
}
