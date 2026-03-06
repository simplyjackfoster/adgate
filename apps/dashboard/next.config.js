/** @type {import('next').NextConfig} */
const nextConfig = {
    transpilePackages: ["@adgate/ui", "@adgate/api-client", "@adgate/types", "@adgate/auth"],
    output: "export",
};

module.exports = nextConfig;
