const ContentSecurityPolicy = `
  default-src 'self' https://www.brave-cat.com;
  script-src 'self' 'unsafe-inline' 'unsafe-eval' https://www.googletagmanager.com https://analytics.ahrefs.com https://static.hj.contentsquare.net;
  connect-src 'self' https://www.google-analytics.com https://www.googletagmanager.com;
  style-src 'self' 'unsafe-inline';
  img-src * blob: data:;
  media-src 'none';
  frame-ancestors 'self';
`;

const nextConfig = {
  reactStrictMode: false,
  output: "standalone",
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "*.googleusercontent.com",
        port: "",
        pathname: "**",
      },
    ],
  },
  async headers() {
    return [
      {
        source: "/(.*)", // ใช้กับทุกเส้นทาง
        headers: [
          {
            key: "Content-Security-Policy",
            value: ContentSecurityPolicy.replace(/\n/g, ""), // เอา newline ออกเพื่อไม่ให้เกิดปัญหา
          },
          {
            key: "X-Frame-Options",
            value: "SAMEORIGIN",
          },
          {
            key: "Cross-Origin-Resource-Policy",
            value: "same-origin",
          },
        ],
      },
      {
        source: "/(.*)", // ใช้กับทุกหน้า
        headers: [
          {
            key: "Content-Security-Policy",
            value:
              "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://www.googletagmanager.com https://analytics.ahrefs.com https://static.hj.contentsquare.net https://t.contentsquare.net;",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
