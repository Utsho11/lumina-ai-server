import { Response } from "express";

type TResponse<T> = {
  statusCode?: number;
  success?: boolean;
  message?: string;
  data?: T;
};

export const sendResponse = <T>(res: Response, data: TResponse<T>) => {
  res.status(data.statusCode || 200).json({
    success: data.success ?? true,
    message: data.message,
    data: data.data,
  });
};