import { Hono } from "hono";
import { MOCK_DB } from "../db/mock.js";

const bookApp = new Hono();

bookApp.get("/", (c) => {
  return c.json({ data: MOCK_DB.books });
});

export default bookApp;
