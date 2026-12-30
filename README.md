# Website for docs.squidex.io

A website with [Next.js](https://nextjs.org) and [Squidex](https://squidex.io), created from https://docs.squidex.io/.

![Screenshot of the start page](screenshot.webp)

[Open the preview](https://starters.squidex.io/34d94b17d50696953744276b1f654b24), it is available until 2027-01-06.

**This repository is deleted on 2027-03-30.** Copy it to your own account before.

- `website`: the code of the website.
- `template`: the schemas, contents and images for Squidex.

## Start

You need Node.js 22 or newer.

1. [Create your app in Squidex](https://cloud.squidex.io/app/create?template=https%3A%2F%2Fgithub.com%2Fsquidex-starters%2Fdocs-squidex-io-01eaa2f7.git%3Ffolder%3Dtemplate%26commit%3Dc462e88857c58ca306d5ccd38a4cf9e372a9bd38). It contains all contents of the website.
2. Copy `website/.env.example` to `website/.env.local`.
3. Open **Settings > Clients** in your app and copy the name of the app, the client ID and the client secret of the client **Website** to `.env.local`.
4. Start the website:

```bash
cd website
npm install
npm run dev
```

Open http://localhost:3000 to see it. Changes in Squidex are visible after about one minute.
