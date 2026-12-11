import { getEntry } from 'astro:content';
import type { Locale, SiteContent } from '../types/site';

export async function getSite(locale: Locale): Promise<SiteContent> {
	const entry = await getEntry(locale, 'site');
	if (!entry) {
		throw new Error(`Missing site content for locale: ${locale}`);
	}
	return entry.data;
}
