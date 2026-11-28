export default {
  name: 'Premium Park Hotel',
  industry: 'Hospitality',
  site: 'https://premiumparkhotel.com/',
  services: ['Website'],
  intro: 'Premium Park Hotel welcomes leisure and business travelers in Prizren, Kosovo. We built a website where guests can explore the rooms, restaurant, and spa, and where event organizers can find conference details.',
  challenge: [
    'A guest choosing a room needs to see the layout and find a way to book. An event organizer needs to know how many people each hall can hold and how to reach the hotel. The site had to make both paths easy to find while giving the property’s photography room to show the spaces.',
  ],
  solution: [
    'The homepage introduces the hotel with a room photograph and a prominent booking link. Dedicated pages let visitors browse the rooms, restaurant, and conference facilities. The room listing pairs photographs with room names and links to book on Booking.com.',
  ],
  detailTitle: 'Planning a conference',
  detail: [
    'Event organizers can see the capacity of each of the three halls and browse photographs of the setup. A button beside the venue details takes them to the hotel’s contact page to discuss their event.',
  ],
  screens: [
    { alt: 'Premium Park Hotel homepage with a guest room photograph and a Book Now button', caption: 'Hotel homepage and booking entry point', desktop: [2160, 1439], mobile: [780, 1622] },
    { alt: 'Premium Park Hotel accommodation listing with photographs and booking links for twin rooms', caption: 'Room browsing and booking links', desktop: [2160, 1328], mobile: [780, 1264] },
    { alt: 'Premium Park Hotel conference page with hall capacities, a contact button, and a photo of a meeting layout', caption: 'Conference facilities and capacities', desktop: [2160, 1782], mobile: [780, 1938] },
  ],
  artwork: {
    title: 'Inside the hotel',
    layout: 'triptych',
    images: [
      { file: 'creative-room.webp', width: 1024, height: 683, alt: 'Premium Park Hotel guest room' },
      { file: 'creative-restaurant.webp', width: 1920, height: 1280, alt: 'Dining tables beneath pendant lights at the Premium Park Hotel restaurant' },
      { file: 'creative-spa.webp', width: 1024, height: 682, alt: 'Indoor pool and loungers at the Premium Park Hotel spa' },
    ],
  },
};
