import express from "express";
import cors from "cors";
import config from "./config";
import router from "./routes";
import { globalErrorHandler } from "./middlewares/globalErrorHandler";
import { notFound } from "./middlewares/notFound";
import { clerkMiddleware } from "@clerk/express";

const app = express();

app.use(
  cors({
    origin: config.client_url,
    credentials: true,
  })
);

app.use(express.json());

app.get("/", (req, res) => {
  res.send({
    success: true,
    message: "Study AI server is running",
  });
});

app.use(clerkMiddleware());

app.use("/api", router);

app.use(notFound);
app.use(globalErrorHandler);

export default app;