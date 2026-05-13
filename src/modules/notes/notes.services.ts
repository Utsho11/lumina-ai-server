import { Note, type TNote } from "./notes.models";

const createNoteIntoDB = async (payload: TNote) => {
  const result = await Note.create(payload);
  return result;
};

const getAllNotesFromDB = async (userId: string) => {
  const result = await Note.find({ userId });
  return result;
};

const getSingleNoteFromDB = async (id: string) => {
  const result = await Note.findById(id);
  return result;
};

const deleteNoteFromDB = async (id: string) => {
  const result = await Note.findByIdAndDelete(id);
  return result;
};

export const noteServices = {
  createNoteIntoDB,
  getAllNotesFromDB,
  getSingleNoteFromDB,
  deleteNoteFromDB,
};
