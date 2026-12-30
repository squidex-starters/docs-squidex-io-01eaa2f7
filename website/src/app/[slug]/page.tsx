import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { formatDate } from '@/components/elements';
import { Sections } from '@/components/Sections';
import type { Section } from '@/lib/content';
import { getPages, getSettings } from '@/lib/content';

interface Props {
    params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const page = await getPage(params);

    return { title: page?.title, description: page?.description };
}

export default async function PageView({ params }: Props) {
    const page = await getPage(params);

    if (!page) {
        notFound();
    }

    const settings = await getSettings();
    const headings = getHeadings(page.sections);

    const toc = (
        <ul className='grid gap-2 text-sm'>
            {headings.map(heading => (
                <li key={heading.id} className={heading.level === 3 ? 'ml-4' : ''}>
                    <a href={`#${heading.id}`} className='hover:text-primary'>
                        {heading.text}
                    </a>
                </li>
            ))}
        </ul>
    );

    return (
        <div className='mx-auto flex max-w-[76rem] gap-8 px-4 py-8 sm:px-8'>
            <article className='grid min-w-0 grow grid-cols-[minmax(0,1fr)] content-start gap-6'>
                {page.breadcrumbs && page.breadcrumbs.length > 0 && (
                    <ol aria-label='Breadcrumbs' className='flex flex-wrap gap-2 text-sm'>
                        {page.breadcrumbs.map((crumb, i) => (
                            <li key={crumb} className='flex gap-2'>
                                {i > 0 && <span aria-hidden='true'>›</span>}
                                {crumb}
                            </li>
                        ))}
                    </ol>
                )}
                <h1 className='text-4xl sm:text-5xl'>{page.title}</h1>
                {headings.length > 0 && (
                    <details className='border-base-300 rounded-field border p-3 xl:hidden'>
                        <summary className='cursor-pointer font-medium'>{settings.tocTitle}</summary>
                        <nav aria-label={settings.tocTitle} className='mt-3'>
                            {toc}
                        </nav>
                    </details>
                )}
                <Sections sections={page.sections} />
                <div className='mt-8 flex flex-wrap justify-between gap-3 text-sm'>
                    {page.editUrl && (
                        <Link href={page.editUrl} className='link link-hover text-primary'>
                            {settings.editLabel}
                        </Link>
                    )}
                    {page.updated && (
                        <p className='italic'>
                            {settings.updatedLabel} <time dateTime={page.updated}>{formatDate(page.updated)}</time> {settings.byLabel}{' '}
                            {page.updatedBy}
                        </p>
                    )}
                </div>
                <nav aria-label='Pagination' className='grid gap-4 sm:grid-cols-2'>
                    {page.previousUrl && (
                        <Link href={page.previousUrl} className='border-base-300 rounded-box hover:border-primary border p-4'>
                            <span className='block text-sm'>{settings.previousLabel}</span>
                            <span className='text-primary font-bold'>{page.previousTitle}</span>
                        </Link>
                    )}
                    {page.nextUrl && (
                        <Link href={page.nextUrl} className='border-base-300 rounded-box hover:border-primary border p-4 text-right sm:col-start-2'>
                            <span className='block text-sm'>{settings.nextLabel}</span>
                            <span className='text-primary font-bold'>{page.nextTitle}</span>
                        </Link>
                    )}
                </nav>
            </article>
            {headings.length > 0 && (
                <aside aria-label={settings.tocTitle} className='hidden w-56 shrink-0 xl:block'>
                    <div className='border-base-300 sticky top-24 max-h-[calc(100vh-7rem)] overflow-y-auto border-l pl-4'>{toc}</div>
                </aside>
            )}
        </div>
    );
}

function getHeadings(sections: Section[] = []) {
    const html = sections.map(x => (x.schemaName === 'rich-text' ? x.text : '')).join('');

    return [...html.matchAll(/<h([23]) id=["']([^"']+)["']>(.*?)<\/h\1>/g)].map(([, level, id, text]) => ({
        level: Number(level),
        id,
        text: text.replace(/<[^>]+>/g, '').replaceAll('&amp;', '&'),
    }));
}

async function getPage(params: Props['params']) {
    const { slug } = await params;

    return (await getPages()).find(x => x.slug === slug);
}
