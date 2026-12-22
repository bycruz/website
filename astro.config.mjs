// @ts-check
import sitemap from "@astrojs/sitemap";
import { defineConfig } from "astro/config";

// https://astro.build/config
export default defineConfig({
	site: "https://bycruz.dev",
	integrations: [sitemap()],
	// The projects had a page of their own.
	redirects: { "/projects": "/#projects" },
	markdown: {
		shikiConfig: { themes: { light: "github-light", dark: "github-dark" } },
	},
});
