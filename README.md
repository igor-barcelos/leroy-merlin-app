# Leroy Merlin project planner

An MCP App for ChatGPT and Claude. The user describes a painting or laminate flooring project and gets the products, the quantities and the total price.

Built with [Skybridge](https://docs.skybridge.tech) and hosted on [Alpic](https://alpic.ai). This is milestone 1 of the [Scope of Work](SOW.md).

> Proof of concept for a hiring exercise, not affiliated with Leroy Merlin.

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

They cover the quantities, the pack sizes and the totals, including scenarios 1 and 2 of the Scope of Work.

## Project structure

| File | Role |
|---|---|
| `src/server.ts` | The app and the instructions for the assistant |
| `src/tools/` | One file per tool: name, description, inputs and view |
| `src/functions/planner.ts` | Quantities and prices |
| `src/catalog.ts` | Sample products |
| `src/types.ts` | All the types |
| `src/views/` | One view per tool, as Skybridge requires |
| `src/components/project.tsx` | The screen shared by both views |
| `src/components/room.tsx` | Drawing of the room, to scale |
| `src/components/checkout.tsx` | Checkout and order confirmation (simulated) |
| `src/components/wall.tsx` | Drawing of one wall, when only the area is known |

## Choices and shortcuts

- **Sample catalogue.** Products are based on the Leroy Merlin range, with indicative prices that were not checked against the live site. Milestone 2 replaces `catalog.ts` with the Leroy Merlin API.
- **All ranges are sent at once.** The view can swap a product and update the total without calling the server again.
- **The view shares its state with the assistant,** so it knows which products the user picked.
- **Simulated checkout.** `place-order` returns a made-up order number: no order is created and nothing is charged. Only the view can call it, so the user always confirms with the Pay button. The real version would price the order on the server and hand payment to leroymerlin.fr.
- **No logo or product photos.** Their use needs Leroy Merlin's approval, so the app uses the brand colour and icons.
- **English only.** A French interface is needed before real customers use the app.
