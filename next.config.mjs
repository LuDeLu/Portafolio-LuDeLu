/** @type {import('next').NextConfig} */

/**
 * Dominios viejos o alternativos → 301 al canónico (lucasbaez.com.ar). Así
 * los buscadores consolidan toda la autoridad en una sola URL en vez de ver
 * contenido duplicado.
 */
const CANONICAL = "https://lucasbaez.com.ar";
const OLD_HOSTS = [
  "ludelu.dev",
  "www.ludelu.dev",
  "lucas.orionmkt.com.ar",
];

const nextConfig = {
  reactStrictMode: true,
  eslint: {
    ignoreDuringBuilds: true
  },
  async redirects() {
    return OLD_HOSTS.map((host) => ({
      source: "/:path*",
      has: [{ type: "host", value: host }],
      destination: `${CANONICAL}/:path*`,
      permanent: true,
    }));
  },
};

export default nextConfig;
