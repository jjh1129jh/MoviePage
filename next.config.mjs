/** @type {import('next').NextConfig} */
const nextConfig = {
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          {
            key: 'Permissions-Policy',
            value: 'picture-in-picture=(self "https://www.youtube.com")',
          },
        ],
      },
    ];
  },
};

export default nextConfig;
