import { Enroll, type TEnroll } from "./enroll.models";

const createEnrollIntoDB = async (payload: TEnroll) => {
  const isEnrolled = await Enroll.findOne({
    userId: payload.userId,
    courseId: payload.courseId,
  });
  if (isEnrolled) {
    throw new Error("User is already enrolled in this course.");
  }
  const result = await Enroll.create(payload);
  return result;
};

const getAllEnrollsFromDB = async (userId: string) => {
  const result = await Enroll.find({ userId }).populate("courseId");
  return result;
};



export const enrollServices = {
  createEnrollIntoDB,
  getAllEnrollsFromDB,
};
