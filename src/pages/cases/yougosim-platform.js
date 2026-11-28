export default {
  name: 'YouGo eSIM Platform',
  client: 'YouGo eSIM',
  industry: 'Travel & connectivity',
  site: 'https://www.yougosim.com/',
  services: ['UI/UX design', 'Development', 'E-commerce', 'Digital payments', 'Mobile app', 'Admin Dashboard'],
  intro: 'YouGo helps travelers find and buy mobile data for their trip. We designed and developed the web store and mobile app, built digital checkout, and created an admin dashboard for the YouGo team.',
  challenge: [
    'A traveler choosing an eSIM needs to know whether it works on their phone, where it works, and how long the data lasts. The store had to make those details easy to compare for both single-country and multi-country trips.',
  ],
  solution: [
    'We organized the store around destinations, with search and separate views for local, regional, and global coverage. On a destination page, travelers can compare data allowances, validity, and price beside coverage and device compatibility information.',
  ],
  detailTitle: 'Checkout and digital payments',
  detail: [
    'Checkout brings the selected destination, package, and total together before payment. We built digital payments into the purchase flow so travelers can buy their plan on the web before they leave.',
  ],
  mobileApp: {
    title: 'YouGo eSIM mobile app',
    paragraphs: [
      'Travelers can search destinations, compare data plans, and pay in the app. After buying a plan, they can install the eSIM and manage it while traveling.',
    ],
    url: 'https://apps.apple.com/us/app/yougo-esim/id6763950629',
    steps: [
      {
        id: 'account',
        label: 'Account',
        title: 'Sign in and set preferences',
        description: 'Travelers can create an account or sign in, then choose a language and currency in their profile.',
        screens: [
          { file: 'flow-sign-in.webp', width: 402, height: 875, label: 'Sign in', alt: 'YouGo sign-in screen with email, Google, and Apple sign-in options' },
          { file: 'flow-profile.webp', width: 402, height: 875, label: 'Profile', alt: 'YouGo profile settings for language, currency, and support' },
        ],
      },
      {
        id: 'plans',
        label: 'Explore plans',
        title: 'Find the right coverage',
        description: 'Browse regional plans or open a country package to compare data, validity, and price before selecting a plan.',
        screens: [
          { file: 'flow-regional.webp', width: 402, height: 875, label: 'Find a region', alt: 'YouGo regional plan catalog with search, coverage icons, and starting prices' },
          { file: 'flow-balkans-plans.webp', width: 1206, height: 2625, label: 'Compare plans', alt: 'Balkans eSIM packages with data allowances, validity periods, and prices' },
          { file: 'flow-selected-plan.webp', width: 402, height: 875, label: 'Select a plan', alt: 'A North Macedonia package selected with the Continue button enabled' },
        ],
      },
      {
        id: 'checkout-install',
        label: 'Checkout & install',
        title: 'Pay and install the eSIM',
        description: 'Review the plan and choose how to pay. After checkout, follow the QR code or manual installation instructions.',
        screens: [
          { file: 'flow-checkout.webp', width: 402, height: 875, label: 'Checkout', alt: 'YouGo checkout with the selected plan summary, referral field, and payment methods' },
          { file: 'flow-install.webp', width: 402, height: 875, label: 'Install eSIM', alt: 'YouGo installation instructions with QR and manual tabs and the example code masked' },
        ],
      },
      {
        id: 'manage',
        label: 'Manage eSIMs',
        title: 'Stay connected while traveling',
        description: 'Check remaining data, top up an active plan, or opt in to alerts for low data and upcoming expiry.',
        screens: [
          { file: 'flow-my-esims.webp', width: 402, height: 875, label: 'My eSIMs', alt: 'YouGo My eSIMs screen with remaining data, top-up, and activation options' },
          { file: 'flow-notifications.webp', width: 402, height: 875, label: 'Notifications', alt: 'YouGo notification screen offering alerts for low data and plan expiry' },
        ],
      },
    ],
  },
  operations: {
    title: 'Admin Dashboard',
    paragraphs: [
      'The dashboard gives the YouGo team an overview of customers and recent orders. Staff can find customer accounts, review eSIM orders and their status, and manage the plans available in the store.',
    ],
  },
  relatedWork: { to: '/work/yougosim', label: 'Explore the branding case' },
  screens: [
    { alt: 'YouGo eSIM homepage with a destination search for travel data plans', caption: 'The web platform starts with destination search', desktop: [2880, 2000], mobile: [860, 1900] },
    { alt: 'YouGo eSIM store with coverage tabs and destination cards', caption: 'Browse local, regional, and global eSIM plans', desktop: [2880, 1440], mobile: [860, 1710] },
    { alt: 'YouGo destination page with Greece eSIM packages, prices, and a checkout button', caption: 'Comparing package details before checkout', desktop: [2340, 1902], mobile: [860, 2006] },
    { filename: 'checkout', alt: 'YouGo checkout review with data amount, validity, and the order total', caption: 'Reviewing the package and order total before payment', desktop: [912, 316], mobile: [390, 334] },
  ],
};
