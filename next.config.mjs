/** @type {import('next').NextConfig} */
const nextConfig = {
  // Statische export: `npm run build` maakt een map `out/` voor shared hosting.
  output: "export",
  // Beeldoptimalisatie vereist een Node.js-server; bij een export uitzetten.
  images: { unoptimized: true },
};

export default nextConfig;
