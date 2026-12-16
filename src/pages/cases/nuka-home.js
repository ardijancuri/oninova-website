export default {
  name: 'Nuka Home',
  industry: 'Home textiles',
  site: 'https://nukahome.com/',
  services: ['E-commerce', 'B2B / B2C', 'UI/UX design', 'Web development'],
  intro: 'We designed and built Nuka Home’s online store for bedding and home textiles. Shoppers can order for their homes, and businesses can apply for wholesale access.',
  challengeTitle: 'One catalog, two ways to buy',
  challenge: [
    'A shopper might be looking for a duvet in a specific size. A business buyer might want to look through the same range before asking about wholesale access. The store needed to make both paths easy to find.',
  ],
  solutionTitle: 'Shopping for bedding',
  solution: [
    'The storefront introduces collections with campaign photography and links to categories like sheet sets, duvets, and pillows. Shoppers can filter by color, size, and price, then add retail items to their cart.',
  ],
  detailTitle: 'Comparing product details',
  detail: [
    'Product pages pair photos with details like fabric, filling, and washing instructions. A shopper comparing two pillows can check what each one is made from and how to care for it.',
  ],
  screens: [
    { alt: 'Nuka Home storefront featuring the Italian Comfort bedding campaign', caption: 'Storefront and bedding campaign', desktop: [2138, 1142], mobile: [840, 1422] },
    { alt: 'Nuka Home bedding catalog with product photographs and filters', caption: 'Bedding catalog and filters', desktop: [2138, 975], mobile: [840, 1754] },
    { alt: 'Nuka Home pillow product page with photography and materials and care specifications', caption: 'Product photography and specifications', desktop: [2138, 1029], mobile: [840, 2042] },
    {
      filename: 'wholesale',
      title: 'Applying for wholesale access',
      paragraphs: [
        'Business buyers can open the wholesale form from the main navigation. They enter their company and contact details to apply for wholesale access and business pricing.',
      ],
      alt: 'Nuka Home wholesale request form with company and contact fields',
      caption: 'Wholesale access request',
      desktop: [2138, 1223],
      mobile: [840, 2286],
    },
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
