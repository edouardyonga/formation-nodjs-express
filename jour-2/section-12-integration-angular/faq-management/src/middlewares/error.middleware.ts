import { Request, Response, NextFunction } from "express";

export class HttpError extends Error {
  statusCode: number;

  constructor(statusCode: number, message: string) {
    super(message);
    this.statusCode = statusCode;
  }
}

export function notFoundMiddleware(req: Request, _res: Response, next: NextFunction): void {
  next(new HttpError(404, `Route ${req.method} ${req.originalUrl} non trouvée.`));
}

export function errorMiddleware(
  err: Error,
  _req: Request,
  res: Response,
  _next: NextFunction
): void {
  // Cas fréquent : JSON malformé envoyé dans le body d'un POST / PUT
  if (err instanceof SyntaxError && "status" in err) {
    res.status(400).json({
      error: true,
      statusCode: 400,
      message: "Le corps de la requête contient un JSON invalide.",
    });
    return;
  }

  if (err instanceof HttpError) {
    res.status(err.statusCode).json({
      error: true,
      statusCode: err.statusCode,
      message: err.message,
    });
    return;
  }

  console.error("[ERREUR SERVEUR]", err);
  res.status(500).json({
    error: true,
    statusCode: 500,
    message: "Erreur interne du serveur.",
  });
}
