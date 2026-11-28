export default {
  name: 'Dizel Servis Slave',
  industry: 'Automotive repair',
  site: 'https://dizelservisslave.com.mk/',
  services: ['Web design', 'Web development'],
  intro: 'Dizel Servis Slave is a diesel repair workshop in Skopje. We built a Macedonian and English website where drivers can check which systems the workshop services, see its testing equipment, and call to arrange a visit.',
  challenge: [
    'Some drivers arrive with a part name, such as a Bosch pump or a common rail injector. Others know only the symptoms. The site needed to explain the workshop’s specialties and make it easy to call from a phone.',
  ],
  solution: [
    'The homepage links straight to the service list and the workshop’s phone number. The services page separates diagnosis, pump repair, injector testing, and maintenance. A gallery shows the workbench, tools, and parts being serviced.',
  ],
  detailTitle: 'Showing the test equipment',
  detail: [
    'The equipment page uses workshop photography to show the KOMTEST CR1100 and explains which pumps and injectors it can test. It also describes the equipment used for older diesel systems.',
  ],
  screens: [
    { alt: 'Dizel Servis Slave homepage with a mechanic working on an engine and a call button', caption: 'Homepage, language switch, and call button', desktop: [2138, 1320], mobile: [840, 1280] },
    { alt: 'Dizel Servis Slave list of diesel repair and diagnostic services', caption: 'Repair and diagnostic services', desktop: [2138, 1496], mobile: [840, 2148] },
    { alt: 'Equipment page showing the KOMTEST CR1100 test bench and supported systems', caption: 'Testing equipment and supported systems', desktop: [2138, 1410], mobile: [840, 1980] },
  ],
  artwork: {
    title: 'Inside the workshop',
    layout: 'triptych',
    images: [
      { file: 'creative-workbench.webp', width: 1440, height: 1084, alt: 'Precision measuring tools and a microscope on the diesel workshop bench' },
      { file: 'creative-test-bench.webp', width: 1440, height: 1084, alt: 'Workshop test bench for older diesel injectors' },
      { file: 'creative-injectors.webp', width: 1440, height: 1084, alt: 'Diesel injectors laid out for service on the workbench' },
    ],
  },
};
