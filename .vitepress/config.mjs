import { defineConfig } from 'vitepress'
const hostname = 'https://best-sugargoo-spreadsheet.com'
const siteTitle = "Best Sugargoo Spreadsheet | Curated Picks: Under $20, Winter Heat & Summer Staples"
const siteDescription = "Hand-organised Sugargoo shortcuts: the best under-$20 finds, winter essentials, summer staples, sneakers and bags. Short lists, one click each, no endless scrolling."
export default defineConfig({
  title: siteTitle,
  description: siteDescription,
  lang: 'en-US',
  cleanUrls: 'with-subfolders',
  head: [
    ['link', { rel: 'icon', type: 'image/png', href: '/favicon.png' }],
    ['link', { rel: 'apple-touch-icon', href: '/favicon.png' }],
    ['meta', { name: 'theme-color', content: '#ff6a00' }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:title', content: siteTitle }],
    ['meta', { property: 'og:description', content: siteDescription }],
    ['meta', { property: 'og:url', content: hostname }],
    ['meta', { property: 'og:image', content: `${hostname}/favicon.png` }],
    ['meta', { name: 'twitter:card', content: 'summary' }],
    ['meta', { name: 'twitter:title', content: siteTitle }],
    ['meta', { name: 'twitter:description', content: siteDescription }],
  ],
  themeConfig: {
    logo: '/favicon.png',
    siteTitle: "Best Sugargoo Spreadsheet",
    nav: [
      { text: "Home", link: "/" },
      { text: "Top Picks", link: "/#picks" },
      { text: "Under $20", link: "https://productsite-8wf.pages.dev/?view=styles&platform=sugargoo&price=under-20" },
      { text: "Winter", link: "https://productsite-8wf.pages.dev/?view=styles&platform=sugargoo&season=winter" },
      { text: "Summer", link: "https://productsite-8wf.pages.dev/?view=styles&platform=sugargoo&season=summer" },
      { text: "All Finds", link: "https://productsite-8wf.pages.dev/?view=styles&platform=sugargoo" },
      { text: "Privacy", link: "/privacy-policy/" }
    ],
    sidebar: false,
    outline: false,
  },
  sitemap: { hostname },
})
