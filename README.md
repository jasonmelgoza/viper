# Viper

Viper is a personal portfolio site built with React and Vite. Pages are plain, unstyled HTML written in Markdown.

## Run it

Use Node 26.

```sh
npm install
npm run dev
```

`npm run build` type-checks and builds the site into `dist/`.

## Add a page

Once the Markdoc pages and routes are in place:

1. Write the page copy in a new file in `src/content/`, such as `contact.md`.
2. Import it in `src/App.tsx` with `import contact from './content/contact.md?raw'`.
3. Add a `Route` that renders it with `MarkdocPage`, and add a link to the nav.

## Release

Title each pull request with a [Conventional Commits](https://www.conventionalcommits.org/) prefix, such as `feat:`, `fix:`, `docs:` or `chore:`, and squash merge it into `main`.

Release Please then keeps a release pull request up to date. Merge that pull request to bump the version, update `CHANGELOG.md` and publish a GitHub release. `docs:` and `chore:` changes do not start a release on their own.
