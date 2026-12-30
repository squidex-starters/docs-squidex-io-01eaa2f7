import sanitizeHtml from 'sanitize-html';
import { BASE_PATH } from '@/lib/squidex';

export function RichText({ html }: { html: string }) {
    const safeHtml = sanitizeHtml(html, {
        allowedAttributes: {
            ...sanitizeHtml.defaults.allowedAttributes,
            h2: ['id'],
            h3: ['id'],
            h4: ['id'],
            ol: ['start'],
        },
        transformTags: {
            a: (tagName, { href, ...attributes }) => ({
                tagName,
                attribs: { ...attributes, href: /^\/(?!\/)/.test(href) ? BASE_PATH + href : href },
            }),
            // Wide tables and code blocks can be scrolled with the keyboard.
            pre: (tagName, attributes) => ({ tagName, attribs: { ...attributes, tabindex: '0' } }),
        },
        ...{ allowedSchemes: ['http', 'https', 'mailto'] },
    });

    const scrollable = safeHtml
        .replaceAll('<table>', '<div class="table-scroll" tabindex="0"><table>')
        .replaceAll('</table>', '</table></div>')
        .replaceAll('<pre>', '<pre tabindex="0">');

    return <div className='prose max-w-none' dangerouslySetInnerHTML={{ __html: scrollable }} />;
}

export function formatDate(value: string) {
    return new Date(value).toLocaleDateString('en-US', { dateStyle: 'medium', timeZone: 'UTC' });
}
