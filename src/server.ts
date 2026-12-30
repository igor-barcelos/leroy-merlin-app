import { Skybridge } from "skybridge/server";
import { flooringTool, runFlooring } from "./tools/flooring.js";
import { orderTool, runOrder } from "./tools/order.js";
import { paintingTool, runPainting } from "./tools/painting.js";
import { runSearch, searchTool } from "./tools/search.js";

export const app = new Skybridge({
  name: "leroy-merlin-app",
  version: "0.1.0",
  instructions: `Turns a home project into a Leroy Merlin shopping list with quantities and prices.
Only two projects are covered: painting a room and laying laminate flooring. For a question about a product, use search-products. For anything else, especially electrical, gas or structural work, say it is not covered and do not call a tool.
If the size is missing, ask for the room dimensions or the area. Never guess it.
Answer in the language of the user, and pass it as lang.
The view already shows the products, quantities and total: do not repeat the list, add one short piece of advice instead.
The user checks out and pays in the view. The payment is simulated: never say a real order or payment was made.`,
  handler: (server) =>
    server
      .registerTool(paintingTool, runPainting)
      .registerTool(flooringTool, runFlooring)
      .registerTool(searchTool, runSearch)
      .registerTool(orderTool, runOrder),
});
