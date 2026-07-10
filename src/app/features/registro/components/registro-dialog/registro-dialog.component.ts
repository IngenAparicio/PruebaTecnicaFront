import { Component, computed, inject } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { Registro, RegistroPayload } from '../../models/registro.model';

export interface RegistroDialogData {
  registro?: Registro;
}

@Component({
  selector: 'app-registro-dialog',
  imports: [
    ReactiveFormsModule,
    MatButtonModule,
    MatCheckboxModule,
    MatDatepickerModule,
    MatDialogModule,
    MatFormFieldModule,
    MatIconModule,
    MatInputModule
  ],
  templateUrl: './registro-dialog.component.html',
  styleUrl: './registro-dialog.component.scss'
})
export class RegistroDialogComponent {
  private readonly dialogRef = inject(MatDialogRef<RegistroDialogComponent, RegistroPayload>);
  private readonly formBuilder = inject(NonNullableFormBuilder);
  readonly data = inject<RegistroDialogData>(MAT_DIALOG_DATA);

  readonly isEditMode = computed(() => Boolean(this.data.registro));
  readonly title = computed(() => (this.isEditMode() ? 'Editar registro' : 'Nuevo registro'));

  readonly form = this.formBuilder.group({
    documentoPaciente: [this.data.registro?.documentoPaciente ?? '', [Validators.required]],
    codigoDiagnostico: [this.data.registro?.codigoDiagnostico ?? '', [Validators.required]],
    fechaAtencion: [this.data.registro?.fechaAtencion ?? new Date(), [Validators.required]],    
    requiereAuditoria: [this.data.registro?.requiereAuditoria ?? false]
  });

  cancel(): void {
    this.dialogRef.close();
  }

  save(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const payload: RegistroPayload = {
      ...this.form.getRawValue(),
      idAtencion: this.data.registro?.idAtencion
    };

    this.dialogRef.close(payload);
  }

  hasError(controlName: keyof typeof this.form.controls): boolean {
    const control = this.form.controls[controlName];
    return control.invalid && (control.dirty || control.touched);
  }
}
