import { Request, Response, NextFunction } from "express";

// Erreur HTTP simple associant un code de statut (400, 404, etc.) et un message
export class HttpError extends Error {
  statusCode: number;

  constructor(statusCode: number, message: string) {
    super(message);
    this.statusCode = statusCode;
  }
}

// Middleware 404 : exécuté si aucune route précédente n'a répondu
export function notFoundMiddleware(req: Request, _res: Response, next: NextFunction): void {
  next(new HttpError(404, `Route ${req.method} ${req.originalUrl} non trouvée.`));
}

// Middleware centralisé d'erreurs (reconnu par Express grâce à ses 4 paramètres)
export function errorMiddleware(
  err: Error,
  _req: Request,
  res: Response,
  _next: NextFunction
): void {
  if (err instanceof HttpError) {
    res.status(err.statusCode).json({
      message: err.message,
    });
    return;
  }

  console.error("[ERREUR SERVEUR]", err);
  res.status(500).json({
    message: "Erreur interne du serveur.",
  });
}
