/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // The IV page lives at /IV; this lets /iv work too.
  async rewrites() {
    return [{ source: '/iv', destination: '/IV' }]
  },
}

module.exports = nextConfig
