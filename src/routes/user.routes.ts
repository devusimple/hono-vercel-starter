import { Hono } from "hono";
import { MOCK_DB } from "../db/mock.js";

const userApp = new Hono();

userApp.get("/", (c) => {
  return c.json({ data: MOCK_DB.profiles });
});

export default userApp;
