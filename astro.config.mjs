// @ts-check
import { defineConfig } from 'astro/config';
import icon from 'astro-icon';

// https://astro.build/config
export default defineConfig({
	site: 'https://Mariapal1.github.io',
	base: '/mp-cv-portfolio',
	integrations: [
		icon({
			// Only bundle the Lucide icons we use (keeps builds small)
			include: {
				lucide: ['mail', 'phone', 'map-pin', 'download', 'chevron-down'],
			},
		}),
	],
});
