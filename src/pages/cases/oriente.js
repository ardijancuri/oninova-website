export default {
  name: 'ORIENTÉ',
  industry: 'Kitchenware and homeware',
  site: 'https://oriente.mk/?lang=en',
  services: ['E-commerce', 'UI/UX design', 'Web development'],
  intro: 'ORIENTÉ is an online store for kitchenware, tableware, and home décor. We designed and built a storefront where shoppers can explore collections, compare products, and send an order to the team through WhatsApp.',
  challenge: [
    'The store had to help people picture an item in their home and check what they would receive. A table setting can show the look of a collection, while a shopper choosing a cup or a dinner set still needs to see the material and pack size.',
  ],
  solution: [
    'The homepage uses room photography to introduce collections such as The Quiet Table and The Evening Edit. The shop groups pieces by kitchen, home, and collection, and search gives visitors a direct way to find a specific item.',
  ],
  detailTitle: 'From product detail to order',
  detail: [
    'The Classic Fluted Cup page shows the ivory porcelain in product and room photos, with material and pack size listed together. Shoppers review their items in the bag, then send the list and quantities to the ORIENTÉ team through WhatsApp to confirm the order.',
  ],
  artwork: {
    title: 'Objects in everyday settings',
    layout: 'triptych',
    images: [
      { file: 'creative-table.webp', width: 1448, height: 1086, alt: 'Cup and folded linen on a wooden table beside a window' },
      { file: 'creative-shell.webp', width: 900, height: 1125, alt: 'Ivory shell-shaped decoration on a sunlit wooden table' },
      { file: 'creative-cup.webp', width: 1100, height: 1375, alt: 'Fluted ivory cup and saucer on a round stone table' },
    ],
  },
  screens: [
    { alt: 'ORIENTÉ homepage with a furnished sunroom and the Inspired Living headline', caption: 'The storefront opens with the Inspired Living campaign', desktop: [3200, 1870], mobile: [1040, 1492] },
    { alt: 'ORIENTÉ shop with Kitchen, Collection, and Home categories', caption: 'The shop groups objects by room and collection', desktop: [3200, 1308], mobile: [1040, 1192] },
    { alt: 'Classic Fluted Cup page with porcelain photography and product specifications', caption: 'Product photography and specifications for the Classic Fluted Cup', desktop: [2496, 1674], mobile: [1040, 2232] },
  ],
};
