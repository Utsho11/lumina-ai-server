import { catchAsync } from "../../utils/catchAsync";
import { sendResponse } from "../../utils/sendResponse";
import { AIServices } from "./ai.service";

const generateSummary = catchAsync(async (req, res) => {
  const { note } = req.body;

  if (!note) {
    throw new Error("Note is required");
  }

  const result = await AIServices.generateSummary(note);

  sendResponse(res, {
    statusCode: 200,
    message: "Summary generated successfully",
    data: result,
  });
});

const generateQuiz = catchAsync(async (req, res) => {
  const { note } = req.body;

  if (!note) {
    throw new Error("Note is required");
  }

  const result = await AIServices.generateQuiz(note);

  sendResponse(res, {
    statusCode: 200,
    message: "Quiz generated successfully",
    data: result,
  });
});

export const AIControllers = {
  generateSummary,
  generateQuiz,
};