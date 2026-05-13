import { Schema, model, models } from "mongoose";

const quizItemSchema = new Schema(
  {
    question: {
      type: String,
      required: true,
      trim: true,
    },

    options: {
      type: [String],
      required: true,

      validate: {
        validator: function (value: string[]) {
          return value.length >= 2;
        },
        message: "At least 2 options are required",
      },
    },

    answer: {
      type: String,
      required: true,
      trim: true,
    },
  },
  {
    _id: false,
  },
);

const quizSchema = new Schema(
  {
    title: {
      type: String,
      default: "AI Generated Quiz",
    },

    questions: {
      type: [quizItemSchema],
      required: true,
    },

    score: {
      type: Number,
      default: null,
    },

    totalQuestions: {
      type: Number,
      required: true,
    },
    userId: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true,
  },
);

export const Quiz = models.Quiz || model("Quiz", quizSchema);
