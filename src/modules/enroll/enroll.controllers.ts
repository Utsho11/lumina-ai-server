import { Request, Response } from "express";
import { sendResponse } from "../../utils/sendResponse";
import { getAuth } from "@clerk/express";
import { enrollServices } from "./enroll.services";

const createEnroll = async (req: Request, res: Response) => {
  const result = await enrollServices.createEnrollIntoDB(req.body);

  sendResponse(res, {
    statusCode: 201,
    message: "Enroll created successfully",
    data: result,
  });
};

const getAllEnrolls = async (req: Request, res: Response) => {
  const { userId } = getAuth(req);

  const result = await enrollServices.getAllEnrollsFromDB(userId as string);

  sendResponse(res, {
    statusCode: 200,
    message: "Enrolls retrieved successfully",
    data: result,
  });
};

export const enrollControllers = {
  createEnroll,
  getAllEnrolls,
};
