# Implementation and verification

1. **Foundation** — Inspected the nearly empty borderless-mochi checkout. Set up Vite, React and TypeScript. Added typed collection data, order constraints, inventory arithmetic, readiness groups and state persistence.
2. **Brand and packaging** — Adapted the supplied visual reference into local artwork, drew separate SVG mascots, converted the Nunito wordmark to paths and bundled the three font families. Reviewed Chrome screenshots and adjusted hero weight, line breaks and spacing. See [Home](docs/home.png) and [Packaging](docs/packaging.png).
3. **Commerce** — Connected the brief, feasibility gate, concept choice, preparation notes, artwork permissions and order history. Added anonymous feedback rooms with a same-device fallback. Checked the 30-box purchase, 26 simulated sales and a 25-box replenishment, ending with 29 boxes in stock.
4. **Browser review** — Reduced crowding at 1280 × 720, moved the review controls above the fixed footer and added a larger QR dialog. Exercised the browser flow with independent presenter and audience contexts. Decoded both real QR images, checked feedback persistence and tested a blocked feedback endpoint. Inspected the [mobile passport](docs/passport.png).
5. **Pitch rehearsal** — Tested the built preview, reset and saved personal profiles. Added automated layout checks for horizontal overflow and broken images at 360, 390, 768, 1280 and 1440 pixels. The 90-second timing is a script target.

## Reproducible checks

See [README](README.md) for npm commands. The model suite checks purchase constraints, delivered inventory, readiness calculations and the prepared input mappings. The browser suite covers the guided workflow in desktop Chrome with resized mobile viewports. It requires a running development or preview server. Vite may report that it ignores Lucide’s client directives when bundling this client-only app.

## Known limits

- No physical phone or venue Wi-Fi test. Use a reachable origin for audience scans. A static deployment has local feedback unless a compatible API is provided.
- The workspace is mostly English. The landing page and key consumer experiences have three languages. Profile entry supports English and Bengali.
- The pilot uses fixed illustration files and prepared public concept stories. Parameter edits change the workspace draft and version, without regenerating the art or published copy. A new draft starts a new room. Old room links retain their own feedback.
- Anonymous, single-process demo storage has no authentication or moderation. The server caps a room at 1,000 responses. Offline submissions stay in the current browser. The local service is intended for a small trusted group.
