import '@fontsource-variable/lexend';
import '@fontsource-variable/roboto';
import './globals.css';

import type { Metadata } from 'next';
import Link from 'next/link';
import { MobileMenu, Sidebar } from '@/components/Header';
import type { Link as LinkData } from '@/lib/content';
import { getSettings } from '@/lib/content';
import { getImageUrl } from '@/lib/images';
import { SITE_URL } from '@/lib/squidex';

export async function generateMetadata(): Promise<Metadata> {
    const { name } = await getSettings();

    return {
        metadataBase: new URL(SITE_URL),
        title: { default: name, template: `%s | ${name}` },
        robots: { index: !process.env.IS_PREVIEW },
    };
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
    const settings = await getSettings();
    const logo = settings.logo?.[0];

    const groups = Object.entries(Object.groupBy(settings.footer ?? [], x => x.group || '')) as [string, LinkData[]][];

    return (
        <html lang='en' data-theme='site'>
            <body className='flex min-h-screen flex-col'>
                <a href='#content' className='btn btn-primary sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50'>
                    Skip to content
                </a>
                <header className='bg-base-100 border-base-300 sticky top-0 z-30 border-b'>
                    <div className='flex h-16 items-center gap-8 px-4 sm:px-6'>
                        <Link href='/' className='flex items-center'>
                            {logo ? (
                                <img src={getImageUrl(logo, 300)} alt={settings.name} className='h-8 w-auto' />
                            ) : (
                                <span className='font-display text-xl font-bold'>{settings.name}</span>
                            )}
                        </Link>
                        <nav aria-label='Main' className='ml-auto hidden lg:block'>
                            <ul className='flex gap-6 font-medium'>
                                {settings.menu?.map(link => (
                                    <li key={link.label}>
                                        <Link href={link.url} className='hover:text-primary'>
                                            {link.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </nav>
                        <div className='ml-auto lg:hidden'>
                            <MobileMenu menu={settings.menu} sidebar={settings.sidebar} />
                        </div>
                    </div>
                </header>
                <div className='flex grow'>
                    <div className='border-base-300 hidden w-72 shrink-0 border-r lg:block'>
                        <div className='sticky top-16 max-h-[calc(100vh-4rem)] overflow-y-auto p-3'>
                            <Sidebar links={settings.sidebar} label='Documentation pages' />
                        </div>
                    </div>
                    <main id='content' className='min-w-0 grow'>
                        {children}
                    </main>
                </div>
                <footer className='bg-neutral text-neutral-content'>
                    <div className='container-page grid gap-10 py-12 sm:grid-cols-3'>
                        {groups.map(([group, links]) => (
                            <nav key={group} aria-label={group || 'Footer'}>
                                {group && <h2 className='mb-3 font-bold text-white'>{group}</h2>}
                                <ul className='grid gap-2'>
                                    {links.map(link => (
                                        <li key={link.url}>
                                            <Link href={link.url} className='link link-hover'>
                                                {link.label}
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </nav>
                        ))}
                    </div>
                    <p className='container-page pb-8 text-center text-sm'>{settings.copyright}</p>
                </footer>
            </body>
        </html>
    );
}
