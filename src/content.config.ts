import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { siteSchema } from './types/site';

const lt = defineCollection({
	loader: glob({ base: './src/content/lt', pattern: '**/*.json' }),
	schema: siteSchema,
});

const en = defineCollection({
	loader: glob({ base: './src/content/en', pattern: '**/*.json' }),
	schema: siteSchema,
});

export const collections = { lt, en };
