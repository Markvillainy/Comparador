import { scrapeAll } from "./scrapers.js";

scrapeAll("leche almendra").then((r) => {
  console.log(JSON.stringify(r, null, 2));
});
