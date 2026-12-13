import type { NextConfig } from "next";

const nextConfig: NextConfig = {
	/* config options here */
	outputFileTracingRoot: __dirname, // Suppresses multiple lockfiles warning

	// For decommissioning a page without deleting it, incase its needed again.
	async redirects() {
		return [
			{
				source: "/brands/fidelity",
				destination: "/not-found",
				permanent: true, // Sends a 308 permanent redirect. Use false for a 307 temporary redirect.
			},
			{
				source: "/brands/mos-mosh",
				destination: "/not-found",
				permanent: true,
			},
			{
				source: "/brands/saburo",
				destination: "/not-found",
				permanent: true,
			},
			{
				source: "/brands/tanta",
				destination: "/not-found",
				permanent: true,
			},
			{
				source: "/brands/white-stuff",
				destination: "/not-found",
				permanent: true,
			},
		];
	},
};

export default nextConfig;
