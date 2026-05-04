/** @type {import('next').NextConfig} */
const nextConfig = {
  // Static export for GitHub Pages.
  output: 'export',

  // Site is at https://mateosandoval10.github.io/spokane-activations/
  basePath: '/spokane-activations',
  assetPrefix: '/spokane-activations/',

  typescript: {
    ignoreBuildErrors: true,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  images: {
    unoptimized: true,
  },
  trailingSlash: true,
}

export default nextConfig
