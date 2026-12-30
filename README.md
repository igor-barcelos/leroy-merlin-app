# Leroy Merlin project planner

An MCP App for ChatGPT and Claude. The user describes a painting or laminate flooring project and gets the products, the quantities and the total price. They can also search the catalogue and go through a simulated checkout.

Built with [Skybridge](https://docs.skybridge.tech) and hosted on [Alpic](https://alpic.ai). This is milestone 1 of the [Statement of Work](SOW.md).

> Proof of concept for a hiring exercise, not affiliated with Leroy Merlin.

## Try it online

- **Playground:** https://leroy-merlin-app-c62e1e16.alpic.live/try
- **MCP server** (to add as a connector in Claude or ChatGPT): https://leroy-merlin-app-c62e1e16.alpic.live/mcp
- **Demo video:** https://youtu.be/jl3HsZGQ8XU

## Run it locally

You need **Node.js 24 or later** (`node -v` to check).

```bash
npm install
npm run dev
```

Open http://localhost:3000 and run `plan-painting` with a length of 4 and a width of 3.

The MCP server is at `http://localhost:3000/mcp`. To try the app with a real assistant, run `npm run dev:tunnel`.

## Tests

```bash
npm test
```

They cover the quantities, the pack sizes, the totals and the search, including scenarios 1 and 2 of the Statement of Work.

## Project structure

| File | Role |
|---|---|
| `src/server.ts` | The app and the instructions for the assistant |
| `src/tools/` | One file per tool: name, description, inputs and view |
| `src/functions/planner.ts` | Quantities and prices |
| `src/functions/search.ts` | Product search by keywords |
| `src/catalog.ts` | Sample products |
| `src/texts.ts` | Texts in French and English |
| `src/types.ts` | All the types |
| `src/views/` | One view per tool, as Skybridge requires |
| `src/components/frame.tsx` | Branded header shared by every view |
| `src/components/project.tsx` | The screen shared by the two project views |
| `src/components/picture.tsx` | Drawings of the product types |
| `src/components/room.tsx` | Drawing of the room, to scale |
| `src/components/checkout.tsx` | Checkout and order confirmation (simulated) |
| `src/components/wall.tsx` | Drawing of one wall, when only the area is known |

## Choices and shortcuts

- **Sample catalogue.** Products are based on the Leroy Merlin range, with indicative prices that were not checked against the live site. Milestone 2 replaces `catalog.ts` with the Leroy Merlin API.
- **All ranges are sent at once.** The view can swap a product and update the total without calling the server again.
- **The view shares its state with the assistant,** so it knows which products the user picked.
- **Simulated checkout.** `place-order` returns a made-up order number: no order is created and nothing is charged. Only the view can call it, so the user always confirms with the Pay button. The real version would price the order on the server and hand payment to leroymerlin.fr.
- **Logo, but no product photos.** The Leroy Merlin logo is used for this demo only, with a "Demo" badge. Products are shown with our own drawings: real photos need Leroy Merlin's approval.
- **Simple search.** `search-products` matches keywords against the sample catalogue. The real version would call the Leroy Merlin search API.
- **French and English.** The assistant passes the language of the user, and French is the default. Any other language gets the English view.
