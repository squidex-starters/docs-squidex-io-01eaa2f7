import Link from 'next/link';
import type { Section } from '@/lib/content';
import { getImageUrl } from '@/lib/images';
import { RichText } from './elements';

const CALLOUTS = {
    tip: 'border-[var(--color-success)] bg-[var(--tip-bg)]',
    info: 'border-[var(--color-info)] bg-[var(--info-bg)]',
    warning: 'border-[var(--color-warning)] bg-[var(--warning-bg)]',
};

export function Sections({ sections = [] }: { sections?: Section[] }) {
    return sections.map((section, index) => <SectionView key={index} section={section} />);
}

function SectionView({ section }: { section: Section }) {
    switch (section.schemaName) {
        case 'rich-text':
            return <RichText html={section.text} />;
        case 'callout':
            return (
                <aside aria-label={section.title} className={`rounded-field border-l-4 p-4 ${CALLOUTS[section.kind ?? 'tip']}`}>
                    <p className='font-display mb-2 text-sm font-bold uppercase'>{section.title}</p>
                    <RichText html={section.text} />
                </aside>
            );
        case 'figure': {
            const id = section.image?.[0];

            if (!id) {
                return null;
            }

            const image = (
                <img
                    src={getImageUrl(id, 800)}
                    srcSet={[400, 800, 1600].map(x => `${getImageUrl(id, x)} ${x}w`).join(', ')}
                    sizes='(min-width: 1024px) 800px, 100vw'
                    alt={section.alt}
                    loading='lazy'
                    className='border-base-300 rounded-field mx-auto h-auto max-h-[40rem] w-auto max-w-full border'
                />
            );

            return <figure>{section.url ? <Link href={section.url}>{image}</Link> : image}</figure>;
        }
        default:
            // Editors can already use a new section before the website knows it.
            return null;
    }
}
