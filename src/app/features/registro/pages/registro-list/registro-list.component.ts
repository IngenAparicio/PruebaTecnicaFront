import { DatePipe } from '@angular/common';
import { Component, OnInit, inject, signal } from '@angular/core';
import { finalize, switchMap, take } from 'rxjs';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatTableModule } from '@angular/material/table';
import { ApiResponseError } from '../../../../core/models/api-response-error.model';
import { ConfirmDialogComponent } from '../../components/confirm-dialog/confirm-dialog.component';
import {
  RegistroDialogComponent,
  RegistroDialogData
} from '../../components/registro-dialog/registro-dialog.component';
import { Registro, RegistroPayload } from '../../models/registro.model';
import { RegistroService } from '../../services/registro.service';

@Component({
  selector: 'app-registro-list',
  imports: [
    DatePipe,
    MatButtonModule,
    MatDialogModule,
    MatIconModule,
    MatProgressSpinnerModule,
    MatSnackBarModule,
    MatTableModule
  ],
  templateUrl: './registro-list.component.html',
  styleUrl: './registro-list.component.scss'
})
export class RegistroListComponent implements OnInit {
  private readonly dialog = inject(MatDialog);
  private readonly registroService = inject(RegistroService);
  private readonly snackBar = inject(MatSnackBar);

  readonly registros = signal<Registro[]>([]);
  readonly isLoading = signal(false);
  readonly displayedColumns = [
    'DocumentoPaciente',
    'CodigoDiagnostico',
    'fecha',    
    'requiereAuditoria',
    'acciones'
  ];

  ngOnInit(): void {
    this.loadRegistros();
  }

  openCreateDialog(): void {
    this.openRegistroDialog().subscribe((payload) => {
      if (!payload) {
        return;
      }

      this.registroService.crear(payload).subscribe(() => {
        this.showSuccess('Registro creado correctamente.');
        this.loadRegistros();
      }, (error: unknown) => {
        this.showError(error);
      });
    });
  }

  openEditDialog(registro: Registro): void {
    this.openRegistroDialog({ registro }).subscribe((payload) => {
      if (!payload) {
        return;
      }

      this.registroService.actualizar(payload).subscribe(() => {
        this.showSuccess('Registro actualizado correctamente.');
        this.loadRegistros();
      }, (error: unknown) => {
        this.showError(error);
      });
    });
  }

  deleteRegistro(registro: Registro): void {
    this.dialog
      .open(ConfirmDialogComponent, {
        width: '420px'
      })
      .afterClosed()
      .pipe(
        take(1),
        switchMap((confirmed: boolean | undefined) =>
          confirmed ? this.registroService.eliminar(registro.idAtencion) : []
        )
      )
      .subscribe(() => {
        this.showSuccess('Registro eliminado correctamente.');
        this.loadRegistros();
      }, (error: unknown) => {
        this.showError(error);
      });
  }

  private loadRegistros(): void {
    this.isLoading.set(true);

    this.registroService
      .obtenerTodos()
      .pipe(finalize(() => this.isLoading.set(false)))
      .subscribe((registros) => this.registros.set(registros), (error: unknown) => {
        this.showError(error);
      });
  }

  private openRegistroDialog(data: RegistroDialogData = {}) {
    return this.dialog
      .open<RegistroDialogComponent, RegistroDialogData, RegistroPayload>(RegistroDialogComponent, {
        data,
        width: '720px',
        maxWidth: '94vw',
        autoFocus: 'first-tabbable'
      })
      .afterClosed()
      .pipe(take(1));
  }

  private showSuccess(message: string): void {
    this.snackBar.open(message, 'Cerrar', {
      duration: 3000,
      horizontalPosition: 'end',
      verticalPosition: 'top'
    });
  }
  private showError(error: unknown): void {
    const message =
      error instanceof ApiResponseError
        ? error.message
        : 'Ocurrió un error al comunicarse con el servidor.';

    this.snackBar.open(message, 'Cerrar', {
      duration: 5000,
      horizontalPosition: 'end',
      verticalPosition: 'top',
      panelClass: 'error-snackbar'
    });
  }
}
