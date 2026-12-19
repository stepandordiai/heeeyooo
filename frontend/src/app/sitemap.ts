import { routing } from "@/i18n/routing";
import type { MetadataRoute } from "next";
import { BASE_URL } from "@/lib/constants";

const staticPaths = ["", "/about-us", "/work", "/contact"];

// TODO: learn this
const getUrl = (locale: string, path: string) => `${BASE_URL}/${locale}${path}`;

const getAlternates = (path: string) => ({
	languages: {
		...Object.fromEntries(
			routing.locales.map((locale) => [locale, getUrl(locale, path)]),
		),
		"x-default": getUrl(routing.defaultLocale, path),
	},
});

export default function sitemap(): MetadataRoute.Sitemap {
	return routing.locales.flatMap((locale) =>
		staticPaths.map((path) => ({
			url: getUrl(locale, path),
			alternates: getAlternates(path),
		})),
	);
}
