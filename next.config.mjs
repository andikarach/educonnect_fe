/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: ["https://be-nyewavilla.naraspace.my.id"],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.pexels.com",
      },
      {
        protocol: "https",
        hostname: "www.kindpng.com",
      },
      {
        protocol: "https",
        hostname: "be-nyewavilla.naraspace.my.id",
      },
    ],
  },
};

export default nextConfig;
