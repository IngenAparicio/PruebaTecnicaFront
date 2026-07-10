import { Registro } from "./registro.model";

export interface ResponseData <T> {
  SuccessProcess: boolean;
  SuccessData: boolean;
  Message: string;
  StatusCode: number;  
  data: T;
}

