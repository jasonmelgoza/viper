# Viper

Viper is a personal portfolio site built with React and Vite. Pages are plain HTML written in Markdown, set in the Geist font.

## Run it

Use Node 26.

```sh
npm install
npm run dev
```

`npm run build` type-checks and builds the site into `dist/`. It prerenders each page to its own HTML file, such as `dist/work/index.html`, and writes `dist/404.html` for unknown URLs.

The footer shows `Build: <hash>`, the first 7 characters of the commit the site was built from. The build reads `VERCEL_GIT_COMMIT_SHA` on Vercel and otherwise asks Git. `npm run dev` shows `Build: dev`.

## Add a page

1. Write the page copy in a new file in `src/content/`, such as `contact.md`.
2. Import it in `src/pages.ts` with `import contact from './content/contact.md?raw'`.
3. Add an entry to `pages` with its path, nav label, tab title and content. The route, the nav link and the prerendered HTML all come from that entry.

## Styles

`src/styles/index.css` is the single stylesheet entry. It loads the Geist font from the `geist` package, then `fonts.css` for fallback fonts sized to match Geist, `tokens.css` for design tokens, including the `vi` color tokens, `reset.css` for the `@layer reset` defaults, `base.css` for site-wide defaults such as the page background and text color, `typography.css` for type on the page and in Markdoc output, and `layout.css` for the page layout of the header, main content and footer. `layout.css` places page content on the `main`, `wide`, and `full` tracks and still owns block spacing.

To inspect the layout, add the `data-debug-layout` attribute to the `<html>` element. You can toggle it from the browser console with `document.documentElement.toggleAttribute('data-debug-layout')`. The outlines do not change the size or position of any element.

## Release

Title each pull request with a [Conventional Commits](https://www.conventionalcommits.org/) prefix, such as `feat:`, `fix:`, `docs:` or `chore:`, and squash merge it into `main`.

Release Please then keeps a release pull request up to date. Merge that pull request to bump the version, update `CHANGELOG.md` and publish a GitHub release. `docs:` and `chore:` changes do not start a release on their own.
