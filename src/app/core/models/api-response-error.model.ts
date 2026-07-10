export class ApiResponseError extends Error {
  constructor(
    message: string,
    readonly statusCode: number,
    readonly successProcess: boolean,
    readonly successData: boolean
  ) {
    super(message);
    this.name = 'ApiResponseError';
  }
}
