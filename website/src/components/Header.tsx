'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef } from 'react';
import type { Link as LinkData } from '@/lib/content';

export function Sidebar({ links = [], label }: { links?: LinkData[]; label: string }) {
    const pathname = usePathname().replace(/(.)\/$/, '$1');

    const groups = new Map<string, LinkData[]>();

    for (const link of links) {
        const key = link.group || '';

        groups.set(key, [...(groups.get(key) ?? []), link]);
    }

    return (
        <nav aria-label={label} className='text-sm'>
            {[...groups].map(([group, items]) => (
                <div key={group} className='mb-3'>
                    {group && <p className='font-display px-3 py-2 font-bold'>{group}</p>}
                    <ul className={group ? 'ml-2' : ''}>
                        {items.map(link => (
                            <li key={link.url} className={link.sub ? 'ml-4' : ''}>
                                <Link
                                    href={link.url}
                                    aria-current={pathname === link.url ? 'page' : undefined}
                                    className='hover:bg-base-200 rounded-field aria-[current=page]:bg-base-200 aria-[current=page]:text-primary block px-3 py-1.5 aria-[current=page]:font-bold'
                                >
                                    {link.label}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>
            ))}
        </nav>
    );
}

export function MobileMenu({ menu = [], sidebar }: { menu?: LinkData[]; sidebar?: LinkData[] }) {
    const pathname = usePathname();
    const details = useRef<HTMLDetailsElement>(null);

    useEffect(() => {
        if (details.current) {
            details.current.open = false;
        }
    }, [pathname]);

    return (
        <details ref={details} className='dropdown dropdown-end lg:hidden'>
            <summary className='btn btn-ghost btn-square' aria-label='Menu'>
                <svg viewBox='0 0 24 24' className='size-6 stroke-current stroke-2' aria-hidden='true'>
                    <path d='M4 7h16M4 12h16M4 17h16' />
                </svg>
            </summary>
            <div className='dropdown-content bg-base-100 rounded-box border-base-300 z-40 max-h-[80vh] w-72 overflow-y-auto border p-2 shadow-lg'>
                <nav aria-label='Mobile'>
                    <ul className='border-base-300 mb-2 border-b pb-2'>
                        {menu.map(link => (
                            <li key={link.label}>
                                <Link href={link.url} className='block px-3 py-2 font-medium'>
                                    {link.label}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </nav>
                <Sidebar links={sidebar} label='Documentation pages' />
            </div>
        </details>
    );
}
