import type { NextApiRequest, NextApiResponse } from "next";

// Embedded by the server build in next.config.mjs.
declare const __JS_API_MDX__: string;

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.query.doc !== "js_api") {
    return res.status(400).json({ message: "Invalid document requested" });
  }

  res.setHeader("Content-Type", "text/plain; charset=utf-8");
  res.setHeader(
    "Cache-Control",
    "public, max-age=3600, s-maxage=3600, stale-while-revalidate=86400"
  );
  res.status(200).send(__JS_API_MDX__);
}
