export default {
  name: 'Woodmak',
  industry: 'Furniture retail and wholesale',
  site: 'https://woodmak.mk/',
  services: ['E-commerce', 'UI/UX design', 'Web development'],
  intro: 'Woodmak sells furniture for homes, offices, and interior projects. We built an online store where shoppers can explore collections and check whether individual pieces fit their space.',
  challenge: [
    'A shopper needs to know whether a desk or cabinet will fit their room. A retail partner has a different task and needs to ask about buying at wholesale. The site needed to make both paths easy to find.',
  ],
  solution: [
    'The storefront organizes furniture by category and collection, from wardrobes to office desks. Shoppers can search by name or narrow results by color, price, or dimensions. At launch, business customers could send a wholesale access request from a separate form.',
  ],
  detailTitle: 'Checking the fit and finish',
  detail: [
    'The Lambeth coffee table page puts room photography, a product view, and a technical drawing in the same gallery. Dimensions and finish appear beside the photos so shoppers can check what will fit before choosing a piece.',
  ],
  screens: [
    { alt: 'Woodmak homepage with bedroom furniture and the new collection campaign', caption: 'Homepage and new collection campaign', desktop: [3200, 1790], mobile: [860, 1328] },
    { alt: 'Woodmak catalog with filters and a grid of photographed desks', caption: 'Furniture catalog and filters', desktop: [2640, 1760], mobile: [860, 2156] },
    { alt: 'Woodmak Lambeth coffee table gallery with dimensions and finish', caption: 'Product photography and dimensions', desktop: [2640, 1736], mobile: [860, 1776] },
  ],
  artwork: {
    title: 'Furniture collections in context',
    images: [
      { file: 'creative-bedroom.webp', width: 1600, height: 533, alt: 'Woodmak bedroom collection in a sunlit room with a paneled wardrobe' },
      { file: 'creative-entryway.webp', width: 1600, height: 533, alt: 'Woodmak entryway collection with a hall cabinet and bench' },
      { file: 'creative-living-room.webp', width: 1600, height: 533, alt: 'Woodmak living room collection with a media console and coffee table' },
    ],
  },
};
