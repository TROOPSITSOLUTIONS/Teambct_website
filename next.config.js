const legacy = require('./legacy-redirects.json');

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async redirects() {
    return [
      { source: '/index.html', destination: '/', permanent: true },
      { source: '/about.html', destination: '/about', permanent: true },
      { source: '/our-service.html', destination: '/services', permanent: true },
      { source: '/our-courses.html', destination: '/services', permanent: true },
      { source: '/knowledge-center.html', destination: '/tools', permanent: true },
      { source: '/FAQs.html', destination: '/#faq', permanent: true },
      { source: '/privacy-policy.html', destination: '/privacy', permanent: true },
      { source: '/TermsConditions.html', destination: '/terms', permanent: true },
      ...legacy,
    ];
  },
};
module.exports = nextConfig;
