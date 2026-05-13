import { clerkClient, getAuth } from "@clerk/express";
import type { NextFunction, Request, Response } from "express";

export const adminGuard = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const { userId } = getAuth(req);

  if (!userId) {
    return res.status(401).json({
      message: "Unauthorized",
    });
  }

  const user = await clerkClient.users.getUser(userId);

  const role = user.publicMetadata.role;

  if (role !== "admin") {
    return res.status(403).json({
      message: "Forbidden",
    });
  }

  next();
};
