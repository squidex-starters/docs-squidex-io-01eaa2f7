import 'server-only';

import { cache } from 'react';
import { getClient, REVALIDATE_SECONDS } from './squidex';

export interface Link {
    group?: string;
    label: string;
    url: string;
    sub?: boolean;
}

export interface Settings {
    name: string;
    logo?: string[];
    menu?: Link[];
    sidebar?: Link[];
    footer?: Link[];
    copyright?: string;
    tocTitle: string;
    editLabel: string;
    updatedLabel: string;
    byLabel: string;
    previousLabel: string;
    nextLabel: string;
}

export type Section =
    | { schemaName: 'rich-text'; text: string }
    | { schemaName: 'figure'; image?: string[]; alt: string; url?: string }
    | { schemaName: 'callout'; kind?: 'tip' | 'info' | 'warning'; title: string; text: string };

export interface Page {
    id: string;
    title: string;
    slug: string;
    description?: string;
    breadcrumbs?: string[];
    sections?: Section[];
    updated?: string;
    updatedBy?: string;
    editUrl?: string;
    previousTitle?: string;
    previousUrl?: string;
    nextTitle?: string;
    nextUrl?: string;
}

// The website is small, so all published contents of a schema are loaded with one request.
const getAll = cache(async (schema: string) => {
    const { items } = await getClient().contents.getContents(schema, { flatten: true, $top: 200 }, {
        next: { revalidate: REVALIDATE_SECONDS, tags: [schema] },
    } as RequestInit);

    return items.map(x => ({ ...x.data, id: x.id }));
});

export const getPages = () => getAll('pages') as Promise<Page[]>;

export async function getSettings() {
    const [settings] = (await getAll('settings')) as unknown as Settings[];

    return settings;
}
