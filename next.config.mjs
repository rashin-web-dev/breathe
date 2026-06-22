/** @type {import('next').NextConfig} */
const nextConfig = {
  webpack: (config, { isServer }) => {
    config.module.rules.push({
      test: /\.svg$/,
      use: [
        {
          loader: "file-loader",
          options: {
            esModule: false,
          },
        },
      ],

      use: ["@svgr/webpack"],
    });

    return config;
  },

  images: {
    unoptimized: true,
  },
  devIndicators: {
    buildActivity: false,
  },
  experimental: {},
  turbopack: {},
  reactStrictMode: false,
};

export default nextConfig;
