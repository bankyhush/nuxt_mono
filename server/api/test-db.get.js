// server/api/test-db.get.js

import { db } from "~/server/database";

export default defineEventHandler(async () => {
  try {
    // Simple query: get count of users
    const result = await db.query.user.count();

    return {
      success: true,
      message: `Database connected! User count: ${result}`,
    };
  } catch (error) {
    return {
      success: false,
      message: "Failed to connect to database",
      error: error.message,
    };
  }
});
