import type { TQuiz } from "./quizes.interfaces";
import { Quiz } from "./quizes.models";


const createQuizIntoDB = async (payload: TQuiz) => {
  const result = await Quiz.create(payload);
  return result;
};

const getAllQuizsFromDB = async (userId: string) => {
  const result = await Quiz.find({ userId });
  return result;
};

const getSingleQuizFromDB = async (id: string) => {
  const result = await Quiz.findById(id);
  return result;
};

const deleteQuizFromDB = async (id: string) => {
  const result = await Quiz.findByIdAndDelete(id);
  return result;
}

export const QuizServices = {
  createQuizIntoDB,
  getAllQuizsFromDB,
  getSingleQuizFromDB,
  deleteQuizFromDB,
};
