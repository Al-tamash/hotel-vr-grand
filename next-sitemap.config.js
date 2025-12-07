/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: process.env.SITE_URL || 'https://hotelvrgrand.com',
  generateRobotsTxt: true,
  generateIndexSitemap: false,
  // Exclude API routes and private pages
  exclude: ['/api/*', '/404'],
  // Robots.txt options
  robotsTxtOptions: {
    policies: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/api/'],
      },
    ],
  },
};
