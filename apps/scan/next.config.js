/** @type {import('next').NextConfig} */
const nextConfig = {
    transpilePackages: ["@adgate/ui", "@adgate/api-client", "@adgate/types"],
    output: "export",
};

module.exports = nextConfig;
