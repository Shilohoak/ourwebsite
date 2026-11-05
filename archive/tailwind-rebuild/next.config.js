/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    unoptimized: true,
  },
  async redirects() {
    return [
      {
        source: '/free-consult',
        destination: 'https://secure.helloalma.com/providers/chinwe-ojiyi/',
        permanent: false,
      },
    ];
  },
};

module.exports = nextConfig;
