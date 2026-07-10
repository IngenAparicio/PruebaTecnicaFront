import { Injectable, inject } from '@angular/core';
import { Observable, map, tap } from 'rxjs';
import { ApiService } from '../../../core/services/api.service';
import { Registro, RegistroPayload } from '../models/registro.model';
import { ResponseData } from '../models/response.model';

@Injectable({ providedIn: 'root' })
export class RegistroService {
  private readonly apiService = inject(ApiService);
  private readonly controller = 'atenciones';

  obtenerTodos(): Observable<Registro[]> {
  return this.apiService
    .get<ResponseData<Registro[]>>(this.controller, 'auditoria')
    .pipe(
      tap(response => console.log(response)),
      map(response =>
        response.data.map(registro => this.normalizeRegistro(registro))
      )
    );
}

  obtenerUno(id: number): Observable<Registro> {
    return this.apiService
      .get<Registro>(this.controller, 'Detalle', { id })
      .pipe(map((registro) => this.normalizeRegistro(registro)));
  }

  crear(registro: RegistroPayload): Observable<Registro> {
    return this.apiService
      .post<Registro, RegistroPayload>(this.controller, 'Crear', registro)
      .pipe(map((created) => this.normalizeRegistro(created)));
  }

  actualizar(registro: RegistroPayload): Observable<Registro> {
    return this.apiService
      .put<Registro, RegistroPayload>(this.controller, 'Actualizar', registro)
      .pipe(map((updated) => this.normalizeRegistro(updated)));
  }

  eliminar(id: number): Observable<void> {
    return this.apiService.delete<void>(this.controller, 'Eliminar', { id });
  }

  private normalizeRegistro(registro: Registro): Registro {
    return {
      ...registro,
      fechaAtencion: new Date(registro.fechaAtencion)      
    };
  }
}
