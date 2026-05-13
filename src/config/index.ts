import dotenv from "dotenv";

dotenv.config();

export default {
  port: process.env.PORT || 5000,
  database_url: process.env.DATABASE_URL as string,
  client_url: process.env.CLIENT_URL as string,
  gemini_api_key: process.env.GEMINI_API_KEY as string,
  admin_email: process.env.ADMIN_EMAIL as string,
};