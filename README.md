# Finish with Flair

A modern marketing site built with React, TanStack Router, and TanStack Start.

## Development

Requires Node.js and npm.

```sh
npm install
npm run dev
```

## Production build

```sh
npm run build
```

## Deploy to Vercel

This app uses TanStack Start with Nitro's Vercel preset for server-side rendering.

1. Import the repository into Vercel.
2. Set the **Root Directory** to the folder containing this `package.json` if the app is inside a subfolder.
3. Use `npm run build` as the build command. Leave the output directory unset so Vercel can use Nitro's generated deployment output.
4. Deploy. Add any environment variables required by your own integrations in the Vercel project settings.

## Test suite

```sh
npm test
```
