import { defineConfig } from 'vitepress'
const hostname = 'https://best-sugargoo-spreadsheet.com'
const siteName = "Best Sugargoo Spreadsheet"
const siteTitle = "Best Sugargoo Spreadsheet | Curated Picks: Under $20, Winter Heat & Summer Staples"
const siteDescription = "Hand-organised Sugargoo shortcuts: the best under-$20 finds, winter essentials, summer staples, sneakers and bags. Short lists, one click each, no endless scrolling."

// Canonical policy: root is "/", every other page has NO trailing slash
// (matches cleanUrls output, sitemap entries and Cloudflare Pages serving).
function pagePath(relativePath) {
  let p = relativePath
  if (p.endsWith('index.md')) p = p.slice(0, -8)
  else if (p.endsWith('.md')) p = p.slice(0, -3)
  if (p.endsWith('/')) p = p.slice(0, -1)
  return p ? '/' + p : '/'
}

export default defineConfig({
  title: siteTitle,
  titleTemplate: false,
  description: siteDescription,
  lang: 'en-US',
  cleanUrls: true,
  srcExclude: ['README.md'],
  head: [
    ['link', { rel: 'icon', type: 'image/png', href: '/favicon.png' }],
    ['link', { rel: 'apple-touch-icon', href: '/favicon.png' }],
    ['meta', { name: 'theme-color', content: '#ff6a00' }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:site_name', content: siteName }],
    ['meta', { property: 'og:image', content: `${hostname}/favicon.png` }],
    ['meta', { name: 'twitter:card', content: 'summary' }],
  ],
  transformHead({ pageData, title, description }) {
    if (pageData.isNotFound || pageData.relativePath === '404.md') return []
    const url = hostname + pagePath(pageData.relativePath)
    const desc = pageData.frontmatter.description || description || siteDescription
    return [
      ['link', { rel: 'canonical', href: url }],
      ['meta', { property: 'og:title', content: title }],
      ['meta', { property: 'og:description', content: desc }],
      ['meta', { property: 'og:url', content: url }],
      ['meta', { name: 'twitter:title', content: title }],
      ['meta', { name: 'twitter:description', content: desc }],
    ]
  },
  themeConfig: {
    logo: { src: '/favicon.png', alt: "Best Sugargoo Spreadsheet logo" },
    siteTitle: siteName,
    nav: [
      { text: "Home", link: "/" },
      { text: "Top Picks", link: "/#picks" },
      { text: "Under $20", link: "https://productsite-8wf.pages.dev/?view=styles&platform=sugargoo&price=under-20&utm_source=best_sugargoo&utm_medium=referral&utm_campaign=nav", target: '_blank', rel: 'nofollow sponsored noopener noreferrer' },
      { text: "Winter", link: "https://productsite-8wf.pages.dev/?view=styles&platform=sugargoo&season=winter&utm_source=best_sugargoo&utm_medium=referral&utm_campaign=nav", target: '_blank', rel: 'nofollow sponsored noopener noreferrer' },
      { text: "Summer", link: "https://productsite-8wf.pages.dev/?view=styles&platform=sugargoo&season=summer&utm_source=best_sugargoo&utm_medium=referral&utm_campaign=nav", target: '_blank', rel: 'nofollow sponsored noopener noreferrer' },
      { text: "All Finds", link: "https://productsite-8wf.pages.dev/?view=styles&platform=sugargoo&utm_source=best_sugargoo&utm_medium=referral&utm_campaign=nav", target: '_blank', rel: 'nofollow sponsored noopener noreferrer' },
      { text: "Guide", link: "/guide" },
      { text: "Discord", link: "https://discord.gg/jtc399kUQV", target: '_blank', rel: 'nofollow noopener noreferrer' },
      { text: "Privacy", link: "/privacy-policy" }
    ],
    sidebar: false,
    outline: false,
  },
  sitemap: { hostname },
})
