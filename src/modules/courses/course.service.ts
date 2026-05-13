import { Enroll } from "../enroll/enroll.models";
import type { TCourse } from "./course.interface";
import { Course } from "./course.model";

const createCourseIntoDB = async (payload: TCourse) => {
  const result = await Course.create(payload);
  return result;
};

const getAllCoursesFromDB = async () => {
  const result = await Course.find();

  return result;
};

const getSingleCourseFromDB = async (id: string, userId: string) => {
  const isEnrolled = await Enroll.findOne({ courseId: id, userId });
  const result = await Course.findById(id);

  if (!result) return null;

  const course = result.toObject();

  return {
    ...course,
    enrolled: isEnrolled ? isEnrolled.status : false,
  };
};

const deleteCourseFromDB = async (id: string) => {
  const result = await Course.findByIdAndDelete(id);
  return result;
};

export const CourseServices = {
  createCourseIntoDB,
  getAllCoursesFromDB,
  getSingleCourseFromDB,
  deleteCourseFromDB,
};
