const { execFileSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const APP_DIR = path.join(__dirname, 'src', 'app');

// Real "last changed" date for every page file, read once from git history.
// Returns a Map of "src/app/.../page.js" -> ISO date. If git is unavailable,
// the Map is empty and pages simply get no <lastmod> (better than a fake date).
function loadGitDates() {
  const dates = new Map();
  try {
    // Call git directly (no shell), so quoting works the same on Windows and Linux.
    const run = (...args) =>
      execFileSync('git', args, { cwd: __dirname, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'], maxBuffer: 64 * 1024 * 1024 });
    const root = run('rev-parse', '--show-toplevel').trim();
    const appRel = path.relative(root, APP_DIR).split(path.sep).join('/');

    // In a shallow clone, the oldest fetched commit looks like it "changed" every
    // file it contains, so its date is not trustworthy. Remember those commits.
    const shallowFile = run('rev-parse', '--git-path', 'shallow').trim();
    const shallowPath = path.isAbsolute(shallowFile) ? shallowFile : path.join(__dirname, shallowFile);
    const boundary = new Set(
      fs.existsSync(shallowPath) ? fs.readFileSync(shallowPath, 'utf8').split(/\s+/).filter(Boolean) : []
    );

    // Newest commits come first, so the first time a file appears is its latest change.
    const log = run('log', '--format=@%H %cI', '--name-only', '--', appRel);
    let hash = '';
    let date = '';
    for (const line of log.split('\n')) {
      if (line.startsWith('@')) {
        [hash, date] = line.slice(1).split(' ');
      } else if (line && !dates.has(line)) {
        dates.set(line, boundary.has(hash) ? null : new Date(date).toISOString());
      }
    }
    // Store keys relative to the project folder (same as page file lookups below).
    const projectRel = path.relative(root, __dirname).split(path.sep).join('/');
    if (projectRel) {
      const prefixed = new Map();
      for (const [file, d] of dates) {
        if (file.startsWith(projectRel + '/')) prefixed.set(file.slice(projectRel.length + 1), d);
      }
      return prefixed;
    }
  } catch {
    console.warn('[next-sitemap] git history not available; <lastmod> will be omitted.');
  }
  return dates;
}

const gitDates = loadGitDates();

// "/blog/some-post" -> real last-changed date of src/app/blog/some-post/page.js, or undefined.
function lastModFor(routePath) {
  const segments = decodeURIComponent(routePath).split('/').filter(Boolean);
  for (const ext of ['js', 'jsx', 'ts', 'tsx']) {
    const file = ['src', 'app', ...segments, `page.${ext}`].join('/');
    if (gitDates.get(file)) return gitDates.get(file);
  }
  return undefined; // new/uncommitted page or unknown date: leave <lastmod> out
}

/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: 'https://www.crescenticdigital.com', // Always include www
  generateRobotsTxt: true, // robots.txt bhi generate hoga
  sitemapSize: 5000, // split if huge site
  changefreq: 'weekly', // bots ko signal for update frequency
  priority: 0.8, // default page priority
  exclude: ['/secret-page', '/success'], // sensitive pages ko exclude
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
      // Each page's real last-changed date from git; omitted when unknown.
      lastmod: lastModFor(path),
    };
  },
};
