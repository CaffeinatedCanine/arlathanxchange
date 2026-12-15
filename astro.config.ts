// @ts-check

import { defineConfig } from "astro/config";
import icon from "astro-icon";
import metaTags from "astro-meta-tags";
import react from "@astrojs/react";
import robotsTxt from "astro-robots-txt";
import starlight from "@astrojs/starlight";
import starlightImageZoom from "starlight-image-zoom";
import starlightLinksValidator from "starlight-links-validator";
import starlightThemeFlexoki from "starlight-theme-flexoki";
import tailwindcss from "@tailwindcss/vite";

// https://astro.build/config
export default defineConfig({
  site: "https://arlathanxchange.neocities.org",

  integrations: [
    metaTags(),
    starlight({
      plugins: [
        starlightImageZoom(),
        starlightLinksValidator(),
        starlightThemeFlexoki({ accentColor: "green" }),
      ],
      title: "Arlathan eXchange",
      favicon: "/favicon.svg",
      customCss: ["./src/assets/styles/global.css"],
      logo: {
        src: "/public/favicon.svg",
      },
      pagefind: false,
      social: [
        {
          icon: "blueSky",
          label: "BlueSky",
          href: "https://bsky.app/profile/arlathanxchange.bsky.social",
        },
        {
          icon: "discord",
          label: "Discord",
          href: "https://discord.gg/F73NDYMeGC",
        },
      ],
      components: {
        Footer: "./src/components/Footer.astro",
        SocialIcons: "./src/components/SocialLinks.astro",
      },
      sidebar: [
        {
          label: "Info",
          items: [{ autogenerate: { directory: "info" } }],
        },
        {
          label: "Tutorials",
          // Autogenerate links for the 'constellations' directory.
          items: [{ autogenerate: { directory: "tutorials" } }],
        },
        {
          label: "Exchange Links",
          items: [
            {
              label: "AO3 Tag Set",
              link: "https://archiveofourown.org/tag_sets/28181",
              badge: { text: "New", variant: "success" },
            },
            {
              label: "AutoAO3App: Tag Set",
              link: "https://autoao3app.firebaseapp.com/#/arlathanxchange2026/tagset",
              badge: { text: "New", variant: "success" },
            },
            {
              label: "Nominations Spreadsheet",
              link: "https://docs.google.com/spreadsheets/d/1QdrYxar34Js8qe3z-Otf0EMm1L0lDyz4F6diM-aKWKA/edit?gid=815088230#gid=815088230",
              badge: { text: "New", variant: "success" },
            },
            // {
            //   label: "Sign-Ups",
            //   link: "https://archiveofourown.org/collections/arlathanxchange2026/signups/new",
            //   badge: { text: "New", variant: "success" },
            // },
            {
              label: "AutoAO3App: Requests",
              link: "https://autoao3app.fandom.tools/#/arlathanxchange2026/all",
              badge: { text: "New", variant: "success" },
            },
            {
              label: "Treatless List",
              link: "https://docs.google.com/spreadsheets/d/1KgMGDhCEpSdCxd4Atl-OPfyUQNlV4HRXCArBsK28878/edit?usp=sharing",
              badge: { text: "New", variant: "success" },
            },
            // {
            //   label: "Extension Request",
            //   link: "https://archiveofourown.org/collections/arlathanxchange2024/profile",
            //   badge: { text: "New", variant: "success" },
            // },
            {
              label: "2026 Collection",
              link: "https://archiveofourown.org/collections/arlathanxchange2026/profile",
              badge: { text: "New", variant: "success" },
            },
            {
              label: "2025 Collection",
              link: "https://archiveofourown.org/collections/arlathanxchange2025/profile",
            },
            {
              label: "2024 Collection",
              link: "https://archiveofourown.org/collections/arlathanxchange2024/profile",
            },
            {
              label: "2023 Collection",
              link: "https://archiveofourown.org/collections/arlathanxchange2023/profile",
            },
            {
              label: "2022 Collection",
              link: "https://archiveofourown.org/collections/arlathanxchange2022",
            },
            {
              label: "Parent Collection",
              link: "https://archiveofourown.org/collections/arlathanxchange/profile",
              badge: { text: "All Works", variant: "tip" },
            },
          ],
        },
      ],
    }),
    robotsTxt({
      policy: [
        {
          userAgent: "*",
          disallow: ["/search", "/_astro/"],
          crawlDelay: 5,
        },
        {
          userAgent: "Googlebot",
          allow: "/",
          disallow: ["/_astro/"],
          crawlDelay: 5,
        },
        {
          userAgent: "CCBot",
          disallow: "/",
        },
        {
          userAgent: "GPTBot",
          disallow: "/",
        },
        {
          userAgent: "ChatGPT-User",
          disallow: "/",
        },
        {
          userAgent: "Slurp",
          crawlDelay: 30,
        },
      ],
    }),
    icon(),
    react(),
  ],

  vite: {
    plugins: [tailwindcss()],
  },
});
