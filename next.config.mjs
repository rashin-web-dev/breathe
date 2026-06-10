/** @type {import('next').NextConfig} */
const nextConfig = {
     webpack: (config, { isServer }) => {
         
        config.module.rules.push({
      test: /\.svg$/,
      use: [
          {
            loader: 'file-loader',
            options: {
              esModule: false,
            },
          },
        ],
      
      use: ['@svgr/webpack'],
    });

    return config;
    },

 swcMinify: true,
    productionBrowserSourceMaps: false,
    devIndicators: {
        buildActivity: false,
    }, experimental: {
         instrumentationHook: true,
        // webpackBuildWorker: true,
        serverSourceMaps: false,
        esmExternals: false
    },
    reactStrictMode: false,
};

export default nextConfig;
