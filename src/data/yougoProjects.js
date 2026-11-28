import brandingCover from '../assets/images/yougosim-work.jpg';
import platformCover from '../assets/work/covers/yougosim-platform.webp';
import platformCase from '../pages/cases/yougosim-platform';

export const yougoBrandingProject = {
  id: 'yougo-esim',
  title: 'YouGo eSIM Branding',
  description: 'Brand identity and product strategy for a travel eSIM.',
  services: ['Branding', 'Product strategy'],
  image: brandingCover,
  width: 1390,
  height: 926,
  link: '/work/yougosim',
};

export const yougoPlatformProject = {
  id: 'yougosim-platform',
  title: platformCase.name,
  description: 'A travel eSIM store and mobile app, with digital payments and an admin dashboard.',
  services: platformCase.services,
  image: platformCover,
  width: 1254,
  height: 1254,
  link: '/work/yougosim-platform',
};
