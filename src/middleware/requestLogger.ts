import morgan from 'morgan';
import { Request, Response } from 'express';

/**
 * Custom Morgan token for execution time in milliseconds
 */
morgan.token('execution-time', (req: Request, res: Response): string => {
  const responseTime = res.getHeader('X-Response-Time');
  return responseTime ? `${responseTime}ms` : '0ms';
});

/**
 * Custom Morgan format matching the requirement:
 * [METHOD] /endpoint - Execution time: Xms
 */
const customFormat = '[:method] :url - Execution time: :response-time ms';

/**
 * Morgan middleware configured with custom format
 * Logs all incoming HTTP requests with method, URL, and execution time
 */
export const requestLogger = morgan(customFormat);

/**
 * Additional detailed format for development (optional)
 * Includes status code and content length
 */
export const detailedLogger = morgan(
  '[:method] :url :status :res[content-length] - :response-time ms'
);
