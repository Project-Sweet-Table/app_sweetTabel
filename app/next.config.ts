import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
<<<<<<< HEAD
  images: {
    unoptimized: true,
  },
=======
>>>>>>> c1b542117fb477c969e65c61060ba25f87a122b8
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
