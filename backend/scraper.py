from playwright.sync_api import sync_playwright
import json
import sys

def scrape_walmart(page, query):
    url = f"https://super.walmart.com.mx/search?q={query}"
    page.goto(url)
    page.wait_for_timeout(6000)

    products = page.locator("div[data-automation-id='productTile']").all()
    results = []

    for item in products[:10]: 
        try:
            name = item.locator("span[data-automation-id='productTitle']").inner_text(timeout=3000)
            price = item.locator("span[data-automation-id='productPrice']").inner_text(timeout=3000)
            img = item.locator("img").get_attribute("src")
            link = item.locator("a[data-automation-id='productLink']").get_attribute("href")

            results.append({
                "name": name,
                "price": price,
                "offer": None,
                "image": img,
                "url": f"https://walmart.com.mx{link}",
                "store": "Walmart"
            })
        except:
            continue
    return results


def scrape_soriana(page, query):
    url = f"https://www.soriana.com/buscar?q={query}"
    page.goto(url)
    page.wait_for_timeout(6000)

    products = page.locator("div.product-tile").all()
    results = []

    for item in products[:10]:
        try:
            name = item.locator("a.name-link").inner_text(timeout=3000)
            price = item.locator("span.value").inner_text(timeout=3000)
            img = item.locator("img.product-image").get_attribute("src")
            link = item.locator("a.name-link").get_attribute("href")

            results.append({
                "name": name,
                "price": price,
                "offer": None,
                "image": img,
                "url": f"https://www.soriana.com{link}",
                "store": "Soriana"
            })
        except:
            continue
    return results


def scrape_heb(page, query):
    url = f"https://www.heb.com.mx/{query}?_q={query}&map=ft"
    page.goto(url)
    page.wait_for_timeout(6000)

    products = page.locator("div.product-item").all()
    results = []

    for item in products[:10]:
        try:
            name = item.locator("a.product-item-link").inner_text(timeout=3000)
            price = item.locator("span.price").inner_text(timeout=3000)
            img = item.locator("img.product-image-photo").get_attribute("src")
            link = item.locator("a.product-item-link").get_attribute("href")

            results.append({
                "name": name,
                "price": price,
                "offer": None,
                "image": img,
                "url": link if link.startswith("http") else f"https://www.heb.com.mx{link}",
                "store": "H-E-B"
            })
        except:
            continue
    return results


def main():
    if len(sys.argv) < 2:
        print("Uso: python scraper.py <producto>")
        return

    query = sys.argv[1]
    all_results = []

    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        page = browser.new_page()

        print(f"Buscando '{query}' en Walmart...")
        all_results.extend(scrape_walmart(page, query))

        print(f"Buscando '{query}' en Soriana...")
        all_results.extend(scrape_soriana(page, query))

        print(f"Buscando '{query}' en H-E-B...")
        all_results.extend(scrape_heb(page, query))

        browser.close()

    print(json.dumps(all_results, ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()
