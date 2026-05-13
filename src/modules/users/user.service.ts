import config from "../../config";
import { User } from "./user.model";

const syncUser = async (payload: {
  clerkId: string;
  name: string;
  email: string;
  image?: string;
}) => {
  const existingUser = await User.findOne({ clerkId: payload.clerkId });

  if (existingUser) {
    return existingUser;
  }

  const role = payload.email === config.admin_email ? "admin" : "student";

  const user = await User.create({
    ...payload,
    role,
  });

  return user;
};

export const UserServices = {
  syncUser,
};