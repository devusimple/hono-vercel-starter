import { Hono } from "hono";
import bookApp from "./routes/book.routes.js";
import postApp from "./routes/post.routes.js";
import userApp from "./routes/user.routes.js";

const app = new Hono();

app.route("/api/books", bookApp);
app.route("/api/posts", postApp);
app.route("/api/users", userApp);

app.get("/", (c) => {
  return c.text("Hello from Hono!");
});

export default app;
