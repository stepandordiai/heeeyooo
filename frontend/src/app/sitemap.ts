import { routing } from "@/i18n/routing";
import type { MetadataRoute } from "next";
import { BASE_URL } from "@/lib/constants";

const pages = [
	{
		path: "/",
		changeFrequency: "monthly",
		priority: 1,
		lastModified: "2026-12-04",
	},
	{
		path: "/about-us",
		changeFrequency: "monthly",
		priority: 0.6,
		lastModified: "2026-12-04",
	},
	{
		path: "/work",
		changeFrequency: "monthly",
		priority: 0.8,
		lastModified: "2026-12-04",
	},
	{
		path: "/contact",
		changeFrequency: "monthly",
		priority: 0.8,
		lastModified: "2026-12-04",
	},
] as const;

const getUrl = (locale: string, path: string) =>
	`${BASE_URL}/${locale}${path === "/" ? "" : path}`;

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
		pages.map((page) => ({
			url: getUrl(locale, page.path),
			lastModified: page.lastModified,
			changeFrequency: page.changeFrequency,
			priority: page.priority,
			alternates: getAlternates(page.path),
		})),
	);
}
