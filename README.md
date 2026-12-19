# mochi.

Little products. Big journeys.

Mochi helps local food brands adapt a product with a retailer abroad. The fictional Dhaka Bites pilot follows a fuchka kit from Bangladesh to Beppu, Japan.

![Mochi home page](docs/home.png)

## Run locally

Use Node.js 24 and npm. No keys or environment files are required.

```sh
npm ci
npm run dev
```

Open [Home](http://localhost:5178/), [Guided demo](http://localhost:5178/#/demo), [Workspace](http://localhost:5178/#/workspace) or [Fuchka Onsen passport](http://localhost:5178/#/passport/kabosu). The [90-second script](DEMO.md) covers the full journey. Select **Reset** and then **Reset demo** to restore the pilot and create a fresh voting room.

## Preview and hosting

```sh
npm run build
npm run preview
```

Open [the production preview](http://localhost:4178/). The dev and preview servers support shared audience feedback. For phones on the same trusted Wi-Fi, start the preview with `npm run preview -- --host 0.0.0.0` and open the printed network URL on the presenter laptop **before** starting the demo. QR codes use the current origin. Phones cannot reach the laptop through a localhost link. Click a QR image to enlarge it.

A static host can serve the contents of `dist/` from the site root with hash routing. A static copy uses device-local feedback unless you supply the same-origin feedback endpoint. No remote deployment is configured. The Vite middleware is for trusted demos only. It accepts anonymous comments, has no accounts and stores a JSON file per room under the ignored `.data/` folder. Anyone with the room URL can read the room's comments. Use sample data and avoid personal information. Reset retires the room from the presentation and leaves old files on disk.

## Checks

```sh
npm run check
npm test
npm run build
# With the dev server running and Google Chrome installed
npm run test:browser
# Or test the running preview
MOCHI_BASE=http://localhost:4178 npm run test:browser
```

Set optional `MOCHI_SHOTS` to an existing directory to save test screenshots. The browser test uses isolated contexts, creates sample feedback rooms and exercises local fallback. The room endpoint polls every 2.5 seconds. The rest of the collection persists in local storage per origin. Switching between localhost and a network address starts a different local collection.

## Project guide

- [Product scope and evidence](PRODUCT.md)
- [Checks and limitations](ITERATIONS.md)
- [Combined build prompt and visual references](MASTER_PROMPT.md)
- [Brand sheet](docs/brand.png) and [package concept](public/art/kabosu.webp)

React and TypeScript render the workspace. State and calculations live in `src/model.ts`. Reusable components, persistence, feedback and QR generation live in `src/shared.tsx`. The design tokens are in `src/style.css`. The wordmark uses Nunito outlines. Local fonts and their licenses ship with the application.
