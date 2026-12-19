import { defineConfig, type Connect } from "vite";
import {
  readFileSync,
  writeFileSync,
  mkdirSync,
  existsSync,
  renameSync,
} from "node:fs";
import type { ConsumerFeedback } from "./src/model";
const folder = ".data";
const feedback: Connect.NextHandleFunction = (req, res) => {
  res.setHeader("Content-Type", "application/json");
  res.setHeader("Cache-Control", "no-store");
  const reply = (code: number, data: unknown = []) => {
    res.statusCode = code;
    res.end(JSON.stringify(data));
  };
  const room = req.url?.slice(1);
  if (!room || !/^[a-z0-9]{6,32}$/.test(room)) return reply(400);
  const path = folder + "/" + room + ".json";
  let raw = "";
  req.on("data", (data) => {
    if (raw.length < 4096) raw += data;
  });
  req.on("end", () => {
    try {
      const rows: ConsumerFeedback[] = existsSync(path)
        ? JSON.parse(readFileSync(path, "utf8"))
        : [];
      if (req.method === "GET") return reply(200, rows);
      if (
        req.method !== "POST" ||
        req.headers["content-type"] !== "application/json" ||
        raw.length > 4000
      )
        return reply(400);
      const { kind, id, variant, comment } = JSON.parse(raw);
      if (
        !["vote", "passport"].includes(kind) ||
        typeof id !== "string" ||
        id.length > 60 ||
        ![0, 1, 2].includes(variant) ||
        typeof comment !== "string" ||
        comment.length > 500
      )
        return reply(400);
      if (!rows.some((row) => row.id === id)) {
        if (rows.length >= 1000) return reply(409);
        rows.push({ id, kind, variant, comment });
        mkdirSync(folder, { recursive: true });
        writeFileSync(path + ".tmp", JSON.stringify(rows));
        renameSync(path + ".tmp", path);
      }
      reply(200, rows);
    } catch {
      reply(400);
    }
  });
};
export default defineConfig({
  plugins: [
    {
      name: "mochi-feedback",
      configureServer(server) {
        server.middlewares.use("/api/feedback", feedback);
      },
      configurePreviewServer(server) {
        server.middlewares.use("/api/feedback", feedback);
      },
    },
  ],
});
