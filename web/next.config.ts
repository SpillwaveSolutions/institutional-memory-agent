import path from "node:path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    root: path.join(__dirname, ".."),
    rules: {
      "*.css": {
        loaders: [{ loader: "@tailwindcss/turbopack", options: { base: __dirname } }],
        as: "*.css",
      },
    },
  },
  // The synthetic docs live at the repo root, shared with the Python scripts.
  outputFileTracingRoot: path.join(__dirname, ".."),
  outputFileTracingIncludes: {
    "/api/chat": ["../synthetic-data/**/*"],
  },
};

export default nextConfig;
