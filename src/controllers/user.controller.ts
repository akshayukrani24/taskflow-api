import { Request, Response } from "express";

export const getProfile = async (
  req: Request,
  res: Response
): Promise<void> => {
  res.status(200).json({
    success: true,
    message: "Protected profile route accessed successfully",
    data: {
      user: (req as any).user,
    },
  });
};