/** @type {import('next').NextConfig} */
const nextConfig = {
    experimental: {
        appDir: true,
    },
    webpack: (config, { isServer }) => {
        // Ignore optional native dependencies in the client bundle
        if (!isServer) {
            config.resolve.fallback = {
                ...config.resolve.fallback,
                bufferutil: false,
                'utf-8-validate': false,
            };
        }
        return config;
    },
}

module.exports = nextConfig
