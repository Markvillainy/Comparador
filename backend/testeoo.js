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
    amazon: q => `https://www.amazon.com.mx/s?k=${encodeURIComponent(q)}`,
    mercadolibre: q => `https://listado.mercadolibre.com.mx/${encodeURIComponent(q)}`,
  };

  await page.goto(urls[store](query), { waitUntil: "domcontentloaded" });
  
  // Esperar un poco más para que cargue el contenido

  let results = [];

  if (store === "amazon") {
    // Selector para Amazon con imágenes
    results = await page.$$eval(".s-result-item", nodes =>
      nodes
        .map(n => ({
          title: n.querySelector(".a-text-normal")?.innerText?.trim() || n.innerText.slice(0, 70),
          price: n.querySelector(".a-price-whole")?.innerText?.trim() || "",
          link: n.querySelector("a")?.href || "",
          image: n.querySelector("img.s-image")?.src || 
                 n.querySelector("img[src*='images-amazon.com']")?.src || 
                 n.querySelector("img")?.src || ""
        }))
        .filter(x => x.title && x.link)
    );
  } else if (store === "mercadolibre") {
    // Selector para Mercado Libre con imágenes
    results = await page.$$eval(".ui-search-layout__item, .andes-card", nodes =>
      nodes
        .map(n => {
          const titleElement = n.querySelector(".ui-search-item__title, .ui-search-item__group__title");
          const priceElement = n.querySelector(".andes-money-amount__fraction, .price-tag-fraction");
          const linkElement = n.querySelector("a.ui-search-link, a");
          const imageElement = n.querySelector("img.ui-search-result-image__element, img.ui-search-image__element");
          
          return {
            title: titleElement?.innerText?.trim() || n.innerText.slice(0, 70),
            price: priceElement?.innerText?.trim() || "",
            link: linkElement?.href || "",
            image: imageElement?.src || 
                   imageElement?.getAttribute('data-src') || 
                   n.querySelector("img")?.src || ""
          };
        })
        .filter(x => x.title && x.link && x.price)
    );
    
    // Si no encontramos resultados con los selectores principales, intentamos con un enfoque más amplio
    if (results.length === 0) {
      console.log("  ⚠ Intentando selectores alternativos para Mercado Libre...");
      results = await page.$$eval("li, div, article", nodes =>
        nodes
          .map(n => {
            const hasPrice = n.innerText.match(/\$\s*\d+/);
            const hasLink = n.querySelector("a");
            const title = n.querySelector("h2, h3, .ui-search-item__title")?.innerText?.trim() || n.innerText.slice(0, 70);
            const imageElement = n.querySelector("img");
            
            if (hasPrice && hasLink && title) {
              const priceMatch = n.innerText.match(/\$\s*(\d+[\d,]*)/);
              return {
                title: title,
                price: priceMatch ? priceMatch[0] : "",
                link: n.querySelector("a")?.href || "",
                image: imageElement?.src || imageElement?.getAttribute('data-src') || ""
              };
            }
            return null;
          })
          .filter(x => x !== null && x.title && x.link)
      );
    }
      return results;

  }

}

// Función Scrape All con imágenes
async function scrapeAll(product) {
  const browser = await puppeteer.launch({ 
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });
  const page = await browser.newPage();
  
  // Configurar un user-agent real para evitar bloqueos
  await page.setUserAgent('Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36');

  const queries = expandQuery(product);
  const stores = ["amazon", "mercadolibre"];

  const allResults = [];

  console.log(`🚀 INICIANDO SCRAPE ALL PARA: "${product}"`);
  console.log(`📋 Palabras clave a buscar: ${queries.join(', ')}`);
  console.log(`🏪 Tiendas: ${stores.join(', ')}\n`);

  for (const store of stores) {
    console.log(`🔍 Buscando en ${store.toUpperCase()}...`);
    for (const q of queries) {
      try {
        const r = await searchStore(page, store, q);
        allResults.push({
          store,
          query: q,
          results: r.slice(0, 10), 
        });

        console.log(`  ✔ Resultados para "${q}" en ${store}: ${r.length}`);
        
        // Mostrar algunos resultados para debug
        if (r.length > 0) {
          console.log(`  📦 Primer resultado: "${r[0].title}" - $${r[0].price}`);
          console.log(`  🖼️  Imagen: ${r[0].image ? '✅' : '❌'}`);
        }
      } catch (error) {
        console.log(`  ❌ Error en "${q}" para ${store}:`, error.message);
        allResults.push({
          store,
          query: q,
          results: [],
          error: error.message
        });
      }
    }
    console.log(''); // Línea en blanco para separar tiendas
  }

  await browser.close();

  console.log("🎯 SCRAPE ALL COMPLETADO");
  console.log("📦 RESULTADOS FINALES CON IMÁGENES:\n");
  
  return allResults;
}

// Función principal
async function main() {
  const product = "leche"; 
  const results = await scrapeAll(product);
  console.log(JSON.stringify(results, null, 2));
  
  // Mostrar estadísticas de imágenes
  const totalProductos = results.reduce((acc, storeResult) => acc + storeResult.results.length, 0);
  const productosConImagen = results.reduce((acc, storeResult) => 
    acc + storeResult.results.filter(p => p.image).length, 0
  );
  
  console.log(`\n📊 ESTADÍSTICAS:`);
  console.log(`   Total de productos: ${totalProductos}`);
  console.log(`   Productos con imagen: ${productosConImagen}`);
  console.log(`   Porcentaje con imágenes: ${((productosConImagen / totalProductos) * 100).toFixed(1)}%`);
}

// Ejemplo de cómo se vería el JSON resultante:
/*
[
  {
    "store": "amazon",
    "query": "leche",
    "results": [
      {
        "title": "Leche Deslactosada Lala 1L",
        "price": "25.50",
        "link": "https://www.amazon.com.mx/...",
        "image": "https://images-na.ssl-images-amazon.com/...jpg"
      },
      ...
    ]
  },
  {
    "store": "mercadolibre",
    "query": "leche", 
    "results": [
      {
        "title": "Leche Entera Alpura 1L",
        "price": "28.00",
        "link": "https://www.mercadolibre.com.mx/...",
        "image": "https://http2.mlstatic.com/...jpg"
      },
      ...
    ]
  }
]
*/

main();