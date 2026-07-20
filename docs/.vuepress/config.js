import { defineUserConfig } from 'vuepress'
import { viteBundler } from '@vuepress/bundler-vite'
import { defaultTheme } from '@vuepress/theme-default'

export default defineUserConfig({
  base: '/mp-vendor-attribute-manager-docs/',
  bundler: viteBundler(),
  theme: defaultTheme({
    logo: '/images/webkul-logo.png',
    navbar: [
      { text: 'Home', link: '/' }
    ],
    sidebar: [
      {
        text: 'Guide',
        children: [
          { text: 'Introduction', link: '/' },
          { text: 'Attribute Default Values', link: '/attribute-default-values.html' },
          { text: 'Read-only on Frontend', link: '/read-only-on-frontend.html' },
          { text: 'Frontend Page Visibility', link: '/frontend-page-visibility.html' },
          { text: 'Customer Grid Integration', link: '/customer-grid-integration.html' },
        ],
      },
    ],
  }),
  title: 'Marketplace Vendor Attribute Manager Docs',
  description: 'Magento 2 Marketplace Vendor Attribute Manager Documentation',
})
