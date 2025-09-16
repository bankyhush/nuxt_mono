import dotenv from "dotenv";
dotenv.config();

export default {
  schema: "./server/db/schema.ts",
  out: "./drizzle/migrations",
  dialect: "postgresql",
  url: process.env.DATABASE_URL, // <-- change this line
};
