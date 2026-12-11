import { z } from 'astro:content';

const houseSchema = z.object({
	id: z.string(),
	title: z.string(),
	intro: z.string(),
	image: z.string(),
	imageAlt: z.string(),
	items: z.array(z.string()),
});

const galleryItemSchema = z.object({
	src: z.string(),
	alt: z.string(),
});

/** Shared UI strings schema — both lt/site.json and en/site.json must match this shape. */
export const siteSchema = z.object({
	meta: z.object({
		title: z.string(),
		description: z.string(),
	}),
	nav: z.object({
		languageSwitch: z.string(),
		cta: z.string(),
	}),
	hero: z.object({
		title: z.string(),
		tagline: z.string(),
		subhead: z.string(),
		cta: z.string(),
		image: z.string(),
		imageAlt: z.string(),
	}),
	about: z.object({
		heading: z.string(),
		intro: z.string(),
		events: z.array(z.string()),
	}),
	overview: z.object({
		heading: z.string(),
		body: z.string(),
		capacity: z.string(),
		items: z.array(z.string()).optional(),
	}),
	houses: z.array(houseSchema),
	outdoors: z.object({
		heading: z.string(),
		intro: z.string(),
		image: z.string(),
		imageAlt: z.string(),
		items: z.array(z.string()),
	}),
	pricing: z.object({
		heading: z.string(),
		intro: z.string().optional(),
		calculator: z.object({
			oneHouseLabel: z.string(),
			bothHousesLabel: z.string(),
			housesGroupLabel: z.string(),
			calendarLabel: z.string(),
			prevMonth: z.string(),
			nextMonth: z.string(),
			selectDates: z.string(),
			checkInOut: z.string(),
			nightsSingular: z.string(),
			nightsPlural: z.string(),
			totalLabel: z.string(),
			perHouse: z.string(),
			perBothHouses: z.string(),
			longStayContact: z.string(),
			weekdayRate: z.number(),
			weekendRate: z.number(),
		}),
	}),
	gallery: z.object({
		heading: z.string(),
		intro: z.string(),
		items: z.array(galleryItemSchema),
	}),
	contact: z.object({
		heading: z.string(),
		cta: z.string(),
		image: z.string(),
		imageAlt: z.string(),
		address: z.string(),
		addressUrl: z.string(),
		phone: z.string(),
		phoneHref: z.string(),
		email: z.string(),
	}),
	footer: z.object({
		copyright: z.string(),
	}),
});

export type SiteContent = z.infer<typeof siteSchema>;
export type Locale = 'lt' | 'en';
