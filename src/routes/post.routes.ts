import { Hono } from "hono";
import { MOCK_DB } from "../db/mock.js";

const postApp = new Hono();

postApp.get("/", (c) => {
  return c.json({ data: MOCK_DB.posts });
});

export default postApp;
