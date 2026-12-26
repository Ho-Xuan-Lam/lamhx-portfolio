// GitHub Pages serves the site from /<repo>, so the workflow sets NEXT_PUBLIC_BASE_PATH.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  basePath,
  reactStrictMode: true,
};

export default nextConfig;
