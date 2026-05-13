import { Request, Response } from "express";
import { sendResponse } from "../../utils/sendResponse";
import { noteServices } from "./notes.services";
import { getAuth } from "@clerk/express";

const createNote = async (req: Request, res: Response) => {
  const result = await noteServices.createNoteIntoDB(req.body);

  sendResponse(res, {
    statusCode: 201,
    message: "Note created successfully",
    data: result,
  });
};

const getAllNotees = async (req: Request, res: Response) => {
  const { userId } = getAuth(req);
  const result = await noteServices.getAllNotesFromDB(userId as string);


  sendResponse(res, {
    statusCode: 200,
    message: "Notees retrieved successfully",
    data: result,
  });
};

const getSingleNote = async (req: Request, res: Response) => {
  const { id } = req.params;

  const result = await noteServices.getSingleNoteFromDB(id as string);

  sendResponse(res, {
    statusCode: 200,
    message: "Note retrieved successfully",
    data: result,
  });
};

const deleteNote = async (req: Request, res: Response) => {
  const { id } = req.params;

  const result = await noteServices.deleteNoteFromDB(id as string);

  sendResponse(res, {
    statusCode: 200,
    message: "Note deleted successfully",
    data: result,
  });
};

export const noteControllers = {
  createNote,
  getAllNotees,
  getSingleNote,
  deleteNote,
};