export type QuizItem = {
  question: string;
  options: string[];
  answer: string;
};

export type TQuiz = {
  title: string;
  questions: QuizItem[];
  score?: number | null;
  totalQuestions: number;
  userId: string;
};
