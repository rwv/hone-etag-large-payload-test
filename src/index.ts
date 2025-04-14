import { Hono } from "hono";
import { cache } from "hono/cache";
import { etag } from "hono/etag";

const app = new Hono();

app.use("*", etag({ weak: true }));
app.use(
  "*",
  cache({
    cacheName: "hone-etag-large-payload-test",
    cacheControl: "max-age=3600",
  })
);

// Generate a payload of the given size
function generatePayload(size: number) {
  // Create a base string that will be repeated
  const baseStr = "0123456789";
  // Calculate how many times to repeat to reach desired size
  const repetitions = Math.ceil(size / baseStr.length);
  // Use repeat() for fast string multiplication and slice to exact size
  return baseStr.repeat(repetitions);
}

app.get("/", (c) => {
  const payload = generatePayload(10000000);
  return c.text(payload);
});

export default app;
