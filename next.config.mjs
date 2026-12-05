const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  basePath,
  allowedDevOrigins: ["192.168.1.13", "localhost"],
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
