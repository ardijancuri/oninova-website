import spaghettiScroll from '../../assets/work/cases/ristorante-europa/spaghetti-scroll.webm';

export default {
  name: 'Ristorante Europa',
  industry: 'Restaurants & hospitality',
  services: ['UI/UX design', 'Web development', 'Digital menu'],
  intro: 'Ristorante Europa serves Italian food in Herbolzheim, Germany. We designed and built a website where guests can browse the menu, check opening hours, and call to reserve a table.',
  challengeTitle: 'A homepage with room for the essentials',
  challenge: [
    'The homepage introduces the restaurant with an illustrated waiter, burgundy lettering, and a paper texture. The menu and reservation links sit alongside that artwork, so guests can get straight to what they came for.',
    'As guests scroll, a strand of spaghetti unspools from the waiter’s tray, draws a heart above the restaurant’s story, and comes to rest in an illustrated bowl.',
  ],
  homepageMotion: {
    filename: 'spaghetti',
    alt: 'A strand of spaghetti forming a heart above an illustration of Ristorante Europa',
    caption: 'The spaghetti illustration unfolds as visitors scroll down the homepage.',
    desktop: [2400, 1350],
    mobile: [860, 1740],
    clip: {
      src: spaghettiScroll,
      width: 1920,
      height: 1080,
      label: 'Spaghetti scroll animation on the Ristorante Europa homepage',
    },
  },
  solutionTitle: 'A menu guests can search',
  solution: [
    'The digital menu groups dishes into sections such as starters, pasta, pizza, and drinks. Guests can jump to a category or search for a dish or ingredient. Descriptions and prices sit beside the dish names, and the takeaway number is at the top of the menu.',
  ],
  detailTitle: 'Reservations by phone',
  detail: [
    'The reservation button opens a panel with the restaurant’s phone number, opening hours, and address. Guests can tap to call or copy the number, with a separate option to ask about private celebrations.',
  ],
  screens: [
    {
      alt: 'Ristorante Europa homepage with burgundy lettering, an illustrated waiter, and links to the menu and reservations',
      caption: 'Restaurant homepage and navigation',
      desktop: [2400, 1350],
      mobile: [860, 1740],
    },
    {
      alt: 'Ristorante Europa digital menu with a search field, dish categories, and menu prices',
      caption: 'Search and categories in the digital menu',
      desktop: [2400, 1265],
      mobile: [860, 1310],
    },
    {
      alt: 'Ristorante Europa reservation panel with a phone button, opening hours, and the restaurant address',
      caption: 'Phone reservations and opening hours',
      desktop: [1400, 950],
      mobile: [860, 1420],
    },
  ],
};
