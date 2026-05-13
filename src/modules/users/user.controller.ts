import { catchAsync } from "../../utils/catchAsync";
import { sendResponse } from "../../utils/sendResponse";
import { UserServices } from "./user.service";

const syncUser = catchAsync(async (req, res) => {
  const result = await UserServices.syncUser(req.body);

  sendResponse(res, {
    statusCode: 200,
    message: "User synced successfully",
    data: result,
  });
});

export const UserControllers = {
  syncUser,
};