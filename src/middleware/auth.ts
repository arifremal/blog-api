import type { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";

export interface AuthRequest extends Request {
  userId?: string;
}
export function requireAuth(
  req: AuthRequest,
  res: Response,
  next: NextFunction
) {
  try {
    const header = req.headers["authorization"];
    if (!header || !header.startsWith("Bearer")) {
      return res.status(401).json({ message: "unauthorized" });
    }

    const token = header.slice("Bearer".length);
    const secret = process.env["JWT_SECRETE"] as string;
    if (!secret)
      return res.status(500).json({ message: "internal server errorr" });
    const payload = jwt.verify(token, secret) as { userId: string };
    req.userId = payload.userId;
    next();
  } catch (error) {
    return res.status(401).json({ message: "invalid token" });
  }
}

export default requireAuth;
