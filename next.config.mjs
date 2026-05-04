/** @type {import('next').NextConfig} */
const nextConfig = {
  // Static export for GitHub Pages.
  output: 'export',

  // If you decide NOT to use a custom domain and want the site at
  // https://mateosandoval10.github.io/spokane-activations/, uncomment these two lines:
  // basePath: '/spokane-activations',
  // assetPrefix: '/spokane-activations/',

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
