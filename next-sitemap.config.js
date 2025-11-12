/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: 'https://www.crescenticdigital.com', // Always include www
  generateRobotsTxt: true, // robots.txt bhi generate hoga
  sitemapSize: 5000, // split if huge site
  changefreq: 'weekly', // bots ko signal for update frequency
  priority: 0.8, // default page priority
  exclude: ['/secret-page'], // sensitive pages ko exclude
  robotsTxtOptions: {
    policies: [
      {
        userAgent: '*',
        allow: '/', // allow crawling of all public pages
        crawlDelay: 1, // 1-second delay between requests
      },
    ],
    // Agar aap future me server-sitemap add karna chahen, wahan add kar sakte ho
    additionalSitemaps: [],
  },
  transform: async (config, path) => {
    const loc = `https://www.crescenticdigital.com${path}`;
    const priority = path === '/' ? 1.0 : 0.8; // Homepage highest priority

    return {
      loc,
      changefreq: config.changefreq,
      priority,
      lastmod: new Date().toISOString(), // bots ko latest update dikhe
    };
  },
};
