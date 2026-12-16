import oriente from '../assets/work/covers/oriente.webp';
import ristoranteEuropa from '../assets/work/covers/ristorante-europa.webp';
import woodmak from '../assets/work/covers/woodmak.webp';
import ristoranteEuropaCase from '../pages/cases/ristorante-europa';
import { yougoPlatformProject } from './yougoProjects';

export const recentProjects = [
  yougoPlatformProject,
  {
    id: 'ristorante-europa',
    title: ristoranteEuropaCase.name,
    description: 'A restaurant website with a digital menu and phone reservations.',
    services: ristoranteEuropaCase.services,
    image: ristoranteEuropa,
    width: 1254,
    height: 1254,
    link: '/work/ristorante-europa',
  },
  {
    id: 'woodmak',
    title: 'Woodmak',
    description: 'B2B & B2C online store',
    summary: 'An online furniture store where customers can shop and businesses can ask about wholesale orders.',
    services: ['E-commerce', 'B2B / B2C', 'UI/UX', 'Development'],
    image: woodmak,
    width: 1254,
    height: 1254,
    link: '/work/woodmak',
  },
  {
    id: 'oriente',
    title: 'ORIENTÉ',
    description: 'Kitchenware & homeware online store',
    summary: 'An online shop for kitchenware and home décor where customers can send orders through WhatsApp.',
    services: ['E-commerce', 'UI/UX', 'Development'],
    image: oriente,
    width: 1254,
    height: 1254,
    link: '/work/oriente',
  },
];
