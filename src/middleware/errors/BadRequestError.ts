/**
 * Custom error for bad requests (400)
 */
export class BadRequestError extends Error {
  statusCode = 400;

  constructor(message: string = 'Bad request') {
    super(message);
    this.name = 'BadRequestError';
    Object.setPrototypeOf(this, BadRequestError.prototype);
  }
}
