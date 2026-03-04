module.exports = {
    output: 'export',  // Static export for CloudFront
    compress: true,
    minify: true,
    images: {
        unoptimized: true,  // No Image Optimization API
    },
    reactStrictMode: true,
};
