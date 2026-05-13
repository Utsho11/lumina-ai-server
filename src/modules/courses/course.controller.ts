import { Request, Response } from "express";
import { sendResponse } from "../../utils/sendResponse";
import { CourseServices } from "./course.service";
import { getAuth } from "@clerk/express";

const createCourse = async (req: Request, res: Response) => {
  const result = await CourseServices.createCourseIntoDB(req.body);

  sendResponse(res, {
    statusCode: 201,
    message: "Course created successfully",
    data: result,
  });
};

const getAllCourses = async (req: Request, res: Response) => {
  const result = await CourseServices.getAllCoursesFromDB();

  sendResponse(res, {
    statusCode: 200,
    message: "Courses retrieved successfully",
    data: result,
  });
};

const getSingleCourse = async (req: Request, res: Response) => {
  const { id } = req.params;
  const { userId } = getAuth(req);

  const result = await CourseServices.getSingleCourseFromDB(
    id as string,
    userId as string,
  );

  sendResponse(res, {
    statusCode: 200,
    message: "Course retrieved successfully",
    data: result,
  });
};

const deleteCourse = async (req: Request, res: Response) => {
  const { id } = req.params;

  const result = await CourseServices.deleteCourseFromDB(id as string);

  sendResponse(res, {
    statusCode: 200,
    message: "Course deleted successfully",
    data: result,
  });
};

export const CourseControllers = {
  createCourse,
  getAllCourses,
  getSingleCourse,
  deleteCourse,
};
