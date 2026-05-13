import { Request, Response } from "express";
import { sendResponse } from "../../utils/sendResponse";
import { QuizServices } from "./quizes.services";
import { getAuth } from "@clerk/express";

const createQuiz = async (req: Request, res: Response) => {
  const result = await QuizServices.createQuizIntoDB(req.body);

  sendResponse(res, {
    statusCode: 201,
    message: "Quiz created successfully",
    data: result,
  });
};

const getAllQuizes = async (req: Request, res: Response) => {
  const { userId } = getAuth(req);
  const result = await QuizServices.getAllQuizsFromDB(userId as string);

  sendResponse(res, {
    statusCode: 200,
    message: "Quizes retrieved successfully",
    data: result,
  });
};

const getSingleQuiz = async (req: Request, res: Response) => {
  const { id } = req.params;

  const result = await QuizServices.getSingleQuizFromDB(id as string);

  sendResponse(res, {
    statusCode: 200,
    message: "Quiz retrieved successfully",
    data: result,
  });
};

const deleteQuiz = async (req: Request, res: Response) => {
  const { id } = req.params;

  const result = await QuizServices.deleteQuizFromDB(id as string);

  sendResponse(res, {
    statusCode: 200,
    message: "Quiz deleted successfully",
    data: result,
  });
};

export const QuizControllers = {
  createQuiz,
  getAllQuizes,
  getSingleQuiz,
  deleteQuiz,
};
