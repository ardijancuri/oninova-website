export default {
  name: 'Argjira',
  industry: 'Jewelry and precious metals',
  services: ['Retail software', 'POS', 'Inventory', 'Invoicing'],
  intro: 'We built a point-of-sale and inventory system for Argjira’s gold and jewelry business. Staff can sell by the gram, check stock across warehouses, and track invoice payments in the same app.',
  challengeTitle: 'At the counter',
  challenge: [
    'The cashier chooses a stock category, enters the measured weight and price per gram, and selects the item description. The POS calculates the line total and shows the tax and payment method before the cashier processes the sale.',
  ],
  challengeScreen: {
    filename: 'weighing',
    alt: 'Argjira sale form with fields for available gold stock, entered weight, and price per gram',
    caption: 'Entering weight and price per gram',
    desktop: [1176, 886],
    mobile: [828, 1128],
  },
  solutionTitle: 'Inventory by weight',
  solutionFirst: true,
  solution: [
    'Staff can switch warehouses and see the grams on hand, price per gram, and total value for categories such as jewelry, coins, investment gold, and scrap.',
  ],
  detailTitle: 'Invoices and payments',
  detail: [
    'The invoice list shows due dates and outstanding balances. When recording a partial payment, staff can check what has already been paid and see what will remain due.',
  ],
  screens: [
    { alt: 'Argjira point-of-sale workspace with a gold ring in the cart and payment controls', caption: 'Point of sale with prices and weights blurred', layout: 'catalog', desktop: [2520, 1174], mobile: [860, 1000] },
    { alt: 'Argjira warehouse inventory with gold categories, weight, price, and stock value', caption: 'Warehouse stock by category', desktop: [2520, 1251], mobile: [860, 1090] },
    { alt: 'Argjira invoice and payment tools with balances and payment status', caption: 'Invoice balances and partial payments', desktop: [2520, 1073], mobile: [828, 1572] },
  ],
};
