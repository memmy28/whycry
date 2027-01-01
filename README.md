# WhyCry

A PWA to track when and why you cry. Built with React, TypeScript, Vite, MUI and Phosphor Icons.

## Development

```sh
npm install
npm run dev
```

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the dev server |
| `npm run build` | Type-check and build to `dist/` |
| `npm run preview` | Serve the build locally (including the service worker) |
| `npm run lint` | Lint with oxlint |
| `npm run deploy` | Build and publish to Firebase Hosting (log in once with `npx firebase-tools login`) |
| `npm run generate-icons` | Regenerate the app icons from `public/favicon.svg` |

## Updates

After `npm run deploy`, everyone who has the app open gets a dialog that makes them refresh it. The app checks for a new version when it is opened or brought back to the front, and every five minutes in between.

To test this locally:

1. Run `npm run build` and `npm run preview`, then open http://localhost:4173. The dev server has no service worker, so it does not work there.
2. Change something visible, such as a text. Without a change there is no new version.
3. Run `npm run build` in a second terminal while the preview keeps running. This stands in for the deployment.
4. Switch to another browser tab and back. The dialog appears after a moment, and refreshing shows your change.

## Firebase

Copy `.env.example` to `.env.local` and fill in the values of your Firebase web app.
Cries and preferences are stored in Cloud Firestore. [firestore.rules](firestore.rules) only lets users access their own data. Publish changes to it with `npx firebase-tools deploy --only firestore:rules`.

Without these values, "Sign in with Google" signs you in as a local dev user on the dev server, with the data kept in the browser. In a build, sign-in fails without these values.
