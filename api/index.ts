import type { IncomingMessage, ServerResponse } from "node:http";

// @ts-expect-error - dist/server/server.js is a build artifact generated
// at build time and has no type declarations.
import handler from "../dist/server/server.js";

export default async function (req: IncomingMessage, res: ServerResponse) {
  const url = `https://${req.headers.host}${req.url}`;

  const headers = new Headers();
  for (const [key, value] of Object.entries(req.headers)) {
    if (value === undefined) continue;
    if (Array.isArray(value)) {
      for (const v of value) headers.append(key, v);
    } else {
      headers.set(key, value);
    }
  }

  const init: RequestInit = {
    method: req.method,
    headers,
  };

  if (req.method !== "GET" && req.method !== "HEAD") {
    init.body = req as unknown as ReadableStream;
    (init as { duplex?: string }).duplex = "half";
  }

  const request = new Request(url, init);
  const response: Response = await handler.fetch(request, {}, {});

  res.statusCode = response.status;
  response.headers.forEach((value, key) => {
    res.setHeader(key, value);
  });

  if (response.body) {
    const reader = response.body.getReader();
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      res.write(value);
    }
  }
  res.end();
}
