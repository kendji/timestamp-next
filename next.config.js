/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    serverActions: true,
    serverComponentsExternalPackages: ['mongoose'] // MongoDB使用している場合
  },
  output: 'standalone',
  assetPrefix: process.env.NODE_ENV === 'production' ? '/_next/' : '',
  trailingSlash: true,

  // 以下を追加
  webpack: (config, { isServer }) => {
    config.resolve.alias['@'] = __dirname;
    config.resolve.alias['@/hooks'] = __dirname + '/hooks';
    return config;
  }
};

module.exports = nextConfig;