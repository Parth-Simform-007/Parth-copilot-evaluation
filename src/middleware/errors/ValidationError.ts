/**
 * Custom error for validation failures (400)
 */
export class ValidationError extends Error {
  statusCode = 400;

  constructor(message: string = 'Validation failed') {
    super(message);
    this.name = 'ValidationError';
    Object.setPrototypeOf(this, ValidationError.prototype);
  }
}
