/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: false,
  swcMinify: true,
  trailingSlash: true,
  // basePath: "",
  // exportPathMap: async function (
  //   _defaultPathMap,
  //   { dev, dir, outDir, distDir, buildId }
  // ) {
  //   return {
  //     "/": { page: "/" },
  //     "/#about": { page: "/" },
  //     "/#ourProduct": { page: "/" },
  //     "/#contactPage": { page: "/" },

  //   };
  // },
}

module.exports = nextConfig
