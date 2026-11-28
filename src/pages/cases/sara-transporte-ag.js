export default {
  name: 'Sara Transporte AG',
  industry: 'Transport and logistics',
  site: 'https://sara-transporte.ch/',
  services: ['Web design', 'Web development'],
  intro: 'Sara Transporte AG moves freight for businesses across Switzerland and Europe. We redesigned its multilingual website so customers can find a transport service, contact the right office, or get to shipment tracking.',
  challenge: [
    'A company planning a shipment needs to compare road freight, customs clearance, and warehousing. A customer with freight already on the road needs a direct route to tracking. The site had to support both without burying either in the service catalogue.',
  ],
  solution: [
    'We gave each service its own page and brought the main options together in one overview. The enquiry button stays in the navigation, and the contact page groups office details by location so customers can reach the team handling their route.',
  ],
  detailTitle: 'Finding a shipment in transit',
  detail: [
    'The Track & Trace page explains what customers can see, including vehicle location, shipment status, and proof of delivery. A button takes them to Sara Transporte’s tracking portal.',
  ],
  screens: [
    { alt: 'Sara Transporte homepage with a row of orange trucks, site navigation, and service enquiry', caption: 'Company homepage and service navigation', desktop: [3200, 1870], mobile: [1010, 1412] },
    { alt: 'Transport service directory with cards for road freight, customs clearance, and shipment tracking', caption: 'Transport and logistics services', desktop: [3200, 1642], mobile: [1010, 1820] },
    { alt: 'Track & Trace page with an example shipment status and a button to open tracking', caption: 'Track & Trace and shipment status', desktop: [2720, 1760], mobile: [1010, 2354] },
  ],
  artwork: {
    title: 'The fleet and its routes',
    images: [
      { file: 'creative-hero.webp', width: 1731, height: 909, alt: 'Sara Transporte brand artwork with an orange freight truck and an Alpine backdrop at night' },
      { file: 'creative-fleet.webp', width: 1200, height: 1600, alt: 'Close-up of an orange Sara Transporte truck cab with its door open' },
      { file: 'creative-warehouse.webp', width: 1500, height: 720, alt: 'Pallet racks inside a Sara Transporte warehouse' },
    ],
  },
};
