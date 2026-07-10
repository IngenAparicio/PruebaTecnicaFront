export interface Registro {
  idAtencion: number;
  documentoPaciente: string;
  codigoDiagnostico: string;
  fechaAtencion: Date;  
  requiereAuditoria: boolean;
}


export type RegistroPayload = Omit<Registro, 'idAtencion'> & Partial<Pick<Registro, 'idAtencion'>>;
