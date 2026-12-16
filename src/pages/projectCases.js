import argjira from './cases/argjira';
import dizelServisSlave from './cases/dizel-servis-slave';
import homeplus from './cases/homeplus';
import nukaHome from './cases/nuka-home';
import oriente from './cases/oriente';
import premiumParkHotel from './cases/premium-park-hotel';
import ristoranteEuropa from './cases/ristorante-europa';
import sallta from './cases/sallta';
import saraTransporte from './cases/sara-transporte-ag';
import takatTv from './cases/takat-tv';
import woodmak from './cases/woodmak';
import yougoPlatform from './cases/yougosim-platform';

export const projectCases = {
  argjira,
  'dizel-servis-slave': dizelServisSlave,
  homeplus,
  'nuka-home': nukaHome,
  woodmak,
  'sara-transporte-ag': saraTransporte,
  oriente,
  'yougosim-platform': yougoPlatform,
  'premium-park-hotel': premiumParkHotel,
  'ristorante-europa': ristoranteEuropa,
  sallta,
  'takat-tv': takatTv,
  'best-mobile': {
    name: 'Best Mobile',
    industry: 'Consumer electronics',
    site: 'https://bestmobile.mk/',
    services: ['E-commerce', 'UI/UX design', 'Web development', 'Retail Software', 'POS'],
    intro: 'Best Mobile sells phones, accessories, and other electronics. We built its online store and retail software for managing customers, tracking stock, and processing sales at the counter.',
    challenge: [
      'Someone looking for a charger might start in Accessories. Someone replacing a phone may already know their budget, preferred brand, or how much storage they need.',
    ],
    solution: [
      'Search and category menus give shoppers two ways to find products. The phone listing lets them narrow the selection by price, storage, color, and availability. Product cards show prices and call out items that are out of stock.',
    ],
    detailTitle: 'Choosing a configuration',
    detail: [
      'On a phone’s product page, shoppers can choose storage and color beside the product photos. Stock, a delivery estimate, and the add-to-cart button are grouped with those choices, with specifications available further down.',
    ],
    screens: [
      { alt: 'Best Mobile homepage with an electronics promotion and product categories', caption: 'Storefront and category navigation', desktop: [2048, 1090], mobile: [520, 912] },
      { alt: 'Best Mobile smartphone listing with product cards and filters', caption: 'Smartphone catalog and filters', desktop: [2048, 1069], mobile: [520, 747] },
      { alt: 'Best Mobile smartphone product page with product images and purchase options', caption: 'Product details and configuration', desktop: [1425, 945], mobile: [520, 1040] },
    ],
  },
  marah: {
    name: 'Marah',
    industry: 'Fashion',
    site: 'https://marahbrand.com/',
    services: ['E-commerce', 'UI/UX design'],
    intro: 'Marah makes womenswear for special occasions and everyday wear. We designed the online store so shoppers can browse collection photos and shop the pieces they see.',
    challenge: [
      'The storefront needed space for fashion-show and campaign imagery while keeping the shop easy to reach. A visitor exploring a new season should be able to browse the pieces without losing the context of the collection.',
    ],
    solution: [
      'The homepage campaign leads into the shop. The collection menu groups Fashion Week and Spring & Summer releases by season, and the gallery gives visitors a dedicated place to explore the brand’s photography.',
    ],
    detailTitle: 'A closer look at each piece',
    detail: [
      'On the product page, shoppers can look through garment photos and read about the cut and fabric. The price and add-to-cart button sit beside the imagery, with shipping, returns, and care details below.',
    ],
    screens: [
      { alt: 'Marah homepage featuring the Spring Summer campaign and a link to shop', caption: 'Collection campaign', desktop: [2048, 1163], mobile: [520, 1061] },
      { alt: 'Marah shop with a grid of garments and prices', caption: 'Shop and collection browsing', desktop: [2048, 1041], mobile: [520, 770] },
      { alt: 'Marah garment product page with photography and purchase details', caption: 'Garment detail', desktop: [2048, 1451], mobile: [520, 1324] },
    ],
  },
  lesnamax: {
    name: 'LesnaMax',
    industry: 'Furniture and home goods',
    site: 'https://lesnamax.com/',
    services: ['UI/UX redesign'],
    intro: 'LesnaMax sells furniture, mattresses, kitchenware, and decor. Our redesign organizes the online catalog for shoppers furnishing a room or looking for a specific item for their home.',
    challenge: [
      'The same catalog contains complete bedroom sets and small items like vases. Shoppers need a way to browse by room or product type and see enough information to decide which items deserve a closer look.',
    ],
    solution: [
      'The catalog has categories for furniture, kitchens, mattresses, and decor. Shoppers can search by name, sort the results, and see prices and stock on each card.',
    ],
    detailTitle: 'Seeing furniture in context',
    detail: [
      'The Chuck desk page shows the piece in a room and from another angle. Shoppers can save it to a wishlist while they compare options or add it to the cart directly.',
    ],
    screens: [
      { alt: 'LesnaMax homepage with home goods categories and a rug collection banner', caption: 'Home and category navigation', desktop: [2048, 729], mobile: [520, 865] },
      { alt: 'LesnaMax furniture listing with product images, prices, and stock labels', caption: 'Furniture catalog', desktop: [2048, 786], mobile: [520, 707] },
      { alt: 'LesnaMax furniture product page showing a photo and purchase details', caption: 'Furniture product detail', desktop: [1370, 749], mobile: [520, 967] },
    ],
  },
  'flutra-shoes': {
    name: 'Flutra Shoes',
    industry: 'Footwear retail',
    site: 'https://flutrashoes.com/',
    services: ['UI/UX design'],
    intro: 'Flutra Shoes is an online store for women’s and men’s footwear and accessories. Our UI/UX work focuses on helping shoppers find a style, check it in their size, and choose a pair.',
    challenge: [
      'A shopper might be looking for bridal shoes, everyday sneakers, or a particular brand. Size can decide which options are worth considering before the shopper opens an individual product.',
    ],
    solution: [
      'The navigation puts women’s, men’s, and new collections up front, with shoe types underneath. Catalog filters let shoppers narrow their search by size, brand, category, and price.',
    ],
    detailTitle: 'Showing fit and material',
    detail: [
      'Each product page brings photos from several angles, size options, and purchase actions into one view. The product description identifies the color, material, and brand, with delivery and returns in a separate panel.',
    ],
    screens: [
      { alt: 'Flutra Shoes homepage with footwear collections and shop navigation', caption: 'Storefront and collections', desktop: [2048, 786], mobile: [520, 705] },
      { alt: 'Flutra Shoes catalog with product cards and filters', caption: 'Shoes by category, brand, and size', desktop: [2048, 860], mobile: [520, 1032] },
      { alt: 'Flutra Shoes product page with shoe photography and size options', caption: 'Shoe detail and size selection', desktop: [2048, 1100], mobile: [505, 911] },
    ],
  },
  pevalit: {
    name: 'Pevalit',
    industry: 'Construction materials',
    site: 'https://pevalit.com/',
    services: ['Web design', 'Web development'],
    intro: 'Pevalit supplies construction products including adhesives, plasters, and paints. We designed and built a multilingual website where contractors and buyers can browse the range, check technical requirements, and request a quote.',
    challenge: [
      'A visitor might know the product name, or only the material or application they need. The site needed to support both ways of looking and make detailed specifications easy to find.',
    ],
    solution: [
      'A searchable directory groups the range by product family. Within a category, visitors can look up a product by name, application, or feature. The catalog section also makes complete PDF catalogs available by language.',
    ],
    detailTitle: 'From specification to quote',
    detail: [
      'Product pages separate typical applications, technical specifications, and supporting documents. A quote form on the same page lets visitors describe their application while the product details are in front of them.',
    ],
    screens: [
      { alt: 'Pevalit homepage introducing its construction systems', caption: 'Construction systems homepage', desktop: [2048, 890], mobile: [520, 895] },
      { alt: 'Pevalit product catalog with construction material categories', caption: 'Searchable product catalog', desktop: [2048, 1165], mobile: [520, 1115] },
      { alt: 'Pevalit Aquastop product page with product photography and a quote request form', caption: 'Product detail and quote request', desktop: [1335, 1035], mobile: [520, 875] },
    ],
  },
};
