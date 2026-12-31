import { paymentSearch } from "./search-index.js";
import { defineUserConfig } from "vuepress";
import { viteBundler } from "@vuepress/bundler-vite";
import { defaultTheme } from "@vuepress/theme-default";
import { searchPlugin } from "@vuepress/plugin-search";
import site from "../site.json";

const { title, description } = site;

const base = process.env.PAYMENT_BASE;
const folder = "/" + process.env.PAYMENT_ID + "-reader/";
const guide = Object.entries({
  "": "Start here",
  installation: "Installation",
  credentials: "Get credentials",
  gateway: "Gateway and test mode",
  readers: "Manage readers",
  outlets: "Outlet payments",
  register: "Cashier setup",
  checkout: "Take a payment",
  recovery: "Recover a payment",
  troubleshooting: "Troubleshooting and FAQ",
}).map(([page, text]) => ({
  text: site.labels?.[page] ?? text,
  link: folder + (page ? page + ".html" : ""),
}));
const changes = { text: "Changelog", link: "/changelog.html" };
export default defineUserConfig({
  base,
  title,
  description,
  lang: "en-US",
  bundler: viteBundler(),
  head: [
    ["meta", { name: "application-name", content: title }],
    ["meta", { name: "author", content: "Webkul" }],
    ["link", { rel: "icon", type: "image/png", href: base + "pos.png" }],
    ["link", { rel: "manifest", href: base + "manifest.webmanifest" }],
    [
      "link",
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap",
      },
    ],
  ],
  theme: defaultTheme({
    logo: "/pos.png",
    lastUpdated: false,
    contributors: false,
    navbar: [
      changes,
      { text: "Guide", children: guide },
      {
        text: "POS Guide",
        link: "https://wpdoc.webkul.com/pos-for-woocommerce/",
      },
      { text: "Support", link: "https://webkul.com/contacts/" },
    ],
    sidebar: [...guide, changes],
    sidebarDepth: 0,
    themePlugins: { backToTop: false, mediumZoom: false },
  }),
  plugins: [
    paymentSearch,
    searchPlugin({
      hotKeys: [],
      maxSuggestions: 7,
      getExtraFields: (page) => page.frontmatter.keywords || [],
    }),
  ],
});
