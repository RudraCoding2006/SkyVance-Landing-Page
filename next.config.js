/** @type {import('next').NextConfig} */
const isGithubPages = process.env.GITHUB_PAGES === 'true'
const basePath =
  process.env.GITHUB_PAGES_BASE_PATH !== undefined
    ? process.env.GITHUB_PAGES_BASE_PATH
    : isGithubPages
      ? '/SkyVance-Landing-Page'
      : ''

const nextConfig = {
  swcMinify: true,
  ...(isGithubPages
    ? {
        output: 'export',
        ...(basePath ? { basePath } : {}),
        images: {
          unoptimized: true,
        },
      }
    : {}),
}

module.exports = nextConfig