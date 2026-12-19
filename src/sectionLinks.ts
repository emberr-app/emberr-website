import type { MarkdownHeading } from 'astro';

export interface SectionLink {
	label: string;
	slug: string;
}

export interface SectionGroup {
	title: string;
	links: SectionLink[];
}

export function sectionLinksFromHeadings(headings: MarkdownHeading[]): SectionLink[] {
	return headings.filter((heading) => heading.depth === 2).map((heading) => ({ label: heading.text, slug: heading.slug }));
}
