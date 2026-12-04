import { routing } from "@/i18n/routing";
import type { MetadataRoute } from "next";
import { BASE_URL } from "@/lib/constants";

const pages = [
	{
		path: "/",
		changeFrequency: "weekly",
		priority: 1,
		lastModified: "2026-12-04",
	},
	{
		path: "/about-us",
		changeFrequency: "monthly",
		priority: 0.8,
		lastModified: "2026-12-04",
	},
	{
		path: "/work",
		changeFrequency: "weekly",
		priority: 0.9,
		lastModified: "2026-12-04",
	},
	{
		path: "/contact",
		changeFrequency: "monthly",
		priority: 0.7,
		lastModified: "2026-12-04",
	},
] as const;

export default function sitemap(): MetadataRoute.Sitemap {
	const getAlternates = (path: string) => ({
		languages: {
			en: `${BASE_URL}/en${path === "/" ? "" : path}`,
			uk: `${BASE_URL}/uk${path === "/" ? "" : path}`,
			cs: `${BASE_URL}/cs${path === "/" ? "" : path}`,
			"x-default": `${BASE_URL}/en${path === "/" ? "" : path}`,
		},
	});

	return [
		{
			url: BASE_URL,
			lastModified: "2026-12-04",
			changeFrequency: "monthly",
			priority: 1,
			alternates: getAlternates("/"),
		},
		...routing.locales.flatMap((locale) =>
			pages.map((page) => ({
				url: `${BASE_URL}/${locale}${page.path === "/" ? "" : page.path}`,
				lastModified: page.lastModified,
				changeFrequency: page.changeFrequency,
				priority: page.priority,
				alternates: getAlternates(page.path),
			})),
		),
	];
}
