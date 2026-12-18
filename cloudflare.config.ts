import { bindings, defineConfig, triggers } from "cf/config";

// Worker config for @astrojs/cloudflare 15, converted from wrangler.jsonc with `cf migrate`.
// No accountId here: the repo is public. `cf` uses the logged-in account locally
// (or CLOUDFLARE_ACCOUNT_ID), and Workers Builds runs in the Worker's own account.
//
// Optional GetButters tracking: BUTTERS_API_KEY, BUTTERS_PROJECT_ID and PUBLIC_BUTTERS_KEY
// are Worker secrets (`bunx wrangler secret put <NAME>`), not declared here. Without them
// nothing is tracked.

export default defineConfig({
	worker: {
		name: "rser",
		compatibilityDate: "2026-02-24",
		compatibilityFlags: ["nodejs_compat"],
		entrypoint: "./src/worker.ts",
		observability: {
			enabled: true,
		},
		// Production domains. cf deploy attaches these as Custom Domains on the Worker.
		domains: ["rser.me", "www.rser.me"],
		// General maintenance cron: scheduled publishing and plugin cron jobs.
		triggers: [
			triggers.scheduled({
				schedule: "* * * * *",
			}),
		],
		env: {
			// Setup, passkeys, sitemaps and email links use this origin.
			EMDASH_SITE_URL: bindings.text("https://rser.me"),
			DB: bindings.d1({
				name: "rser",
			}),
			// Astro sessions (EmDash sign-in). The adapter would otherwise auto-provision a new
			// namespace; pin the one the Worker already uses so nobody is signed out.
			SESSION: bindings.kv({
				id: "a037762a42f04d549a7c0fd4a83534d4",
			}),
			MEDIA: bindings.r2({
				name: "rser-media",
			}),
			// Cloudflare Email Sending, used by the cloudflareEmail() plugin for form notifications.
			EMAIL: bindings.sendEmail({}),
			// Sandboxed plugins require Worker Loader, available on Workers paid plans. To enable:
			// LOADER: bindings.workerLoader(),
		},
	},
});
