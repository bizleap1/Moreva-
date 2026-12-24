/** @type {import('next').NextConfig} */
const nextConfig = {
  // hides the round "N" Next.js badge that only shows while running "npm run dev"
  devIndicators: false,
  async redirects() {
    return [
      { source: "/collections/:slug(all|bundles|moringa-powder|moringa-tablets)", destination: "/collections/products", permanent: false },
      { source: "/pages/explore-moreva", destination: "/", permanent: false },
      { source: "/policies/privacy-policy", destination: "/privacy-policy", permanent: false },
      { source: "/policies/terms-of-service", destination: "/terms-and-conditions", permanent: false },
      { source: "/policies/shipping-policy", destination: "/shipping-policy", permanent: false },
      { source: "/policies/refund-policy", destination: "/refund-policy", permanent: false },
      { source: "/blogs/:path*", destination: "/pages/information-corner", permanent: false },
    ];
  },
};

export default nextConfig;
