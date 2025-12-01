// scrapers.js
import puppeteer from "puppeteer";

const keywords = {
  leche: ["leche", "milk", "leche descremada", "leche deslactosada"],
  cereal: ["cereal", "corn flakes", "granola"],
  huevo: ["huevo", "huevos", "egg"],
};

function expandQuery(product) {
  return keywords[product] || [product];
}

async function searchStore(page, store, query) {
  const urls = {
    amazon: (q) => `https://www.amazon.com.mx/s?k=${encodeURIComponent(q)}`,
    mercadolibre: (q) =>
      `https://listado.mercadolibre.com.mx/${encodeURIComponent(q)}`,
  };

  await page.goto(urls[store](query), { waitUntil: "domcontentloaded" });
 
  let results = [];

  if (store === "amazon") {
    results = await page.$$eval(".s-result-item", (nodes) =>
      nodes
        .map((n) => ({
          title:
            n.querySelector(".a-text-normal")?.innerText?.trim() ||
            n.innerText.slice(0, 70),
          price: n.querySelector(".a-price-whole")?.innerText?.trim() || "",
          link: n.querySelector("a")?.href || "",
          image:
            n.querySelector("img.s-image")?.src ||
            n.querySelector("img[src*='images-amazon.com']")?.src ||
            n.querySelector("img")?.src ||
            "",
        }))
        .filter((x) => x.title && x.link)
    );
  } else if (store === "mercadolibre") {
    results = await page.$$eval(".ui-search-layout__item, .andes-card", (nodes) =>
      nodes
        .map((n) => {
          const titleElement = n.querySelector(
            ".ui-search-item__title, .ui-search-item__group__title"
          );
          const priceElement = n.querySelector(
            ".andes-money-amount__fraction, .price-tag-fraction"
          );
          const linkElement = n.querySelector("a.ui-search-link, a");
          const imageElement = n.querySelector(
            "img.ui-search-result-image__element, img.ui-search-image__element"
          );

          return {
            title:
              titleElement?.innerText?.trim() || n.innerText.slice(0, 70),
            price: priceElement?.innerText?.trim() || "",
            link: linkElement?.href || "",
            image:
              imageElement?.src ||
              imageElement?.getAttribute("data-src") ||
              n.querySelector("img")?.src ||
              "",
          };
        })
        .filter((x) => x.title && x.link && x.price)
    );
  }

  return results;
}

export async function scrapeAll(product) {
  const browser = await puppeteer.launch({
    headless: true,
    args: ["--no-sandbox", "--disable-setuid-sandbox"],
  });

  const page = await browser.newPage();
  await page.setUserAgent(
    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36"
  );

  const queries = expandQuery(product);
  const stores = ["amazon", "mercadolibre"];
  const allResults = [];

  for (const store of stores) {
    for (const q of queries) {
      try {
        const r = await searchStore(page, store, q);
        allResults.push({
          store,
          query: q,
          results: r.slice(0, 10),
        });
      } catch (error) {
        allResults.push({
          store,
          query: q,
          results: [],
          error: error.message,
        });
      }
    }
  }

  await browser.close();
  return allResults;
}

