import { Hono } from "npm:hono@4.9.10";
import { serveStatic } from "npm:hono@4.9.10/deno";
import { marked } from "npm:marked@16.3.0";
import matter from "npm:gray-matter@4.0.3";

const app = new Hono();

app.get("/index.css", serveStatic({ path: "./index.css" }));

app.get("/", async (c) => {
  const md = await Deno.readTextFile("./index.md");
  const { data, content } = matter(md);
  const html = await marked(content);

  return c.html(`
    <!DOCTYPE html>
    <html>
      <head>
        <title>${data.title}</title>
        <link rel="stylesheet" href="/index.css">
      </head>
      <body>
        ${html}
      </body>
    </html>
  `);
});

export default app;
