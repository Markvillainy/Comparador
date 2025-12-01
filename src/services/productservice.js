export async function getProducts() {
  return Promise.resolve([
    {
      id: 1,
      title: "Laptop Acer Nitro 5",
      store: "Amazon",
      price: 18999,
      discount: 10,
      available: true,
      image: "https://m.media-amazon.com/images/I/61oKjVhyXfL._AC_SL1500_.jpg",
      link: "https://www.amazon.com/",
    },
    {
      id: 2,
      title: "Laptop Acer Nitro 5",
      store: "Coppel",
      price: 20499,
      discount: 5,
      available: true,
      image: "https://cdn1.coppel.com/images/catalog/mkp/6545/3000/65453169-1.jpg",
      link: "https://www.coppel.com/",
    },
    {
      id: 3,
      title: "Laptop Acer Nitro 5",
      store: "Soriana",
      price: 19799,
      discount: 8,
      available: false,
      image: "https://mx.tiendasoriana.com/media/catalog/product/6/5/65453169-1_2.jpg",
      link: "https://www.soriana.com/",
    },
    {
      id: 4,
      title: "Monitor LG UltraGear 27”",
      store: "Amazon",
      price: 5899,
      discount: 15,
      available: true,
      image: "https://m.media-amazon.com/images/I/71mT+eI6hVL._AC_SL1500_.jpg",
      link: "https://www.amazon.com/",
    },
  ]);
}
