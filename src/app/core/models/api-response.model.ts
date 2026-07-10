export interface ApiResponse<T> {
  SuccessProcess?: boolean;
  SuccessData?: boolean;
  Data?: T;
  Message?: string;
  StatusCode?: number;
  successProcess?: boolean;
  successData?: boolean;
  data?: T;
  message?: string;
  statusCode?: number;
}

export interface NormalizedApiResponse<T> {
  successProcess: boolean;
  successData: boolean;
  data: T;
  message: string;
  statusCode: number;
}
