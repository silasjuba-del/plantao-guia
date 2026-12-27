import { createServer } from "node:http";
import { readFileSync, existsSync, statSync } from "node:fs";
import { extname, join, normalize } from "node:path";
import { fileURLToPath } from "node:url";
import { catalogPayload } from "./catalog.mjs";

const dir = fileURLToPath(new URL(".", import.meta.url));
const port = Number(process.env.PROTOTYPE_PORT || 8090);
const host = "0.0.0.0";

const types = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
};

function send(res, status, body, type) {
  res.writeHead(status, {
    "content-type": type,
    "cache-control": "no-store",
  });
  res.end(body);
}

function safeFile(urlPath) {
  const decoded = decodeURIComponent(urlPath.split("?")[0] || "/");
  const relative = decoded === "/" ? "/index.html" : decoded;
  const resolved = normalize(join(dir, relative));
  if (!resolved.startsWith(dir)) return null;
  return resolved;
}

const server = createServer((req, res) => {
  const url = req.url || "/";
  if ((url.split("?")[0] || "") === "/favicon.ico") {
    res.writeHead(204);
    res.end();
    return;
  }
  if (url.split("?")[0] === "/catalog.json") {
    send(res, 200, JSON.stringify(catalogPayload()), "application/json; charset=utf-8");
    return;
  }

  const file = safeFile(url);
  if (!file || !existsSync(file) || !statSync(file).isFile()) {
    send(res, 404, "Não encontrado", "text/plain; charset=utf-8");
    return;
  }

  const type = types[extname(file)] || "application/octet-stream";
  send(res, 200, readFileSync(file), type);
});

server.listen(port, host, () => {
  const payload = catalogPayload();
  console.log(
    `Protótipo do plantão em http://127.0.0.1:${port}/ · ${payload.total} fichas · app atual intacto`,
  );
});
