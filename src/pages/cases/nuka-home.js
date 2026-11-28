export default {
  name: 'Nuka Home',
  industry: 'Home textiles',
  services: ['E-commerce', 'UI/UX design', 'Web development', 'B2B'],
  intro: 'Nuka Home sells bedding, pillows, and other home textiles. We built an online store where shoppers can browse the collections and business buyers can request wholesale access.',
  challenge: [
    'Shoppers need to compare items that can look similar in photographs but differ in size, material, or filling. Business buyers need a way to ask about wholesale terms while browsing the same range.',
  ],
  solution: [
    'The storefront introduces collections with campaign photography and category tiles. In the catalog, shoppers can filter by color, dimensions, and price to narrow down items like sheet sets or duvets.',
  ],
  detailTitle: 'Product details and wholesale requests',
  detail: [
    'Product pages put materials, filling, and care instructions beside the photography. Business buyers can use a separate request form to share their company details and ask about wholesale access.',
  ],
  screens: [
    { alt: 'Nuka Home storefront featuring the Italian Comfort bedding campaign', caption: 'Storefront and bedding campaign', desktop: [2138, 1142], mobile: [840, 1422] },
    { alt: 'Nuka Home bedding catalog with product photographs and filters', caption: 'Bedding catalog and filters', desktop: [2138, 975], mobile: [840, 1754] },
    { alt: 'Nuka Home pillow product page with photography and materials and care specifications', caption: 'Product photography and specifications', desktop: [2138, 1029], mobile: [840, 2042] },
    { filename: 'wholesale', alt: 'Nuka Home wholesale request form with company and contact fields', caption: 'Wholesale access request', desktop: [2138, 1223], mobile: [840, 2286] },
  ],
  artwork: {
    title: 'Bedding collections up close',
    layout: 'triptych',
    images: [
      { file: 'creative-duvet.webp', width: 768, height: 768, alt: 'Nuka Home duvet category photograph' },
      { file: 'creative-bedding.webp', width: 768, height: 768, alt: 'Nuka Home sheet set category photograph' },
      { file: 'creative-pillow.webp', width: 768, height: 768, alt: 'Nuka Home pillow category photograph' },
    ],
  },
};
