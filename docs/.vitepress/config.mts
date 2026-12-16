import { defineConfig } from 'vitepress'
import { gitbookSidebar } from './data/gitbook'

// https://vitepress.dev/reference/site-config
export default defineConfig({
  lang: 'en-US',
  title: "Logic's Site",
  description: "A Knowledge Site",
  lastUpdated: true,
  cleanUrls: true,
  ignoreDeadLinks: true,
  // Agent guidance, not site pages
  srcExclude: ['**/AGENTS.md'],

  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/logic-site.svg' }],
    ['link', { rel: 'icon', type: 'image/png', href: '/logic-site.png' }],
    ['link', { rel: 'preconnect', href: 'https://fonts.googleapis.com' }],
    ['link', { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' }],
    ['link', { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&display=swap' }]
  ],

  // markdown headers level config
  markdown: {
    theme: {
      light: 'github-light',
      dark: 'github-dark'
    },
    headers: {
      level: [2, 3, 4] // show h2, h3, h4
    },
    config: (md) => {
      // Prevent Vue template interpolation in inline code.
      // Without this, {{ }} patterns (e.g. GitHub Actions ${{ github.ref }})
      // in backtick-quoted code within tables/text cause SSR build failures.
      // Fenced code blocks are already handled by VitePress's built-in v-pre.
      md.renderer.rules.code_inline = (tokens, idx, options, env, self) => {
        const token = tokens[idx]
        return `<code v-pre>${md.utils.escapeHtml(token.content)}</code>`
      }
    }
  },

  // theme config
  themeConfig: {
    // outline: show h2, h3, h4 in right TOC
    outline: {
      level: [2, 3, 4],
      label: 'On this page'
    },

    logo: { src: '/logic-site.svg', width: 24, height: 24 },
    socialLinks: [
      { icon: 'github', link: 'https://github.com/logic3579/logic3579.github.io' }
    ],
    footer: {
      message: 'Powered by VitePress & Vue',
      copyright: 'Copyright © 2025-present Logic'
    },

    search: {
      provider: 'algolia',
      options: {
        // account: logic3579@duck.com
        appId: 'DV059DHAUJ',
        apiKey: '1f4946de04485cd13ef66d172cd148a8',
        indexName: 'yakir'
      }
    },

    // https://vitepress.dev/reference/default-theme-config
    nav: [
      { text: 'Home', link: '/' },
      { text: 'Gitbook', link: '/gitbook/README' },
      { text: 'About', link: '/about/README' }
    ],

    sidebar: {
      '/gitbook/': gitbookSidebar,
      '/about/': [
        {
          text: 'About',
          items: [
            { text: 'Overview', link: '/about/README' },
          ]
        }
      ]
    },
  }
})
