/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  allowedDevOrigins: ['10.0.0.32', 'localhost', '127.0.0.1'],
  devIndicators: false,
  async redirects() {
    return [
      // Shareable booking link; opens the walkthrough popup on the homepage.
      // Incoming query params (e.g. utm_source) are carried over.
      { source: "/book-a-walkthrough", destination: "/?book=walkthrough", permanent: false },
    ];
  },
};

export default nextConfig;
