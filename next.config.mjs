/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  output: "standalone",
  serverExternalPackages: [
    '@mikro-orm/core',
    '@mikro-orm/postgresql',
  ],
}

export default nextConfig
