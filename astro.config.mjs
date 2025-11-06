// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

// https://astro.build/config
export default defineConfig({
	integrations: [
		starlight({
			title: 'مساعد الطالب في الجامعة الوطنية',
			description: 'كل ما يحتاجه الطالب لدراسة وتفوق في مكان واحد',
			defaultLocale: 'root',
			locales: {
				root: {
					label: 'العربية',
					lang: 'ar',
					dir: 'rtl',
				},
			},
			customCss: [
				'./src/styles/custom.css',
			],
			sidebar: [
				{
					label: 'الأقسام الرئيسية',
					items: [
						{ label: 'الملازم والمحاضرات', slug: 'sections/lectures' },
						{ label: 'أدوات الذكاء الاصطناعي', slug: 'sections/ai-tools' },
						{ label: 'الترجمة الذكية', slug: 'sections/translation' },
						{ label: 'إعداد التقارير والبحوث', slug: 'sections/reports' },
						{ label: 'خدمات القسم', slug: 'sections/department' },
					],
				},
			],
		}),
	],
});
